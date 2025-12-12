#!/bin/bash

# BiznesKok Deployment Script
# This script handles the deployment of the BiznesKok platform

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
DOMAIN="bizneskok.gt.tc"
EMAIL="bizneskok@gmail.com"
PROJECT_DIR="/var/www/bizneskok"
BACKUP_DIR="/var/backups/bizneskok"

# Functions
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if running as root
check_root() {
    if [[ $EUID -ne 0 ]]; then
        log_error "This script must be run as root"
        exit 1
    fi
}

# Check system requirements
check_requirements() {
    log_info "Checking system requirements..."
    
    # Check if Docker is installed
    if ! command -v docker &> /dev/null; then
        log_error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    
    # Check if Docker Compose is installed
    if ! command -v docker-compose &> /dev/null; then
        log_error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi
    
    # Check if Git is installed
    if ! command -v git &> /dev/null; then
        log_error "Git is not installed. Please install Git first."
        exit 1
    fi
    
    # Check if curl is installed
    if ! command -v curl &> /dev/null; then
        log_error "curl is not installed. Please install curl first."
        exit 1
    fi
    
    log_success "All requirements are met"
}

# Create necessary directories
create_directories() {
    log_info "Creating necessary directories..."
    
    mkdir -p "$PROJECT_DIR"
    mkdir -p "$BACKUP_DIR"
    mkdir -p "$PROJECT_DIR/deployment/logs"
    mkdir -p "$PROJECT_DIR/deployment/ssl"
    mkdir -p "$PROJECT_DIR/deployment/nginx"
    mkdir -p "$PROJECT_DIR/deployment/redis"
    mkdir -p "$PROJECT_DIR/deployment/mongodb"
    
    log_success "Directories created"
}

# Setup firewall
setup_firewall() {
    log_info "Setting up firewall..."
    
    # Check if ufw is installed
    if command -v ufw &> /dev/null; then
        ufw --force reset
        ufw default deny incoming
        ufw default allow outgoing
        ufw allow ssh
        ufw allow 80/tcp
        ufw allow 443/tcp
        ufw --force enable
        log_success "Firewall configured"
    else
        log_warning "ufw is not installed. Please install and configure firewall manually."
    fi
}

# Install SSL certificate
install_ssl() {
    log_info "Installing SSL certificate..."
    
    # Check if Certbot is installed
    if ! command -v certbot &> /dev/null; then
        log_info "Installing Certbot..."
        apt update
        apt install -y certbot python3-certbot-nginx
    fi
    
    # Stop nginx temporarily
    docker-compose -f "$PROJECT_DIR/deployment/docker-compose.yml" stop nginx
    
    # Obtain SSL certificate
    certbot certonly --standalone -d "$DOMAIN" --email "$EMAIL" --agree-tos --no-eff-email
    
    # Copy SSL certificates
    cp /etc/letsencrypt/live/$DOMAIN/fullchain.pem "$PROJECT_DIR/deployment/ssl/"
    cp /etc/letsencrypt/live/$DOMAIN/privkey.pem "$PROJECT_DIR/deployment/ssl/"
    
    # Set proper permissions
    chmod 644 "$PROJECT_DIR/deployment/ssl/fullchain.pem"
    chmod 600 "$PROJECT_DIR/deployment/ssl/privkey.pem"
    
    log_success "SSL certificate installed"
}

# Setup auto-renewal for SSL
setup_ssl_renewal() {
    log_info "Setting up SSL auto-renewal..."
    
    # Create renewal script
    cat > /usr/local/bin/renew-ssl.sh << 'EOF'
#!/bin/bash
DOMAIN="bizneskok.gt.tc"
PROJECT_DIR="/var/www/bizneskok"

docker-compose -f "$PROJECT_DIR/deployment/docker-compose.yml" stop nginx
certbot renew --quiet --no-self-upgrade
cp /etc/letsencrypt/live/$DOMAIN/fullchain.pem "$PROJECT_DIR/deployment/ssl/"
cp /etc/letsencrypt/live/$DOMAIN/privkey.pem "$PROJECT_DIR/deployment/ssl/"
docker-compose -f "$PROJECT_DIR/deployment/docker-compose.yml" start nginx
EOF
    
    chmod +x /usr/local/bin/renew-ssl.sh
    
    # Add to crontab
    (crontab -l 2>/dev/null; echo "0 12 * * * /usr/local/bin/renew-ssl.sh") | crontab -
    
    log_success "SSL auto-renewal configured"
}

# Create environment file
create_env_file() {
    log_info "Creating environment file..."
    
    cat > "$PROJECT_DIR/deployment/.env" << EOF
# Server Configuration
NODE_ENV=production
PORT=5000
API_URL=https://$DOMAIN
CLIENT_URL=https://$DOMAIN

# Database
MONGODB_URI=mongodb://mongodb:27017/bizneskok
MONGODB_DATABASE=bizneskok
MONGODB_ROOT_USERNAME=admin
MONGODB_ROOT_PASSWORD=$(openssl rand -base64 32)

# JWT Configuration
JWT_SECRET=$(openssl rand -base64 64)
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=$(openssl rand -base64 64)
JWT_REFRESH_EXPIRES_IN=30d

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=bizneskok@gmail.com
SMTP_PASS=your_app_password_here

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret

# Stripe Configuration
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key

# Redis Configuration
REDIS_HOST=redis
REDIS_PORT=6379

# Frontend Configuration
NEXT_PUBLIC_API_URL=https://$DOMAIN
NEXT_PUBLIC_APP_URL=https://$DOMAIN
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_firebase_app_id
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key

# Security Configuration
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Payment Configuration
PREMIUM_MONTHLY_PRICE=29.99
PREMIUM_YEARLY_PRICE=299.99
PREMIUM_CURRENCY=USD
EOF
    
    log_success "Environment file created. Please review and update the configuration."
}

# Deploy application
deploy_application() {
    log_info "Deploying application..."
    
    # Navigate to project directory
    cd "$PROJECT_DIR/deployment"
    
    # Build and start containers
    docker-compose build
    docker-compose up -d
    
    # Wait for services to be ready
    log_info "Waiting for services to be ready..."
    sleep 30
    
    # Check if services are running
    if docker-compose ps | grep -q "Up"; then
        log_success "Application deployed successfully"
    else
        log_error "Some services failed to start"
        docker-compose logs
        exit 1
    fi
}

# Create backup script
create_backup_script() {
    log_info "Creating backup script..."
    
    cat > /usr/local/bin/backup-bizneskok.sh << 'EOF'
#!/bin/bash
BACKUP_DIR="/var/backups/bizneskok"
DATE=$(date +%Y%m%d_%H%M%S)
PROJECT_DIR="/var/www/bizneskok"

# Create backup directory
mkdir -p "$BACKUP_DIR/$DATE"

# Backup MongoDB
docker-compose -f "$PROJECT_DIR/deployment/docker-compose.yml" exec mongodb mongodump --out /backup/dump_$DATE --gzip

# Backup application data
tar -czf "$BACKUP_DIR/$DATE/application.tar.gz" -C "$PROJECT_DIR" .

# Backup environment file
cp "$PROJECT_DIR/deployment/.env" "$BACKUP_DIR/$DATE/"

# Keep only last 7 days of backups
find "$BACKUP_DIR" -type d -mtime +7 -exec rm -rf {} +

# Log backup completion
echo "Backup completed: $DATE" >> "$BACKUP_DIR/backup.log"
EOF
    
    chmod +x /usr/local/bin/backup-bizneskok.sh
    
    # Add to crontab for daily backups
    (crontab -l 2>/dev/null; echo "0 2 * * * /usr/local/bin/backup-bizneskok.sh") | crontab -
    
    log_success "Backup script created"
}

# Monitor application
monitor_application() {
    log_info "Setting up monitoring..."
    
    # Create monitoring script
    cat > /usr/local/bin/monitor-bizneskok.sh << 'EOF'
#!/bin/bash
PROJECT_DIR="/var/www/bizneskok"
LOG_FILE="/var/log/bizneskok-monitor.log"

# Check if containers are running
if ! docker-compose -f "$PROJECT_DIR/deployment/docker-compose.yml" ps | grep -q "Up"; then
    echo "$(date): Application containers are down. Restarting..." >> "$LOG_FILE"
    docker-compose -f "$PROJECT_DIR/deployment/docker-compose.yml" restart
fi

# Check disk space
DISK_USAGE=$(df / | tail -1 | awk '{print $5}' | sed 's/%//')
if [ "$DISK_USAGE" -gt 80 ]; then
    echo "$(date): High disk usage: $DISK_USAGE%" >> "$LOG_FILE"
fi

# Check memory usage
MEMORY_USAGE=$(free | grep Mem | awk '{printf "%.0f", $3/$2 * 100}')
if [ "$MEMORY_USAGE" -gt 80 ]; then
    echo "$(date): High memory usage: $MEMORY_USAGE%" >> "$LOG_FILE"
fi
EOF
    
    chmod +x /usr/local/bin/monitor-bizneskok.sh
    
    # Add to crontab for monitoring every 5 minutes
    (crontab -l 2>/dev/null; echo "*/5 * * * * /usr/local/bin/monitor-bizneskok.sh") | crontab -
    
    log_success "Monitoring configured"
}

# Main deployment function
main() {
    log_info "Starting BiznesKok deployment..."
    
    check_root
    check_requirements
    create_directories
    setup_firewall
    
    # Clone repository if not exists
    if [ ! -d "$PROJECT_DIR/.git" ]; then
        log_info "Cloning repository..."
        git clone https://github.com/yourusername/bizneskok-platform.git "$PROJECT_DIR"
    fi
    
    # Copy deployment files
    cp -r deployment/* "$PROJECT_DIR/deployment/"
    
    create_env_file
    install_ssl
    setup_ssl_renewal
    deploy_application
    create_backup_script
    monitor_application
    
    log_success "Deployment completed successfully!"
    log_info "Please update the configuration in $PROJECT_DIR/deployment/.env"
    log_info "Application should be accessible at https://$DOMAIN"
}

# Run main function
main "$@"