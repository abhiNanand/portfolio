import React from 'react';
import { User, GraduationCap, Award, Code } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Code, label: 'Projects Completed', value: '15+' },
    { icon: Award, label: 'DSA Problems Solved', value: '400+' },
    { icon: GraduationCap, label: 'Years of Study', value: '4' },
    { icon: User, label: 'Internship Experience', value: '1' },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            About <span className="text-blue-600">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              I'm Abhishek Anand, a passionate B.Tech Computer Science student at Lovely Professional University 
              with a strong foundation in full-stack web development. My journey in technology has been driven 
              by curiosity and a desire to create meaningful digital experiences.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              With expertise in the MERN stack, I've successfully completed multiple real-world projects and 
              gained valuable industry experience through my internship at ChicMic Studios, Mohali. I believe 
              in writing clean, efficient code and following best practices to deliver high-quality solutions.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              My problem-solving skills are reflected in my achievement of solving 400+ Data Structures and 
              Algorithms problems, ranking in the top 20 coders at LPU. I'm always eager to learn new 
              technologies and take on challenging projects that push my boundaries.
            </p>
            
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Education</h3>
              <div className="space-y-2">
                <p className="text-lg font-medium text-gray-800">B.Tech in Computer Science Engineering</p>
                <p className="text-gray-600">Lovely Professional University (LPU), Jalandhar</p>
                <p className="text-gray-600">2021 – 2025 | CGPA: 7.9</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="text-white" size={24} />
                </div>
                <p className="text-3xl font-bold text-gray-800 mb-2">{stat.value}</p>
                <p className="text-gray-600 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;