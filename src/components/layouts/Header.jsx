// import { usePathname } from "next/navigation";
// import { ThemeSwitcher } from "./ThemeSwitcher";
// import Link from "next/link";

// export const Header = () => {
//     const pathname = usePathname();

//     return (
//         <div className="flex justify-between items-center gap-3 sm:p-8 max-w-7xl mx-auto">
//             <nav className="dark:text-white bg-neutral-300 px-8 py-3 sm:rounded-full w-fit mx-auto dark:bg-slate-700">
//                 <ul className="flex items-center justify-center space-x-3">
//                     <li>
//                         <Link
//                             className={pathname === "/" ? "active" : ""}
//                             href="/"
//                         >
//                             Movies
//                         </Link>
//                     </li>
//                     <li>
//                         <Link
//                             className={pathname === "/series" ? "active" : ""}
//                             href="/series"
//                         >
//                             TV Series
//                         </Link>
//                     </li>
//                 </ul>
//             </nav>
//             <ThemeSwitcher />
//         </div>
//     );
// };
// export default function Header() {
//     return (
//       <div className="fixed left-0 top-0 h-screen w-60 bg-[#0B1120] text-gray-200 flex flex-col justify-between shadow-1G">
//         <div className="px-6 py-6 text-2xl font-bold text-white tracking-wide">
//           MOvies
//         </div>
//         <nav className="mt-6 flex flex-col space-y-4 px-6">
//           <a
//             href="#"
//             className="flex items-center space-x-3 hover:text-blue-400"
//           >
//             <Home size={18} />
//             <span>DASHBOARD</span>
//           </a>
//           <a
//             href="movies"
//             className="flex items-center space-x-3 hover:text-blue-400"
//           >
//             <Home size={18} />
//             <span>Movies</span>
//           </a>
//           <a
//             href="series"
//             className="flex items-center space-x-3 hover:text-blue-400"
//           >
//             <Home size={18} />
//             <span>Series</span>
//           </a>
//         </nav>
//       </div>

//     );
// }
"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { Menu, X, LogOut } from "lucide-react";

export const Header = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(true);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // ✅ Handle Logout
  const handleLogout = () => {
    // Optional: clear any authentication tokens
    // localStorage.removeItem("token");

    setShowLogoutConfirm(false);
    router.push("/login");
  };

  return (
    <>
      {/* === Toggle Button (Top Right Corner, only on mobile) === */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 right-4 z-50 p-2 bg-slate-800 text-white rounded-md md:hidden"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* === Sidebar === */}
      <aside
        className={`fixed top-0 left-0 h-screen w-64 bg-neutral-200 dark:bg-slate-800 
          text-black dark:text-white p-6 flex flex-col justify-between 
          transition-transform duration-300 ease-in-out z-40 
          ${isOpen ? "translate-x-0" : "-translate-x-full"} 
          md:translate-x-0
        `}
      >
        {/* === Logo === */}
        <h1 className="flex justify-center text-4xl text-red-600 font-extrabold mb-10">
          NOTFLIX
        </h1>

        {/* === Navigation === */}
        <nav className="flex-1">
          <ul className="space-y-4">
            <li>
              <Link
                href="/"
                className={`block py-2 px-4 rounded ${
                  pathname === "/"
                    ? "bg-blue-500 text-white"
                    : "hover:bg-blue-100 dark:hover:bg-slate-700"
                }`}
              >
                Movies
              </Link>
            </li>
            <li>
              <Link
                href="/series"
                className={`block py-2 px-4 rounded ${
                  pathname === "/series"
                    ? "bg-blue-500 text-white"
                    : "hover:bg-blue-100 dark:hover:bg-slate-700"
                }`}
              >
                TV Series
              </Link>
            </li>
          </ul>
        </nav>

        {/* === Bottom Section === */}
        <div className="space-y-4">
          {/* Theme Switcher */}
          <ThemeSwitcher />

          {/* Logout Button */}
          <button
            onClick={() => setShowLogoutConfirm(true)}
            className="w-full flex items-center justify-center space-x-2 py-2 px-4 
              rounded bg-red-600 hover:bg-red-700 text-white transition-colors duration-200"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* === Logout Confirmation Modal === */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-xl text-center space-y-4 w-80">
            <p className="text-lg font-semibold text-gray-800 dark:text-gray-200">
              Are you sure you want to log out?
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition"
              >
                Yes, Logout
              </button>
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="px-4 py-2 bg-gray-300 hover:bg-gray-400 dark:bg-slate-700 dark:hover:bg-slate-600 rounded-md transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
