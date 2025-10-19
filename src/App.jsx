import React, { useState } from "react";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 text-slate-900 font-sans">
      {/* Navbar */}
      <header className="w-full shadow-sm bg-white/60 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center text-white font-bold shadow">
              HM
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-wide">HealthMate</h1>
              <p className="text-xs text-gray-500">Sehat ka Smart Dost</p>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <button onClick={() => setPage("home")} className="hover:text-blue-600 transition">
              Home
            </button>
            <button onClick={() => setPage("login")} className="hover:text-blue-600 transition">
              Login
            </button>
            <button onClick={() => setPage("signup")} className="hover:text-blue-600 transition">
              Signup
            </button>
          </nav>
        </div>
      </header>

      {/* Main Pages */}
      <main className="flex flex-col items-center justify-center min-h-[calc(100vh-100px)] p-6 text-center">
        {page === "home" && <Home setPage={setPage} />}
        {page === "login" && <Login setPage={setPage} />}
        {page === "signup" && <Signup setPage={setPage} />}
      </main>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-500 py-6 border-t">
        AI samajhne ke liye hai, ilaaj ke liye nahi.
      </footer>
    </div>
  );
}

/* ----------------------------------------
  HOME PAGE
---------------------------------------- */
function Home({ setPage }) {
  return (
    <section className="max-w-4xl space-y-6">
      <h2 className="text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-green-500 drop-shadow-sm">
        HealthMate
      </h2>
      <p className="text-lg text-gray-700">
        Your Smart Health Companion
        <span className="block text-sm text-gray-500">(Apni Sehat ka Asli Dost)</span>
      </p>

      <p className="max-w-xl mx-auto text-gray-600">
        Track your vitals, upload reports, and manage your wellness journey — all in one place.
      </p>

      <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={() => setPage("login")}
          className="px-6 py-3 bg-blue-500 text-white rounded-xl shadow hover:scale-105 transition-transform duration-300"
        >
          Login
        </button>
        <button
          onClick={() => setPage("signup")}
          className="px-6 py-3 border border-blue-400 rounded-xl text-blue-600 hover:bg-blue-50 transition"
        >
          Create Account
        </button>
      </div>
    </section>
  );
}

/* ----------------------------------------
  LOGIN PAGE
---------------------------------------- */
function Login({ setPage }) {
  return (
    <div className="w-full max-w-md bg-white/60 backdrop-blur-xl shadow-xl rounded-2xl p-8 text-left border border-white/50">
      <h2 className="text-3xl font-bold mb-2 text-center text-blue-600">Login</h2>
      <p className="text-sm text-gray-500 mb-6 text-center">
        Apni Reports Safe Rakho – <span className="italic">Sehat ka Smart Dost</span>
      </p>

      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <p className="text-xs text-gray-400 mt-1">(Email dalain)</p>
        </div>

        <div>
          <label className="block text-sm font-medium">Password</label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <p className="text-xs text-gray-400 mt-1">Password yaad rakhein</p>
        </div>

        <button
          type="button"
          onClick={() => setPage("home")}
          className="w-full py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          Login
        </button>

        <p className="text-center text-sm text-gray-500 mt-3">
          Don’t have an account?{" "}
          <button
            type="button"
            onClick={() => setPage("signup")}
            className="text-blue-600 hover:underline"
          >
            Signup
          </button>
        </p>
      </form>
    </div>
  );
}

/* ----------------------------------------
  SIGNUP PAGE
---------------------------------------- */
function Signup({ setPage }) {
  return (
    <div className="w-full max-w-md bg-white/60 backdrop-blur-xl shadow-xl rounded-2xl p-8 text-left border border-white/50">
      <h2 className="text-3xl font-bold mb-2 text-center text-green-600">Create Account</h2>
      <p className="text-sm text-gray-500 mb-6 text-center">
        Join HealthMate – <span className="italic">Sehat ka Smart Dost</span>
      </p>

      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Full Name</label>
          <input
            type="text"
            placeholder="Hasnain Ali"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
          />
          <p className="text-xs text-gray-400 mt-1">(Apna Naam Likhein)</p>
        </div>

        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Password</label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
          />
        </div>

        <button
          type="button"
          onClick={() => setPage("home")}
          className="w-full py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
        >
          Signup
        </button>

        <p className="text-center text-sm text-gray-500 mt-3">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => setPage("login")}
            className="text-blue-600 hover:underline"
          >
            Login
          </button>
        </p>
      </form>
    </div>
  );
}
