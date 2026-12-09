import { useState } from 'react';
import { Order } from '../App';
import { Flame, MapPin, MessageSquare, RotateCcw, Eye, TrendingUp, Clock, Package, DollarSign, Calendar, Star } from 'lucide-react';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
  onTrackOrder?: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder, onTrackOrder }: OrderHistoryProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'in-progress' | 'completed'>('all');

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 border-emerald-300';
      case 'in-progress':
        return 'bg-gradient-to-r from-amber-100 to-orange-100 text-amber-700 border-amber-300';
      case 'pending':
        return 'bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-700 border-yellow-300';
      case 'cancelled':
        return 'bg-gradient-to-r from-red-100 to-red-200 text-red-700 border-red-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return '✅ مكتمل';
      case 'in-progress':
        return '🚚 جاري ال��وصيل';
      case 'pending':
        return '⏳ قيد الانتظار';
      case 'cancelled':
        return '❌ ملغي';
      default:
        return status;
    }
  };

  const getServiceName = (type: Order['serviceType']) => {
    switch (type) {
      case 'small-gas':
        return 'قارورة غاز 12 كجم';
      case 'medium-gas':
        return 'قارورة غاز 20 كجم';
      case 'large-gas':
        return 'قارورة غاز 45 كجم';
      default:
        return 'خدمة';
    }
  };

  const getServiceIcon = (type: Order['serviceType']) => {
    switch (type) {
      case 'small-gas':
        return { Icon: Flame, gradient: 'from-blue-600 to-blue-800' };
      case 'medium-gas':
        return { Icon: Flame, gradient: 'from-slate-600 to-gray-800' };
      case 'large-gas':
        return { Icon: Flame, gradient: 'from-orange-600 to-red-600' };
      default:
        return { Icon: Flame, gradient: 'from-gray-600 to-gray-700' };
    }
  };

  const sortedOrders = [...orders].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  // Filter orders based on active filter
  const filteredOrders = sortedOrders.filter(order => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'in-progress') return order.status === 'in-progress' || order.status === 'pending';
    if (activeFilter === 'completed') return order.status === 'completed';
    return true;
  });

  return (
    <div className="p-4 pb-24 bg-gradient-to-br from-slate-50 via-blue-50 to-gray-50 min-h-screen" dir="rtl">
      {/* Header - Redesigned */}
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600 rounded-[2rem] blur-2xl opacity-40 animate-pulse"></div>
        <div className="relative bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 rounded-[2rem] p-4 shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-16 -translate-x-16 blur-xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="absolute inset-0 bg-white/30 rounded-xl blur-xl"></div>
                <div className="relative w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-xl">
                  <Package className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
              </div>
              <div>
                <h2 className="text-white font-black">طلباتي 🔥</h2>
                <p className="text-blue-100 text-[10px] font-medium">تتبع جميع طلبات الغاز</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs - Redesigned */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
        <button 
          onClick={() => setActiveFilter('all')}
          className={`px-3 py-2 rounded-xl whitespace-nowrap transition-all font-bold transform hover:scale-105 active:scale-95 shadow-lg text-xs ${
            activeFilter === 'all' 
              ? 'bg-gradient-to-r from-blue-600 to-slate-700 text-white shadow-blue-500/30' 
              : 'bg-white text-gray-700 border-2 border-blue-200 hover:border-blue-300'
          }`}
        >
          <div className="flex items-center gap-1">
            <Package className="w-3.5 h-3.5" strokeWidth={2.5} />
            <span>الكل</span>
            <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-black ${
              activeFilter === 'all' ? 'bg-white/20' : 'bg-blue-100 text-blue-700'
            }`}>
              {orders.length}
            </span>
          </div>
        </button>
        <button 
          onClick={() => setActiveFilter('in-progress')}
          className={`px-3 py-2 rounded-xl whitespace-nowrap transition-all font-bold transform hover:scale-105 active:scale-95 shadow-lg text-xs ${
            activeFilter === 'in-progress' 
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-amber-500/30' 
              : 'bg-white text-gray-700 border-2 border-amber-200 hover:border-amber-300'
          }`}
        >
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" strokeWidth={2.5} />
            <span>جاري التوصيل</span>
            <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-black ${
              activeFilter === 'in-progress' ? 'bg-white/20' : 'bg-amber-100 text-amber-700'
            }`}>
              {orders.filter(o => o.status === 'in-progress' || o.status === 'pending').length}
            </span>
          </div>
        </button>
        <button 
          onClick={() => setActiveFilter('completed')}
          className={`px-3 py-2 rounded-xl whitespace-nowrap transition-all font-bold transform hover:scale-105 active:scale-95 shadow-lg text-xs ${
            activeFilter === 'completed' 
              ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-emerald-500/30' 
              : 'bg-white text-gray-700 border-2 border-emerald-200 hover:border-emerald-300'
          }`}
        >
          <div className="flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" strokeWidth={2.5} />
            <span>مكتملة</span>
            <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-black ${
              activeFilter === 'completed' ? 'bg-white/20' : 'bg-emerald-100 text-emerald-700'
            }`}>
              {orders.filter(o => o.status === 'completed').length}
            </span>
          </div>
        </button>
      </div>

      {/* Orders List - Redesigned */}
      {filteredOrders.length === 0 ? (
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-300/20 via-slate-300/20 to-orange-300/20 rounded-3xl blur-2xl"></div>
          <div className="relative bg-white rounded-3xl p-12 shadow-2xl border-2 border-blue-100">
            <div className="text-center">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full blur-xl opacity-50"></div>
                <div className="relative w-28 h-28 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                  <Package className="w-14 h-14 text-gray-400" strokeWidth={2} />
                </div>
              </div>
              <h3 className="text-gray-800 font-black text-2xl mb-3">لا توجد طلبات</h3>
              <p className="text-gray-600 font-medium mb-6">ابدأ بطلب قارورة غاز الآن 🔥</p>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600 text-white px-8 py-4 rounded-2xl font-black shadow-xl hover:scale-105 transition-all">
                <span>اطلب الآن</span>
                <Flame className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredOrders.map(order => {
            const serviceInfo = getServiceIcon(order.serviceType);
            const ServiceIconComponent = serviceInfo.Icon;
            
            return (
              <div 
                key={order.id} 
                className="relative group"
              >
                {/* Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${serviceInfo.gradient} rounded-[2rem] blur-xl opacity-0 group-hover:opacity-30 transition-all`}></div>
                
                <div className="relative bg-white rounded-[2rem] overflow-hidden shadow-xl border-2 border-purple-100 hover:shadow-2xl hover:scale-[1.02] transition-all">
                  {/* Order Header with gradient */}
                  <div className={`bg-gradient-to-r ${serviceInfo.gradient} p-4 relative overflow-hidden`}>
                    <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 -translate-x-16 blur-2xl"></div>
                    
                    <div className="relative z-10 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-xl">
                          <ServiceIconComponent className="w-6 h-6 text-white" strokeWidth={2.5} />
                        </div>
                        <div>
                          <h3 className="text-white font-black text-sm mb-0.5">{getServiceName(order.serviceType)}</h3>
                          <div className="flex items-center gap-1.5 text-white/90 text-xs font-medium">
                            <Calendar className="w-3 h-3" strokeWidth={2.5} />
                            <span>{order.date}</span>
                            <span className="text-white/60">•</span>
                            <Clock className="w-3 h-3" strokeWidth={2.5} />
                            <span>{order.time}</span>
                          </div>
                        </div>
                      </div>
                      <span className={`px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg border-2 whitespace-nowrap ${getStatusColor(order.status)}`}>
                        {getStatusText(order.status)}
                      </span>
                    </div>
                  </div>
                  
                  {/* Order Details */}
                  <div className="p-6">
                    <div className="space-y-3 mb-5">
                      <div className="flex items-start gap-3 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-4 border-2 border-purple-100">
                        <MapPin className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                        <div className="flex-1">
                          <p className="text-xs text-purple-600 mb-1 font-bold">العنوان</p>
                          <p className="text-sm text-gray-800 font-bold">{order.address}</p>
                        </div>
                      </div>
                      {order.details && (
                        <div className="flex items-start gap-3 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-4 border-2 border-amber-100">
                          <MessageSquare className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                          <div className="flex-1">
                            <p className="text-xs text-amber-600 mb-1 font-bold">التفاصيل</p>
                            <p className="text-sm text-gray-800 font-bold">{order.details}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-5 border-t-2 border-purple-100">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-rose-100 to-pink-100 rounded-2xl flex items-center justify-center">
                          <DollarSign className="w-6 h-6 text-rose-600" strokeWidth={2.5} />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-medium">المبلغ الإجمالي</p>
                          <p className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-600 font-black text-2xl">{order.price} ر.س</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {order.status === 'completed' && (
                          <button 
                            onClick={() => onReorder(order)}
                            className="bg-gradient-to-r from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200 text-purple-700 px-6 py-3 rounded-2xl transition-all flex items-center gap-2 font-bold shadow-lg hover:scale-105 active:scale-95 border-2 border-purple-200"
                          >
                            <RotateCcw className="w-5 h-5" strokeWidth={2.5} />
                            <span>إعادة الطلب</span>
                          </button>
                        )}
                        {(order.status === 'pending' || order.status === 'in-progress') && (
                          <button 
                            onClick={() => onTrackOrder && onTrackOrder(order)}
                            className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 hover:from-pink-600 hover:via-rose-600 hover:to-purple-700 text-white px-6 py-3 rounded-2xl transition-all flex items-center gap-2 font-bold shadow-xl hover:scale-105 active:scale-95"
                          >
                            <Eye className="w-5 h-5" strokeWidth={2.5} />
                            <span>تتبع الطلب</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Summary Card - Redesigned */}
      {orders.length > 0 && (
        <div className="mt-8 relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition-all animate-pulse"></div>
          <div className="relative bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500 rounded-3xl p-8 text-white shadow-2xl overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-16 -translate-x-16 blur-xl"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-xl">
                  <TrendingUp className="w-7 h-7 text-white" strokeWidth={2.5} />
                </div>
                <h3 className="text-white font-black text-2xl">ملخص إحصائي 📊</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/15 backdrop-blur-md rounded-3xl p-6 border-2 border-white/30 hover:scale-105 transition-transform">
                  <div className="flex items-center gap-2 mb-3">
                    <Package className="w-6 h-6 text-white" strokeWidth={2.5} />
                    <p className="text-sm text-white/90 font-bold">إجمالي الطلبات</p>
                  </div>
                  <p className="text-5xl font-black text-white">{orders.length}</p>
                </div>
                <div className="bg-white/15 backdrop-blur-md rounded-3xl p-6 border-2 border-white/30 hover:scale-105 transition-transform">
                  <div className="flex items-center gap-2 mb-3">
                    <DollarSign className="w-6 h-6 text-white" strokeWidth={2.5} />
                    <p className="text-sm text-white/90 font-bold">إجمالي الإنفاق</p>
                  </div>
                  <p className="text-5xl font-black text-white">
                    {orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.price, 0)}
                  </p>
                  <p className="text-xs text-white/80 mt-2 font-medium">ريال سعودي</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}