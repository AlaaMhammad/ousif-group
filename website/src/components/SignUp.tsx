import { useState } from 'react';
import { User } from '../App';
import { User as UserIcon, Mail, Lock, Eye, EyeOff, ArrowRight, Crown, Flame } from 'lucide-react';

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!agreedToTerms) {
      setError('يجب الموافقة على شروط الاستخدام وسياسة الخصوصية للمتابعة');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setError('كلمة المرور غير متطابقة');
      return;
    }

    if (formData.password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    setIsLoading(true);

    const newUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    };
    
    setTimeout(() => {
      setIsLoading(false);
      onSignUp(newUser);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-100 to-gray-100 flex items-center justify-center p-4 relative overflow-hidden" dir="rtl">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-blue-400/30 to-slate-400/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-orange-400/30 to-red-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-slate-300/20 to-blue-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-md w-full relative z-10">
        <button
          onClick={onBack}
          className="mb-6 text-blue-700 hover:text-blue-900 flex items-center gap-2 transition-all font-bold bg-white/60 backdrop-blur-sm px-5 py-3 rounded-2xl shadow-lg hover:scale-105 active:scale-95"
        >
          <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
          <span>رجوع</span>
        </button>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-white to-blue-50 rounded-[2rem] blur-xl opacity-80"></div>
          <div className="relative bg-white/80 backdrop-blur-2xl rounded-[2rem] shadow-2xl p-8 border-2 border-white/50">
            <div className="text-center mb-8">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 rounded-[2.5rem] blur-2xl opacity-60 animate-pulse"></div>
                <div className="relative w-28 h-28 bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl transform hover:scale-110 transition-all duration-300 hover:rotate-12">
                  <Flame className="w-16 h-16 text-white" strokeWidth={2.5} />
                </div>
              </div>
              <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-slate-700 to-orange-600 text-3xl mb-3 font-black">إنشاء حساب جديد 🔥</h2>
              <p className="text-slate-700 font-bold">انضم إلى Ousif Group واستمتع بخدماتنا ✨</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Error Message */}
              {error && (
                <div className="relative overflow-hidden bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-300 rounded-2xl p-4 animate-shake">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white">⚠️</span>
                    </div>
                    <p className="text-sm text-red-700 flex-1 font-medium">{error}</p>
                  </div>
                </div>
              )}

              {/* Name */}
              <div>
                <label className="block text-sm text-gray-700 mb-3 pr-1 font-medium flex items-center gap-2">
                  <UserIcon className="w-4 h-4 text-blue-600" strokeWidth={2.5} />
                  الاسم الكامل
                </label>
                <div className="relative group">
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="أحمد محمد"
                    className="w-full px-5 py-4 bg-gradient-to-br from-gray-50 to-blue-50/30 border-2 border-blue-200 rounded-2xl text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-all group-hover:border-blue-300"
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2">
                    <UserIcon className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" strokeWidth={2} />
                  </div>
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm text-gray-700 mb-3 pr-1 font-medium flex items-center gap-2">
                  <Mail className="w-4 h-4 text-slate-600" strokeWidth={2.5} />
                  البريد الإلكتروني
                </label>
                <div className="relative group">
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@ousifgroup.shop"
                    className="w-full px-5 py-4 bg-gradient-to-br from-gray-50 to-slate-50/30 border-2 border-slate-200 rounded-2xl text-gray-800 placeholder-gray-400 focus:outline-none focus:border-slate-600 focus:bg-white transition-all group-hover:border-slate-300"
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2">
                    <Mail className="w-5 h-5 text-gray-400 group-hover:text-slate-600 transition-colors" strokeWidth={2} />
                  </div>
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm text-gray-700 mb-3 pr-1 font-medium flex items-center gap-2">
                  <Lock className="w-4 h-4 text-orange-600" strokeWidth={2.5} />
                  كلمة المرور
                </label>
                <div className="relative group">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="••••••••"
                    className="w-full px-5 py-4 bg-gradient-to-br from-gray-50 to-orange-50/30 border-2 border-orange-200 rounded-2xl text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-600 focus:bg-white transition-all group-hover:border-orange-300"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-700 transition-all transform hover:scale-110"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" strokeWidth={2} /> : <Eye className="w-5 h-5" strokeWidth={2} />}
                  </button>
                </div>
                <p className="text-xs text-gray-600 mt-2 pr-1 font-medium">يجب أن تكون 6 أحرف على الأقل 🔒</p>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm text-gray-700 mb-3 pr-1 font-medium flex items-center gap-2">
                  <Lock className="w-4 h-4 text-gray-600" strokeWidth={2.5} />
                  تأكيد كلمة المرور
                </label>
                <div className="relative group">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    placeholder="••••••••"
                    className="w-full px-5 py-4 bg-gradient-to-br from-gray-50 to-gray-100/30 border-2 border-gray-200 rounded-2xl text-gray-800 placeholder-gray-400 focus:outline-none focus:border-gray-600 focus:bg-white transition-all group-hover:border-gray-300"
                  />
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-slate-100 to-orange-100 rounded-2xl animate-pulse opacity-50"></div>
                <div className="relative bg-gradient-to-br from-blue-50/80 via-slate-50/80 to-orange-50/80 backdrop-blur-sm border-2 border-blue-300 rounded-2xl p-5">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      required
                      checked={agreedToTerms}
                      onChange={(e) => setAgreedToTerms(e.target.checked)}
                      className="mt-1 w-6 h-6 text-blue-600 border-2 border-blue-300 rounded-lg focus:ring-blue-500 cursor-pointer accent-blue-600 transition-all hover:scale-110"
                    />
                    <span className="text-sm text-gray-700 flex-1 font-medium">
                      أوافق على{' '}
                      <button 
                        type="button"
                        onClick={onTerms}
                        className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-slate-700 hover:from-blue-700 hover:to-slate-800 underline font-bold"
                      >
                        شروط الاستخدام
                      </button>
                      {' '}و{' '}
                      <button 
                        type="button"
                        onClick={onPrivacy}
                        className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 underline font-bold"
                      >
                        سياسة الخصوصية
                      </button>
                      {' '}الخاصة بـ Ousif Group *
                    </span>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!agreedToTerms || isLoading}
                className="relative w-full overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600 rounded-2xl group-hover:scale-105 transition-transform"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-slate-600 to-orange-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
                <div className="relative text-white py-4 rounded-2xl font-bold shadow-lg flex items-center justify-center gap-3 text-lg">
                  {isLoading ? (
                    <>
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>جاري الإنشاء...</span>
                    </>
                  ) : (
                    <>
                      <Crown className="w-6 h-6" strokeWidth={2.5} />
                      <span>إنشاء الحساب</span>
                      <Flame className="w-5 h-5" strokeWidth={2.5} />
                    </>
                  )}
                </div>
              </button>
            </form>

            <div className="mt-6 text-center space-y-3">
              <p className="text-xs text-gray-600 font-medium">
                بإنشاء حساب، أنت تقر بأن عمرك 18 عاماً أو أكثر 🔞
              </p>
              <div className="flex items-center justify-center gap-2">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                <p className="text-xs text-slate-600 font-bold">
                  انضم لعائلة Ousif Group وتمتع بخدمة توصيل غاز سريعة
                </p>
                <div className="w-1.5 h-1.5 bg-orange-400 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 space-y-2">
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