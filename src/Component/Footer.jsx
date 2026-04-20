import React from 'react';
import { Link } from 'react-router';
import { 
  GraduationCap, 


 
  Mail, 
  Heart,

  Globe,
  Clock,
  CheckCircle,
  Users,
  BookOpen
} from 'lucide-react';
import { LiaLinkedin } from 'react-icons/lia';
import { BsInstagram, BsTwitter } from 'react-icons/bs';
import { GiThunderBlade } from 'react-icons/gi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-800 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-white/20 rounded-xl p-2">
                <GraduationCap className="w-6 h-6 text-yellow-300" />
              </div>
              <span className="text-xl font-bold">ClassTask<span className="text-yellow-300">Hub</span></span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Empowering education through seamless assignment management. 
              Create, submit, and review tasks effortlessly.
            </p>
            <div className="flex gap-3">
              <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-lg transition-all duration-200">
                <GiThunderBlade className="w-4 h-4" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-lg transition-all duration-200">
                <BsTwitter className="w-4 h-4" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-lg transition-all duration-200">
                <LiaLinkedin className="w-4 h-4" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-lg transition-all duration-200">
                <BsInstagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-yellow-300" />
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/tasks" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block">
                  All Tasks
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-yellow-300" />
              For Users
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/teacher-guide" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block">
                  Teacher Guide
                </Link>
              </li>
              <li>
                <Link to="/student-guide" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block">
                  Student Guide
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/support" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block">
                  Support
                </Link>
              </li>
              <li>
                <Link to="/community" className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block">
                  Community
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Globe className="w-5 h-5 text-yellow-300" />
              Contact Info
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gray-300 text-sm">
                <Mail className="w-4 h-4 mt-0.5 text-yellow-300" />
                <span>support@classtaskhub.com</span>
              </li>
              <li className="flex items-start gap-2 text-gray-300 text-sm">
                <Clock className="w-4 h-4 mt-0.5 text-yellow-300" />
                <span>Mon - Fri: 9:00 AM - 6:00 PM</span>
              </li>
              <li className="flex items-start gap-2 text-gray-300 text-sm">
                <CheckCircle className="w-4 h-4 mt-0.5 text-yellow-300" />
                <span>24/7 Online Support</span>
              </li>
            </ul>
            <div className="mt-4 p-3 bg-white/10 rounded-lg">
              <p className="text-xs text-gray-300 mb-2">Subscribe to our newsletter</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="flex-1 px-3 py-1.5 text-sm rounded-lg bg-white/20 border border-white/30 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-300"
                />
                <button className="bg-yellow-400 text-purple-900 px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-yellow-300 transition-all duration-200">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 mt-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-300 text-sm text-center md:text-left">
              © {currentYear} ClassTaskHub. All rights reserved. Made with{' '}
              <Heart className="w-4 h-4 inline-block text-red-400 animate-pulse" />{' '}
              for better education
            </p>
            <div className="flex gap-6 text-sm">
              <Link to="/terms" className="text-gray-300 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link to="/privacy" className="text-gray-300 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/cookies" className="text-gray-300 hover:text-white transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;