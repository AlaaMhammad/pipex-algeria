import { RefreshCw } from "lucide-react";
import { getCurrentUser } from "../utils/auth";
import { initializeDemoData } from "../utils/mockData";

export function ResetDemoButton() {
  const user = getCurrentUser();

  const handleReset = () => {
    if (user) {
      // Update demo account data with latest info
      const updatedUser = {
        email: "demo@atlassouf.shop",
        password: "123456",
        name: "عبدالله الشمري",
        phone: "+966501234567",
        picture: "https://images.unsplash.com/photo-1765366574945-e2f1b4b1a5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzYXVkaSUyMG1hbnxlbnwxfHx8fDE3NjkzNTIxODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      };
      
      // Update user in localStorage
      localStorage.setItem("user", JSON.stringify(updatedUser));
      
      // Clear existing bookings
      localStorage.removeItem("bookings");
      
      // Reinitialize demo data
      initializeDemoData(user.email);
      
      // Reload page
      window.location.reload();
    }
  };

  // Only show for demo account
  if (user?.email !== "demo@atlassouf.shop") {
    return null;
  }

  return (
    <button
      onClick={handleReset}
      className="fixed bottom-24 left-4 bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700 transition-colors z-50 flex items-center gap-2"
      title="إعادة تحميل البيانات التجريبية"
    >
      <RefreshCw className="w-5 h-5" />
      <span className="text-sm font-medium">تحديث البيانات</span>
    </button>
  );
}