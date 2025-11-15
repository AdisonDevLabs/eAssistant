import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar'; // Import Navbar
import Footer from '../components/Footer'; // Import Footer

// This component wraps our page content
// We can add a Navbar or Footer here later
const MainLayout = () => {
  return (
    // Set a flex column layout to push the footer down
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />
      
      {/* Set 'flex-grow' to make the main content fill the space */}
      <main className="container mx-auto flex-grow p-4">
        <Outlet />
      </main>
      
      <Footer />
    </div>
  );
};

export default MainLayout;