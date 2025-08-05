import React from 'react';
import { Heart, Code } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-gray-300">Made with</span>
            <Heart className="text-red-500 fill-current" size={16} />
            <span className="text-gray-300">and</span>
            <Code className="text-blue-400" size={16} />
            <span className="text-gray-300">by Abhishek Anand</span>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-sm text-gray-400">
            <p>&copy; 2025 Abhishek Anand. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span>•</span>
              <p>Full-Stack Developer</p>
              <span>•</span>
              <p>Problem Solver</p>
              <span>•</span>
              <p>Tech Enthusiast</p>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-800">
            <p className="text-gray-400 text-sm">
              "Code is like humor. When you have to explain it, it's bad." - Cory House
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;