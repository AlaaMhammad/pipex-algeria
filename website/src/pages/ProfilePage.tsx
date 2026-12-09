import { useNavigate } from "react-router";
import React, { useState } from "react";
import {
  User,
  FileText,
  HelpCircle,
  Shield,
  FileCheck,
  LogOut,
  ChevronLeft,
  Trash2,
  AlertTriangle,
  X,
} from "lucide-react";
import { getCurrentUser, logout, deleteAccount } from "../utils/auth";
import { getRequestStats } from "../utils/requests";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function ProfilePage() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const stats = user ? getRequestStats(user.email) : null;
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleLogout = () => {
    if (window.confirm("هل أنت متأكد من تسجيل الخروج؟")) {
      logout();
      navigate("/login");
    }
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    const success = deleteAccount();
    if (success) {
      setShowDeleteModal(false);
      navigate("/login");
    }
  };

  const menuItems = [
    {
      icon: User,
      label: "معلومات الحساب",
      path: "/account-info",
      color: "text-amber-600",
    },
    {
      icon: HelpCircle,
      label: "الدعم والمساعدة",
      path: "/support",
      color: "text-blue-600",
    },
    {
      icon: FileCheck,
      label: "الشروط والأحكام",
      path: "/terms",
      color: "text-purple-600",
    },
    {
      icon: Shield,
      label: "سياسة الخصوصية",
      path: "/privacy",
      color: "text-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-amber-500 via-yellow-600 to-orange-600 text-white">
        <div className="max-w-md mx-auto px-4 py-8">
          {/* Profile Card */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/20">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white/30">
                <ImageWithFallback
                  src={user.picture}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-1">{user.name}</h2>
                <p className="text-amber-100 text-sm" dir="ltr">{user.email}</p>
                <p className="text-amber-100 text-sm" dir="ltr">{user.phone}</p>
              </div>
            </div>

            {/* Stats */}
            {stats && (
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center border border-white/20">
                  <div className="text-2xl font-bold mb-1">{stats.total}</div>
                  <div className="text-amber-100 text-xs">إجمالي</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center border border-white/20">
                  <div className="text-2xl font-bold mb-1">{stats.inProgress}</div>
                  <div className="text-amber-100 text-xs">قيد التنفيذ</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center border border-white/20">
                  <div className="text-2xl font-bold mb-1">{stats.completed}</div>
                  <div className="text-amber-100 text-xs">مكتملة</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-4">
          {menuItems.map((item, index) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors ${
                index !== menuItems.length - 1 ? "border-b-2 border-gray-100" : ""
              }`}
            >
              <div className={`w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center ${item.color}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <span className="flex-1 text-right text-gray-900 font-medium">
                {item.label}
              </span>
              <ChevronLeft className="w-5 h-5 text-gray-400" />
            </button>
          ))}
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full bg-white rounded-2xl p-4 shadow-md flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors mb-4"
        >
          <LogOut className="w-5 h-5 text-red-600" />
          <span className="font-bold text-red-600">تسجيل الخروج</span>
        </button>

        {/* Delete Account Button */}
        <button
          onClick={handleDeleteAccount}
          className="w-full bg-red-50 border-2 border-red-200 rounded-2xl p-4 flex items-center justify-center gap-3 hover:bg-red-100 transition-colors"
        >
          <Trash2 className="w-5 h-5 text-red-600" />
          <span className="font-bold text-red-600">حذف الحساب</span>
        </button>

        {/* App Info */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p className="mb-1">PIPEX ALGERIA</p>
          <p>الإصدار 1.0.0</p>
          <p className="mt-2">© 2026 - جميع الحقوق محفوظة</p>
        </div>
      </div>

      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl animate-in fade-in zoom-in duration-200">
            {/* Icon and Close Button */}
            <div className="flex items-center justify-between mb-6">
              <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Title */}
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              هل أنت متأكد من حذف الحساب؟
            </h2>

            {/* Warning Messages */}
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4 mb-6">
              <p className="text-red-800 font-medium mb-2">
                ⚠️ تحذير: هذا الإجراء لا يمكن التراجع عنه!
              </p>
              <p className="text-red-700 text-sm">
                سيتم حذف جميع بياناتك الشخصية وطلباتك وسجلاتك نهائياً من النظام.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 bg-gray-100 text-gray-700 font-bold py-3 rounded-2xl hover:bg-gray-200 transition-colors"
              >
                إلغاء
              </button>
              <button
                onClick={confirmDeleteAccount}
                className="flex-1 bg-gradient-to-br from-red-500 to-red-600 text-white font-bold py-3 rounded-2xl hover:from-red-600 hover:to-red-700 transition-all shadow-lg"
              >
                حذف نهائياً
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}