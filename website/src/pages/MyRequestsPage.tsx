import { useState } from "react";
import { useNavigate } from "react-router";
import { 
  ArrowRight, 
  Clock, 
  CheckCircle, 
  XCircle,
  Package,
  Loader,
  AlertCircle
} from "lucide-react";
import { getUserRequests } from "../utils/requests";
import { getCurrentUser } from "../utils/auth";

export function MyRequestsPage() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [filter, setFilter] = useState<"all" | "pending" | "in-progress" | "ready" | "completed">("all");
  
  if (!user) return null;
  
  const allRequests = getUserRequests(user.email);
  const filteredRequests = filter === "all" 
    ? allRequests 
    : allRequests.filter(r => r.status === filter);

  const getStatusInfo = (status: string) => {
    switch (status) {
      case "pending":
        return { 
          label: "قيد الانتظار", 
          color: "bg-blue-100 text-blue-700 border-blue-200",
          icon: Clock
        };
      case "in-progress":
        return { 
          label: "قيد التنفيذ", 
          color: "bg-amber-100 text-amber-700 border-amber-200",
          icon: Loader
        };
      case "ready":
        return { 
          label: "جاهزة للاستلام", 
          color: "bg-green-100 text-green-700 border-green-200",
          icon: Package
        };
      case "completed":
        return { 
          label: "مكتملة", 
          color: "bg-gray-100 text-gray-700 border-gray-200",
          icon: CheckCircle
        };
      case "cancelled":
        return { 
          label: "ملغية", 
          color: "bg-red-100 text-red-700 border-red-200",
          icon: XCircle
        };
      default:
        return { 
          label: "غير معروف", 
          color: "bg-gray-100 text-gray-700 border-gray-200",
          icon: AlertCircle
        };
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-amber-500 via-yellow-600 to-orange-600 text-white">
        <div className="max-w-md mx-auto px-4 py-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-white mb-4 hover:opacity-80"
          >
            <ArrowRight className="w-5 h-5" />
            <span>العودة</span>
          </button>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">طلباتي</h1>
              <p className="text-amber-100 text-sm">تابع حالة طلباتك</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        {/* Filters */}
        <div className="mb-6">
          <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
            {[
              { key: "all", label: "الكل" },
              { key: "pending", label: "قيد الانتظار" },
              { key: "in-progress", label: "قيد التنفيذ" },
              { key: "ready", label: "جاهزة" },
              { key: "completed", label: "مكتملة" },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setFilter(item.key as any)}
                className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
                  filter === item.key
                    ? "bg-gradient-to-r from-amber-500 to-yellow-600 text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Requests List */}
        {filteredRequests.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-md">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">لا توجد طلبات</h3>
            <p className="text-gray-600 mb-6">
              {filter === "all" ? "لم تقم بأي طلبات بعد" : `لا توجد طلبات ${getStatusInfo(filter).label}`}
            </p>
            <button
              onClick={() => navigate("/request")}
              className="bg-gradient-to-r from-amber-500 to-yellow-600 text-white px-6 py-3 rounded-xl font-bold hover:from-amber-600 hover:to-yellow-700 transition-all"
            >
              طلب خدمة جديدة
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredRequests
              .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
              .map((request) => {
                const statusInfo = getStatusInfo(request.status);
                const StatusIcon = statusInfo.icon;
                
                return (
                  <div key={request.id} className="bg-white rounded-2xl p-5 shadow-md">
                    {/* Request Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 mb-1">{request.serviceTitle}</h3>
                        <p className="text-sm text-gray-500">رقم الطلب: {request.id}</p>
                      </div>
                      <div className={`px-3 py-1 rounded-xl text-xs font-medium border-2 flex items-center gap-1 ${statusInfo.color}`}>
                        <StatusIcon className="w-3 h-3" />
                        <span>{statusInfo.label}</span>
                      </div>
                    </div>

                    {/* Request Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-start gap-2 text-sm">
                        <span className="text-gray-500 min-w-[80px]">التفاصيل:</span>
                        <span className="text-gray-700 flex-1">{request.documentDetails}</span>
                      </div>
                      <div className="flex items-start gap-2 text-sm">
                        <span className="text-gray-500 min-w-[80px]">الكمية:</span>
                        <span className="text-gray-700">{request.quantity}</span>
                      </div>
                      {request.estimatedDelivery && (
                        <div className="flex items-start gap-2 text-sm">
                          <span className="text-gray-500 min-w-[80px]">التسليم المتوقع:</span>
                          <span className="text-gray-700">
                            {new Date(request.estimatedDelivery).toLocaleDateString('ar-DZ', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Request Footer */}
                    <div className="flex items-center justify-between pt-4 border-t-2 border-gray-100">
                      <span className="text-sm text-gray-500">
                        {new Date(request.createdAt).toLocaleDateString('ar-DZ')}
                      </span>
                      <span className="text-lg font-bold text-amber-600">
                        {request.totalPrice} دج
                      </span>
                    </div>

                    {/* Notes if any */}
                    {request.notes && (
                      <div className="mt-4 bg-amber-50 border-2 border-amber-200 rounded-xl p-3">
                        <p className="text-sm text-gray-700">
                          <span className="font-medium">ملاحظات: </span>
                          {request.notes}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}
