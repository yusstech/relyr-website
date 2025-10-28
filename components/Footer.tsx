export default function Footer() {
  const footerLinks = {
    buying: [
      { label: 'Browse Cars', href: '#browse' },
      { label: 'Financing Calculator', href: '#calculator' },
      { label: 'Trade-In Valuation', href: '#tradein' },
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Certified Cars', href: '#certified' },
      { label: 'Trust & Safety', href: '#trust' },
      { label: 'Success Stories', href: '#stories' },
    ],
    selling: [
      { label: 'List Your Car', href: '#list' },
      { label: 'Business Dealers', href: '#dealers' },
      { label: 'Verification', href: '#verification' },
      { label: 'Pricing Your Car', href: '#pricing' },
      { label: 'Seller Resources', href: '#seller-resources' },
    ],
    company: [
      { label: 'About Us', href: '#about' },
      { label: 'How Relyr Works', href: '#how-it-works' },
      { label: 'Careers', href: '#careers' },
      { label: 'Press', href: '#press' },
      { label: 'Blog', href: '#blog' },
      { label: 'Contact Us', href: '#contact' },
    ],
  }

  return (
    <footer className="bg-black text-white">
      <div className="max-w-content mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Column 1: Relyr */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-2xl font-bold mb-3">RELYR</h3>
            <p className="text-sm text-gray-400 mb-4">Car Ownership, Enabled</p>
            <p className="text-xs text-gray-500 leading-relaxed">
              Making car ownership achievable and stress-free for every Nigerian.
            </p>
          </div>

          {/* Column 2: Buying */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wide mb-4">
              Buying
            </h4>
            <ul className="space-y-2">
              {footerLinks.buying.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Selling */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wide mb-4">
              Selling
            </h4>
            <ul className="space-y-2">
              {footerLinks.selling.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Company */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wide mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Connect */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wide mb-4">
              Connect
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <span>📍</span>
                <span>Lagos • Abuja • Port Harcourt</span>
              </li>
              <li className="flex items-start gap-2">
                <span>📧</span>
                <a
                  href="mailto:hello@relyr.ng"
                  className="hover:text-white transition-colors"
                >
                  hello@relyr.ng
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span>📞</span>
                <span>0800-RELYR-01</span>
              </li>
              <li className="flex items-start gap-2">
                <span>💬</span>
                <a
                  href="https://wa.me/2348012345678"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: +234 801 234 5678
                </a>
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                Twitter
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2024 Relyr Technologies Limited. All rights reserved. RC 123456789</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#cookies" className="hover:text-white transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
