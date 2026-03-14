import React, { useState } from "react";
import {
  LayoutDashboard,
  ListOrdered,
  Package,
  Users,
  User,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { Logout } from "../store/slices/authSlice";
import { toggleComponent, toggleNavbarOpen } from "../store/slices/extraSlice";



const SideBar = () => {
   const { orders } = useSelector((state) => state.order); // ✅ Add this

  const links = [
    { icon: LayoutDashboard, title: "Dashboard", badge: null },
    { icon: ListOrdered,     title: "Orders",    badge: orders?.length || null },
    { icon: Package,         title: "Products",  badge: null },
    { icon: Users,           title: "Users",     badge: null },
    { icon: User,            title: "Profile",   badge: null },
  ];
  const [activeLink, setActiveLink] = useState(0);
  const [hoveredLink, setHoveredLink] = useState(null);

  const dispatch = useDispatch();
  const { isNavbarOpened } = useSelector((state) => state.extra);
  const { isAuthenticated } = useSelector((state) => state.auth);

  if (!isAuthenticated) return <Navigate to="/login" />;

  const handleLogout = () => dispatch(Logout());

  return (
    <aside
      className={`fixed top-3 left-3 bottom-3 z-40 flex flex-col
        bg-gray-950 rounded-2xl shadow-2xl
        transition-all duration-300 ease-in-out overflow-hidden
        ${isNavbarOpened ? "w-60" : "w-[68px]"}`}
    >
      {/* Subtle top accent line */}
      <div className="h-0.5 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-transparent flex-shrink-0" />

      {/* Logo / Brand */}
      <div className={`flex items-center gap-3 px-4 py-5 flex-shrink-0 ${!isNavbarOpened && "justify-center px-0"}`}>
        {/* Icon mark */}
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-900/50">
          <LayoutDashboard size={16} className="text-white" />
        </div>
        {isNavbarOpened && (
          <div className="overflow-hidden">
            <p className="text-white font-bold text-sm leading-tight tracking-wide">Admin</p>
            <p className="text-indigo-400 text-xs font-medium tracking-wider">PANEL</p>
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="mx-3 h-px bg-white/5 flex-shrink-0 mb-2" />

      {/* Nav Links */}
      <nav className="flex-1 px-2 space-y-1 overflow-y-auto overflow-x-hidden">
        {links.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeLink === index;
          const isHovered = hoveredLink === index;

          return (
            <button
              key={item.title}
              onClick={() => {
                setActiveLink(index);
                dispatch(toggleComponent(item.title));
              }}
              onMouseEnter={() => setHoveredLink(index)}
              onMouseLeave={() => setHoveredLink(null)}
              className={`relative flex items-center gap-3 rounded-xl w-full
                transition-all duration-200 group
                ${isNavbarOpened ? "px-3 py-2.5" : "px-0 py-2.5 justify-center"}
                ${isActive
                  ? "bg-indigo-600 shadow-lg shadow-indigo-900/40"
                  : "hover:bg-white/5"
                }`}
            >
              {/* Active left indicator */}
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-white rounded-r-full" />
              )}

              {/* Icon */}
              <span className={`flex-shrink-0 transition-colors duration-200
                ${isActive ? "text-white" : "text-gray-400 group-hover:text-gray-200"}`}>
                <Icon size={18} strokeWidth={isActive ? 2.5 : 1.8} />
              </span>

              {/* Label */}
              {isNavbarOpened && (
                <span className={`text-sm font-medium transition-colors duration-200 flex-1 text-left
                  ${isActive ? "text-white" : "text-gray-400 group-hover:text-gray-200"}`}>
                  {item.title}
                </span>
              )}

              {/* Badge */}
              {isNavbarOpened && item.badge && (
                <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full flex-shrink-0
                  ${isActive ? "bg-white/20 text-white" : "bg-indigo-600/80 text-indigo-200"}`}>
                  {item.badge}
                </span>
              )}

              {/* Collapsed tooltip */}
              {!isNavbarOpened && (isHovered) && (
                <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-gray-800 text-white text-xs font-medium rounded-lg whitespace-nowrap shadow-xl z-50 pointer-events-none border border-white/10">
                  {item.title}
                  {item.badge && (
                    <span className="ml-1.5 bg-indigo-600 text-white text-xs px-1.5 py-0.5 rounded-full">{item.badge}</span>
                  )}
                  {/* Arrow */}
                  <span className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-800" />
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="flex-shrink-0 px-2 pb-3 pt-2 space-y-1">
        <div className="mx-1 h-px bg-white/5 mb-2" />

        {/* Collapse Toggle */}
        <button
          onClick={() => dispatch(toggleNavbarOpen())}
          className={`flex items-center gap-3 w-full rounded-xl px-3 py-2.5
            text-gray-500 hover:text-gray-300 hover:bg-white/5
            transition-all duration-200
            ${!isNavbarOpened && "justify-center px-0"}`}
        >
          {isNavbarOpened
            ? <><ChevronLeft size={16} /><span className="text-sm font-medium">Collapse</span></>
            : <ChevronRight size={16} />
          }
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className={`flex items-center gap-3 w-full rounded-xl px-3 py-2.5
            bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300
            transition-all duration-200 group
            ${!isNavbarOpened && "justify-center px-0"}`}
        >
          <LogOut size={18} strokeWidth={1.8} className="flex-shrink-0 group-hover:rotate-12 transition-transform duration-200" />
          {isNavbarOpened && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default SideBar;