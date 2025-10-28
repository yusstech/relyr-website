'use client'

import { motion } from 'framer-motion'
import Button from '../Button'

const paths = [
  {
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
    title: '"I Have The Money,\nNot The Time"',
    description: 'You can pay cash. You just hate wasting weekends viewing scams online. You need verified sellers, safe payment, and a process that actually works.',
    benefits: [
      'Every seller verified (ID, phone, address)',
      'Escrow payment (money protected)',
      'Schedule viewings (no more "I\'ll call back")',
      'Close in 7 days (not 3 months)',
    ],
    cta: 'Browse Verified Cars',
    href: '#browse',
    color: 'blue',
    accentColor: 'from-relyr-blue/5 to-relyr-blue/10',
  },
  {
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
      />
    ),
    title: '"I Don\'t Trust\nThese Sellers"',
    description: 'You\'ve been burned before. Fake papers. Hidden damage. Disappeared sellers. You need every car verified before you even consider it.',
    benefits: [
      'Every seller ID checked',
      'Documents verified with FRSC',
      'Escrow payment (get refund if misled)',
      'Certified cars available (mechanic + papers)',
    ],
    cta: 'See Certified Cars',
    href: '#certified',
    color: 'purple',
    accentColor: 'from-relyr-purple/5 to-relyr-purple/10',
  },
  {
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
      />
    ),
    title: '"I Need to Sell\nMine First"',
    description: 'You want to upgrade from your 2015 Corolla to a 2019 Camry. But you\'re stuck waiting to sell your current car first. Weeks turn into months. Dream cars get sold.',
    benefits: [
      'Sell & buy same day',
      'Instant valuation (fair market price)',
      'No waiting period',
      'Upgrade today, not "someday"',
    ],
    cta: 'Value My Car',
    href: '#tradein',
    color: 'green',
    accentColor: 'from-relyr-green/5 to-relyr-green/10',
  },
]

const colorVariants = {
  blue: {
    border: 'hover:border-relyr-blue',
    bg: 'group-hover:bg-relyr-blue',
    shadow: 'group-hover:shadow-relyr-blue/20',
  },
  purple: {
    border: 'hover:border-relyr-purple',
    bg: 'group-hover:bg-relyr-purple',
    shadow: 'group-hover:shadow-relyr-purple/20',
  },
  green: {
    border: 'hover:border-relyr-green',
    bg: 'group-hover:bg-relyr-green',
    shadow: 'group-hover:shadow-relyr-green/20',
  },
}

export default function ThreePathsSection() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-gray-50/50 to-white">
      <div className="max-w-content mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block mb-4 px-4 py-2 bg-relyr-blue/10 text-relyr-blue text-sm font-semibold rounded-full"
          >
            Find Your Path
          </motion.div>
          <h2 className="text-section font-bold text-relyr-black mb-6">
            What's Your Story?
          </h2>
          <p className="text-body text-relyr-gray max-w-narrow mx-auto">
            Pick the path that fits where you are right now.
          </p>
        </motion.div>

        {/* Three Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-8">
          {paths.map((path, index) => {
            const colors = colorVariants[path.color as keyof typeof colorVariants]

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                  ease: [0.22, 1, 0.36, 1]
                }}
                whileHover={{ y: -12, transition: { duration: 0.3 } }}
                className="group h-full"
              >
                <div className={`relative h-full bg-white border-2 border-gray-200 ${colors.border} rounded-3xl p-8 transition-all duration-300 hover:shadow-2xl ${colors.shadow} overflow-hidden`}>
                  {/* Gradient Background on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${path.accentColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />

                  {/* Icon with Animation */}
                  <motion.div
                    className="mb-6"
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                  >
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${path.accentColor} flex items-center justify-center`}>
                      <svg
                        className={`w-9 h-9 text-relyr-${path.color}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                      >
                        {path.icon}
                      </svg>
                    </div>
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-bold text-relyr-black mb-4 whitespace-pre-line leading-tight">
                    {path.title}
                  </h3>

                  {/* Description */}
                  <p className="text-relyr-gray mb-6 leading-relaxed text-body-sm min-h-[120px]">
                    {path.description}
                  </p>

                  {/* Benefits */}
                  <ul className="space-y-3 mb-8">
                    {path.benefits.map((benefit, idx) => (
                      <motion.li
                        key={idx}
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + idx * 0.05 }}
                      >
                        <div className="w-6 h-6 rounded-full bg-relyr-green/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg
                            className="w-4 h-4 text-relyr-green"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <span className="text-relyr-charcoal text-sm leading-relaxed">
                          {benefit}
                        </span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Button
                    variant="ghost"
                    size="md"
                    href={path.href}
                    className={`w-full border-2 border-gray-200 text-relyr-black ${colors.bg} group-hover:text-white group-hover:border-transparent font-semibold transition-all duration-300`}
                  >
                    <span className="flex items-center justify-center gap-2">
                      {path.cta}
                      <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </Button>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Full Width Financing Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -12, transition: { duration: 0.3 } }}
          className="group"
        >
          <div className="relative bg-gradient-to-br from-relyr-blue via-relyr-blue to-relyr-blue-dark text-white rounded-3xl p-10 md:p-14 transition-all duration-300 hover:shadow-2xl overflow-hidden">
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.2),transparent_50%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
            </div>

            <div className="relative grid md:grid-cols-2 gap-10 md:gap-12 items-center">
              {/* Left Content */}
              <div>
                <motion.div
                  className="mb-6"
                  whileHover={{ scale: 1.1, rotate: -10 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
                    <svg
                      className="w-9 h-9 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z"
                      />
                    </svg>
                  </div>
                </motion.div>
                <h3 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                  "I Can't Afford ₦3.5M Upfront"
                </h3>
                <p className="text-blue-50 text-lg mb-8 leading-relaxed">
                  You earn ₦180-400k monthly. Steady income. Just don't have ₦3.5M cash sitting around. (Who does?) You need transparent financing that treats you with respect.
                </p>

                <Button
                  variant="secondary"
                  size="lg"
                  href="#calculator"
                  className="bg-white text-relyr-blue hover:bg-blue-50 border-0 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 font-semibold"
                >
                  <span className="flex items-center gap-2">
                    Calculate What I Can Afford
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </Button>
              </div>

              {/* Right Content - Benefits */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <ul className="space-y-5">
                  {[
                    'Simple terms (₦4.2M total, not tricks)',
                    'Fast approval (48 hours, not weeks)',
                    'Salary-based (not credit score)',
                    'Own immediately (drive while paying)',
                  ].map((benefit, idx) => (
                    <motion.li
                      key={idx}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + idx * 0.1 }}
                    >
                      <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg
                          className="w-4 h-4 text-relyr-blue"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <span className="text-white text-base leading-relaxed font-medium">
                        {benefit}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
