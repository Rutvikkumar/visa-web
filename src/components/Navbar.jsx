// import React, { useState } from "react";
// import { Link, NavLink } from "react-router-dom";
// import { FiMenu, FiX } from "react-icons/fi";
// import ThemeToggle from "./ThemeToggle";

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   return (
//     <header className="bg-white dark:bg-[#071428] shadow-sm sticky top-0 z-40">
//       <div className="container mx-auto px-4 py-4 flex items-center justify-between">
//         <Link to="/" className="flex items-center gap-3">
//           <div className="w-10 h-10 rounded-md bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold">
//             GV
//           </div>
//           <div className="hidden sm:block">
//             <div className="text-lg font-semibold text-gray-900 dark:text-white">
//               GlobalVisa
//             </div>
//             <div className="text-xs text-gray-500 dark:text-gray-300">
//               Study & Travel Consultancy
//             </div>
//           </div>
//         </Link>

//         <nav className="hidden md:flex items-center gap-6 text-gray-700 dark:text-gray-300">
//           <NavLink
//             to="/"
//             className={({ isActive }) => (isActive ? "text-blue-600" : "")}
//           >
//             Home
//           </NavLink>
//           <NavLink
//             to="/visa"
//             className={({ isActive }) => (isActive ? "text-blue-600" : "")}
//           >
//             Services
//           </NavLink>
//           <NavLink
//             to="/about"
//             className={({ isActive }) => (isActive ? "text-blue-600" : "")}
//           >
//             About
//           </NavLink>
//           <NavLink
//             to="/contact"
//             className={({ isActive }) => (isActive ? "text-blue-600" : "")}
//           >
//             Contact
//           </NavLink>
//         </nav>

//         <div className="hidden md:flex items-center gap-4">
//           <a href="/contact" className="btn-primary">
//             Contact Us
//           </a>
//           <ThemeToggle />
//         </div>

//         <div className="md:hidden flex items-center gap-2">
//           <ThemeToggle />
//           <button onClick={() => setOpen((v) => !v)} className="p-2">
//             {open ? <FiX size={20} /> : <FiMenu size={20} />}
//           </button>
//         </div>
//       </div>

//       {open && (
//         <div className="md:hidden bg-white dark:bg-[#071428] border-t border-gray-100 dark:border-gray-800 px-4 py-4">
//           <NavLink to="/" onClick={() => setOpen(false)} className="block py-2">
//             Home
//           </NavLink>
//           <NavLink
//             to="/visa"
//             onClick={() => setOpen(false)}
//             className="block py-2"
//           >
//             Services
//           </NavLink>
//           <NavLink
//             to="/about"
//             onClick={() => setOpen(false)}
//             className="block py-2"
//           >
//             About
//           </NavLink>
//           <NavLink
//             to="/contact"
//             onClick={() => setOpen(false)}
//             className="block py-2"
//           >
//             Contact
//           </NavLink>
//         </div>
//       )}
//     </header>
//   );
// }
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import ThemeToggle from "./ThemeToggle";

/**
 * Navbar does smooth scroll for in-page sections.
 * If later you create separate routes (like /services), change the <a> to <Link to="/services"> in that case.
 */

export default function Navbar() {
  const [open, setOpen] = useState(false);

  function handleScrollTo(e, id) {
    // allow normal link if user wants to open new tab (ctrl/cmd click)
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      // update URL hash without jumping
      window.history.replaceState(null, "", `#${id}`);
    }
  }

  return (
    <header className="bg-white dark:bg-[#071428] shadow sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-blue-600 dark:text-blue-300">AMBICA TOURISM LLC</Link>

        <nav className="hidden md:flex items-center gap-6">
          <a href="#home" onClick={(e)=>handleScrollTo(e,'home')} className="hover:text-blue-600 dark:hover:text-blue-400">Home</a>
          <a href="#services" onClick={(e)=>handleScrollTo(e,'services')} className="hover:text-blue-600 dark:hover:text-blue-400">Services</a>
          <a href="#about" onClick={(e)=>handleScrollTo(e,'about')} className="hover:text-blue-600 dark:hover:text-blue-400">About</a>
          <a href="#contact" onClick={(e)=>handleScrollTo(e,'contact')} className="hover:text-blue-600 dark:hover:text-blue-400">Contact</a>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href="#contact" onClick={(e)=>handleScrollTo(e,'contact')} className="btn-primary">Contact</a>
          <ThemeToggle />
        </div>

        {/* Mobile */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button onClick={() => setOpen(v => !v)} className="p-2">
            {open ? <FiX size={20}/> : <FiMenu size={20}/>}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white dark:bg-[#071428] border-t border-gray-100 dark:border-gray-800 px-4 py-4">
          <a href="#home" onClick={(e)=>handleScrollTo(e,'home')} className="block py-2">Home</a>
          <a href="#services" onClick={(e)=>handleScrollTo(e,'services')} className="block py-2">Services</a>
          <a href="#about" onClick={(e)=>handleScrollTo(e,'about')} className="block py-2">About</a>
          <a href="#contact" onClick={(e)=>handleScrollTo(e,'contact')} className="block py-2">Contact</a>
        </div>
      )}
    </header>
  );
}
