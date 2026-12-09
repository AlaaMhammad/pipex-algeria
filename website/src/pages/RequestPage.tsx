import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, FileText, Hash, MessageSquare, MapPin, CreditCard } from "lucide-react";
import { services, categories } from "../data/services";
import { createRequest } from "../utils/requests";
import { getCurrentUser } from "../utils/auth";

export function RequestPage() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  
  const [selectedCategory, setSelectedCategory] = useState("جميع الخدمات");
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [documentDetails, setDocumentDetails] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [showForm, setShowForm] = useState(false);

  const filteredServices = selectedCategory === "جميع الخدمات"
    ? services
    : services.filter(s => s.category === selectedCategory);

  const selectedServiceData = services.find(s => s.id === selectedService);

  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId);
    setShowForm(true);
    setDocumentDetails("");
    setNotes("");
    setQuantity(1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedServiceData || !user) return;
    
    if (!documentDetails || !deliveryAddress) {
      alert("الرجاء ملء جميع الحقول المطلوبة");
      return;
    }

    const totalPrice = selectedServiceData.pricePerUnit * quantity;
    
    createRequest(
      selectedServiceData.id,
      selectedServiceData.title,
      user.email,
      quantity,
      documentDetails,
      deliveryAddress,
      notes,
      totalPrice,
      selectedServiceData.estimatedDays
    );

    alert("تم إرسال طلبك بنجاح! يمكنك متابعة حالة الطلب من صفحة \"طلباتي\"");
    navigate("/my-requests");
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-amber-500 via-yellow-600 to-orange-600 text-white">
        <div className="max-w-md mx-auto px-4 py-4">
          <button
            onClick={() => showForm ? setShowForm(false) : navigate("/")}
            className="flex items-center gap-2 text-white mb-4 hover:opacity-80"
          >
            <ArrowRight className="w-5 h-5" />
            <span>العودة</span>
          </button>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">طلب خدمة جديدة</h1>
              <p className="text-amber-100 text-sm">اختر الوثيقة المطلوبة</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        {!showForm ? (
          <>
            {/* Categories */}
            <div className="mb-6">
              <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
                      selectedCategory === category
                        ? "bg-gradient-to-r from-amber-500 to-yellow-600 text-white shadow-lg"
                        : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Services Grid */}
            <div className="space-y-3">
              {filteredServices.map((service) => (
                <button
                  key={service.id}
                  onClick={() => handleServiceSelect(service.id)}
                  className="w-full bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-all text-right"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-amber-100 to-yellow-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-3xl">{service.icon}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 mb-1">{service.title}</h3>
                      <p className="text-gray-600 text-sm mb-2">{service.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-amber-600 font-bold">
                          {service.pricePerUnit} دج / {service.unit}
                        </span>
                        <span className="text-gray-500 text-xs">
                          ⏱️ {service.estimatedDays}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </>
        ) : (
          selectedServiceData && (
            <div className="space-y-6">
              {/* Selected Service Info */}
              <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-6 border-2 border-amber-200">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-xl flex items-center justify-center">
                    <span className="text-3xl">{selectedServiceData.icon}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{selectedServiceData.title}</h3>
                    <p className="text-gray-600 text-sm">{selectedServiceData.description}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-700">السعر: <strong className="text-amber-600">{selectedServiceData.pricePerUnit} دج</strong></span>
                  <span className="text-gray-700">المدة: <strong>{selectedServiceData.estimatedDays}</strong></span>
                </div>
              </div>

              {/* Request Form */}
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-md space-y-5">
                {/* Quantity */}
                <div>
                  <label className="flex items-center gap-2 text-gray-700 mb-2 font-medium">
                    <Hash className="w-5 h-5 text-amber-600" />
                    <span>الكمية</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none"
                  />
                </div>

                {/* Document Details */}
                <div>
                  <label className="flex items-center gap-2 text-gray-700 mb-2 font-medium">
                    <FileText className="w-5 h-5 text-amber-600" />
                    <span>تفاصيل الوثيقة المطلوبة *</span>
                  </label>
                  <textarea
                    value={documentDetails}
                    onChange={(e) => setDocumentDetails(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none min-h-24"
                    placeholder="مثال: نسخة من عقد الميلاد باسم محمد بن أحمد، مواليد 1990"
                    required
                  />
                </div>

                {/* Delivery Address */}
                <div>
                  <label className="flex items-center gap-2 text-gray-700 mb-2 font-medium">
                    <MapPin className="w-5 h-5 text-amber-600" />
                    <span>عنوان التوصيل *</span>
                  </label>
                  <textarea
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none min-h-20"
                    placeholder="الولاية، البلدية، الحي، الشارع، رقم العمارة/المنزل"
                    required
                  />
                </div>

                {/* Notes */}
                <div>
                  <label className="flex items-center gap-2 text-gray-700 mb-2 font-medium">
                    <MessageSquare className="w-5 h-5 text-amber-600" />
                    <span>ملاحظات إضافية (اختياري)</span>
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none min-h-20"
                    placeholder="أي معلومات إضافية تريد إضافتها"
                  />
                </div>

                {/* Total Price */}
                <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700">سعر الوحدة:</span>
                    <span className="font-medium">{selectedServiceData.pricePerUnit} دج</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700">الكمية:</span>
                    <span className="font-medium">× {quantity}</span>
                  </div>
                  <div className="border-t-2 border-amber-300 pt-2 mt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-900 font-bold">المجموع الكلي:</span>
                      <span className="text-2xl font-bold text-amber-600">
                        {selectedServiceData.pricePerUnit * quantity} دج
                      </span>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:from-amber-600 hover:to-yellow-700 transition-all shadow-lg"
                >
                  <CreditCard className="w-5 h-5" />
                  <span>إرسال الطلب</span>
                </button>

                <p className="text-xs text-gray-500 text-center">
                  * بإرسال الطلب، أنت توافق على شروط الخدمة وسياسة الخصوصية
                </p>
              </form>
            </div>
          )
        )}
      </div>
    </div>
  );
}
