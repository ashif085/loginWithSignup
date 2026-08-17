import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './Sidebar'; // Apne Sidebar file ka sahi path dein
import { Menu } from 'lucide-react';

function App() {
  
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="flex min-h-screen bg-slate-900">
        
       
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        
        <div className="flex-1 flex flex-col md:pl-72">
          
         
          <header className="flex items-center h-20 px-6 border-b border-slate-800 bg-slate-950 text-white sticky top-0 z-30">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="rounded-lg bg-slate-800 p-2 text-white mr-4 md:hidden hover:bg-slate-700 transition"
            >
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-semibold">Admin Dashboard</h1>
          </header>

          
          <main className="p-6 text-white flex-1 bg-slate-900">
            <Routes>
              <Route path="/dashboard" element={<div>Dashboard Page Content</div>} />
              <Route path="/users/getuser" element={<div>Get Users Page</div>} />
              <Route path="/users/createuser" element={<div>Create User Page</div>} />
              <Route path="/settings" element={<div>Settings Page</div>} />
            </Routes>
          </main>

        </div>
      </div>
    </Router>
  );
}

export default App;