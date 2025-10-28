'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface PhoneMockupProps {
  imageSrc: string
  alt: string
  className?: string
  tilt?: boolean
  float?: boolean
  delay?: number
}

export default function PhoneMockup({
  imageSrc,
  alt,
  className = '',
  tilt = true,
  float = true,
  delay = 0
}: PhoneMockupProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay }}
      className={`relative ${className}`}
    >
      <motion.div
        animate={float ? { y: [0, -20, 0] } : {}}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className={`relative ${tilt ? 'transform rotate-y-12' : ''}`}
        style={{
          transform: tilt ? 'perspective(1200px) rotateY(-15deg) rotateX(5deg)' : 'none',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Phone shadow */}
        <div
          className="absolute inset-0 blur-3xl opacity-30 bg-relyr-blue/40"
          style={{
            transform: 'translateZ(-20px) scale(0.9)',
          }}
        />

        {/* Phone mockup */}
        <div className="relative bg-black rounded-[3rem] p-2 shadow-2xl">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-white">
            <Image
              src={imageSrc}
              alt={alt}
              width={375}
              height={812}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
