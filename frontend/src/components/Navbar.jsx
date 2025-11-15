import React from 'react';
import { ShieldCheck } from 'lucide-react'; // We already have lucide!

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-md">
      <div className="container mx-auto flex items-center justify-between p-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-8 w-8 text-blue-600" />
          <span className="text-2xl font-bold text-gray-800">
            Huduma Msaidizi
          </span>
        </div>
        <span className="text-sm text-gray-500">
          Your Simple Guide to Government Services
        </span>
      </div>
    </nav>
  );
};

export default Navbar;