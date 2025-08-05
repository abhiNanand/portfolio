import React from 'react';
import { Code, Database, Globe, Cpu, GitBranch, Wrench } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: Globe,
      gradient: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'React.js', level: 90 },
        { name: 'JavaScript (ES6+)', level: 88 },
        { name: 'TypeScript', level: 85 },
        { name: 'HTML/CSS', level: 92 },
      ]
    },
    {
      title: 'Backend Development',
      icon: Database,
      gradient: 'from-green-500 to-emerald-500',
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'Express.js', level: 88 },
        { name: 'RESTful APIs', level: 90 },
        { name: 'JWT Authentication', level: 85 },
      ]
    },
    {
      title: 'Databases',
      icon: Cpu,
      gradient: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'MongoDB', level: 88 },
        { name: 'Firebase', level: 85 },
        { name: 'MySQL', level: 80 },
        { name: 'Database Design', level: 82 },
      ]
    },
    {
      title: 'Programming & DSA',
      icon: Code,
      gradient: 'from-orange-500 to-red-500',
      skills: [
        { name: 'C/C++', level: 90 },
        { name: 'Data Structures', level: 88 },
        { name: 'Algorithms', level: 85 },
        { name: 'Problem Solving', level: 92 },
      ]
    },
    {
      title: 'Tools & Platforms',
      icon: Wrench,
      gradient: 'from-indigo-500 to-purple-500',
      skills: [
        { name: 'Git & GitHub', level: 88 },
        { name: 'VS Code', level: 90 },
        { name: 'Postman', level: 85 },
        { name: 'Vercel/Netlify', level: 82 },
      ]
    },
    {
      title: 'State Management',
      icon: GitBranch,
      gradient: 'from-teal-500 to-cyan-500',
      skills: [
        { name: 'Redux', level: 85 },
        { name: 'Context API', level: 88 },
        { name: 'State Design', level: 80 },
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Technical <span className="text-blue-600">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive overview of my technical expertise across full-stack development, 
            databases, and problem-solving capabilities.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 group">
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-14 h-14 bg-gradient-to-br ${category.gradient} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-800">{category.title}</h3>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium">{skill.name}</span>
                      <span className="text-gray-500 text-sm">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`bg-gradient-to-r ${category.gradient} h-2 rounded-full transition-all duration-1000 ease-out`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* Additional Highlights */}
        <div className="mt-16">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Professional Highlights</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Code className="text-white" size={28} />
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Problem Solving</h4>
                <p className="text-gray-600">400+ DSA problems solved with optimal solutions and time complexity analysis</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="text-white" size={28} />
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Full-Stack Development</h4>
                <p className="text-gray-600">End-to-end application development with modern frameworks and best practices</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Database className="text-white" size={28} />
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Performance Optimization</h4>
                <p className="text-gray-600">Improved application performance by 35% through code refactoring and optimization</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;