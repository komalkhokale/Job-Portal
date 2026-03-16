export default function Footer() {
    return (
      <footer className="bg-gradient-to-r from-[#f8f9fa] via-[#eef2f6] to-[#f8f9fa] text-gray-700 shadow-inner">
        <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Logo + Tagline */}
          <div className="flex flex-col items-center md:items-start">
            <h1 className="text-2xl font-bold text-blue-600">JobFinder</h1>
            <p className="text-sm text-gray-500">Connecting talent with opportunity</p>
          </div>
  
          {/* Navigation Links */}
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-blue-500 transition-colors">Home</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Jobs</a>
            <a href="#" className="hover:text-blue-500 transition-colors">About</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Contact</a>
          </div>
  
          {/* Social Links */}
          <div className="flex gap-4 text-lg">
            <a href="#" className="hover:text-blue-500 transition-colors">🐦</a>
            <a href="#" className="hover:text-blue-500 transition-colors">💼</a>
            <a href="#" className="hover:text-blue-500 transition-colors">📸</a>
          </div>
        </div>
  
        {/* Bottom Text */}
        <div className="border-t border-gray-200 text-center py-4 text-sm text-gray-500">
          © {new Date().getFullYear()} JobFinder. All rights reserved.
        </div>
      </footer>
    );
  }
  