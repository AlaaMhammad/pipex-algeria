import { useEffect } from "react";
import { Outlet, useNavigate, useLocation, Link } from "react-router";
import { Home, Calendar, CalendarCheck, User } from "lucide-react";
import { isAuthenticated } from "../utils/auth";

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
    }
  }, [navigate]);

  if (!isAuthenticated()) {
    return null;
  }

  const navItems = [
    { path: "/", icon: Home, label: "الرئيسية" },
    { path: "/booking", icon: Calendar, label: "حجز" },
    { path: "/my-bookings", icon: CalendarCheck, label: "حجوزاتي" },
    { path: "/profile", icon: User, label: "حسابي" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Outlet />
      
      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
        <div className="max-w-md mx-auto px-2">
          <div className="flex justify-around items-center h-16">
            {navItems.map(({ path, icon: Icon, label }) => {
              const isActive = location.pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all flex-1 ${
                    isActive
                      ? "text-blue-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Icon className={`w-6 h-6 ${isActive ? "scale-110" : ""}`} />
                  <span className="text-xs font-medium">{label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}
