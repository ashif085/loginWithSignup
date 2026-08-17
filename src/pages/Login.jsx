import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function LoginPage() {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        rememberMe: false,
    })

    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        const isLoggedIn = localStorage.getItem('isLoggedIn')

        if (isLoggedIn === 'true') {
            navigate('/home')
        }
    }, [navigate])

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }))

        setError('')
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        setLoading(true)
        setError('')

        const storedUsers = JSON.parse(
            localStorage.getItem('users')
        ) || []

        const email = formData.email.trim().toLowerCase()
        const password = formData.password

        const user = storedUsers.find(
            (item) =>
                item.email.toLowerCase() === email &&
                item.password === password
        )

        if (!user) {
            setError('Invalid email or password.')
            setLoading(false)
            return
        }

        localStorage.setItem('isLoggedIn', 'true')

        localStorage.setItem(
            'user',
            JSON.stringify({
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                rememberMe: formData.rememberMe,
            })
        )

        localStorage.setItem('userEmail', user.email)

        setLoading(false)

        navigate('/home')
    }

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl">

                <div className="grid grid-cols-1 lg:grid-cols-2">

                    <div className="bg-indigo-600 p-10 sm:p-12 lg:p-14">

                        <div className="flex h-full flex-col justify-center text-white">

                            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                                <span className="text-xl font-bold">
                                    A
                                </span>
                            </div>

                            <h2 className="text-4xl font-bold sm:text-5xl">
                                Welcome Back
                            </h2>

                            <p className="mt-5 max-w-md text-base leading-7 text-indigo-100 sm:text-lg">
                                Login to access your account and continue
                                managing your dashboard.
                            </p>

                        </div>

                    </div>

                    <div className="p-8 sm:p-12 lg:p-14">

                        <div className="mb-8">

                            <h1 className="text-3xl font-bold text-white">
                                Sign in to your account
                            </h1>

                            <p className="mt-3 text-sm text-slate-400">
                                Enter your registered email and password.
                            </p>

                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5"
                        >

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

                                <div className="mb-2 flex items-center justify-between">

                                    <label
                                        htmlFor="password"
                                        className="text-sm font-medium text-slate-300"
                                    >
                                        Password
                                    </label>

                                    <button
                                        type="button"
                                        className="text-sm font-medium text-indigo-400 hover:text-indigo-300"
                                    >
                                        Forgot password?
                                    </button>

                                </div>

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

                            <div className="flex items-center gap-3">

                                <input
                                    id="rememberMe"
                                    type="checkbox"
                                    name="rememberMe"
                                    checked={formData.rememberMe}
                                    onChange={handleChange}
                                    className="h-4 w-4 rounded border-slate-700 bg-slate-950 text-indigo-600 focus:ring-indigo-500"
                                />

                                <label
                                    htmlFor="rememberMe"
                                    className="select-none text-sm text-slate-300"
                                >
                                    Keep me signed in
                                </label>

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
                                disabled={loading}
                                className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading
                                    ? 'Signing in...'
                                    : 'Sign In'}
                            </button>

                        </form>

                        <div className="mt-6 border-t border-slate-800 pt-6 text-center">

                            <p className="text-sm text-slate-400">
                                New user?{' '}

                                <Link
                                    to="/Signup"
                                    className="font-semibold text-indigo-400 hover:text-indigo-300"
                                >
                                    Create account
                                </Link>
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}