import { useState } from 'react';
import { Flame, Download, Users, Clock, Shield, Star, ArrowLeft, Phone, Mail, MapPin, Send, ExternalLink, Code, Lightbulb, Rocket, Menu, X, ChevronDown } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onBlogPost?: (postId: string) => void;
}

export function LandingPage({ onGetStarted, onBlogPost }: LandingPageProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // محاكاة إرسال النموذج
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setContactForm({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Flame className="w-7 h-7 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600">Ousif Group</h1>
                <p className="text-xs text-gray-600 font-medium">توصيل الغاز بسرعة وأمان</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('features')} className="text-gray-700 hover:text-blue-600 font-bold transition-colors">المميزات</button>
              <button onClick={() => scrollToSection('testimonials')} className="text-gray-700 hover:text-blue-600 font-bold transition-colors">آراء العملاء</button>
              <button onClick={() => scrollToSection('download')} className="text-gray-700 hover:text-blue-600 font-bold transition-colors">التحميل</button>
              <button onClick={() => scrollToSection('blog')} className="text-gray-700 hover:text-blue-600 font-bold transition-colors">المدونة</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-600 font-bold transition-colors">اتصل بنا</button>
              <button onClick={onGetStarted} className="bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600 text-white px-6 py-3 rounded-2xl font-bold hover:scale-105 transition-transform shadow-lg">
                ابدأ الآن
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-gray-700">
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="md:hidden pb-4 space-y-3">
              <button onClick={() => scrollToSection('features')} className="block w-full text-right text-gray-700 hover:text-blue-600 font-bold py-2">المميزات</button>
              <button onClick={() => scrollToSection('testimonials')} className="block w-full text-right text-gray-700 hover:text-blue-600 font-bold py-2">آراء العملاء</button>
              <button onClick={() => scrollToSection('download')} className="block w-full text-right text-gray-700 hover:text-blue-600 font-bold py-2">التحميل</button>
              <button onClick={() => scrollToSection('blog')} className="block w-full text-right text-gray-700 hover:text-blue-600 font-bold py-2">المدونة</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-right text-gray-700 hover:text-blue-600 font-bold py-2">اتصل بنا</button>
              <button onClick={onGetStarted} className="w-full bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600 text-white px-6 py-3 rounded-2xl font-bold">
                ابدأ الآن
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-slate-50 to-orange-50"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-orange-400/20 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-bold mb-6 animate-bounce">
                🔥 متوفر الآن في الرياض
              </div>
              <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600">
                  توصيل قوارير الغاز
                </span>
                <br />
                <span className="text-gray-800">بسرعة وأمان لمنزلك</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                احصل على قوارير الغاز المنزلية بجودة عالية وتوصيل فوري. خدمة احترافية متاحة 24/7 مع ضمان السلامة والأمان.
              </p>
              <div className="flex flex-wrap gap-4">
                <button onClick={onGetStarted} className="bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-xl flex items-center gap-2">
                  اطلب الآن
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button onClick={() => scrollToSection('download')} className="bg-white text-gray-800 px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-xl border-2 border-gray-200">
                  حمل التطبيق
                </button>
              </div>
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div>
                  <p className="text-3xl font-black text-blue-600">2500+</p>
                  <p className="text-sm text-gray-600 font-medium">عميل راضٍ</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-slate-700">98%</p>
                  <p className="text-sm text-gray-600 font-medium">تقييم ممتاز</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-orange-600">24/7</p>
                  <p className="text-sm text-gray-600 font-medium">خدمة متواصلة</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-orange-600 rounded-3xl blur-3xl opacity-20"></div>
              <img 
                src="https://images.unsplash.com/photo-1605108222700-0d605d9ebafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY2OTg2NDQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="تطبيق Ousif Group"
                className="relative rounded-3xl shadow-2xl transform hover:scale-105 transition-transform"
              />
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-blue-600" />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600">
                لماذا Ousif Group؟
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نقدم خدمة توصيل قوارير الغاز بأعلى معايير الجودة والأمان
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-3xl hover:scale-105 transition-transform shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mb-6 shadow-xl">
                <Clock className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-black mb-4 text-blue-900">توصيل سريع</h3>
              <p className="text-gray-700 leading-relaxed">
                نصل إليك في أقل من ساعة في جميع أنحاء الرياض. فريقنا جاهز دائماً لخدمتك في أي وقت.
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-8 rounded-3xl hover:scale-105 transition-transform shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-slate-600 to-slate-700 rounded-2xl flex items-center justify-center mb-6 shadow-xl">
                <Shield className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-black mb-4 text-slate-900">أمان وجودة</h3>
              <p className="text-gray-700 leading-relaxed">
                قوارير معتمدة بأعلى معايير السلامة. نضمن جودة المنتج وسلامة التوصيل بنسبة 100%.
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-3xl hover:scale-105 transition-transform shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-600 to-orange-700 rounded-2xl flex items-center justify-center mb-6 shadow-xl">
                <Star className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-black mb-4 text-orange-900">أسعار منافسة</h3>
              <p className="text-gray-700 leading-relaxed">
                أسعار عادلة وشفافة مع عروض خاصة للعملاء الدائمين. قيمة حقيقية لكل ريال تدفعه.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-gradient-to-br from-blue-50 via-slate-50 to-orange-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600">
                ماذا يقول عملاؤنا
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              آراء حقيقية من عملاء راضين عن خدماتنا
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-xl hover:scale-105 transition-transform">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "خدمة ممتازة وسريعة جداً! وصلوا في أقل من نصف ساعة والسعر كان معقول. أنصح الجميع بالتعامل معهم."
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
                  alt="أحمد العتيبي"
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-bold text-gray-900">أحمد العتيبي</p>
                  <p className="text-sm text-gray-600">الرياض</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl hover:scale-105 transition-transform">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "التطبيق سهل الاستخدام والخدمة احترافية. الموظفين محترمين ومواعيدهم دقيقة. تجربة رائعة!"
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                  alt="فاطمة المطيري"
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-bold text-gray-900">فاطمة المطيري</p>
                  <p className="text-sm text-gray-600">الرياض</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl hover:scale-105 transition-transform">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "أفضل خدمة توصيل غاز في الرياض. الأسعار واضحة والقوارير نظيفة وآمنة. شكراً لكم!"
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
                  alt="خالد السالم"
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-bold text-gray-900">خالد السالم</p>
                  <p className="text-sm text-gray-600">الرياض</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-4 bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black mb-4 text-white">
              حمل التطبيق الآن
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              متوفر على جميع الأجهزة - ابدأ الطلب في دقائق
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            <button className="bg-black text-white px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-xl flex items-center gap-3">
              <Download className="w-6 h-6" />
              <div className="text-right">
                <p className="text-xs">حمل من</p>
                <p className="text-lg">App Store</p>
              </div>
            </button>
            <button className="bg-black text-white px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-xl flex items-center gap-3">
              <Download className="w-6 h-6" />
              <div className="text-right">
                <p className="text-xs">حمل من</p>
                <p className="text-lg">Google Play</p>
              </div>
            </button>
          </div>

          <div className="text-center mt-12">
            <p className="text-white/80 text-sm">
              أو استخدم النسخة الويب مباشرة
            </p>
            <button onClick={onGetStarted} className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-xl mt-4">
              افتح التطبيق الآن
            </button>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600">
                مدونة Ousif Group
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              مقالات تقنية وتطويرية من شريكنا التقني Hoska Dev
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div onClick={() => onBlogPost?.('react-native-development')} className="group cursor-pointer">
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:scale-105 transition-transform">
                <img 
                  src="https://images.unsplash.com/photo-1605108222700-0d605d9ebafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY2OTg2NDQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="React Native"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Code className="w-5 h-5 text-blue-600" />
                    <span className="text-sm text-blue-600 font-bold">تطوير التطبيقات</span>
                  </div>
                  <h3 className="text-xl font-black mb-3 text-gray-900 group-hover:text-blue-600 transition-colors">
                    دليل شامل لتطوير تطبيقات React Native احترافية
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    تعلم كيف قامت Hoska Dev ببناء تطبيق Ousif Group باستخدام أحدث تقنيات React Native...
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">15 دقيقة قراءة</span>
                    <span className="text-blue-600 font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                      اقرأ المزيد
                      <ArrowLeft className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div onClick={() => onBlogPost?.('mobile-app-architecture')} className="group cursor-pointer">
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:scale-105 transition-transform">
                <img 
                  src="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwdGVhbXxlbnwxfHx8fDE3NjcwNjAzMzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="App Architecture"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Lightbulb className="w-5 h-5 text-slate-600" />
                    <span className="text-sm text-slate-600 font-bold">هندسة البرمجيات</span>
                  </div>
                  <h3 className="text-xl font-black mb-3 text-gray-900 group-hover:text-slate-600 transition-colors">
                    بنية تطبيقات الموبايل: دروس من مشاريع Hoska Dev
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    اكتشف كيف نصمم بنية تطبيقات قابلة للتطوير والصيانة في Hoska Dev...
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">12 دقيقة قراءة</span>
                    <span className="text-slate-600 font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                      اقرأ المزيد
                      <ArrowLeft className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div onClick={() => onBlogPost?.('modern-web-development')} className="group cursor-pointer">
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:scale-105 transition-transform">
                <img 
                  src="https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGUlMjBzY3JlZW58ZW58MXx8fHwxNzY3MDg2Njg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Web Development"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Rocket className="w-5 h-5 text-orange-600" />
                    <span className="text-sm text-orange-600 font-bold">تطوير الويب</span>
                  </div>
                  <h3 className="text-xl font-black mb-3 text-gray-900 group-hover:text-orange-600 transition-colors">
                    تقنيات تطوير الويب الحديثة مع Hoska Dev
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    استكشف أحدث تقنيات تطوير الويب التي نستخدمها في Hoska Dev لبناء تطبيقات سريعة...
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">18 دقيقة قراءة</span>
                    <span className="text-orange-600 font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                      اقرأ المزيد
                      <ArrowLeft className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-br from-blue-50 via-slate-50 to-orange-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600">
                تواصل معنا
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نحن هنا للإجابة على جميع استفساراتك
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-black mb-6 text-gray-900">معلومات الاتصال</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 mb-1">الهاتف</p>
                    <p className="text-gray-600" dir="ltr">+966 50 123 4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-slate-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 mb-1">البريد الإلكتروني</p>
                    <p className="text-gray-600">info@ousifgroup.shop</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 mb-1">العنوان</p>
                    <p className="text-gray-600">الرياض، المملكة العربية السعودية</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-white rounded-2xl shadow-lg">
                <p className="font-bold text-gray-900 mb-3">شريكنا التقني</p>
                <a 
                  href="https://hoskadev.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-blue-600 hover:text-blue-700 transition-colors group"
                >
                  <Code className="w-5 h-5" />
                  <span className="font-bold">Hoska Dev</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <p className="text-sm text-gray-600 mt-2">
                  شركة متخصصة في تطوير التطبيقات والحلول التقنية
                </p>
              </div>
            </div>

            <form onSubmit={handleContactSubmit} className="bg-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-black mb-6 text-gray-900">أرسل رسالة</h3>
              
              {formSubmitted && (
                <div className="mb-6 p-4 bg-green-100 border-2 border-green-300 rounded-2xl">
                  <p className="text-green-700 font-bold text-center">
                    ✅ تم إرسال رسالتك بنجاح! سنتواصل معك قريباً
                  </p>
                </div>
              )}

              <div className="space-y-5">
                <div>
                  <label className="block text-sm text-gray-700 mb-2 font-bold">الاسم</label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-600 transition-colors"
                    placeholder="اسمك الكامل"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2 font-bold">البريد الإلكتروني</label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-600 transition-colors"
                    placeholder="email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2 font-bold">رقم الهاتف</label>
                  <input
                    type="tel"
                    required
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-600 transition-colors"
                    placeholder="+966 50 123 4567"
                    dir="ltr"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2 font-bold">الرسالة</label>
                  <textarea
                    required
                    rows={4}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-600 transition-colors resize-none"
                    placeholder="كيف يمكننا مساعدتك؟"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 via-slate-700 to-orange-600 text-white py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-lg flex items-center justify-center gap-2"
                >
                  إرسال الرسالة
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-slate-900 to-blue-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 rounded-xl flex items-center justify-center">
                  <Flame className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <span className="text-xl font-black">Ousif Group</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                خدمة توصيل قوارير الغاز الأولى في الرياض. نقدم خدمة سريعة وآمنة 24/7.
              </p>
            </div>

            <div>
              <h4 className="font-black mb-4">روابط سريعة</h4>
              <ul className="space-y-2">
                <li><button onClick={() => scrollToSection('features')} className="text-gray-400 hover:text-white transition-colors">المميزات</button></li>
                <li><button onClick={() => scrollToSection('testimonials')} className="text-gray-400 hover:text-white transition-colors">آراء العملاء</button></li>
                <li><button onClick={() => scrollToSection('download')} className="text-gray-400 hover:text-white transition-colors">التحميل</button></li>
                <li><button onClick={() => scrollToSection('blog')} className="text-gray-400 hover:text-white transition-colors">المدونة</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-black mb-4">الخدمات</h4>
              <ul className="space-y-2 text-gray-400">
                <li>قارورة 12 كجم</li>
                <li>قارورة 20 كجم</li>
                <li>قارورة 45 كجم</li>
                <li>توصيل سريع</li>
              </ul>
            </div>

            <div>
              <h4 className="font-black mb-4">تواصل معنا</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-gray-400">
                  <Phone className="w-4 h-4" />
                  <span dir="ltr">+966 50 123 4567</span>
                </li>
                <li className="flex items-center gap-2 text-gray-400">
                  <Mail className="w-4 h-4" />
                  <span>info@ousifgroup.shop</span>
                </li>
                <li>
                  <a 
                    href="https://hoskadev.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <Code className="w-4 h-4" />
                    <span>Powered by Hoska Dev</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-gray-400 mb-2">
              © 2024 Ousif Group - جميع الحقوق محفوظة
            </p>
            <p className="text-sm text-gray-500">
              تم التطوير بواسطة{' '}
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 font-bold"
              >
                Hoska Dev
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}