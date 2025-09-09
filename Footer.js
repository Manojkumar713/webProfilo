import React from 'react';
import { Button } from './ui/button';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Heart } from 'lucide-react';

const Footer = ({ profile }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-2xl font-bold">
                Manoj<span className="text-blue-400">Kumar</span>
              </h3>
              <p className="text-slate-300 leading-relaxed max-w-md">
                {profile.summary}
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="sm" className="text-slate-300 hover:text-blue-400 hover:bg-slate-800">
                  <Github className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="sm" className="text-slate-300 hover:text-blue-400 hover:bg-slate-800">
                  <Linkedin className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="sm" className="text-slate-300 hover:text-blue-400 hover:bg-slate-800">
                  <Twitter className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Quick Links</h4>
              <nav className="flex flex-col space-y-2">
                <a href="#about" className="text-slate-300 hover:text-blue-400 transition-colors">
                  About
                </a>
                <a href="#skills" className="text-slate-300 hover:text-blue-400 transition-colors">
                  Skills
                </a>
                <a href="#projects" className="text-slate-300 hover:text-blue-400 transition-colors">
                  Projects
                </a>
                <a href="#education" className="text-slate-300 hover:text-blue-400 transition-colors">
                  Education
                </a>
                <a href="#contact" className="text-slate-300 hover:text-blue-400 transition-colors">
                  Contact
                </a>
              </nav>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-blue-400 flex-shrink-0" />
                  <span className="text-slate-300 text-sm">{profile.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-blue-400 flex-shrink-0" />
                  <span className="text-slate-300 text-sm">{profile.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-blue-400 flex-shrink-0" />
                  <span className="text-slate-300 text-sm">{profile.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-slate-800 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-slate-400 text-sm">
                © {currentYear} S Manoj Kumar. All rights reserved.
              </p>
              <p className="text-slate-400 text-sm flex items-center">
                Made with <Heart className="h-4 w-4 text-red-400 mx-1" /> using React & Tailwind CSS
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;