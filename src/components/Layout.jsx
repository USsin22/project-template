import React from 'react';
import { Link } from 'react-router-dom';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Wireframe */}
      <aside className="w-64 bg-slate-800 text-white flex flex-col hidden md:flex">
        <div className="p-4 text-2xl font-bold border-b border-slate-700">App Logo</div>
        <nav className="flex-1 p-4 space-y-2">
          <Link to="/" className="block py-2 px-4 rounded hover:bg-slate-700 transition">Dashboard</Link>
          <div className="block py-2 px-4 rounded hover:bg-slate-700 transition opacity-50 cursor-not-allowed">Employees (WIP)</div>
          <div className="block py-2 px-4 rounded hover:bg-slate-700 transition opacity-50 cursor-not-allowed">Settings (WIP)</div>
        </nav>
        <div className="p-4 border-t border-slate-700">
          <div className="text-sm text-slate-400">v1.0.0</div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header Wireframe */}
        <header className="h-16 bg-white shadow-sm flex items-center justify-between px-6">
          <h1 className="text-xl font-semibold text-gray-800">Page Title</h1>
          <div className="flex items-center space-x-4">
             <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
             <span className="text-gray-600">User Profile</span>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
