import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="bg-[#0f172a] text-gray-300 pt-20 pb-10 px-6">
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-16">
        {/* Brand Info */}
        <div className="col-span-1 md:col-span-1">
          <Image src="/assets/footer-logo.png" alt="Logo" className="mb-6 brightness-200" width={140} height={40} />
          <p className="text-sm leading-relaxed mb-6 opacity-70">The ultimate destination for book lovers. Quality reads, fast delivery, and a community that cares.</p>
          <div className="flex gap-4">
            <FaFacebook className="size-5 hover:text-yellow-400 cursor-pointer transition-colors" />
            <FaTwitter className="size-5 hover:text-yellow-400 cursor-pointer transition-colors" />
            <FaInstagram className="size-5 hover:text-yellow-400 cursor-pointer transition-colors" />
            <FaLinkedin className="size-5 hover:text-yellow-400 cursor-pointer transition-colors" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li>
              <a href="#" className="hover:text-yellow-400 transition-colors">
                Latest Releases
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-400 transition-colors">
                Best Sellers
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-400 transition-colors">
                Authors Portal
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-400 transition-colors">
                Gift Cards
              </a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-white font-bold mb-6 text-lg">Support</h4>
          <ul className="space-y-4 text-sm">
            <li>
              <a href="#" className="hover:text-yellow-400 transition-colors">
                Help Center
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-400 transition-colors">
                Shipping Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-400 transition-colors">
                Returns & Refunds
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-400 transition-colors">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-bold mb-6 text-lg">Stay Updated</h4>
          <p className="text-sm mb-6 opacity-70">Get weekly book recommendations and exclusive offers.</p>
          <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
            <input type="email" placeholder="Email address" className="bg-transparent border-none focus:ring-0 text-sm px-3 flex-1" />
            <button className="bg-yellow-400 text-gray-900 font-bold px-4 py-2 rounded-lg text-sm hover:bg-yellow-500 transition-all">Join</button>
          </div>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto mt-8 flex flex-col md:flex-row justify-between items-center text-xs opacity-50 gap-4">
        <p>© 2026 BookStore. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
