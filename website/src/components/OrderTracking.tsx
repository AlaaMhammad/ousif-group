import { Order } from '../App';
import { 
  ArrowRight, 
  Flame, 
  MapPin, 
  Calendar, 
  Clock, 
  DollarSign, 
  User,
  Phone,
  CheckCircle2,
  AlertCircle,
  Loader2,
  PackageCheck,
  Star,
  Heart,
  Truck
} from 'lucide-react';

interface OrderTrackingProps {
  order: Order;
  onBack: () => void;
}

export function OrderTracking({ order, onBack }: OrderTrackingProps) {
  // تحديد اسم الخدمة
  const getServiceName = (type: string) => {
    switch(type) {
      case 'small-gas': return 'قارورة غاز 12 كجم';
      case 'medium-gas': return 'قارورة غاز 20 كجم';
      case 'large-gas': return 'قارورة غاز 45 كجم';
      default: return 'خدمة';
    }
  };

  // تحديد أيقونة الخدمة
  const getServiceIcon = (type: string) => {
    return <Flame className="w-8 h-8 text-white" strokeWidth={2.5} />;
  };

  // تحديد لون الخدمة
  const getServiceColor = (type: string) => {
    switch(type) {
      case 'small-gas': return { gradient: 'from-blue-600 via-blue-700 to-blue-800' };
      case 'medium-gas': return { gradient: 'from-slate-600 via-slate-700 to-gray-800' };
      case 'large-gas': return { gradient: 'from-orange-600 via-orange-700 to-red-600' };
      default: return { gradient: 'from-gray-600 to-gray-700' };
    }
  };

  const serviceColor = getServiceColor(order.serviceType);

  // حساب المجموع مع الضريبة (السعر في order يشمل الضريبة بالفعل)
  const totalWithTax = order.price;
  const subtotal = Math.round(order.price / 1.15);
  const tax = totalWithTax - subtotal;

  // تحديد حالة المراحل
  const steps = [
    { 
      id: 1, 
      title: 'تم استلام الطلب', 
      description: 'تم استلام طلبك بنجاح',
      completed: true,
      icon: CheckCircle2
    },
    { 
      id: 2, 
      title: 'جاري التحضير', 
      description: 'يتم تجهيز الطلب للتوصيل',
      completed: order.status !== 'pending',
      icon: AlertCircle
    },
    { 
      id: 3, 
      title: 'في الطريق', 
      description: 'السائق في الطريق إليك',
      completed: order.status === 'in-progress' || order.status === 'completed',
      icon: Truck
    },
    { 
      id: 4, 
      title: 'تم التوصيل', 
      description: 'تم توصيل الطلب بنجاح',
      completed: order.status === 'completed',
      icon: PackageCheck
    }
  ];

  // معلومات السائق التجريبية
  const driverInfo = {
    name: 'أحمد محمد',
    phone: '+966 50 123 4567',
    rating: 4.8,
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
  };

  return (
    <div className="pb-24 bg-gradient-to-br from-slate-50 via-blue-50 to-gray-50 min-h-screen" dir="rtl">
      {/* Header - Redesigned */}
      <div className="relative">
        <div className={`absolute inset-0 bg-gradient-to-r ${serviceColor.gradient} blur-2xl opacity-40`}></div>
        <div className={`relative bg-gradient-to-r ${serviceColor.gradient} text-white pt-8 pb-8 px-4 rounded-b-[2rem] shadow-2xl overflow-hidden`}>
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 translate-y-16 blur-2xl"></div>
          
          <div className="relative z-10">
            <button 
              onClick={onBack}
              className="mb-6 flex items-center gap-2 text-white/90 hover:text-white transition-all bg-white/20 hover:bg-white/30 backdrop-blur-sm px-5 py-3 rounded-2xl font-bold shadow-lg hover:scale-105 active:scale-95"
            >
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
              <span>رجوع</span>
            </button>
            
            <div className="flex items-center gap-5 mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-white/30 rounded-3xl blur-xl"></div>
                <div className="relative w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center shadow-2xl">
                  {getServiceIcon(order.serviceType)}
                </div>
              </div>
              <div className="flex-1">
                <h1 className="text-white mb-2 text-3xl font-black">تتبع الطلب 🔥</h1>
                <p className="text-white/90 font-bold">{getServiceName(order.serviceType)}</p>
              </div>
            </div>

            <div className="bg-white/20 backdrop-blur-xl rounded-3xl p-5 border-2 border-white/30 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/80 text-sm mb-2 font-medium">رقم الطلب</p>
                  <p className="text-white font-black text-2xl">#{order.id}</p>
                </div>
                <div className={`px-5 py-3 rounded-2xl font-bold shadow-lg border-2 ${
                  order.status === 'completed' ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white border-white/30' :
                  order.status === 'in-progress' ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white border-white/30' :
                  order.status === 'cancelled' ? 'bg-gradient-to-r from-red-400 to-red-500 text-white border-white/30' :
                  'bg-gradient-to-r from-yellow-400 to-yellow-500 text-white border-white/30'
                }`}>
                  {order.status === 'completed' ? '✅ مكتمل' :
                   order.status === 'in-progress' ? '🚚 جاري التوصيل' :
                   order.status === 'cancelled' ? '❌ ملغي' :
                   '⏳ قيد الانتظار'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 mt-6 space-y-5">
        {/* Timeline - Redesigned */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-300/20 via-slate-300/20 to-orange-300/20 rounded-3xl blur-2xl"></div>
          <div className="relative bg-white rounded-3xl p-6 shadow-2xl border-2 border-blue-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center">
                <PackageCheck className="w-6 h-6 text-blue-600" strokeWidth={2.5} />
              </div>
              <h3 className="text-gray-800 font-black text-xl">حالة الطلب</h3>
            </div>
            
            <div className="space-y-6">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isLast = index === steps.length - 1;
                
                return (
                  <div key={step.id} className="relative">
                    {!isLast && (
                      <div className={`absolute right-[23px] top-14 w-1 h-full -mb-6 rounded-full ${
                        step.completed ? 'bg-gradient-to-b from-emerald-500 via-green-400 to-green-300' : 'bg-gray-200'
                      }`}></div>
                    )}
                    
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 relative z-10 transition-all ${
                        step.completed 
                          ? 'bg-gradient-to-br from-emerald-500 to-green-600 shadow-xl shadow-emerald-500/40' 
                          : 'bg-gray-100 border-2 border-gray-300'
                      }`}>
                        <Icon className={`w-6 h-6 ${
                          step.completed ? 'text-white' : 'text-gray-400'
                        } ${step.id === 3 && !step.completed ? 'animate-spin' : ''}`} strokeWidth={2.5} />
                      </div>
                      
                      <div className="flex-1 pb-2">
                        <h4 className={`font-bold mb-1 text-lg ${
                          step.completed ? 'text-gray-800' : 'text-gray-500'
                        }`}>
                          {step.title}
                        </h4>
                        <p className="text-sm text-gray-600 font-medium">{step.description}</p>
                        {step.completed && (
                          <div className="mt-2 inline-flex items-center gap-1.5 bg-gradient-to-r from-emerald-50 to-green-50 px-3 py-1.5 rounded-xl border-2 border-emerald-200">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" strokeWidth={2.5} />
                            <span className="text-xs text-emerald-700 font-bold">تم بنجاح</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Driver Info - Redesigned */}
        {(order.status === 'in-progress' || order.status === 'completed') && (
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600 rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition-all animate-pulse"></div>
            <div className="relative bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 rounded-3xl p-6 shadow-2xl border-2 border-white/30 overflow-hidden">
              <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 translate-y-16 blur-2xl"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                    <User className="w-6 h-6 text-white" strokeWidth={2.5} />
                  </div>
                  <h3 className="text-white font-black text-xl">معلومات السائق 🚚</h3>
                </div>
                
                <div className="bg-white/15 backdrop-blur-xl rounded-3xl p-5 border-2 border-white/30 shadow-xl">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="relative">
                      <div className="absolute inset-0 bg-white/30 rounded-2xl blur-lg"></div>
                      <img 
                        src={driverInfo.photo} 
                        alt={driverInfo.name}
                        className="relative w-20 h-20 rounded-2xl border-4 border-white/50 shadow-2xl"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-black text-lg mb-2">{driverInfo.name}</h4>
                      <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-xl px-3 py-2 border border-white/30">
                        <Star className="w-4 h-4 text-amber-300 fill-amber-300" />
                        <span className="text-white font-bold">{driverInfo.rating}</span>
                        <span className="text-white/80 text-sm">(80+ تقييم)</span>
                      </div>
                    </div>
                  </div>
                  
                  <a 
                    href={`tel:${driverInfo.phone}`}
                    className="flex items-center justify-center gap-3 bg-white hover:bg-white/90 text-blue-600 font-black px-6 py-4 rounded-2xl transition-all shadow-xl hover:scale-105 active:scale-95 w-full"
                  >
                    <Phone className="w-6 h-6" strokeWidth={2.5} />
                    <span className="text-lg">اتصال بالسائق</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Order Details - Redesigned */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-300/20 via-blue-300/20 to-orange-300/20 rounded-3xl blur-2xl"></div>
          <div className="relative bg-white rounded-3xl p-6 shadow-2xl border-2 border-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-slate-100 to-blue-100 rounded-2xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-slate-600" strokeWidth={2.5} />
              </div>
              <h3 className="text-gray-800 font-black text-xl">تفاصيل الطلب</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl border-2 border-blue-100">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1 font-medium">التاريخ</p>
                  <p className="text-gray-800 font-black text-lg">{order.date}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl border-2 border-slate-100">
                <div className="w-10 h-10 bg-gradient-to-br from-slate-500 to-slate-700 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1 font-medium">الوقت</p>
                  <p className="text-gray-800 font-black text-lg">{order.time}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl border-2 border-orange-100">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-700 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1 font-medium">العنوان</p>
                  <p className="text-gray-800 font-black">{order.address}</p>
                </div>
              </div>
              
              {order.details && (
                <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl border-2 border-blue-100">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-slate-700 rounded-xl flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-5 h-5 text-white" strokeWidth={2.5} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1 font-medium">تفاصيل الطلب</p>
                    <p className="text-gray-800 font-bold">{order.details}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Price Summary - Redesigned */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition-all animate-pulse"></div>
          <div className="relative bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500 rounded-3xl p-6 shadow-2xl border-2 border-white/30 overflow-hidden">
            <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-20 -translate-y-20 blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-16 translate-y-16 blur-2xl"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-xl">
                  <DollarSign className="w-7 h-7 text-white" strokeWidth={2.5} />
                </div>
                <h3 className="text-white font-black text-2xl">ملخص الفاتورة 💰</h3>
              </div>
              
              <div className="bg-white/15 backdrop-blur-xl rounded-3xl p-6 space-y-4 border-2 border-white/30 shadow-xl">
                <div className="flex items-center justify-between text-white">
                  <span className="font-bold">السعر الأساسي</span>
                  <span className="font-black text-2xl">{subtotal} ر.س</span>
                </div>
                <div className="flex items-center justify-between text-white">
                  <span className="font-bold">ضريبة القيمة المضافة (15%)</span>
                  <span className="font-black text-2xl">{tax} ر.س</span>
                </div>
                <div className="border-t-2 border-white/40 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-black text-xl">المجموع الإجمالي</span>
                    <div className="text-left">
                      <p className="text-white font-black text-4xl">{totalWithTax}</p>
                      <p className="text-sm text-white/80 font-medium">ريال سعودي</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-5 flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-3 border-2 border-white/30">
                <div className="w-8 h-8 bg-emerald-400 rounded-xl flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-white" strokeWidth={3} />
                </div>
                <span className="text-white font-bold">الدفع نقداً عند الانتهاء من الخدمة</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}