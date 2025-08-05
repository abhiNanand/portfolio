import React from 'react';
import { ExternalLink, Github, Code, Database, Globe } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Website',
      description: 'Full-featured online store with JWT authentication, cart management, and seamless user experience. Firebase handles 500+ user registrations with lazy loading improving performance by 45%.',
      tech: ['React.js', 'Redux', 'Firebase', 'SCSS', 'JWT'],
      features: [
        'User authentication & authorization',
        'Shopping cart & wishlist functionality',
        'Payment gateway integration',
        'Product search & filtering',
        'Admin dashboard for inventory management'
      ],
      liveUrl: 'https://abhi-ecommerce-app.netlify.app/',
      githubUrl: 'https://github.com/abhiNanand/Ecommerce',
      icon: Globe,
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      title: 'OLX Clone Marketplace',
      description: 'Full-stack marketplace application for ad posting, editing, and image uploads. Features protected routes using JWT authentication and deployed using modern cloud services.',
      tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT'],
      features: [
        'User registration & profile management',
        'Ad posting with image uploads',
        'Category-based product filtering',
        'Real-time chat system',
        'Location-based search functionality'
      ],
      liveUrl: 'https://abhi-olx-app.netlify.app/',
      githubUrl: 'https://github.com/abhiNanand/OLX_Project',
      icon: Database,
      gradient: 'from-green-500 to-teal-600'
    },
    {
      title: 'Real-Time Weather & Flight Tracker',
      description: 'Interactive application displaying real-time weather, earthquake, and flight data using multiple APIs. Features advanced mapping with clustering and performance optimizations.',
      tech: ['React', 'TypeScript', 'Leaflet.js', 'APIs'],
      features: [
        'Real-time weather data visualization',
        'Live flight tracking on interactive maps',
        'Earthquake monitoring system',
        'Performance optimization with clustering',
        'Responsive design for all devices'
      ],
      liveUrl: 'https://interactive-map-with-flight.netlify.app',
      githubUrl: 'https://github.com/abhiNanand/Real-Time-Weather-Flight-Tracking',
      icon: Code,
      gradient: 'from-orange-500 to-red-600'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Featured <span className="text-blue-600">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore my portfolio of full-stack applications showcasing modern web development practices, 
            innovative solutions, and attention to detail.
          </p>
        </div>
        
        <div className="space-y-12">
          {projects.map((project, index) => (
            <div key={index} className={`bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className={`lg:flex ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${project.gradient} rounded-xl flex items-center justify-center`}>
                      <project.icon className="text-white" size={28} />
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-gray-800">{project.title}</h3>
                  </div>
                  
                  <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-800 mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-2 text-gray-600">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((tech, techIndex) => (
                      <span key={techIndex} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 font-medium"
                    >
                      <ExternalLink size={20} />
                      Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition-all duration-300 transform hover:scale-105 font-medium"
                    >
                      <Github size={20} />
                      Source Code
                    </a>
                  </div>
                </div>
                
                <div className="lg:w-1/2 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-8 lg:p-12">
                  <div className={`w-full max-w-md h-64 bg-gradient-to-br ${project.gradient} rounded-2xl shadow-2xl flex items-center justify-center transform hover:scale-105 transition-transform duration-300`}>
                    <div className="text-white text-center">
                      <project.icon size={64} className="mx-auto mb-4 opacity-80" />
                      <p className="text-xl font-semibold opacity-90">{project.title}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;