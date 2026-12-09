import { Link } from "react-router";
import { Wrench, Hammer, DoorOpen, Sofa, Zap, ChevronLeft } from "lucide-react";
import { services } from "../data/services";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const iconMap: Record<string, any> = {
  Wrench,
  Hammer,
  DoorOpen,
  Sofa,
  Zap,
};

export function BookingMainPage() {
  const serviceGradients = [
    "from-emerald-400 via-green-500 to-teal-600", // أعمال الحدادة العامة
    "from-green-400 via-emerald-500 to-green-600", // أعمال النجارة العامة
    "from-teal-400 via-cyan-500 to-emerald-600", // الأبواب والدرابزين
    "from-lime-400 via-green-500 to-emerald-600", // صناعة الأثاث المخصص
    "from-emerald-500 via-teal-600 to-green-700", // خدمة الطوارئ السريعة
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-2xl">🔨</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold">خدمات الحدادة والنجارة</h1>
              <p className="text-emerald-100 text-sm">اختر الخدمة المناسبة لك</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="space-y-4">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <Link
                key={service.id}
                to={`/booking/${service.id}`}
                className="block bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all transform hover:scale-[1.02]"
              >
                <div className={`relative h-48 bg-gradient-to-br ${serviceGradients[index]}`}>
                  {/* Pattern Overlay */}
                  <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                  }} />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                  
                  {/* Service Icon */}
                  <div className="absolute top-4 right-4 w-14 h-14 bg-white/95 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
                    <Icon className="w-7 h-7 text-green-600" />
                  </div>

                  {/* Price Badge */}
                  <div className="absolute bottom-4 left-4 bg-gradient-to-r from-white/95 to-white/90 backdrop-blur-sm text-green-700 px-4 py-2 rounded-xl shadow-lg border-2 border-white/50">
                    <p className="text-xs text-green-600">يبدأ من</p>
                    <p className="text-xl font-bold">{service.basePrice} ريال</p>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900">
                      {service.title}
                    </h3>
                    <ChevronLeft className="w-6 h-6 text-gray-400 flex-shrink-0 transform rotate-180" />
                  </div>

                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-2">
                    {service.features.slice(0, 4).map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-sm text-gray-700"
                      >
                        <div className="w-1.5 h-1.5 bg-green-600 rounded-full" />
                        <span className="text-xs">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Pricing Info */}
                  <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-sm">
                    <span className="text-gray-600">السعر بالساعة</span>
                    <span className="font-bold text-green-600">
                      {service.pricePerHour} ريال/ساعة
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Info Card */}
        <div className="mt-6 bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-green-200 rounded-2xl p-6">
          <h3 className="font-bold text-gray-900 mb-3 text-lg">
            كيفية الحجز؟
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                1
              </div>
              <p className="text-sm text-gray-700 pt-1">
                اختر الخدمة المناسبة لاحتياجاتك
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                2
              </div>
              <p className="text-sm text-gray-700 pt-1">
                حدد التاريخ والمدة والعنوان
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                3
              </div>
              <p className="text-sm text-gray-700 pt-1">
                أكد الحجز وسنتواصل معك فوراً
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}