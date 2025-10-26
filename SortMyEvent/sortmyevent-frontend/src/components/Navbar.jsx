import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
      <div className="container-px py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold">SortMyEvent</Link>
        <nav className="hidden md:flex gap-6">
          <NavLink to="/" className="hover:text-indigo-600">Home</NavLink>
          <a href="#about" className="hover:text-indigo-600">About</a>
          <a href="#contact" className="hover:text-indigo-600">Contact</a>
        </nav>
        <div className="hidden md:flex items-center gap-3">
          {!user ? (
            <>
              <Link to="/login" className="btn">Login</Link>
              <Link to="/signup" className="btn-primary">Sign Up</Link>
            </>
          ) : (
            <>
              <span className="text-sm">Hi, {user.fullName}</span>
              <button className="btn" onClick={()=>navigate("/dashboard")}>Dashboard</button>
              <button className="btn" onClick={logout}>Logout</button>
            </>
          )}
        </div>
        <button className="md:hidden" onClick={()=>setOpen(v=>!v)}>☰</button>
        {open && (
          <div className="absolute left-0 right-0 top-full bg-white border-b md:hidden">
            <div className="container-px py-3 flex flex-col gap-3">
              <NavLink to="/" onClick={()=>setOpen(false)}>Home</NavLink>
              <a href="#about" onClick={()=>setOpen(false)}>About</a>
              <a href="#contact" onClick={()=>setOpen(false)}>Contact</a>
              {!user ? (
                <>
                  <Link to="/login" onClick={()=>setOpen(false)}>Login</Link>
                  <Link to="/signup" onClick={()=>setOpen(false)}>Sign Up</Link>
                </>
              ) : (
                <>
                  <button onClick={()=>{navigate("/dashboard"); setOpen(false);}}>Dashboard</button>
                  <button onClick={()=>{logout(); setOpen(false);}}>Logout</button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
