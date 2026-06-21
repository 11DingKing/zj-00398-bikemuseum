import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";
import Home from "@/pages/Home";
import Gallery from "@/pages/Gallery";
import { LayoutGrid, Bike, Heart } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function App() {
  const favorites = useStore((s) => s.favorites);

  return (
    <Router>
      <div className="relative">
        <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex gap-1 card-industrial rounded-full px-2 py-2 shadow-2xl border border-copper-400/20 backdrop-blur-xl">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-5 py-2.5 rounded-full text-sm font-body transition-all duration-500 relative overflow-hidden ${
                isActive
                  ? "bg-gradient-to-r from-rust-500 to-copper-500 text-parchment font-semibold shadow-lg shadow-rust-500/30"
                  : "text-copper-300 hover:text-copper-200 hover:bg-copper-400/10"
              }`
            }
          >
            <LayoutGrid size={18} />
            <span className="tracking-wider">展厅导览</span>
          </NavLink>
          <div className="w-px bg-copper-400/20 mx-1" />
          <NavLink
            to="/gallery"
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-5 py-2.5 rounded-full text-sm font-body transition-all duration-500 relative overflow-hidden ${
                isActive
                  ? "bg-gradient-to-r from-rust-500 to-copper-500 text-parchment font-semibold shadow-lg shadow-rust-500/30"
                  : "text-copper-300 hover:text-copper-200 hover:bg-copper-400/10"
              }`
            }
          >
            <Bike size={18} />
            <span className="tracking-wider">车型陈列</span>
            {favorites.length > 0 && (
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-rust-500/60 text-[10px] text-parchment font-body">
                {favorites.length}
              </span>
            )}
          </NavLink>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </div>
    </Router>
  );
}
