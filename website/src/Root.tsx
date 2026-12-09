import { useEffect } from "react";
import { Outlet, useNavigate, useLocation, Link } from "react-router";
import { Home, FileText, Package, User } from "lucide-react";
import { isAuthenticated, getCurrentUser } from "./utils/auth";

export function Root() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
    } else {
      // Update demo account data if needed
      const user = getCurrentUser();
      if (user && user.email === "demo@pipexalgeria.shop") {
        // Check if user data needs updating
        if (user.name !== "أحمد بن علي" || !user.picture) {
          const updatedUser = {
            email: "demo@pipexalgeria.shop",
            password: "123456",
            name: "أحمد بن علي",
            phone: "+213555123456",
            picture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
          };
          localStorage.setItem("user", JSON.stringify(updatedUser));
          window.location.reload();
        }
      }
    }
  }, [navigate]);

  if (!isAuthenticated()) {
    return null;
  }

  const navItems = [
    { path: "/app", icon: Home, label: "الرئيسية" },
    { path: "/app/request", icon: FileText, label: "طلب خدمة" },
    { path: "/app/my-requests", icon: Package, label: "طلباتي" },
    { path: "/app/profile", icon: User, label: "حسابي" },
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
                      ? "text-amber-600"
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