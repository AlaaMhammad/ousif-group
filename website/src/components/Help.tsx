import { ArrowRight, Phone, MessageCircle, Mail } from 'lucide-react';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  return (
    <div className="p-4 pb-24 bg-gradient-to-br from-slate-50 via-blue-50 to-gray-50 min-h-screen" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-blue-700 hover:text-blue-900 bg-white/60 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all"
        >
          <ArrowRight className="w-6 h-6" strokeWidth={2.5} />
        </button>
        <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-slate-700 to-orange-600 text-2xl font-black">المساعدة والدعم 💬</h2>
      </div>

      <div className="space-y-4">
        {/* Contact Options */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-all"></div>
          <div className="relative bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600 rounded-2xl p-6 text-white shadow-lg">
            <h3 className="text-white mb-3 font-black text-xl">هل تحتاج مساعدة؟ 🤝</h3>
            <p className="text-sm text-white/90 mb-4 font-medium">نحن هنا لمساعدتك على مدار الساعة</p>
            <div className="grid grid-cols-2 gap-3">
              <a href="tel:+966555123456" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-4 flex flex-col items-center gap-2 transition-all hover:scale-105 active:scale-95">
                <Phone className="w-6 h-6 text-white" />
                <span className="text-xs text-white font-bold">اتصل بنا</span>
              </a>
              <a href="https://wa.me/966555123456" target="_blank" rel="noopener noreferrer" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-4 flex flex-col items-center gap-2 transition-all hover:scale-105 active:scale-95">
                <MessageCircle className="w-6 h-6 text-white" />
                <span className="text-xs text-white font-bold">واتساب</span>
              </a>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-blue-100">
          <h3 className="text-gray-800 mb-4 font-black text-xl flex items-center gap-2">
            <span>❓</span>
            الأسئلة الشائعة
          </h3>
          <div className="space-y-3">
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                كيف أطلب قارورة غاز؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                يمكنك طلب قارورة الغاز من خلال الضغط على زر "طلب جديد" في الشريط السفلي، ثم اختيار حجم القارورة وملء البيانات المطلوبة.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                كم تستغرق عملية التوصيل؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نلتزم بتوصيل قارورة الغاز خلال 30-60 دقيقة من تأكيد الطلب، حسب الموقع والظروف الجوية.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                هل يمكنني إلغاء الطلب؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، يمكنك إلغاء الطلب قبل وصول مندوب التوصيل بساعة على الأقل دون أي رسوم.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                ما هي طرق الدفع المتاحة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                حالياً نوفر الدفع النقدي عند الاستلام. قريباً سنضيف طرق دفع إلكترونية.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                هل قوارير الغاز أصلية ومعتمدة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، جميع قوارير الغاز لدينا أصلية ومعتمدة من الهيئات السعودية المختصة، مع التزامنا الكامل بمعايير السلامة.
              </p>
            </details>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">معلومات التواصل</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📧</span>
              <div>
                <p className="text-gray-600">البريد الإلكتروني</p>
                <p className="text-gray-800">support@ousifgroup.shop</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📱</span>
              <div>
                <p className="text-gray-600">رقم الجوال</p>
                <p className="text-gray-800">+966 555 123 456</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">🌐</span>
              <div>
                <p className="text-gray-600">الموقع الإلكتروني</p>
                <p className="text-gray-800">http://ousifgroup.shop</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">⏰</span>
              <div>
                <p className="text-gray-600">ساعات العمل</p>
                <p className="text-gray-800">24/7 على مدار الساعة</p>
              </div>
            </div>
          </div>
        </div>

        {/* Report Issue */}
        <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl py-4 transition-all shadow-md">
          الإبلاغ عن مشكلة
        </button>
      </div>
    </div>
  );
}