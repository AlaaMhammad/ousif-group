import { Order } from '../App';
import { Flame, TrendingUp, CheckCircle2, Clock, Zap, Package } from 'lucide-react';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
  onTrackOrder?: (order: Order) => void;
}

export function HomeScreen({ onSelectService, onViewHistory, orders, onTrackOrder }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');

  return (
    <div className="p-4 pb-24 bg-gradient-to-br from-slate-50 via-blue-50 to-gray-50 min-h-screen" dir="rtl">
      {/* Welcome Header */}
      <div className="mb-6 mt-2 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 via-slate-400/10 to-orange-400/10 rounded-3xl blur-2xl"></div>
        <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-6 border-2 border-white/80 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-orange-600 rounded-2xl blur-lg opacity-60 animate-pulse"></div>
                <div className="relative w-16 h-16 bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 rounded-2xl flex items-center justify-center shadow-xl transform hover:scale-110 transition-all">
                  <Flame className="w-8 h-8 text-white" strokeWidth={2.5} />
                </div>
              </div>
              <div>
                <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-slate-700 to-orange-600 text-2xl font-black">مرحباً بك 🔥</h1>
                <p className="text-slate-700 font-medium mt-1">خدمة توصيل الغاز السريعة ✨</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl px-4 py-2 border-2 border-orange-300">
              <div className="flex items-center gap-1.5">
                <Flame className="w-5 h-5 text-orange-600" />
                <span className="text-orange-700 font-bold text-sm">VIP</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main CTA - Order Gas */}
      <div className="mb-6 relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600 rounded-3xl blur-xl opacity-50 group-hover:opacity-70 transition-all"></div>
        <button
          onClick={onSelectService}
          className="relative w-full overflow-hidden bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600 rounded-3xl p-8 text-white shadow-2xl transform hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-16 -translate-x-16 blur-xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="text-right">
                <h3 className="text-white text-2xl mb-2 font-bold">اطلب قارورة غاز الآن 🔥</h3>
                <p className="text-blue-100">توصيل سريع وآمن لمنزلك</p>
              </div>
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                <Flame className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2 text-center">
                <p className="text-white/90 text-sm">12 كجم</p>
              </div>
              <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2 text-center">
                <p className="text-white/90 text-sm">20 كجم</p>
              </div>
              <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2 text-center">
                <p className="text-white/90 text-sm">45 كجم</p>
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* Services Grid */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-4 flex items-center gap-2 text-lg font-bold">
          <Package className="w-6 h-6 text-orange-600 fill-orange-600" />
          أحجام القوارير المتاحة
        </h3>
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={onSelectService}
            className="group relative overflow-hidden bg-white rounded-3xl p-5 shadow-lg hover:shadow-2xl transition-all active:scale-95 hover:scale-105 border-2 border-blue-100"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-700 group-hover:bg-white/20 rounded-2xl mx-auto mb-3 flex items-center justify-center transform group-hover:scale-110 transition-all">
                <Flame className="w-7 h-7 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-sm block text-gray-800 group-hover:text-white transition-colors font-medium">12 كجم</span>
              <span className="text-xs block text-blue-600 group-hover:text-blue-100 mt-1">45 ر.س</span>
            </div>
          </button>
          
          <button
            onClick={onSelectService}
            className="group relative overflow-hidden bg-white rounded-3xl p-5 shadow-lg hover:shadow-2xl transition-all active:scale-95 hover:scale-105 border-2 border-slate-100"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-slate-600 to-slate-800 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <div className="w-14 h-14 bg-gradient-to-br from-slate-600 to-slate-800 group-hover:bg-white/20 rounded-2xl mx-auto mb-3 flex items-center justify-center transform group-hover:scale-110 transition-all">
                <Flame className="w-7 h-7 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-sm block text-gray-800 group-hover:text-white transition-colors font-medium">20 كجم</span>
              <span className="text-xs block text-slate-600 group-hover:text-slate-100 mt-1">65 ر.س</span>
            </div>
          </button>
          
          <button
            onClick={onSelectService}
            className="group relative overflow-hidden bg-white rounded-3xl p-5 shadow-lg hover:shadow-2xl transition-all active:scale-95 hover:scale-105 border-2 border-orange-100"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-orange-600 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-600 to-red-600 group-hover:bg-white/20 rounded-2xl mx-auto mb-3 flex items-center justify-center transform group-hover:scale-110 transition-all">
                <Flame className="w-7 h-7 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-sm block text-gray-800 group-hover:text-white transition-colors font-medium">45 كجم</span>
              <span className="text-xs block text-orange-600 group-hover:text-orange-100 mt-1">85 ر.س</span>
            </div>
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-4 flex items-center gap-2 text-lg font-bold">
          <TrendingUp className="w-6 h-6 text-blue-600" />
          إحصائياتك
        </h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="relative overflow-hidden bg-white rounded-3xl p-5 text-center shadow-lg border-2 border-blue-100 hover:shadow-xl transition-all group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-blue-700/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                <span className="text-2xl">🔥</span>
              </div>
              <p className="text-3xl text-transparent bg-clip-text bg-gradient-to-br from-blue-600 to-blue-800 mb-1 font-black">{orders.length}</p>
              <p className="text-xs text-gray-600 font-medium">إجمالي الطلبات</p>
            </div>
          </div>
          
          <div className="relative overflow-hidden bg-white rounded-3xl p-5 text-center shadow-lg border-2 border-slate-100 hover:shadow-xl transition-all group">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-600/5 to-slate-800/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                <CheckCircle2 className="w-6 h-6 text-slate-700" />
              </div>
              <p className="text-3xl text-transparent bg-clip-text bg-gradient-to-br from-slate-600 to-slate-800 mb-1 font-black">{orders.filter(o => o.status === 'completed').length}</p>
              <p className="text-xs text-gray-600 font-medium">مكتملة</p>
            </div>
          </div>
          
          <div className="relative overflow-hidden bg-white rounded-3xl p-5 text-center shadow-lg border-2 border-orange-100 hover:shadow-xl transition-all group">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-600/5 to-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                <span className="text-2xl">💰</span>
              </div>
              <p className="text-3xl text-transparent bg-clip-text bg-gradient-to-br from-orange-600 to-red-600 mb-1 font-black">
                {orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.price, 0)}
              </p>
              <p className="text-xs text-gray-600 font-medium">ريال</p>
            </div>
          </div>
        </div>
      </div>

      {/* Active Orders */}
      {pendingOrders.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-800 flex items-center gap-2 text-lg font-bold">
              <Clock className="w-6 h-6 text-orange-600" />
              الطلبات الحالية
            </h3>
            <div className="bg-gradient-to-r from-orange-100 to-red-100 border-2 border-orange-300 text-orange-700 font-bold text-sm px-4 py-1.5 rounded-full">
              {pendingOrders.length}
            </div>
          </div>
          <div className="space-y-3">
            {pendingOrders.map(order => (
              <div key={order.id} className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-300/30 via-slate-300/30 to-orange-300/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-white rounded-3xl p-5 shadow-lg border-2 border-blue-100 hover:shadow-2xl transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg ${
                        order.serviceType === 'small-gas' ? 'bg-gradient-to-br from-blue-600 to-blue-700' :
                        order.serviceType === 'medium-gas' ? 'bg-gradient-to-br from-slate-600 to-slate-800' : 
                        'bg-gradient-to-br from-orange-600 to-red-600'
                      }`}>
                        <Flame className="w-7 h-7 text-white" strokeWidth={2.5} />
                      </div>
                      <div>
                        <p className="text-gray-800 font-bold mb-1">
                          {order.serviceType === 'small-gas' ? 'قارورة غاز 12 كجم' : 
                           order.serviceType === 'medium-gas' ? 'قارورة غاز 20 كجم' : 'قارورة غاز 45 كجم'}
                        </p>
                        <p className="text-sm text-gray-500 flex items-center gap-2">
                          <span>📅</span>
                          <span className="font-medium">{order.date}</span>
                          <span className="text-blue-400">•</span>
                          <span className="font-medium">{order.time}</span>
                        </p>
                      </div>
                    </div>
                    <div className={`px-4 py-2 rounded-xl text-xs font-bold shadow-lg whitespace-nowrap ${order.status === 'in-progress' ? 'bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 border-2 border-orange-300' : 'bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-700 border-2 border-yellow-300'}`}>{order.status === 'in-progress' ? '🚚 جاري التوصيل' : '⏳ قيد الانتظار'}</div>
                  </div>
                  <div className="bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-2xl p-4 mb-4">
                    <p className="text-sm text-gray-700 flex items-start gap-2">
                      <span className="text-lg">📍</span>
                      <span className="font-medium">{order.address}</span>
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t-2 border-blue-100">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl flex items-center justify-center">
                        <span className="text-lg">💰</span>
                      </div>
                      <p className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 font-black text-xl">{order.price} ر.س</p>
                    </div>
                    <button 
                      className="bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600 hover:from-blue-700 hover:via-slate-800 hover:to-orange-700 text-white text-sm px-5 py-2.5 rounded-xl transition-all font-bold shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95" 
                      onClick={() => onTrackOrder && onTrackOrder(order)}
                    >
                      تتبع الطلب 🔍
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Promotional Banner */}
      <div className="relative group mb-6">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-orange-500 to-red-500 rounded-3xl blur-xl opacity-50 group-hover:opacity-70 transition-all animate-pulse"></div>
        <div className="relative bg-gradient-to-r from-blue-600 via-orange-500 to-red-500 rounded-3xl p-6 text-white shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-16 -translate-x-16"></div>
          
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-all shadow-xl group-hover:rotate-12">
              <Flame className="w-8 h-8 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex-1">
              <h4 className="text-white mb-2 text-xl font-bold flex items-center gap-2">
                عرض خاص للعملاء
                <Zap className="w-5 h-5 fill-white" />
              </h4>
              <p className="text-white/90 font-medium">اطلب 3 قوارير واحصل على خصم 15%</p>
            </div>
            <button 
              onClick={onSelectService} 
              className="bg-white hover:bg-white/90 text-orange-600 px-6 py-3 rounded-2xl font-bold transition-all whitespace-nowrap shadow-xl hover:scale-105 active:scale-95"
            >
              اطلب الآن
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}