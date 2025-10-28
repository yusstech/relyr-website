'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Button from '../Button'

export default function FinancingCalculator() {
  const [salary, setSalary] = useState(250000)
  const [showCalculation, setShowCalculation] = useState(false)

  // Calculate affordability (simplified formula)
  const calculateAffordability = (monthlySalary: number) => {
    const monthlyPayment = monthlySalary * 0.35 // 35% of salary
    const totalMonths = 30
    const downPayment = 700000
    const totalFinanced = monthlyPayment * totalMonths
    const carPrice = totalFinanced + downPayment - (totalFinanced * 0.15) // Subtract markup to get base price
    return Math.round(carPrice / 100000) * 100000 // Round to nearest 100k
  }

  const carPrice = calculateAffordability(salary)
  const monthlyPayment = Math.round((salary * 0.35) / 1000) * 1000
  const totalCost = monthlyPayment * 30 + 700000
  const uberSpending = 60000
  const realCost = monthlyPayment - uberSpending

  return (
    <section id="calculator" className="py-20 md:py-32 bg-gradient-to-br from-relyr-blue to-relyr-blue-dark text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="max-w-content mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-section font-bold mb-4">
            You're Not Broke.
            <br />
            You Just Need A Smarter Way.
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            You earn ₦{(salary / 1000).toFixed(0)}k-400k monthly. That's enough.
            You just needed someone to show you the math.
          </p>
        </motion.div>

        {/* Calculator Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="glass bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/20">
            <h3 className="text-2xl md:text-3xl font-bold text-center mb-8">
              See What You Can Afford
            </h3>

            {/* Salary Input */}
            <div className="mb-8">
              <label className="block text-lg font-semibold mb-4">
                Your Monthly Salary
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold">
                  ₦
                </span>
                <input
                  type="text"
                  value={salary.toLocaleString()}
                  onChange={(e) => {
                    const value = e.target.value.replace(/,/g, '')
                    const number = parseInt(value) || 0
                    setSalary(Math.min(Math.max(number, 150000), 600000))
                    setShowCalculation(true)
                  }}
                  className="w-full pl-12 pr-4 py-4 text-2xl font-bold bg-white/20 border-2 border-white/30 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white/60 transition-all"
                />
              </div>

              {/* Slider */}
              <input
                type="range"
                min="150000"
                max="600000"
                step="10000"
                value={salary}
                onChange={(e) => {
                  setSalary(parseInt(e.target.value))
                  setShowCalculation(true)
                }}
                className="w-full mt-6 h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
                style={{
                  background: `linear-gradient(to right, white 0%, white ${((salary - 150000) / (600000 - 150000)) * 100}%, rgba(255,255,255,0.2) ${((salary - 150000) / (600000 - 150000)) * 100}%, rgba(255,255,255,0.2) 100%)`,
                }}
              />
              <div className="flex justify-between text-sm text-blue-100 mt-2">
                <span>₦150k</span>
                <span>₦600k</span>
              </div>
            </div>

            {/* Calculation Arrow */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: showCalculation ? 1 : 0 }}
              className="text-center my-8"
            >
              <svg className="w-8 h-8 mx-auto text-white animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </motion.div>

            {/* Result Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: showCalculation ? 1 : 0.5, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-8 mb-8 border border-white/30"
            >
              <p className="text-center text-lg mb-2">You Can Afford</p>
              <motion.div
                key={carPrice}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center text-5xl md:text-6xl font-bold mb-6"
              >
                ₦{(carPrice / 1000000).toFixed(1)}M car
              </motion.div>

              <div className="space-y-4 text-center">
                <div>
                  <p className="text-lg font-semibold">Monthly Payment</p>
                  <p className="text-3xl font-bold">
                    ₦{monthlyPayment.toLocaleString()} × 30 months
                  </p>
                  <p className="text-blue-100 text-sm mt-1">
                    Total: ₦{totalCost.toLocaleString()}
                  </p>
                </div>

                <div className="border-t border-white/30 pt-4">
                  <p className="text-sm text-blue-100 mb-2">Currently spending on Uber?</p>
                  <p className="text-lg">₦{uberSpending.toLocaleString()}/month</p>
                </div>

                <div className="bg-white/10 rounded-xl p-4">
                  <p className="text-sm text-blue-100 mb-1">Your Real Cost</p>
                  <p className="text-2xl font-bold">
                    ₦{monthlyPayment.toLocaleString()} - ₦{uberSpending.toLocaleString()} = ₦{realCost.toLocaleString()} monthly
                  </p>
                </div>

                <div className="pt-4">
                  <p className="text-sm text-blue-100">
                    After 30 months: <span className="font-semibold text-white">Own a ₦{(carPrice / 1000000).toFixed(1)}M car</span>
                  </p>
                  <p className="text-sm text-blue-100">
                    Keep riding Uber: <span className="font-semibold text-white">Own nothing</span>
                  </p>
                </div>
              </div>
            </motion.div>

            {/* CTA */}
            <Button
              variant="secondary"
              size="lg"
              href="#browse"
              className="w-full border-white text-white hover:bg-white hover:text-relyr-blue"
            >
              Browse Cars in This Range →
            </Button>
          </div>
        </motion.div>

        {/* How It Works */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid md:grid-cols-3 gap-8 mt-16 max-w-5xl mx-auto"
        >
          {[
            {
              icon: '💳',
              title: 'No Interest Tricks',
              description: 'Car costs ₦3.5M, you pay ₦4.2M total. Our markup: ₦700k. Upfront. No hidden fees. Compare to banks at ₦4.6M with "interest".',
            },
            {
              icon: '⚡',
              title: '48-Hour Decision',
              description: 'Apply in 5 minutes. Decision in 48 hours. Based on your salary, not credit score. Requirements: Steady income, Valid ID, 3 months payslips.',
            },
            {
              icon: '🚗',
              title: 'Drive While Paying',
              description: 'The car is yours from day one. Not the bank\'s. Not ours. Yours. After 30 months, it\'s fully paid off.',
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="text-center"
            >
              <div className="text-5xl mb-4">{item.icon}</div>
              <h4 className="text-xl font-bold mb-2">{item.title}</h4>
              <p className="text-blue-100 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: white;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }

        .slider::-moz-range-thumb {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: white;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </section>
  )
}
