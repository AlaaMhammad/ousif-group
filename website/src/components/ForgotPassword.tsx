import { useState } from 'react';
import { ArrowRight, Flame } from 'lucide-react';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // محاكاة إرسال البريد الإلكتروني
    setTimeout(() => {
      setSubmitted(true);
    }, 500);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden" dir="rtl">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-500/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-md w-full bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20 relative z-10">
          <div className="text-center mb-6">
            <div className="inline-block bg-green-100 p-6 rounded-full mb-4">
              <span className="text-5xl">✅</span>
            </div>
            <h2 className="text-gray-800 mb-2">تم الإرسال بنجاح</h2>
            <p className="text-gray-600">
              تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني
            </p>
          </div>
          <button
            onClick={onBack}
            className="w-full bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 hover:from-blue-700 hover:via-blue-800 hover:to-blue-900 text-white rounded-2xl py-4 transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
          >
            العودة لتسجيل الدخول
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-100 to-gray-100 flex items-center justify-center p-4 relative overflow-hidden" dir="rtl">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
      
      <div className="max-w-md w-full relative z-10">
        <button
          onClick={onBack}
          className="mb-4 text-blue-700 hover:text-blue-900 flex items-center gap-2 transition-colors font-bold bg-white/60 backdrop-blur-sm px-5 py-3 rounded-2xl shadow-lg hover:scale-105 active:scale-95"
        >
          <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
          <span>رجوع</span>
        </button>

        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border-2 border-white/50">
          <div className="text-center mb-8">
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 rounded-[2rem] blur-2xl opacity-60 animate-pulse"></div>
              <div className="relative w-24 h-24 bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 rounded-[2rem] flex items-center justify-center shadow-2xl transform hover:scale-110 transition-all duration-300 hover:rotate-12">
                <Flame className="w-12 h-12 text-white" strokeWidth={2.5} />
              </div>
            </div>
            <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-slate-700 to-orange-600 text-2xl mb-2 font-black">نسيت كلمة المرور؟ 🔑</h2>
            <p className="text-slate-700 font-medium">أدخل بريدك الإلكتروني لاستعادة كلمة المرور</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm text-gray-700 mb-2 pr-1">البريد الإلكتروني</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full bg-gray-50/50 backdrop-blur-sm rounded-2xl py-4 px-5 border-2 border-gray-200 focus:border-orange-500 focus:bg-white focus:outline-none transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 hover:from-blue-700 hover:via-blue-800 hover:to-blue-900 text-white rounded-2xl py-4 px-6 transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
            >
              إرسال رابط الاستعادة
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}