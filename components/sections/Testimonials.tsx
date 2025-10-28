'use client'

import { motion } from 'framer-motion'

export default function Testimonials() {
  const testimonials = [
    {
      photo: '👩🏾‍💼',
      quote: '"I Was Spending ₦65k Monthly on Uber"',
      story:
        'Calculated my Uber spending for the year: ₦780k. That\'s when I knew I had to do something. Found Relyr, applied for financing. Now paying ₦130k monthly but saving ₦65k on Uber. Real cost? ₦65k for MY car. Same money I was wasting anyway, but in 28 months, I\'ll own it completely. Best decision I made at 29.',
      name: 'Chidinma O.',
      role: 'Account Manager, Lagos',
      details: 'Bought: 2021 Toyota Camry • Financed: ₦3.5M',
    },
    {
      photo: '👨🏾‍💻',
      quote: '"Had ₦3.8M. Just Hated The Stress"',
      story:
        'I make good money. Could pay cash. Just didn\'t want to waste weekends viewing fake listings. Used Relyr verified sellers only. Found 2019 Accord, got it certified—mechanic inspection, papers checked. Everything transparent. Escrow payment so I knew I was protected. Closed deal in 5 days. Worth every naira.',
      name: 'Tunde B.',
      role: 'Software Engineer, Lagos',
      details: 'Bought: 2019 Honda Accord • Paid cash: ₦3.5M',
    },
    {
      photo: '👩🏾‍⚕️',
      quote: '"Traded 2015 Corolla for 2019 Camry. Same Day."',
      story:
        'Wanted to upgrade for 2 years but couldn\'t sell my car. Listed online for 5 months—nothing serious. Found Relyr, got instant valuation (₦2.8M), they bought my Corolla same day, I paid the difference (₦700k), drove home in the Camry. No waiting. No gap period. Finally upgraded.',
      name: 'Amaka N.',
      role: 'Nurse, Abuja',
      details: 'Trade: 2015 Corolla → 2019 Camry',
    },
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
          <h2 className="text-section font-bold text-black mb-4">
            Different People. Same Result.
          </h2>
        </motion.div>

        {/* 3-Column Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              {/* Photo */}
              <div className="text-6xl mb-6 text-center">{testimonial.photo}</div>

              {/* Quote */}
              <h3 className="text-xl font-bold text-blue-600 mb-4 leading-tight">
                {testimonial.quote}
              </h3>

              {/* Story */}
              <p className="text-gray-700 leading-relaxed mb-6 text-sm">
                {testimonial.story}
              </p>

              {/* Attribution */}
              <div className="pt-6 border-t border-gray-200">
                <p className="font-semibold text-black text-sm">
                  — {testimonial.name}
                </p>
                <p className="text-gray-600 text-xs mt-1">{testimonial.role}</p>
                <p className="text-blue-600 text-xs font-medium mt-2">
                  {testimonial.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="#stories"
            className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
          >
            Read More Success Stories →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
