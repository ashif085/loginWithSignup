import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashbord';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import GetUser from './pages/users/GetUser';
import CreateUser from './pages/users/CreateUser';
import Home from './pages/Home';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';


const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-slate-900 text-white">
      
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      
      <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarOpen ? 'md:ml-72' : 'md:ml-20'}`}>
        
        <header className="sticky top-0 z-30 flex items-center justify-between h-20 px-6 bg-slate-950 border-b border-slate-800">
          <div className="text-sm text-slate-400"> <span className="text-white font-semibold"></span></div>
          <div className="flex items-center gap-4">
            <Navbar />
          </div>
        </header>

      
        <main className="flex-1 p-6 bg-slate-100 text-slate-900 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />

        <Route element={<DashboardLayout />}>
          <Route path="/home" element={<ProtectedRoute><Home /> </ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/users/getuser" element={<ProtectedRoute><GetUser /></ProtectedRoute>} />
          <Route path="/users/createuser" element={<ProtectedRoute><CreateUser /></ProtectedRoute>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;