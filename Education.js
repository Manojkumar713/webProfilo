import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const Education = ({ education }) => {
  return (
    <section id="education" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 bg-blue-50 text-blue-700 border-blue-200">
              Education
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
              Academic <span className="text-blue-600">Journey</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              My educational background in Computer Science and Engineering, providing a strong 
              foundation for technical innovation and problem-solving.
            </p>
          </div>

          {/* Education Timeline */}
          <div className="space-y-8">
            {education.map((item, index) => (
              <Card key={index} className="border-slate-200 hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-6">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <GraduationCap className="h-8 w-8 text-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-4">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                        <div>
                          <h3 className="text-2xl font-bold text-slate-800 mb-2">
                            {item.degree}
                          </h3>
                          <p className="text-lg text-slate-600 mb-2">
                            {item.institution}
                          </p>
                          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                            {item.type}
                          </Badge>
                        </div>
                        
                        <div className="mt-4 lg:mt-0 flex items-center space-x-4 text-slate-500">
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4" />
                            <span className="text-sm font-medium">{item.duration}</span>
                          </div>
                        </div>
                      </div>

                      {/* Timeline Connector */}
                      {index < education.length - 1 && (
                        <div className="flex items-center space-x-4 pt-6">
                          <div className="w-px h-8 bg-gradient-to-b from-slate-300 to-transparent ml-8"></div>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 text-center">
            <Card className="border-slate-200 bg-gradient-to-br from-blue-50 to-indigo-50">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-slate-800 mb-4">
                  Continuous Learning
                </h3>
                <p className="text-slate-600 leading-relaxed max-w-2xl mx-auto">
                  Beyond formal education, I continuously update my skills through online courses, 
                  documentation, and hands-on projects. I believe in lifelong learning and staying 
                  current with the latest technologies and best practices in software development.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;