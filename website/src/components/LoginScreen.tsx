import { User } from '../App';
import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Flame, Globe } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
  onBackToWebsite?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms, onBackToWebsite }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // بيانات الحساب التجريبي
  const DEMO_EMAIL = 'demo@ousifgroup.shop';
  const DEMO_PASSWORD = '123456';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    // التحقق من الحساب التجريبي فقط
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const demoUser: User = {
        name: 'أحمد العتيبي',
        email: DEMO_EMAIL,
        photoURL: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop'
      };
      
      // محاكاة تأخير API
      setTimeout(() => {
        setIsLoading(false);
        onLogin(demoUser);
      }, 800);
    } else {
      setTimeout(() => {
        setIsLoading(false);
        setError('بيانات الدخول غير صحيحة. الرجاء استخدام الحساب التجريبي أو إنشاء حساب جديد.');
      }, 800);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-100 to-gray-100 flex items-center justify-center p-4 relative overflow-hidden" dir="rtl">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-blue-400/30 to-slate-400/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-orange-400/30 to-red-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-slate-300/20 to-blue-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      {/* زر الرجوع للموقع */}
      {onBackToWebsite && (
        <button
          onClick={onBackToWebsite}
          className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-sm text-blue-600 px-6 py-3 rounded-2xl font-bold hover:scale-105 transition-all shadow-xl flex items-center gap-2"
        >
          <Globe className="w-5 h-5" />
          <span>الموقع</span>
        </button>
      )}
      
      <div className="max-w-md w-full relative z-10">
        {/* Logo & Branding */}
        <div className="text-center mb-8">
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 rounded-[2.5rem] blur-2xl opacity-60 animate-pulse"></div>
            <div className="relative w-28 h-28 bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl transform hover:scale-110 transition-all duration-300 hover:rotate-12">
              <Flame className="w-16 h-16 text-white" strokeWidth={2.5} />
            </div>
          </div>
          <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-slate-700 to-orange-600 text-4xl mb-3 font-black">Ousif Group</h1>
          <p className="text-slate-700 text-lg">توصيل الغاز.. بسرعة وأمان 🔥</p>
          <div className="flex items-center justify-center gap-2 mt-3">
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-slate-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-orange-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>

        {/* Login Card */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-white to-blue-50 rounded-[2rem] blur-xl opacity-80"></div>
          <div className="relative bg-white/80 backdrop-blur-2xl rounded-[2rem] shadow-2xl p-8 border-2 border-white/50">
            <h2 className="text-gray-800 text-center mb-6 text-2xl">تسجيل الدخول 🔐</h2>

            <form onSubmit={handleLogin} className="space-y-5">
              {/* Error Message */}
              {error && (
                <div className="relative overflow-hidden bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-300 rounded-2xl p-4 animate-shake">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white">⚠️</span>
                    </div>
                    <p className="text-sm text-red-700 flex-1">{error}</p>
                  </div>
                </div>
              )}

              {/* Email */}
              <div>
                <label className="block text-sm text-gray-700 mb-3 pr-1 font-medium flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-600" />
                  البريد الإلكتروني
                </label>
                <div className="relative group">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-5 py-4 bg-gradient-to-br from-gray-50 to-blue-50/30 border-2 border-blue-200 rounded-2xl text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-all group-hover:border-blue-300"
                    placeholder="name@ousifgroup.shop"
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2">
                    <Mail className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm text-gray-700 mb-3 pr-1 font-medium flex items-center gap-2">
                  <Lock className="w-4 h-4 text-slate-600" />
                  كلمة المرور
                </label>
                <div className="relative group">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-5 py-4 bg-gradient-to-br from-gray-50 to-slate-50/30 border-2 border-slate-200 rounded-2xl text-gray-800 placeholder-gray-400 focus:outline-none focus:border-slate-600 focus:bg-white transition-all group-hover:border-slate-300"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-slate-700 transition-all transform hover:scale-110"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Forgot Password */}
              <div className="text-left">
                <button
                  type="button"
                  onClick={onForgotPassword}
                  className="text-sm text-blue-600 hover:text-blue-800 transition-colors font-medium hover:underline"
                >
                  نسيت كلمة المرور؟ 🔑
                </button>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="relative w-full overflow-hidden group disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600 rounded-2xl group-hover:scale-105 transition-transform"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-slate-600 to-orange-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
                <div className="relative text-white py-4 rounded-2xl font-medium shadow-lg flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>جاري التحقق...</span>
                    </>
                  ) : (
                    <span>تسجيل الدخول ✨</span>
                  )}
                </div>
              </button>
            </form>

            {/* Sign Up */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                ليس لديك حساب؟{' '}
                <button
                  onClick={onSignUp}
                  className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-600 font-bold hover:from-blue-700 hover:to-orange-700 transition-all"
                >
                  إنشاء حساب جديد ✨
                </button>
              </p>
            </div>

            {/* Privacy & Terms */}
            <div className="mt-6 flex items-center justify-center gap-4 text-xs text-gray-500">
              <button onClick={onPrivacy} className="hover:text-blue-600 transition-colors font-medium">
                سياسة الخصوصية
              </button>
              <div className="w-1.5 h-1.5 bg-blue-300 rounded-full"></div>
              <button onClick={onTerms} className="hover:text-blue-600 transition-colors font-medium">
                شروط الاستخدام
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 space-y-2">
          <p className="text-slate-700 text-sm font-medium">
            © 2024 Ousif Group - جميع الحقوق محفوظة
          </p>
          <p className="text-slate-600 text-xs font-medium">
            http://ousifgroup.shop
          </p>
        </div>
      </div>
    </div>
  );
}