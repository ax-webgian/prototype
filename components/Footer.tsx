import React from 'react';
import { Phone, Mail, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-100 pt-16 pb-8 border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold text-orange-500 mb-4">Ohmyhome</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Chmyhome is a high-fidelity website uatooirrts oocbne Maden rorbor t mng. We provide excellent service for all your housing needs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4 uppercase text-sm tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-orange-500">Buy</a></li>
              <li><a href="#" className="hover:text-orange-500">Sell</a></li>
              <li><a href="#" className="hover:text-orange-500">Services</a></li>
              <li><a href="#" className="hover:text-orange-500">Finance & Loans</a></li>
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4 uppercase text-sm tracking-wider">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-orange-500">Blog</a></li>
              <li><a href="#" className="hover:text-orange-500">About Us</a></li>
              <li><a href="#" className="hover:text-orange-500">Careers</a></li>
              <li><a href="#" className="hover:text-orange-500">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
             <h4 className="font-bold text-gray-900 mb-4 uppercase text-sm tracking-wider">Contact</h4>
             <ul className="space-y-3 text-sm text-gray-600">
               <li className="flex items-center">
                 <Phone className="w-4 h-4 mr-2 text-orange-500" />
                 <span>(300) 260 3533</span>
               </li>
               <li className="flex items-center">
                 <Mail className="w-4 h-4 mr-2 text-orange-500" />
                 <span>email@ohmyhome.com</span>
               </li>
               <li className="flex items-center">
                 <Globe className="w-4 h-4 mr-2 text-orange-500" />
                 <span>ohmyhome.com</span>
               </li>
             </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>Copyright Ohmyhome. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
             <a href="#" className="hover:text-gray-900">Privacy Policy</a>
             <a href="#" className="hover:text-gray-900">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;