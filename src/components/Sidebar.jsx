import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, UserPlus, UserRoundSearch, Settings, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

function Sidebar({ isOpen, setIsOpen }) {
  const [usersOpen, setUsersOpen] = useState(false);

  const menuItem = 'flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white transition';
  const activeItem = 'flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-600 text-white';

  return (
    <aside className={`fixed left-0 top-0 z-50 h-screen bg-slate-950 text-white shadow-2xl transition-all duration-300 flex flex-col ${isOpen ? 'w-72' : 'w-20'}`}>
      
      {/* Top Logo & Collapse Button */}
      <div className="flex h-20 items-center justify-between border-b border-slate-800 px-4">
        {isOpen && <span className="font-bold text-lg truncate">admin</span>}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white mx-auto"
        >
          {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="p-3 flex-1 overflow-y-auto">
        <ul className="space-y-2">
          
          {/* Dashboard */}
          <li>
            <NavLink to="/dashboard" className={({isActive}) => isActive ? activeItem : menuItem}>
              <LayoutDashboard size={20} className="    min-width: 20px;
" />
              {isOpen && <span>Dashboard</span>}
            </NavLink>
          </li>
          
          {/* Users Dropdown */}
          <li>
            <button onClick={() => setUsersOpen(!usersOpen)} className={`${menuItem} w-full justify-between`}>
              <div className="flex items-center gap-3">
                <Users size={20} className="    min-width: 20px;
" />
                {isOpen && <span>Users</span>}
              </div>
              {isOpen && <ChevronDown size={18} className={`transition-transform ${usersOpen ? 'rotate-180' : ''}`} />}
            </button>
            
            {isOpen && usersOpen && (
              <ul className="mt-2 space-y-1 border-l border-slate-700 ml-6 pl-3">
                <li>
                  <NavLink to="/users/getuser" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 hover:text-white">
                    <UserRoundSearch size={16} /> Get Users
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/users/createuser" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 hover:text-white">
                    <UserPlus size={16} /> Create User
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
          
          {/* Settings */}
          <li>
            <NavLink to="/settings" className={({isActive}) => isActive ? activeItem : menuItem}>
              <Settings size={20} className="    min-width: 20px;
" />
              {isOpen && <span>Settings</span>}
            </NavLink>
          </li>

        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;