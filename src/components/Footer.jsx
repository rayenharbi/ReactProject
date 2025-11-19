import React from "react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-6 md:flex md:justify-between">
        
        {/* About Section */}
        <div className="mb-6 md:mb-0">
          <h2 className="text-xl font-bold text-white mb-2">Final Project Manager</h2>
          <p className="text-gray-400 max-w-xs">
            Manage your final year projects efficiently. Track subjects, assign tasks, and stay updated with deadlines.
          </p>
        </div>

        {/* Quick Links */}
        <div className="mb-6 md:mb-0">
          <h3 className="text-lg font-semibold text-white mb-2">Quick Links</h3>
          <ul>
            <li>
              <a href="/" className="hover:text-white transition-colors">Home</a>
            </li>
            <li>
              <a href="/subjects" className="hover:text-white transition-colors">Subjects</a>
            </li>
            <li>
              <a href="/about" className="hover:text-white transition-colors">About</a>
            </li>
            <li>
              <a href="/contact" className="hover:text-white transition-colors">Contact</a>
            </li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-2">Contact</h3>
          <p>Email: support@fpmanager.com</p>
          <p>Phone: +216 123 456 789</p>
          <div className="flex mt-2 space-x-4">
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>

      </div>

      <div className="text-center text-gray-500 mt-8 border-t border-gray-700 pt-4">
        &copy; {new Date().getFullYear()} Final Project Manager. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
