import { Link, useNavigate } from "react-router-dom";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

function Home() {
  const navigate = useNavigate();

  return (
    <header className="py-4 border-b border-white/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-md bg-gradient-to-tr from-blue-500 to-indigo-600" />
          <h1 className="text-xl font-bold">Startup</h1>
        </div>

        <nav className="hidden md:flex items-center gap-10 text-sm text-gray-200">
          <Link to="/" className="hover:text-white transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-white transition">
            About
          </Link>
          <Link to="/blog" className="hover:text-white transition">
            Blog
          </Link>
          <Link to="/feature" className="hover:text-white transition">
            Feature
          </Link>
          <Link to="/testimonial" className="hover:text-white transition">
            Testimonial
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="mt-1 flex gap-4">
            <button
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-400"
              onClick={() => navigate("/signin")}
            >
              Sign Up
            </button>

            <button
              className="rounded-lg bg-gray-800 px-6 py-3 font-semibold hover:bg-gray-700"
              onClick={() => navigate("/signup")}
            >
              Sign In
            </button>
          </div>

          <AnimatedThemeToggler />
        </div>
      </div>
    </header>
  );
}

export default Home;
