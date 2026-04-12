import React from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm()

  const loginSchema = {
    email: {
      required: "Email is required",
      pattern: {
        value: /^\S+@\S+$/i,
        message: "Enter a valid email"
      }
    },
    password: {
      required: "Password is required",
      minLength: {
        value: 6,
        message: "Password must be at least 6 characters"
      }
    }
  }

  const onSubmit = (data) => {
    console.log(data)
  }

  return (
    <div className="min-h-screen bg-[#0f1117] flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 shadow-[0_0_20px_rgba(52,211,153,0.4)]">
              <svg viewBox="0 0 20 20" className="w-5 h-5 fill-white">
                <path d="M10 2a8 8 0 100 16A8 8 0 0010 2zm.75 4.75V10h2.5a.75.75 0 010 1.5h-2.5v1.75a.75.75 0 01-1.5 0V11.5H6.75a.75.75 0 010-1.5h2.5V6.75a.75.75 0 011.5 0z" />
              </svg>
            </span>
            <span className="text-xl font-bold text-white tracking-tight">
              Financey<span className="text-emerald-400">.</span>
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-white">Welcome back</h1>
          <p className="text-sm text-zinc-500 mt-1">Sign in to your account to continue</p>
        </div>

        {/* Card */}
        <div className="bg-[#1a1d27] border border-white/[0.08] rounded-2xl p-8 shadow-[0_8px_40px_rgba(0,0,0,0.4)]">

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-zinc-400">
                Email address
              </label>
              <div className="flex items-center gap-2 bg-white/[0.05] border border-white/[0.08] rounded-lg px-3 py-2.5 focus-within:border-emerald-500/60 focus-within:bg-white/[0.08] transition-all duration-200">
                <svg className="w-4 h-4 text-zinc-600 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M22 6l-10 7L2 6" />
                </svg>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="bg-transparent text-sm text-zinc-300 placeholder-zinc-600 outline-none w-full"
                  {...register("email", loginSchema.email)}
                />
              </div>
              {errors.email && (
                <p className="text-xs text-red-400 flex items-center gap-1 mt-0.5">
                  <svg className="w-3 h-3 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10A8 8 0 11 2 10a8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-zinc-400">
                  Password
                </label>
                <Link to="/forgot-password" className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors duration-150">
                  Forgot password?
                </Link>
              </div>
              <div className="flex items-center gap-2 bg-white/[0.05] border border-white/[0.08] rounded-lg px-3 py-2.5 focus-within:border-emerald-500/60 focus-within:bg-white/[0.08] transition-all duration-200">
                <svg className="w-4 h-4 text-zinc-600 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0110 0v4" />
                </svg>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="bg-transparent text-sm text-zinc-300 placeholder-zinc-600 outline-none w-full"
                  {...register("password", loginSchema.password)}
                />
              </div>
              {errors.password && (
                <p className="text-xs text-red-400 flex items-center gap-1 mt-0.5">
                  <svg className="w-3 h-3 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10A8 8 0 11 2 10a8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-semibold transition-colors duration-200 shadow-[0_0_18px_rgba(52,211,153,0.25)] hover:shadow-[0_0_24px_rgba(52,211,153,0.4)] mt-1"
            >
              Sign in
            </button>

          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-white/[0.06]" />
            <span className="text-xs text-zinc-600">or continue with</span>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>

          {/* OAuth Buttons */}
          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.08] text-zinc-400 hover:text-white text-sm transition-all duration-200">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M5.27 9.76A7.08 7.08 0 0112 4.9c1.76 0 3.35.63 4.59 1.67l3.41-3.41A11.94 11.94 0 0012 .5C7.31.5 3.26 3.54 1.28 7.82l3.99 1.94z"/>
                <path fill="#34A853" d="M16.04 18.01A7.07 7.07 0 0112 19.1c-2.94 0-5.46-1.79-6.63-4.37l-4 1.95C3.35 20.5 7.38 23.5 12 23.5c2.94 0 5.7-1.03 7.82-2.88l-3.78-2.61z"/>
                <path fill="#4A90D9" d="M19.82 20.62A11.94 11.94 0 0023.5 12c0-.75-.07-1.47-.2-2.17H12v4.6h6.46a5.6 5.6 0 01-2.42 3.58l3.78 2.61z"/>
                <path fill="#FBBC05" d="M5.37 14.73A7.1 7.1 0 014.9 12c0-.95.17-1.87.47-2.73L1.38 7.33A11.95 11.95 0 00.5 12c0 1.67.34 3.26.95 4.7l3.92-1.97z"/>
              </svg>
              Google
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.08] text-zinc-400 hover:text-white text-sm transition-all duration-200">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.29 9.42 7.86 10.95.58.1.79-.25.79-.56v-2.03c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.76 2.7 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 012.87-.39c.97 0 1.95.13 2.87.39 2.18-1.49 3.14-1.18 3.14-1.18.63 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.56C20.21 21.42 23.5 17.1 23.5 12 23.5 5.65 18.35.5 12 .5z"/>
              </svg>
              GitHub
            </button>
          </div>

        </div>

        {/* Sign up link */}
        <p className="text-center text-sm text-zinc-500 mt-6">
          Don't have an account?{" "}
          <Link to="/signup" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors duration-150">
            Sign up
          </Link>
        </p>

      </div>
    </div>
  )
}

export default Login;