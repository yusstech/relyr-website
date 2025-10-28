'use client'

import { motion } from 'framer-motion'
import Button from '../Button'
import PhoneMockup from '../PhoneMockup'

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        backgroundColor: '#0A0A0A',
        backgroundImage: `
          radial-gradient(at 0% 0%, rgba(37, 99, 235, 0.05) 0px, transparent 50%),
          radial-gradient(at 100% 0%, rgba(37, 99, 235, 0.03) 0px, transparent 50%),
          radial-gradient(at 100% 100%, rgba(37, 99, 235, 0.05) 0px, transparent 50%),
          radial-gradient(at 0% 100%, rgba(37, 99, 235, 0.03) 0px, transparent 50%)
        `
      }}
    >
      <div className="max-w-content mx-auto px-6 lg:px-8 py-32 md:py-40 relative" style={{ zIndex: 10 }}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-hero font-bold text-white mb-6 text-balance">
              Car Buying in Nigeria Is Broken.
              <br />
              <span className="text-relyr-blue">We Fixed All of It.</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0 text-balance">
              Whether you're battling scammers online, figuring out financing, or just tired of wasting weekends—we've got you.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <Button variant="primary" size="lg" href="#browse">
                Browse Verified Cars →
              </Button>
              <Button variant="secondary" size="lg" href="#sellers" className="border-white text-white hover:bg-white hover:text-relyr-black">
                I'm Selling →
              </Button>
            </div>

            {/* Trust Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start text-sm text-gray-400"
            >
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-relyr-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Verified sellers
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-relyr-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Safe payments
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-relyr-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Fair financing
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-relyr-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Trade-ins welcome
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-12 pt-8 border-t border-gray-700"
            >
              <div className="flex flex-wrap gap-6 justify-center lg:justify-start text-sm">
                <div>
                  <div className="text-2xl font-bold text-white">2,847</div>
                  <div className="text-gray-400">cars sold this month</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white flex items-center gap-1">
                    4.8
                    <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <div className="text-gray-400">rating</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">98%</div>
                  <div className="text-gray-400">positive feedback</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <PhoneMockup
              imageSrc="/mockups/placeholder-hero.svg"
              alt="Relyr app browsing interface"
              className="w-full max-w-sm lg:max-w-md"
              tilt={true}
              float={true}
            />
          </motion.div>
        </div>
      </div>

      {/* Static Grid Lines Background */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        {/* Static grid pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(37, 99, 235, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(37, 99, 235, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Corner boxes */}
        <div className="absolute border-l-2 border-t-2 border-blue-500/40" style={{ top: '10%', left: '5%', width: '100px', height: '100px' }} />
        <div className="absolute border-r-2 border-t-2 border-blue-500/40" style={{ top: '10%', right: '5%', width: '100px', height: '100px' }} />
        <div className="absolute border-l-2 border-b-2 border-blue-500/40" style={{ bottom: '10%', left: '5%', width: '100px', height: '100px' }} />
        <div className="absolute border-r-2 border-b-2 border-blue-500/40" style={{ bottom: '10%', right: '5%', width: '100px', height: '100px' }} />
      </div>
    </section>
  )
}
