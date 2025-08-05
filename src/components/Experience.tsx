import React from 'react';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';

const Experience = () => {
  const achievements = [
    'Developed 15+ reusable UI components in React.js',
    'Integrated 8+ REST APIs, reducing response time by 30%',
    'Used Redux to manage global state and fix state bugs',
    'Refactored legacy code to improve performance by 35%',
  ];

  const coursework = [
    'Data Structures and Algorithms',
    'Object-Oriented Programming',
    'Operating Systems',
    'Database Management Systems',
    'Computer Networks',
    'Web Development',
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Experience & <span className="text-blue-600">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
              <Briefcase className="text-blue-600" size={28} />
              Professional Experience
            </h3>
            
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Briefcase className="text-white" size={20} />
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Associate Software Developer Intern</h4>
                  <p className="text-lg font-semibold text-blue-600 mb-2">ChicMic Studios, Mohali</p>
                  <div className="flex items-center gap-4 text-gray-600 mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar size={16} />
                      Jan 2025 – Present
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={16} />
                      Mohali, India
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <ChevronRight className="text-blue-600 flex-shrink-0 mt-1" size={16} />
                    <p className="text-gray-700">{achievement}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Coursework & Achievements */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
              <Calendar className="text-blue-600" size={28} />
              Academic Achievements
            </h3>
            
            <div className="space-y-6">
              {/* Achievements */}
              <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                <h4 className="text-lg font-bold text-gray-800 mb-4">Key Achievements</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <ChevronRight className="text-green-600 flex-shrink-0 mt-1" size={16} />
                    <p className="text-gray-700">Solved <strong>400+ DSA problems</strong> on GeeksforGeeks</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <ChevronRight className="text-green-600 flex-shrink-0 mt-1" size={16} />
                    <p className="text-gray-700">Ranked in <strong>Top 20 coders at LPU</strong></p>
                  </div>
                  <div className="flex items-start gap-3">
                    <ChevronRight className="text-green-600 flex-shrink-0 mt-1" size={16} />
                    <p className="text-gray-700">Certified in <strong>C/C++ programming</strong> from Internshala</p>
                  </div>
                </div>
              </div>
              
              {/* Coursework */}
              <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                <h4 className="text-lg font-bold text-gray-800 mb-4">Relevant Coursework</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {coursework.map((course, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <p className="text-gray-700 text-sm">{course}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;