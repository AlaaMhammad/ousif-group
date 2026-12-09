import { useState } from 'react';
import { ServiceType, Order } from '../App';
import { Flame, Calendar, Clock, MapPin, FileText, DollarSign, CheckCircle2, X, Banknote, Package } from 'lucide-react';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [quantity, setQuantity] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    details: '',
    price: serviceType === 'small-gas' ? 45 : serviceType === 'medium-gas' ? 65 : 85
  });

  const serviceInfo = {
    'small-gas': { name: 'قارورة غاز 12 كجم', basePrice: 45, size: '12 كجم', emoji: '🔥', gradient: 'from-blue-600 via-blue-700 to-blue-800', bg: 'from-blue-50 to-blue-100' },
    'medium-gas': { name: 'قارورة غاز 20 كجم', basePrice: 65, size: '20 كجم', emoji: '🔥', gradient: 'from-slate-600 via-slate-700 to-gray-800', bg: 'from-slate-50 to-gray-100' },
    'large-gas': { name: 'قارورة غاز 45 كجم', basePrice: 85, size: '45 كجم', emoji: '🔥', gradient: 'from-orange-600 via-orange-700 to-red-600', bg: 'from-orange-50 to-red-50' }
  };

  const service = serviceInfo[serviceType];
  const subtotal = service.basePrice * quantity;
  const vat = Math.round(subtotal * 0.15);
  const total = subtotal + vat;

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
      const newSubtotal = service.basePrice * newQuantity;
      const newVat = Math.round(newSubtotal * 0.15);
      setFormData({ ...formData, price: newSubtotal + newVat });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      serviceType,
      ...formData,
      details: `الكمية: ${quantity} قارورة - ${formData.details}`
    });
  };

  return (
    <div className="p-4 pb-24 bg-gradient-to-br from-slate-50 via-blue-50 to-gray-50 min-h-screen" dir="rtl">
      {/* Header with gradient card */}
      <div className={`relative rounded-3xl p-6 mb-6 shadow-2xl overflow-hidden bg-gradient-to-br ${service.gradient}`}>
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-16 -translate-x-16"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center">
              <Flame className="w-8 h-8 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex-1">
              <h2 className="text-white text-2xl mb-1 font-black">{service.name} {service.emoji}</h2>
              <p className="text-white/90 text-sm font-medium">املأ البيانات لإتمام الطلب</p>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Quantity Selection */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-blue-100">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center">
              <Package className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-gray-800 font-black">عدد القوارير</h3>
              <p className="text-sm text-gray-600 font-medium">حدد الكمية المطلوبة</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-6 bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl p-6">
            <button
              type="button"
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={quantity <= 1}
              className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl font-black text-2xl hover:scale-110 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              -
            </button>
            <div className="text-center">
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-slate-700 to-orange-600">{quantity}</div>
              <div className="text-sm text-gray-600 font-bold mt-1">قارورة</div>
            </div>
            <button
              type="button"
              onClick={() => handleQuantityChange(quantity + 1)}
              disabled={quantity >= 10}
              className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-2xl font-black text-2xl hover:scale-110 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              +
            </button>
          </div>
          <p className="text-xs text-gray-500 text-center mt-3 font-medium">الحد الأقصى: 10 قوارير في الطلب الواحد</p>
        </div>

        {/* Date and Time */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-blue-100">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 bg-gradient-to-br from-slate-600 to-gray-800 rounded-2xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-gray-800 font-black">التاريخ والوقت</h3>
              <p className="text-sm text-gray-600 font-medium">اختر موعد التوصيل</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2 pr-1 font-bold">التاريخ</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 bg-gradient-to-br from-blue-50 to-slate-50 border-2 border-blue-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-medium"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2 pr-1 font-bold">الوقت</label>
              <input
                type="time"
                required
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full px-4 py-3 bg-gradient-to-br from-blue-50 to-slate-50 border-2 border-blue-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-medium"
              />
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-blue-100">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl flex items-center justify-center">
              <MapPin className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-gray-800 font-black">عنوان التوصيل</h3>
              <p className="text-sm text-gray-600 font-medium">أين نوصل الطلب؟</p>
            </div>
          </div>
          <textarea
            required
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="مثال: الرياض، حي النرجس، شارع التحلية، مبنى 123، شقة 4"
            className="w-full px-4 py-3 bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-200 rounded-2xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all h-24 resize-none font-medium"
          />
        </div>

        {/* Additional Details */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-blue-100">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-slate-700 rounded-2xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-gray-800 font-black">ملاحظات إضافية</h3>
              <p className="text-sm text-gray-600 font-medium">(اختياري)</p>
            </div>
          </div>
          <textarea
            value={formData.details}
            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            placeholder="أي تفاصيل إضافية أو تعليمات خاصة..."
            className="w-full px-4 py-3 bg-gradient-to-br from-slate-50 to-blue-50 border-2 border-slate-200 rounded-2xl focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all h-20 resize-none font-medium"
          />
        </div>

        {/* Price Summary */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600 rounded-3xl blur-xl opacity-50 group-hover:opacity-70 transition-all"></div>
          <div className="relative bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 rounded-3xl p-6 shadow-2xl text-white">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <h3 className="text-white font-black text-xl">ملخص الطلب 💰</h3>
            </div>
            <div className="space-y-3 bg-white/10 backdrop-blur-sm rounded-2xl p-4">
              <div className="flex justify-between items-center text-white/90">
                <span className="font-bold">المنتج:</span>
                <span className="font-black">{service.name}</span>
              </div>
              <div className="flex justify-between items-center text-white/90">
                <span className="font-bold">السعر الأساسي:</span>
                <span className="font-black">{service.basePrice} ريال</span>
              </div>
              <div className="flex justify-between items-center text-white/90">
                <span className="font-bold">الكمية:</span>
                <span className="font-black">{quantity} قارورة</span>
              </div>
              <div className="border-t border-white/20 pt-3 flex justify-between items-center text-white/90">
                <span className="font-bold">المجموع الفرعي:</span>
                <span className="font-black">{subtotal} ريال</span>
              </div>
              <div className="flex justify-between items-center text-white/90">
                <span className="font-bold">ضريبة القيمة المضافة (15%):</span>
                <span className="font-black">{vat} ريال</span>
              </div>
              <div className="border-t-2 border-white/30 pt-3 flex justify-between items-center">
                <span className="text-xl font-black text-white">الإجمالي:</span>
                <span className="text-3xl font-black text-white">{total} ريال</span>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-2xl p-3">
              <Banknote className="w-5 h-5 text-white" />
              <span className="text-sm text-white font-bold">الدفع نقداً عند الاستلام 💵</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-white border-2 border-gray-300 text-gray-700 rounded-2xl py-4 hover:bg-gray-50 transition-all shadow-lg hover:scale-105 active:scale-95 flex items-center justify-center gap-2 font-black"
          >
            <X className="w-5 h-5" strokeWidth={2.5} />
            <span>إلغاء</span>
          </button>
          <button
            type="submit"
            className="flex-1 relative group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600 rounded-2xl group-hover:scale-105 transition-transform"></div>
            <div className="relative text-white rounded-2xl py-4 flex items-center justify-center gap-2 font-black shadow-xl">
              <CheckCircle2 className="w-5 h-5" strokeWidth={2.5} />
              <span>تأكيد الطلب</span>
            </div>
          </button>
        </div>
      </form>
    </div>
  );
}
