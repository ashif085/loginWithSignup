import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Create() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();

   
    if (!name.trim() || !email.trim()) {
      alert('Please enter name and email');
      return;
    }

   
    const existingUsers = JSON.parse(
      localStorage.getItem('users')
    ) || [];

   
    const nextId =
      existingUsers.length > 0
        ? existingUsers[existingUsers.length - 1].id + 1
        : 1;

    const newUser = {
      id: nextId,
      name: name.trim(),
      email: email.trim(),
    };


    const updatedUsers = [...existingUsers, newUser];

    
    localStorage.setItem(
      'users',
      JSON.stringify(updatedUsers)
    );

    
    navigate('/users/getuser');
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-indigo-950 px-4 py-10">

      <div className="flex min-h-[80vh] items-center justify-center">

        <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-md">

          <h2 className="mb-6 text-3xl font-bold text-white">
            Add New User
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Name
              </label>

              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
              />
            </div>

        
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-200"
              >
                Email
              </label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            
            <button
              type="submit"
              className="w-full rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              Add User
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default Create;