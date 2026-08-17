import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function GetUser() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const storedUsers = localStorage.getItem("users");

    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    }
  }, []);

  const role = localStorage.getItem("role");
  const isAdmin = role === "admin";

  const handleDelete = (id) => {
    if (!isAdmin) {
      alert("Only Admin can delete users!");
      return;
    }

    const updatedUsers = users.filter((user) => user.id !== id);

    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-indigo-950 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white">
              Users
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Manage your users easily
            </p>
          </div>

          {isAdmin && (
            <Link
              to="/users/createuser"
              className="inline-flex w-fit items-center rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white shadow-lg transition hover:bg-indigo-500 hover:-translate-y-0.5"
            >
              Create +
            </Link>
          )}
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900/70 shadow-2xl backdrop-blur-md">
          {users.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-slate-400">
                No users found.
                {isAdmin && (
                  <>
                    {" "}
                    <Link
                      to="/users/createuser"
                      className="text-indigo-400 hover:text-indigo-300"
                    >
                      Create one
                    </Link>
                  </>
                )}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="bg-slate-800/80 text-xs uppercase tracking-wider text-slate-300">
                  <tr>
                    <th className="px-6 py-4">ID</th>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Email</th>
                    <th className="px-6 py-4 text-center">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-700/60">
                  {users.map((user) => (
                    <tr
                      key={user.id}
                      className="transition hover:bg-slate-800/60"
                    >
                      <td className="px-6 py-4 font-medium text-white">
                        {user.id}
                      </td>

                      <td className="px-6 py-4 font-semibold text-slate-100">
                        {user.name}
                      </td>

                      <td className="px-6 py-4 text-slate-400">
                        {user.email}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-3">
                          <Link
                            to={`/users/edituser/${user.id}`}
                            className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white transition hover:bg-blue-500 hover:-translate-y-0.5"
                          >
                            Edit
                          </Link>

                          {isAdmin && (
                            <button
                              onClick={() => handleDelete(user.id)}
                              className="rounded-lg bg-red-600 px-5 py-2 font-medium text-white transition hover:bg-red-500 hover:-translate-y-0.5"
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}