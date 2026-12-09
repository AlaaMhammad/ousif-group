import { User } from '../App';
import { UserCircle, HelpCircle, FileText, Shield, LogOut, Trash2, ChevronLeft, Star, Award, Crown, Heart, Flame } from 'lucide-react';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onAccountInfo: () => void;
  onSettings: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onDeleteAccount: () => void;
}

export function Profile({ user, onLogout, onAccountInfo, onSettings, onHelp, onPrivacy, onTerms, onDeleteAccount }: ProfileProps) {
  return (
    <div className="p-4 pb-24 bg-gradient-to-br from-slate-50 via-blue-50 to-gray-50 min-h-screen" dir="rtl">
      {/* Profile Header - Redesigned */}
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600 rounded-[2rem] blur-2xl opacity-40 animate-pulse"></div>
        <div className="relative bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 rounded-[2rem] p-8 shadow-2xl overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-16 -translate-x-16 blur-xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-5 mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-white rounded-full blur-xl opacity-50"></div>
                <img 
                  src={user.photoURL} 
                  alt={user.name}
                  className="relative w-28 h-28 rounded-full border-4 border-white/50 shadow-2xl"
                />
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full border-4 border-blue-600 flex items-center justify-center shadow-lg">
                  <span className="text-white text-sm">✓</span>
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-white mb-2 text-2xl font-black">{user.name}</h2>
                <p className="text-blue-100 text-sm mb-3 font-medium">{user.email}</p>
                <div className="flex items-center gap-2">
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 shadow-lg border-2 border-white/30">
                    <Crown className="w-4 h-4 text-white fill-white" />
                    <span className="text-xs text-white font-bold">عضو VIP</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white/15 backdrop-blur-md rounded-2xl p-5 text-center border-2 border-white/20 hover:scale-105 transition-transform">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <Heart className="w-6 h-6 text-white fill-white" />
                </div>
                <p className="text-white/90 text-sm mb-1">نقاط الولاء</p>
                <p className="text-3xl text-white font-black">250</p>
              </div>
              <div className="bg-white/15 backdrop-blur-md rounded-2xl p-5 text-center border-2 border-white/20 hover:scale-105 transition-transform">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🔥</span>
                </div>
                <p className="text-white/90 text-sm mb-1">طلبات مكتملة</p>
                <p className="text-3xl text-white font-black">12</p>
              </div>
              <div className="bg-white/15 backdrop-blur-md rounded-2xl p-5 text-center border-2 border-white/20 hover:scale-105 transition-transform">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">⚡</span>
                </div>
                <p className="text-white/90 text-sm mb-1">عضو منذ</p>
                <p className="text-3xl text-white font-black">6</p>
                <p className="text-xs text-blue-100">أشهر</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions - Redesigned */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-4 pr-1 flex items-center gap-2 text-lg font-bold">
          <Flame className="w-6 h-6 text-orange-600" />
          إجراءات سريعة
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={onAccountInfo}
            className="relative group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-700 rounded-3xl blur-lg opacity-0 group-hover:opacity-40 transition-all"></div>
            <div className="relative bg-white rounded-3xl p-6 shadow-lg border-2 border-blue-100 hover:shadow-2xl hover:scale-105 transition-all active:scale-95">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <UserCircle className="w-7 h-7 text-blue-600" strokeWidth={2.5} />
              </div>
              <p className="text-gray-800 font-bold text-center">معلومات الحساب</p>
            </div>
          </button>
          
          <button 
            onClick={onHelp}
            className="relative group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-purple-600 rounded-3xl blur-lg opacity-0 group-hover:opacity-40 transition-all"></div>
            <div className="relative bg-white rounded-3xl p-6 shadow-lg border-2 border-purple-100 hover:shadow-2xl hover:scale-105 transition-all active:scale-95">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <HelpCircle className="w-7 h-7 text-purple-600" strokeWidth={2.5} />
              </div>
              <p className="text-gray-800 font-bold text-center">المساعدة والدعم</p>
            </div>
          </button>
        </div>
      </div>

      {/* Settings Menu - Redesigned */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-4 pr-1 flex items-center gap-2 text-lg font-bold">
          <Shield className="w-6 h-6 text-purple-500" />
          الخصوصية والأمان
        </h3>
        <div className="bg-white rounded-3xl shadow-lg border-2 border-purple-100 overflow-hidden">
          <button 
            onClick={onTerms}
            className="w-full p-5 flex items-center justify-between hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all border-b-2 border-purple-100 group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6 text-purple-600" strokeWidth={2.5} />
              </div>
              <span className="text-gray-800 font-bold">الشروط والأحكام</span>
            </div>
            <ChevronLeft className="w-5 h-5 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
          </button>
          
          <button 
            onClick={onPrivacy}
            className="w-full p-5 flex items-center justify-between hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-green-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6 text-emerald-600" strokeWidth={2.5} />
              </div>
              <span className="text-gray-800 font-bold">سياسة الخصوصية</span>
            </div>
            <ChevronLeft className="w-5 h-5 text-gray-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
          </button>
        </div>
      </div>

      {/* App Info - Redesigned */}
      <div className="relative mb-8 group">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-slate-400 to-orange-400 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-all"></div>
        <div className="relative bg-gradient-to-br from-blue-50 via-slate-50 to-orange-50 rounded-3xl p-6 border-2 border-blue-200 shadow-lg">
          <div className="flex items-center gap-4 mb-5">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-orange-600 rounded-2xl blur-lg opacity-60 animate-pulse"></div>
              <div className="relative w-16 h-16 bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 rounded-2xl flex items-center justify-center shadow-xl">
                <Flame className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
            </div>
            <div>
              <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-slate-700 to-orange-600 font-black text-xl">Ousif Group</h4>
              <p className="text-slate-600 font-bold">خدمة توصيل الغاز السريعة</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between bg-white/60 rounded-2xl p-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center">
                  <span className="text-sm">📱</span>
                </div>
                <span className="text-gray-700 font-medium">الإصدار</span>
              </div>
              <span className="text-gray-800 font-bold">1.0.0</span>
            </div>
            <div className="flex items-center justify-between bg-white/60 rounded-2xl p-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl flex items-center justify-center">
                  <span className="text-sm">🌐</span>
                </div>
                <span className="text-gray-700 font-medium">اللغة</span>
              </div>
              <span className="text-gray-800 font-bold">العربية</span>
            </div>
          </div>
        </div>
      </div>

      {/* Logout Button - Redesigned */}
      <button
        onClick={onLogout}
        className="relative w-full mb-4 group overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-rose-600 rounded-3xl group-hover:scale-105 transition-transform"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-rose-500 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
        <div className="relative text-white rounded-3xl py-4 flex items-center justify-center gap-3 font-bold shadow-xl">
          <LogOut className="w-6 h-6" strokeWidth={2.5} />
          <span className="text-lg">تسجيل الخروج</span>
        </div>
      </button>

      {/* Delete Account Button - Redesigned */}
      <button
        onClick={onDeleteAccount}
        className="w-full bg-white hover:bg-red-50 text-gray-600 hover:text-red-600 rounded-3xl py-4 flex items-center justify-center gap-3 transition-all border-2 border-gray-200 hover:border-red-300 font-bold shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
      >
        <Trash2 className="w-5 h-5" strokeWidth={2.5} />
        <span>حذف الحساب نهائياً</span>
      </button>

      {/* Footer */}
      <div className="mt-8 text-center space-y-2">
        <p className="text-sm text-slate-700 font-bold">
          © 2024 Ousif Group - جميع الحقوق محفوظة
        </p>
        <p className="text-sm text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-slate-600 to-orange-600 font-bold">
          http://ousifgroup.shop
        </p>
      </div>
    </div>
  );
}