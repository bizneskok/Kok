# BiznesKok Deployment Guide

This guide provides comprehensive instructions for deploying the BiznesKok platform to production.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Server Requirements](#server-requirements)
3. [Domain Configuration](#domain-configuration)
4. [Environment Setup](#environment-setup)
5. [Deployment Methods](#deployment-methods)
6. [SSL Certificate Setup](#ssl-certificate-setup)
7. [Monitoring & Maintenance](#monitoring--maintenance)
8. [Troubleshooting](#troubleshooting)

## Prerequisites

### Required Knowledge
- Basic Linux server administration
- Docker and Docker Compose
- Domain management
- SSL certificates

### Required Accounts
- Domain registrar access (for bizneskok.gt.tc)
- Cloud server provider (DigitalOcean, AWS, etc.)
- Email service (Gmail for SMTP)
- Cloudinary account (for image storage)
- Stripe account (for payments)
- Firebase project (for authentication)

## Server Requirements

### Minimum Specifications
- **OS**: Ubuntu 20.04 LTS or later
- **RAM**: 4GB
- **Storage**: 50GB SSD
- **CPU**: 2 cores
- **Network**: 1Gbps

### Recommended Specifications
- **OS**: Ubuntu 22.04 LTS
- **RAM**: 8GB
- **Storage**: 100GB SSD
- **CPU**: 4 cores
- **Network**: 1Gbps

### Required Ports
- 22 (SSH)
- 80 (HTTP)
- 443 (HTTPS)

## Domain Configuration

### DNS Records
Add the following DNS records for `bizneskok.gt.tc`:

```
Type: A
Name: @
Value: YOUR_SERVER_IP
TTL: 3600

Type: A  
Name: www
Value: YOUR_SERVER_IP
TTL: 3600

Type: MX
Name: @
Value: 10 aspmx.l.google.com
TTL: 3600
```

### Email Configuration
Set up email forwarding for `bizneskok@gmail.com`:
1. Go to Gmail settings
2. Click "Forwarding and POP/IMAP"
3. Add forwarding address
4. Verify the forwarding address

## Environment Setup

### 1. Server Preparation

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install required packages
sudo apt install -y curl wget git ufw

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Install Docker Compose
sudo apt install -y docker-compose-plugin

# Add user to docker group
sudo usermod -aG docker $USER
```

### 2. Clone Repository

```bash
git clone https://github.com/yourusername/bizneskok-platform.git
cd bizneskok-platform
```

### 3. Environment Variables

Copy the example environment file and update with your values:

```bash
cp deployment/.env.example deployment/.env
nano deployment/.env
```

Required environment variables:
- `MONGODB_ROOT_PASSWORD`: Strong password for MongoDB
- `JWT_SECRET`: Random 64-character string
- `JWT_REFRESH_SECRET`: Different random 64-character string
- `SMTP_PASS`: Gmail app-specific password
- `CLOUDINARY_*`: Cloudinary credentials
- `STRIPE_SECRET_KEY`: Stripe secret key

Generate secure random strings:
```bash
openssl rand -base64 64
```

## Deployment Methods

### Method 1: Automated Deployment (Recommended)

```bash
# Make deployment script executable
chmod +x deployment/deploy.sh

# Run deployment script
sudo ./deployment/deploy.sh
```

The script will:
1. Check system requirements
2. Setup firewall
3. Install SSL certificate
4. Deploy Docker containers
5. Setup monitoring
6. Configure backups

### Method 2: Manual Deployment

#### Step 1: Setup Firewall
```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow ssh
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
```

#### Step 2: Install SSL Certificate
```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Generate certificate
sudo certbot certonly --standalone -d bizneskok.gt.tc --email bizneskok@gmail.com --agree-tos --no-eff-email

# Copy certificates
cp /etc/letsencrypt/live/bizneskok.gt.tc/fullchain.pem deployment/ssl/
cp /etc/letsencrypt/live/bizneskok.gt.tc/privkey.pem deployment/ssl/
```

#### Step 3: Deploy with Docker Compose
```bash
cd deployment
docker-compose build
docker-compose up -d
```

#### Step 4: Verify Deployment
```bash
# Check container status
docker-compose ps

# Check logs
docker-compose logs -f

# Test health endpoint
curl https://bizneskok.gt.tc/health
```

## SSL Certificate Setup

### Automatic Renewal
The deployment script automatically sets up SSL certificate renewal. To manually renew:

```bash
sudo certbot renew --dry-run
```

### Manual Renewal Setup
```bash
# Create renewal script
sudo tee /usr/local/bin/renew-ssl.sh << 'EOF'
#!/bin/bash
docker-compose -f /var/www/bizneskok/deployment/docker-compose.yml stop nginx
certbot renew --quiet
docker-compose -f /var/www/bizneskok/deployment/docker-compose.yml start nginx
EOF

sudo chmod +x /usr/local/bin/renew-ssl.sh

# Add to crontab
echo "0 12 * * * /usr/local/bin/renew-ssl.sh" | sudo crontab -
```

## Monitoring & Maintenance

### Health Checks
The application includes several health check endpoints:
- `https://bizneskok.gt.tc/health` - Application health
- `https://bizneskok.gt.tc/api/health` - API health

### Log Monitoring
```bash
# View application logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend

# View nginx logs
tail -f deployment/nginx/logs/error.log
```

### Database Backup
```bash
# Manual backup
docker-compose exec mongodb mongodump --out /backup/dump_$(date +%Y%m%d)

# Restore from backup
docker-compose exec mongodb mongorestore /backup/dump_20231201
```

### Performance Monitoring
Install monitoring tools:
```bash
# Install Node Exporter for system metrics
wget https://github.com/prometheus/node_exporter/releases/download/v1.7.0/node_exporter-1.7.0.linux-amd64.tar.gz
tar xvfz node_exporter-1.7.0.linux-amd64.tar.gz
cp node_exporter-1.7.0.linux-amd64/node_exporter /usr/local/bin/

# Create systemd service
sudo tee /etc/systemd/system/node_exporter.service << 'EOF'
[Unit]
Description=Node Exporter
After=network.target

[Service]
User=node_exporter
Group=node_exporter
Type=simple
ExecStart=/usr/local/bin/node_exporter

[Install]
WantedBy=multi-user.target
EOF

sudo systemctl daemon-reload
sudo systemctl enable node_exporter
sudo systemctl start node_exporter
```

## Troubleshooting

### Common Issues

#### 1. Containers won't start
```bash
# Check Docker status
sudo systemctl status docker

# Check container logs
docker-compose logs

# Restart containers
docker-compose down
docker-compose up -d
```

#### 2. SSL certificate issues
```bash
# Check certificate validity
openssl x509 -in deployment/ssl/fullchain.pem -text -noout

# Renew certificate manually
sudo certbot renew --force-renewal
```

#### 3. Database connection issues
```bash
# Check MongoDB container
docker-compose exec mongodb mongosh --eval "db.adminCommand('ping')"

# Check connection string
docker-compose config | grep MONGODB_URI
```

#### 4. Application not loading
```bash
# Check nginx configuration
nginx -t

# Check nginx logs
tail -f deployment/nginx/logs/error.log

# Restart nginx
docker-compose restart nginx
```

#### 5. Memory issues
```bash
# Check memory usage
free -h

# Check container resource usage
docker stats

# Increase container memory limits
# Edit docker-compose.yml and add:
# deploy:
#   resources:
#     limits:
#       memory: 2G
```

### Performance Optimization

#### 1. Database Optimization
```bash
# Add indexes
docker-compose exec mongodb mongosh
use bizneskok
db.users.createIndex({ email: 1 })
db.projects.createIndex({ status: 1, createdAt: -1 })
db.projects.createIndex({ location: "text", title: "text" })
```

#### 2. CDN Setup
For better performance, set up a CDN:
1. Cloudflare (recommended)
2. AWS CloudFront
3. Google Cloud CDN

#### 3. Caching
```bash
# Configure Redis for caching
docker-compose exec redis redis-cli
CONFIG SET maxmemory 256mb
CONFIG SET maxmemory-policy allkeys-lru
```

### Security Hardening

#### 1. Update packages regularly
```bash
sudo apt update && sudo apt upgrade -y
docker-compose pull
docker-compose up -d
```

#### 2. Monitor logs
```bash
# Check for suspicious activity
grep -i "error\|warning\|failed" deployment/nginx/logs/access.log

# Monitor authentication attempts
grep -i "login\|auth" deployment/nginx/logs/access.log
```

#### 3. Backup verification
```bash
# Test backup restoration
docker-compose exec mongodb mongorestore --drop /backup/dump_test
```

### Support

For deployment issues:
1. Check application logs: `docker-compose logs`
2. Check system logs: `journalctl -f`
3. Contact support: bizneskok@gmail.com

### Emergency Procedures

#### Complete Rebuild
```bash
# Backup data
docker-compose exec mongodb mongodump --out /backup/emergency_$(date +%Y%m%d)

# Stop all containers
docker-compose down

# Remove volumes (careful!)
docker-compose down -v

# Rebuild and start
docker-compose build --no-cache
docker-compose up -d
```

#### Database Recovery
```bash
# Stop application
docker-compose stop backend frontend

# Restore from backup
docker-compose exec mongodb mongorestore --drop /backup/latest_dump

# Restart application
docker-compose start backend frontend
```

## Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Nginx Documentation](https://nginx.org/en/docs/)
- [Let's Encrypt Documentation](https://letsencrypt.org/docs/)
- [DigitalOcean Tutorials](https://www.digitalocean.com/community/tutorials)