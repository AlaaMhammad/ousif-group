import { User } from '../App';
import { useState } from 'react';
import { ArrowRight, Camera, Save } from 'lucide-react';

interface AccountInfoProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
}

export function AccountInfo({ user, onBack, onUpdateUser }: AccountInfoProps) {
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    photoURL: user.photoURL,
    phone: '',
    birthDate: ''
  });

  const avatarOptions = [
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
  ];

  const handleImageSelect = (imageUrl: string) => {
    setFormData({ ...formData, photoURL: imageUrl });
    setShowImagePicker(false);
  };

  const handleSave = () => {
    const updatedUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: formData.photoURL
    };
    onUpdateUser(updatedUser);
    onBack();
  };

  return (
    <div className="p-4 pb-24 bg-gradient-to-br from-slate-50 via-blue-50 to-gray-50 min-h-screen" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-blue-700 hover:text-blue-900 bg-white/60 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all"
        >
          <ArrowRight className="w-6 h-6" strokeWidth={2.5} />
        </button>
        <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-slate-700 to-orange-600 text-2xl font-black">معلومات الحساب</h2>
      </div>

      <div className="space-y-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-600 mb-1">الصورة الشخصية</label>
          <div className="flex items-center gap-4">
            <img 
              src={formData.photoURL} 
              alt={formData.name}
              className="w-16 h-16 rounded-full"
            />
            <button className="text-sm text-amber-600 hover:text-amber-700" onClick={() => setShowImagePicker(true)}>
              تغيير الصورة
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-600 mb-2">الاسم</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-200 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-600 mb-2">البريد الإلكتروني</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-200 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <button className="w-full bg-gradient-to-r from-purple-900 to-purple-950 hover:from-purple-950 hover:to-purple-900 text-amber-400 rounded-xl py-4 transition-all shadow-md" onClick={handleSave}>
          حفظ التغييرات
        </button>
      </div>

      {showImagePicker && (
        <div className="fixed top-0 left-0 right-0 bottom-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-4 rounded-lg shadow-lg">
            <h3 className="text-gray-800 mb-4">اختر صورة شخصية جديدة</h3>
            <div className="grid grid-cols-4 gap-4">
              {avatarOptions.map((url, index) => (
                <img
                  key={index}
                  src={url}
                  alt="Avatar"
                  className="w-16 h-16 rounded-full cursor-pointer"
                  onClick={() => handleImageSelect(url)}
                />
              ))}
            </div>
            <button
              className="mt-4 w-full bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl py-4 transition-all"
              onClick={() => setShowImagePicker(false)}
            >
              إلغاء
            </button>
          </div>
        </div>
      )}
    </div>
  );
}