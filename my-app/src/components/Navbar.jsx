import React from 'react';
import { Link, useLocation } from 'react-router-dom';
// import { FaMoon, FaSun } from 'react-icons/fa';

export default function Navbar({ darkMode, toggleTheme }) {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-md px-6 lg:px-12 py-4 flex items-center justify-between overflow-hidden">
      
      {/* 🌌 شبكة الخطوط العمودية والأفقية التي تقطع النص */}
      <div className="absolute inset-0 pointer-events-none flex justify-between px-12 opacity-15">
        <div className="w-[1px] h-full bg-purple-500/30"></div>
        <div className="w-[1px] h-full bg-purple-500/30"></div>
        <div className="w-[1px] h-full bg-purple-500/30"></div>
        <div className="w-[1px] h-full bg-purple-500/30"></div>
        <div className="w-[1px] h-full bg-purple-500/30"></div>
      </div>

      {/* الخط الأفقي الوسطي */}
      <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[1px] bg-purple-500/20 pointer-events-none z-0"></div>

      {/* 🚀 Logo Image: NE */}
      <Link to="/" className="relative z-10 flex items-center group">
      <img 
  src="/p.png" 
  alt="NE Logo" 
  className="h-16 sm:h-20 w-auto object-contain mix-blend-screen transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_0_12px_rgba(168,85,247,0.8)]"
/>
      </Link>

      {/* 🔗 Nav Links */}
      <div className="relative z-10 flex items-center gap-6">
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`group transition-all duration-300 relative py-1 ${
                  isActive
                    ? 'text-purple-400 font-semibold drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]'
                    : 'text-gray-300 hover:text-purple-300'
                }`}
              >
                {item.name}

                {/* ➖ الخط اللي تحت اللينك (Underline) */}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] rounded-full transition-all duration-300 bg-gradient-to-r from-purple-500 to-pink-500 ${
                    isActive
                      ? 'w-full shadow-[0_0_8px_rgba(168,85,247,1)]'
                      : 'w-0 group-hover:w-full opacity-70'
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* 🌙 Dark Mode Toggle */}
        {/* <button 
          onClick={toggleTheme}
          className="p-2 rounded-full border border-purple-500/30 bg-black/30 text-purple-300 hover:text-white hover:border-purple-400 transition-all duration-300 shadow-[0_0_10px_rgba(168,85,247,0.2)]"
          aria-label="Toggle Theme"
        >
          {darkMode ? <FaSun className="text-amber-400 text-sm" /> : <FaMoon className="text-sm" />}
        </button> */}
      </div>

    </nav>
  );
}