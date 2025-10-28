'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: 'I don\'t have ₦3.5M',
      answer: 'You don\'t need it. ₦700k down + ₦140k monthly.',
      cta: 'Calculate what you can afford →',
      link: '#calculator',
    },
    {
      question: 'What if the seller is lying?',
      answer:
        'Every seller verified. Documents checked. Escrow protects payment. Get it certified for full guarantee.',
      cta: 'See verification process →',
      link: '#verification',
    },
    {
      question: 'I have bad credit',
      answer: 'We use salary, not credit score. Steady income = approval.',
      cta: 'Check eligibility →',
      link: '#eligibility',
    },
    {
      question: 'How long does approval take?',
      answer: '48 hours. Apply Monday, decision by Wednesday.',
      cta: 'Apply now →',
      link: '#apply',
    },
    {
      question: 'Do I need to sell my old car first?',
      answer: 'No. We buy your old car same day you buy your new one.',
      cta: 'Value my trade-in →',
      link: '#tradein',
    },
    {
      question: 'Is this available outside Lagos?',
      answer:
        'Yes. Lagos, Abuja, Port Harcourt, Ibadan, Kano, and expanding.',
      cta: 'See cars in your city →',
      link: '#cities',
    },
  ]

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-narrow mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-section font-bold text-black mb-4">
            Common Questions
          </h2>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="border-2 border-gray-200 rounded-xl overflow-hidden hover:border-blue-500 transition-colors duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-lg text-black pr-8">
                  {faq.question}
                </span>
                <svg
                  className={`w-6 h-6 text-blue-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 bg-gray-50">
                      <p className="text-gray-700 mb-3 leading-relaxed">
                        {faq.answer}
                      </p>
                      <a
                        href={faq.link}
                        className="inline-block text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors"
                      >
                        {faq.cta}
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
