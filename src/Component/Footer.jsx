import React from 'react'

const Footer = () => {
  return (
    <div>
       {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                Hansol Simutech Solutions
              </div>
              <p className="text-gray-400 mb-4 max-w-md">
                Pune's leading simulation solutions provider, committed to delivering cutting-edge mechanical engineering solutions.
              </p>
              <div className="text-gray-400">
                <p>📍 Pune, Maharashtra, India</p>
                <p>📧 info@hansolsimutechsolutions.co.in</p>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">3D Modeling</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Simulation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Prototyping</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Talent Solutions</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Portfolio</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Hansol Simutech Solutions. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer
