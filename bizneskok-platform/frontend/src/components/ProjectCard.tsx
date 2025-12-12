'use client'

import { motion } from 'framer-motion'
import { Heart, Eye, MapPin, TrendingUp } from 'lucide-react'
import { useState } from 'react'

interface Project {
  id: string
  title: string
  category: string
  investment: string
  equity: string
  location: string
  image: string
  isPremium: boolean
  likes: number
  views: number
}

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [likes, setLikes] = useState(project.likes)

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsLiked(!isLiked)
    setLikes(isLiked ? likes - 1 : likes + 1)
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="card-luxury overflow-hidden cursor-pointer"
      onClick={() => console.log('Navigate to project:', project.id)}
    >
      {/* Premium badge */}
      {project.isPremium && (
        <div className="absolute top-4 left-4 premium-badge z-10">
          Premium
        </div>
      )}

      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/70 to-transparent" />
        
        {/* Category tag */}
        <div className="absolute bottom-4 left-4">
          <span className="px-3 py-1 bg-luxury-gold text-luxury-black text-sm font-medium rounded-full">
            {project.category}
          </span>
        </div>

        {/* Like button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleLike}
          className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${
            isLiked ? 'bg-red-500 text-white' : 'bg-luxury-black/50 text-luxury-white hover:bg-luxury-gold'
          }`}
        >
          <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
        </motion.button>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-luxury-white mb-2">
          {project.title}
        </h3>

        <div className="flex items-center text-text-secondary text-sm mb-4">
          <MapPin className="h-4 w-4 mr-1" />
          <span>{project.location}</span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <div className="text-xs text-text-muted mb-1">Investment</div>
            <div className="text-lg font-bold text-gradient">{project.investment}</div>
          </div>
          <div>
            <div className="text-xs text-text-muted mb-1">Equity</div>
            <div className="text-lg font-bold text-luxury-white">{project.equity}</div>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-text-secondary">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <Heart className="h-4 w-4 mr-1" />
              {likes}
            </span>
            <span className="flex items-center">
              <Eye className="h-4 w-4 mr-1" />
              {project.views}
            </span>
          </div>
          <div className="flex items-center">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span>Trending</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}