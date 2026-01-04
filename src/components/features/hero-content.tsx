"use client"

import { motion, Variants } from "framer-motion"
import { SearchForm } from "@/components/features/search-form"

// Animation variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  }
}

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

export function HeroContent() {
  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto space-y-8"
    >
      <motion.h1 
        variants={fadeInUp}
        className="text-5xl md:text-7xl font-bold tracking-tight drop-shadow-lg leading-tight"
      >
        Find your next <br className="hidden md:block" /> 
        <motion.span 
          className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-200 to-amber-400 inline-block"
          animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          style={{ backgroundSize: "200% auto" }}
        >
          adventure
        </motion.span>
      </motion.h1>
      
      <motion.p 
        variants={fadeInUp}
        className="text-lg md:text-xl text-white/90 drop-shadow-md max-w-2xl mx-auto font-medium"
      >
        Discover premium stays and unique experiences across the globe.
      </motion.p>

      <motion.div variants={fadeInUp} className="pt-4">
        <SearchForm />
      </motion.div>
    </motion.div>
  )
}
