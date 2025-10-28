'use client'

import { motion } from 'framer-motion'
import Button from '../Button'

export default function PlatformDifferentiation() {
  const competitorProblems = [
    'Verifying the seller is real',
    'Checking documents are legit',
    'Finding a trusted mechanic',
    'Negotiating safely',
    'Paying securely',
    'Getting financing if needed',
    'Trading in your old car',
  ]

  const relyrSolutions = [
    { icon: '✓', text: 'Verify every seller (ID, phone, address)' },
    { icon: '✓', text: 'Check documents (FRSC integration)' },
    { icon: '✓', text: 'Book inspections (mechanic network)' },
    { icon: '✓', text: 'Schedule viewings (in-app calendar)' },
    { icon: '✓', text: 'Enable safe offers (structured negotiation)' },
    { icon: '✓', text: 'Protect payment (escrow holding)' },
    { icon: '✓', text: 'Provide financing (transparent terms)' },
    { icon: '✓', text: 'Handle trade-ins (same-day swap)' },
    { icon: '✓', text: 'Support after purchase (owner community)' },
  ]

  return (
    <section className="py-20 md:py-32 bg-gray-50">
      <div className="max-w-content mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-section font-bold text-relyr-black mb-4">
            Not Another Marketplace.
            <br />
            Not Another Loan App.
            <br />
            <span className="text-relyr-blue">The Complete Solution.</span>
          </h2>
        </motion.div>

        {/* Comparison Grid */}
        <div className="grid md:grid-cols-5 gap-8 items-start">
          {/* Left Side - What Others Do */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2"
          >
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 h-full">
              <h3 className="text-2xl font-bold text-relyr-gray mb-2">
                WHAT OTHERS DO:
              </h3>
              <div className="mb-6">
                <p className="text-lg text-relyr-charcoal">• List cars</p>
                <p className="text-lg text-relyr-charcoal">• That's it</p>
              </div>

              <p className="text-sm text-relyr-gray mb-4 font-semibold">
                You're on your own for:
              </p>

              <ul className="space-y-3">
                {competitorProblems.map((problem, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <svg
                      className="w-5 h-5 text-relyr-red flex-shrink-0 mt-0.5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-relyr-gray text-sm">{problem}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Divider */}
          <div className="hidden md:flex md:col-span-1 justify-center items-center">
            <div className="w-px h-full bg-gradient-to-b from-transparent via-gray-300 to-transparent" />
          </div>

          {/* Right Side - What Relyr Does */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-2"
          >
            <div className="bg-white border-2 border-relyr-blue rounded-2xl p-8 h-full shadow-lg">
              <h3 className="text-2xl font-bold text-relyr-blue mb-2">
                WHAT RELYR DOES:
              </h3>
              <p className="text-3xl font-bold text-relyr-black mb-8">
                Everything.
              </p>

              <ul className="space-y-4 mb-8">
                {relyrSolutions.map((solution, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <svg
                      className="w-6 h-6 text-relyr-green flex-shrink-0 mt-0.5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-relyr-charcoal font-medium">
                      {solution.text}
                    </span>
                  </motion.li>
                ))}
              </ul>

              <div className="p-6 bg-blue-50 rounded-xl">
                <p className="text-relyr-charcoal font-semibold mb-2">
                  From browsing to owning:
                </p>
                <p className="text-relyr-blue font-bold text-lg">
                  We handle the stress. You make the decision.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button variant="primary" size="lg" href="#how-it-works">
            See How It Works →
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
