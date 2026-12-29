import React from 'react';
import Link from 'next/link';
import { SERVICE_NAV } from '@/libs/publicPages.mjs';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-sky-400 bg-clip-text text-transparent">SleepySquid Drones</h3>
            <p className="text-gray-400 mb-2">
              Drone photography and aerial video in Washington, DC, Maryland, and Virginia.
            </p>
            <p className="text-gray-400 mb-2">Based in Clinton, MD</p>
            <p className="text-gray-400 mb-2">
              <a href="tel:+12407762568" className="hover:text-white transition-colors">(240) 776-2568</a>
            </p>
            <p className="text-gray-400 mb-2">Monday to Friday 9am-6pm, Saturday 10am-4pm, Sunday closed.</p>
            <p className="text-gray-400 mb-4">
              FAA Part 107 Certified &amp; Insured. The business is insured (liability).
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/#services" className="text-gray-400 hover:text-white transition-colors">Services</Link>
              </li>
              <li>
                <Link href="/#portfolio" className="text-gray-400 hover:text-white transition-colors">Portfolio</Link>
              </li>
              <li>
                <Link href="/#pricing" className="text-gray-400 hover:text-white transition-colors">Pricing</Link>
              </li>
              <li>
                <Link href="/#contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/areas/clinton-md" className="text-gray-400 hover:text-white transition-colors">Clinton, MD</Link>
              </li>
              <li>
                <Link href="/areas/prince-georges-county-md" className="text-gray-400 hover:text-white transition-colors">Prince George&apos;s County</Link>
              </li>
              <li>
                <Link href="/areas/southern-maryland" className="text-gray-400 hover:text-white transition-colors">Southern Maryland</Link>
              </li>
              <li>
                <a href="https://sleepysquid.com" className="text-gray-400 hover:text-white transition-colors">SleepySquid</a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2">
              {SERVICE_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-gray-400 hover:text-white transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>© 2026 SleepySquid</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 