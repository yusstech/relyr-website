'use client'

import { motion } from 'framer-motion'

export default function TrustSignals() {
  const signals = [
    {
      iconPath: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
      title: 'Verified Sellers',
      description: "Every seller's identity confirmed. Real ID, real phone, real address. No anonymous accounts.",
      stat: '2,847',
      statLabel: 'verified sellers',
      color: 'blue',
    },
    {
      iconPath: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z',
      title: 'Certified Cars',
      description: 'Optional full certification: FRSC papers verified, Mechanic inspection, Condition report, Money-back guarantee',
      stat: '156',
      statLabel: 'certified this month',
      color: 'purple',
    },
    {
      iconPath: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
      title: 'Escrow Payment',
      description: 'Money held securely. Released only after you confirm car delivery. Both sides protected.',
      stat: '₦890M',
      statLabel: 'in safe transactions',
      color: 'green',
    },
    {
      iconPath: 'M13 10V3L4 14h7v7l9-11h-7z',
      title: 'Real Support',
      description: 'Live support team. Average response: 12 minutes. Real people, real help. Available 9am-8pm daily',
      stat: '4.8★',
      statLabel: 'support rating',
      color: 'amber',
    },
  ]

  const colorVariants = {
    blue: {
      bg: 'bg-relyr-blue/5',
      bgHover: 'group-hover:bg-relyr-blue/10',
      icon: 'text-relyr-blue',
      stat: 'text-relyr-blue',
      border: 'group-hover:border-relyr-blue/20',
    },
    purple: {
      bg: 'bg-relyr-purple/5',
      bgHover: 'group-hover:bg-relyr-purple/10',
      icon: 'text-relyr-purple',
      stat: 'text-relyr-purple',
      border: 'group-hover:border-relyr-purple/20',
    },
    green: {
      bg: 'bg-relyr-green/5',
      bgHover: 'group-hover:bg-relyr-green/10',
      icon: 'text-relyr-green',
      stat: 'text-relyr-green',
      border: 'group-hover:border-relyr-green/20',
    },
    amber: {
      bg: 'bg-relyr-amber/5',
      bgHover: 'group-hover:bg-relyr-amber/10',
      icon: 'text-relyr-amber',
      stat: 'text-relyr-amber',
      border: 'group-hover:border-relyr-amber/20',
    },
  }

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50/50">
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
            Built on Trust
          </motion.div>
          <h2 className="text-section font-bold text-relyr-black mb-6">
            Every Transaction Protected
          </h2>
          <p className="text-body text-relyr-gray max-w-narrow mx-auto">
            We've built multiple layers of protection so you can buy and sell with complete confidence
          </p>
        </motion.div>

        {/* 4-Column Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
          {signals.map((signal, index) => {
            const colors = colorVariants[signal.color as keyof typeof colorVariants]

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1]
                }}
                whileHover={{ y: -8 }}
                className="group relative bg-white rounded-2xl p-8 border border-gray-200 hover:border-transparent hover:shadow-2xl transition-all duration-300"
              >
                {/* Gradient Border on Hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-${signal.color}-100/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />

                <div className="flex flex-col items-center text-center">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                    className="mb-6"
                  >
                    <div className={`w-20 h-20 rounded-2xl ${colors.bg} ${colors.bgHover} flex items-center justify-center transition-all duration-300`}>
                      <svg
                        className={`w-10 h-10 ${colors.icon} transition-transform duration-300 group-hover:scale-110`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d={signal.iconPath}
                        />
                      </svg>
                    </div>
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-relyr-black mb-3">
                    {signal.title}
                  </h3>

                  {/* Description */}
                  <p className="text-body-sm text-relyr-gray leading-relaxed mb-6 min-h-[96px]">
                    {signal.description}
                  </p>

                  {/* Stats */}
                  <div className="pt-6 border-t border-gray-200 w-full group-hover:border-gray-300 transition-colors duration-300">
                    <div className={`text-4xl font-bold ${colors.stat} mb-2`}>
                      {signal.stat}
                    </div>
                    <div className="text-xs text-relyr-gray uppercase tracking-wider font-medium">
                      {signal.statLabel}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 text-body-sm">
              {[
                { value: '250+', label: 'sold this month' },
                { value: '4.8★', label: 'average rating' },
                { value: '98%', label: 'positive reviews' },
                { value: '10 days', label: 'avg sale time' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-2 h-2 rounded-full bg-relyr-blue group-hover:scale-150 transition-transform duration-300" />
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-relyr-black">{stat.value}</span>
                    <span className="text-relyr-gray">{stat.label}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
