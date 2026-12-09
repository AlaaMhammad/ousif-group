import { ServiceType } from '../App';
import { Flame, Check, Package, Zap } from 'lucide-react';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'small-gas' as ServiceType,
      name: 'قارورة غاز 12 كجم',
      subtitle: 'مناسبة للاستخدام الخفيف',
      description: 'قارورة غاز صغيرة مثالية للعائلات الصغيرة أو الاستخدام المحدود',
      icon: Flame,
      gradient: 'from-blue-600 via-blue-700 to-blue-800',
      bgColor: 'from-blue-50 to-blue-100',
      borderColor: 'border-blue-200',
      iconBg: 'from-blue-600 to-blue-800',
      emoji: '🔥',
      price: '45',
      features: ['سعة 12 كجم', 'توصيل سريع', 'آمنة ومضمونة', 'سهلة الحمل'],
      popular: false
    },
    {
      id: 'medium-gas' as ServiceType,
      name: 'قارورة غاز 20 كجم',
      subtitle: 'الحجم الأكثر طلباً',
      description: 'قارورة غاز متوسطة مثالية للعائلات المتوسطة والاستخدام اليومي',
      icon: Flame,
      gradient: 'from-slate-600 via-slate-700 to-gray-800',
      bgColor: 'from-slate-50 to-gray-100',
      borderColor: 'border-slate-200',
      iconBg: 'from-slate-600 to-gray-800',
      emoji: '🔥',
      price: '65',
      features: ['سعة 20 كجم', 'توصيل مجاني', 'الأكثر مبيعاً', 'جودة عالية'],
      popular: true
    },
    {
      id: 'large-gas' as ServiceType,
      name: 'قارورة غاز 45 كجم',
      subtitle: 'للاستخدام الكثيف',
      description: 'قارورة غاز كبيرة للعائلات الكبيرة والمطاعم والمنشآت',
      icon: Flame,
      gradient: 'from-orange-600 via-orange-700 to-red-600',
      bgColor: 'from-orange-50 to-red-50',
      borderColor: 'border-orange-200',
      iconBg: 'from-orange-600 to-red-600',
      emoji: '🔥',
      price: '85',
      features: ['سعة 45 كجم', 'عمر أطول', 'اقتصادية', 'توصيل مضمون'],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-gray-50 p-4 pb-24" dir="rtl">
      {/* Header */}
      <div className="mb-8 pt-4">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 via-slate-400/10 to-orange-400/10 rounded-3xl blur-2xl"></div>
          <div className="relative text-center bg-white/80 backdrop-blur-xl rounded-3xl p-6 border-2 border-white/80 shadow-xl">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 rounded-2xl shadow-xl mb-4 transform hover:scale-110 hover:rotate-6 transition-all overflow-hidden">
              <Flame className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>
            <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-slate-700 to-orange-600 text-3xl mb-2 font-black">اختر حجم القارورة 🔥</h1>
            <p className="text-slate-700 font-medium">توصيل سريع وآمن لجميع الأحجام</p>
          </div>
        </div>
      </div>

      {/* Services Cards */}
      <div className="space-y-5 max-w-md mx-auto">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div key={service.id} className="relative group">
              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient} rounded-[2rem] blur-xl opacity-0 group-hover:opacity-30 transition-all duration-300`}></div>
              
              <button
                onClick={() => onSelectService(service.id)}
                className="relative w-full overflow-hidden bg-white rounded-[2rem] shadow-xl hover:shadow-2xl transition-all transform hover:scale-[1.02] active:scale-[0.98] border-2 border-white"
              >
                {/* Popular Badge */}
                {service.popular && (
                  <div className="absolute top-4 left-4 z-20 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 fill-white" />
                    الأكثر طلباً
                  </div>
                )}

                {/* Header Section */}
                <div className={`relative overflow-hidden bg-gradient-to-br ${service.bgColor} p-6 border-b-2 ${service.borderColor}`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/30 rounded-full -translate-y-16 translate-x-16 blur-2xl"></div>
                  
                  <div className="relative z-10 flex items-center gap-4">
                    {/* Icon */}
                    <div className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${service.iconBg} flex items-center justify-center flex-shrink-0 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                      <Icon className="w-10 h-10 text-white" strokeWidth={2.5} />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 text-right">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl leading-none">{service.emoji}</span>
                        <h3 className="text-gray-800 leading-tight">{service.name}</h3>
                      </div>
                      <p className="text-sm text-slate-700 font-bold mb-2">{service.subtitle}</p>
                      <p className="text-xs text-gray-600 leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                </div>

                {/* Features Grid */}
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className={`bg-gradient-to-br ${service.bgColor} rounded-2xl px-4 py-3 border-2 ${service.borderColor} group-hover:scale-105 transition-transform`}>
                        <div className="flex items-center gap-2">
                          <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${service.iconBg} flex items-center justify-center flex-shrink-0`}>
                            <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                          </div>
                          <p className="text-xs text-gray-700 font-bold">{feature}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">السعر</p>
                      <div className="flex items-baseline gap-2">
                        <p className={`text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r ${service.gradient}`}>{service.price}</p>
                        <p className="text-gray-600 font-bold">ريال</p>
                      </div>
                    </div>
                    <div className={`bg-gradient-to-r ${service.gradient} text-white px-8 py-4 rounded-2xl font-bold shadow-xl group-hover:shadow-2xl group-hover:scale-110 transition-all flex items-center gap-2`}>
                      <span>اطلب الآن</span>
                      <span className="text-lg">🔥</span>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Promotional Banner */}
      <div className="max-w-md mx-auto mt-8 relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-orange-500 to-red-500 rounded-3xl blur-xl opacity-50 group-hover:opacity-70 transition-all animate-pulse"></div>
        <div className="relative bg-gradient-to-r from-blue-600 via-orange-500 to-red-500 rounded-3xl p-8 text-white shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-16 -translate-x-16 blur-xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                <span className="text-4xl">⚡</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Package className="w-6 h-6 text-yellow-300" />
                  <h4 className="font-black text-xl">عروض خاصة</h4>
                </div>
                <p className="text-blue-100 font-medium">اطلب 3 قوارير واحصل على خصم 15%</p>
              </div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 border-2 border-white/30">
              <p className="text-white/90 text-sm text-center font-medium">🔥 توصيل سريع خلال 30 دقيقة 🔥</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}