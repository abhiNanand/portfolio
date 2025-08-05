import React from 'react';
import { ChevronDown, Mail, Phone, Linkedin, Github, ExternalLink } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100 rounded-full opacity-50"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-100 rounded-full opacity-50"></div>
      </div>
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-2xl">
              AA
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-4">
              Abhishek <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Anand</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-gray-600 mb-6 font-light">
              Full-Stack Developer & Problem Solver
            </h2>
          </div>
          
          <p className="text-xl text-gray-700 mb-8 leading-relaxed max-w-3xl mx-auto">
            B.Tech Computer Science student passionate about creating innovative web solutions. 
            Experienced in MERN stack development with a proven track record of building 
            scalable applications and solving complex problems.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a
              href="mailto:abhishekanand7091@gmail.com"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <Mail size={20} />
              Get In Touch
            </a>
            <a
              href="tel:+917091400186"
              className="inline-flex items-center gap-2 bg-white text-blue-600 border-2 border-blue-600 px-6 py-3 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <Phone size={20} />
              +91-7091400186
            </a>
          </div>
          
          <div className="flex justify-center gap-6 mb-12">
            <a
              href="https://www.linkedin.com/in/abhi7091/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-600 transition-colors duration-300 transform hover:scale-110"
            >
              <Linkedin size={32} />
            </a>
            <a
              href="https://github.com/abhiNanand"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gray-800 transition-colors duration-300 transform hover:scale-110"
            >
              <Github size={32} />
            </a>
            <a
              href="https://www.geeksforgeeks.org/user/abhishek12107/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-green-600 transition-colors duration-300 transform hover:scale-110"
            >
              <ExternalLink size={32} />
            </a>
          </div>
        </div>
        
        <div className="text-center">
          <ChevronDown className="animate-bounce text-gray-400 mx-auto" size={32} />
        </div>
      </div>
    </section>
  );
};

export default Hero;