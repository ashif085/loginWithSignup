import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Signup() {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'user',
    })

    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [error, setError] = useState('')

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))

        setError('')
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')

        const name = formData.name.trim()
        const email = formData.email.trim().toLowerCase()
        const password = formData.password
        const confirmPassword = formData.confirmPassword
        const role = formData.role

        if (!name || !email || !password || !confirmPassword) {
            setError('Please fill all fields.')
            return
        }

        if (password !== confirmPassword) {
            setError('Password and Confirm Password do not match.')
            return
        }

        const existingUsers =
            JSON.parse(localStorage.getItem('users')) || []

        const userExists = existingUsers.some(
            (user) => user.email.toLowerCase() === email
        )

        if (userExists) {
            setError('Email already registered.')
            return
        }

        const newUser = {
            id: Date.now(),
            name,
            email,
            password,
            role,
        }

        const updatedUsers = [...existingUsers, newUser]

        localStorage.setItem(
            'users',
            JSON.stringify(updatedUsers)
        )

        alert('Account created successfully!')

        setFormData({
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
            role: 'user',
        })

        navigate('/')
    }

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-8">

            <div className="w-full max-w-md">

                <div className="mb-8 text-center">

                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600">
                        <span className="text-2xl font-bold text-white">
                            A
                        </span>
                    </div>

                    <h1 className="text-3xl font-bold text-white">
                        Create Account
                    </h1>

                    <p className="mt-2 text-sm text-slate-400">
                        Create your account and get started
                    </p>

                </div>

                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl sm:p-8">

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >

                        <div>

                            <label
                                htmlFor="name"
                                className="mb-2 block text-sm font-medium text-slate-300"
                            >
                                Full Name
                            </label>

                            <input
                                id="name"
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                required
                                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                            />

                        </div>

                        <div>

                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-medium text-slate-300"
                            >
                                Email Address
                            </label>

                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="abc@example.com"
                                required
                                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                            />

                        </div>

                        <div>

                            <label
                                htmlFor="role"
                                className="mb-2 block text-sm font-medium text-slate-300"
                            >
                                Register As
                            </label>

                            <select
                                id="role"
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                            >
                                <option value="user">
                                    User
                                </option>

                                <option value="admin">
                                    Admin
                                </option>
                            </select>

                        </div>

                        <div>

                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-medium text-slate-300"
                            >
                                Password
                            </label>

                            <div className="relative">

                                <input
                                    id="password"
                                    type={
                                        showPassword
                                            ? 'text'
                                            : 'password'
                                    }
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter password"
                                    required
                                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 pr-16 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(
                                            !showPassword
                                        )
                                    }
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-indigo-400 hover:text-indigo-300"
                                >
                                    {showPassword
                                        ? 'Hide'
                                        : 'Show'}
                                </button>

                            </div>

                        </div>

                        <div>

                            <label
                                htmlFor="confirmPassword"
                                className="mb-2 block text-sm font-medium text-slate-300"
                            >
                                Confirm Password
                            </label>

                            <div className="relative">

                                <input
                                    id="confirmPassword"
                                    type={
                                        showConfirmPassword
                                            ? 'text'
                                            : 'password'
                                    }
                                    name="confirmPassword"
                                    value={
                                        formData.confirmPassword
                                    }
                                    onChange={handleChange}
                                    placeholder="Confirm password"
                                    required
                                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 pr-16 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            !showConfirmPassword
                                        )
                                    }
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-indigo-400 hover:text-indigo-300"
                                >
                                    {showConfirmPassword
                                        ? 'Hide'
                                        : 'Show'}
                                </button>

                            </div>

                        </div>

                        {error && (
                            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3">
                                <p className="text-sm text-red-400">
                                    {error}
                                </p>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            Create Account
                        </button>

                    </form>

                    <div className="mt-6 border-t border-slate-800 pt-6 text-center">

                        <p className="text-sm text-slate-400">
                            Already have an account?{' '}

                            <Link
                                to="/"
                                className="font-semibold text-indigo-400 hover:text-indigo-300"
                            >
                                Login
                            </Link>
                        </p>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Signup