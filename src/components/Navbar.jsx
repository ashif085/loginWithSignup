import React from 'react';
import { LogOut, Bell, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
       
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('user');

        
        navigate('/');
    };

    return (
        <header className="bg-slate-950 border-gray-200 h-16 px-6 flex items-center justify-between sticky top-0 z-10">
            <div className="flex items-center gap-4 ml-auto">
          
                <button className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-gray-100 rounded-full transition-colors relative">
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                <div className="h-6 w-px bg-gray-200"></div>

                
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-slate-950 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-sm">
                        A
                    </div>
                    <div className="hidden sm:block">
                        <h4 className="text-sm font-semibold text-white leading-tight">
                            ashif
                        </h4>
                        <p className="text-xs text-indigo-200">Admin</p>
                    </div>
                </div>

               
                <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1.5 px-4 py-2 bg-rose-600/20 hover:bg-rose-600 active:bg-rose-700 text-rose-400 hover:text-white border border-rose-500/30 text-xs font-medium rounded-xl transition-all cursor-pointer"
                >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Logout</span>
                </button>
            </div>
        </header>
    );
};

export default Navbar;
