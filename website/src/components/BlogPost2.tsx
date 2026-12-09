import { ArrowRight, ExternalLink, Lightbulb, Layers, Database, Server, Cloud, Lock, Users, Code } from 'lucide-react';

interface BlogPost2Props {
  onBack: () => void;
}

export function BlogPost2({ onBack }: BlogPost2Props) {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-600 via-gray-700 to-slate-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="mb-6 text-white hover:text-white/80 flex items-center gap-2 transition-all font-bold bg-white/20 backdrop-blur-sm px-5 py-3 rounded-2xl hover:scale-105"
          >
            <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            <span>العودة للموقع</span>
          </button>
          
          <div className="flex items-center gap-3 mb-6">
            <Lightbulb className="w-8 h-8" />
            <span className="text-lg font-bold">هندسة البرمجيات</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
            بنية تطبيقات الموبايل الحديثة: دروس مستفادة من مشاريع Hoska Dev
          </h1>
          
          <div className="flex items-center gap-6 text-white/90">
            <span>بقلم فريق Hoska Dev</span>
            <span>•</span>
            <span>12 دقيقة قراءة</span>
            <span>•</span>
            <span>ديسمبر 2024</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <img 
          src="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwdGVhbXxlbnwxfHx8fDE3NjcwNjAzMzd8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Software Architecture"
          className="w-full h-96 object-cover rounded-3xl shadow-2xl mb-12"
        />

        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-black mb-6 text-gray-900">مقدمة: أهمية البنية السليمة في تطبيقات الموبايل</h2>
          
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-slate-700 font-bold underline">Hoska Dev</a>، نعتبر هندسة البرمجيات هي العمود الفقري لأي مشروع ناجح. بعد سنوات من تطوير عشرات التطبيقات، بما في ذلك تطبيق Ousif Group الرائد في توصيل قوارير الغاز، تعلمنا دروساً قيمة حول كيفية بناء تطبيقات قابلة للتوسع والصيانة.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            البنية السليمة ليست مجرد ترف تقني، بل هي ضرورة عملية. تطبيق ذو بنية جيدة يمكن تطويره وصيانته بسهولة، مما يوفر الوقت والمال على المدى الطويل. في هذا المقال، سنشارك الدروس المستفادة من تجربتنا في Hoska Dev، خاصة من مشروع Ousif Group الذي يخدم الآن آلاف المستخدمين في الرياض.
          </p>

          <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-8 rounded-3xl my-8 border-r-4 border-slate-600">
            <h3 className="text-xl font-black mb-4 text-slate-900 flex items-center gap-3">
              <Layers className="w-6 h-6" />
              ما هي البنية المعمارية للتطبيق؟
            </h3>
            <p className="text-gray-700 leading-relaxed">
              البنية المعمارية للتطبيق هي الهيكل العام الذي يحدد كيفية تنظيم الكود، كيفية تفاعل المكونات المختلفة مع بعضها، وكيفية تدفق البيانات داخل التطبيق. إنها مثل المخطط الهندسي للمبنى - تحدد كيف سيتم بناء كل شيء وكيف سيعمل معاً.
            </p>
          </div>

          <h2 className="text-3xl font-black mb-6 mt-12 text-gray-900">الطبقات الأساسية في بنية تطبيق Ousif Group</h2>
          
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            عند تصميم بنية تطبيق Ousif Group، اتبعنا في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-slate-700 font-bold underline">Hoska Dev</a> نهج البنية متعددة الطبقات (Layered Architecture). هذا النهج يفصل المسؤوليات المختلفة في طبقات منفصلة، مما يجعل الكود أكثر تنظيماً وأسهل في الصيانة.
          </p>

          <div className="grid md:grid-cols-3 gap-6 my-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl border-2 border-blue-300">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                <Layers className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-black text-blue-900 mb-3">طبقة العرض</h4>
              <p className="text-gray-700 text-sm leading-relaxed">
                المسؤولة عن واجهة المستخدم والتفاعل. تحتوي على جميع المكونات البصرية والشاشات.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl border-2 border-green-300">
              <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center mb-4">
                <Server className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-black text-green-900 mb-3">طبقة المنطق</h4>
              <p className="text-gray-700 text-sm leading-relaxed">
                تحتوي على قواعد العمل والمنطق البرمجي. تعالج البيانات وتطبق القواعد.
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl border-2 border-orange-300">
              <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center mb-4">
                <Database className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-black text-orange-900 mb-3">طبقة البيانات</h4>
              <p className="text-gray-700 text-sm leading-relaxed">
                مسؤولة عن التخزين والاسترجاع من قواعد البيانات أو APIs.
              </p>
            </div>
          </div>

          <h3 className="text-2xl font-black mb-4 text-gray-900">1. طبقة العرض (Presentation Layer)</h3>
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            طبقة العرض في تطبيق Ousif Group مصممة بعناية لتوفير تجربة مستخدم سلسة وبديهية. استخدمنا React Native مع مكونات مخصصة لضمان تصميم متسق عبر جميع الشاشات. كل شاشة في التطبيق (مثل HomeScreen، OrderForm، Profile) هي مكون مستقل يمكن اختباره وصيانته بشكل منفصل.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-slate-700 font-bold underline">Hoska Dev</a>، نؤمن بمبدأ "المكونات القابلة لإعادة الاستخدام". على سبيل المثال، زر الطلب (Order Button) الذي يظهر في أماكن متعددة في التطبيق هو مكون واحد يُستخدم في جميع الأماكن. هذا يضمن الاتساق ويسهل إجراء التعديلات في المستقبل.
          </p>

          <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-3xl my-8">
            <h3 className="text-xl font-black mb-4 text-gray-900 flex items-center gap-3">
              <Code className="w-6 h-6" />
              مثال على مكون قابل لإعادة الاستخدام
            </h3>
            <pre className="bg-gray-900 text-gray-100 p-6 rounded-2xl overflow-x-auto text-sm" dir="ltr">
{`// مكون الزر القابل لإعادة الاستخدام
export function PrimaryButton({ 
  title, 
  onPress, 
  icon, 
  loading 
}) {
  return (
    <button 
      onClick={onPress}
      disabled={loading}
      className="bg-gradient-to-r 
        from-blue-600 via-slate-700 
        to-orange-600 text-white 
        px-6 py-4 rounded-2xl 
        font-bold hover:scale-105 
        transition-transform"
    >
      {loading ? (
        <Spinner />
      ) : (
        <>
          {icon}
          <span>{title}</span>
        </>
      )}
    </button>
  );
}`}
            </pre>
          </div>

          <h3 className="text-2xl font-black mb-4 text-gray-900">2. طبقة المنطق (Business Logic Layer)</h3>
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            طبقة المنطق تحتوي على جميع قواعد العمل الخاصة بتطبيق Ousif Group. على سبيل المثال، حساب سعر الطلب بناءً على نوع القارورة وإضافة ضريبة القيمة المضافة 15% يتم في هذه الطبقة. هذا الفصل بين المنطق والعرض يجعل من السهل تعديل القواعد دون التأثير على واجهة المستخدم.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-slate-700 font-bold underline">Hoska Dev</a>، نستخدم ما يسمى بـ "Custom Hooks" في React لتغليف المنطق المشترك. على سبيل المثال، لدينا hook يسمى useOrderCalculation يحسب السعر النهائي للطلب:
          </p>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-3xl my-8">
            <pre className="bg-gray-900 text-gray-100 p-6 rounded-2xl overflow-x-auto text-sm" dir="ltr">
{`// Custom Hook لحساب الطلب
function useOrderCalculation(serviceType, quantity) {
  const basePrice = getBasePrice(serviceType);
  const subtotal = basePrice * quantity;
  const vat = subtotal * 0.15; // 15% VAT
  const total = subtotal + vat;
  
  return { subtotal, vat, total };
}

function getBasePrice(serviceType) {
  const prices = {
    'small-gas': 45,   // 12 kg
    'medium-gas': 65,  // 20 kg
    'large-gas': 85    // 45 kg
  };
  return prices[serviceType];
}`}
            </pre>
          </div>

          <h3 className="text-2xl font-black mb-4 text-gray-900">3. طبقة البيانات (Data Layer)</h3>
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            طبقة البيانات مسؤولة عن التعامل مع التخزين والاسترجاع. في تطبيق Ousif Group، نستخدم localStorage لحفظ البيانات محلياً على جهاز المستخدم. هذا يضمن أن الطلبات وبيانات المستخدم تبقى متاحة حتى عند إغلاق التطبيق.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            لكن في مشاريع أكبر نعمل عليها في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-slate-700 font-bold underline">Hoska Dev</a>، نستخدم حلول سحابية مثل Firebase أو Supabase. هذا يوفر مزايا إضافية مثل المزامنة الفورية بين الأجهزة والنسخ الاحتياطي التلقائي.
          </p>

          <h2 className="text-3xl font-black mb-6 mt-12 text-gray-900">أنماط التصميم المستخدمة في تطبيق Ousif Group</h2>
          
          <h3 className="text-2xl font-black mb-4 text-gray-900">نمط المكون المركب (Compound Component Pattern)</h3>
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            استخدمنا في Hoska Dev نمط المكون المركب لبناء مكونات معقدة مثل نموذج الطلب. هذا النمط يسمح لنا بتقسيم المكون الكبير إلى أجزاء صغيرة قابلة للإدارة، حيث يمكن لكل جزء أن يعمل بشكل مستقل مع الحفاظ على التواصل مع الأجزاء الأخرى.
          </p>

          <h3 className="text-2xl font-black mb-4 text-gray-900">نمط الحاوية والعرض (Container-Presenter Pattern)</h3>
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            فصلنا المكونات إلى نوعين: مكونات الحاوية (Container) التي تحتوي على المنطق وإدارة الحالة، ومكونات العرض (Presenter) التي تركز فقط على عرض البيانات. هذا الفصل يجعل المكونات أسهل في الاختبار وإعادة الاستخدام.
          </p>

          <div className="grid md:grid-cols-2 gap-6 my-8">
            <div className="bg-white border-2 border-gray-200 p-6 rounded-2xl">
              <h4 className="font-black text-gray-900 mb-3 flex items-center gap-2">
                <Server className="w-5 h-5 text-blue-600" />
                Container Component
              </h4>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• يحتوي على منطق الأعمال</li>
                <li>• يدير الحالة (State)</li>
                <li>• يتعامل مع API Calls</li>
                <li>• يمرر البيانات للعرض</li>
              </ul>
            </div>

            <div className="bg-white border-2 border-gray-200 p-6 rounded-2xl">
              <h4 className="font-black text-gray-900 mb-3 flex items-center gap-2">
                <Layers className="w-5 h-5 text-green-600" />
                Presenter Component
              </h4>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• يركز على واجهة المستخدم</li>
                <li>• يستقبل البيانات كـ props</li>
                <li>• لا يحتوي على منطق معقد</li>
                <li>• سهل الاختبار والتطوير</li>
              </ul>
            </div>
          </div>

          <h2 className="text-3xl font-black mb-6 mt-12 text-gray-900">إدارة الحالة: اختيار الحل المناسب</h2>
          
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            إدارة الحالة (State Management) هي أحد أكبر التحديات في تطوير التطبيقات الحديثة. في تطبيق Ousif Group، اخترنا استخدام React Hooks (useState و useEffect) لأن التطبيق بحجم متوسط ولا يحتاج إلى حل معقد مثل Redux.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            لكن في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-slate-700 font-bold underline">Hoska Dev</a>، عندما نعمل على تطبيقات أكبر وأكثر تعقيداً، نستخدم حلول مثل Redux Toolkit أو Zustand. الاختيار يعتمد دائماً على حجم المشروع ومتطلباته.
          </p>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-3xl my-8 border-r-4 border-orange-600">
            <h3 className="text-xl font-black mb-4 text-orange-900">متى تستخدم Redux؟</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-orange-600 font-black">✓</span>
                <span>عندما يكون لديك حالة معقدة تحتاج إلى مشاركتها بين عدة مكونات</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-600 font-black">✓</span>
                <span>عندما تحتاج إلى تتبع تاريخ التغييرات (Time Travel Debugging)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-600 font-black">✓</span>
                <span>عندما يكون فريقك على دراية جيدة بـ Redux</span>
              </li>
            </ul>
          </div>

          <h2 className="text-3xl font-black mb-6 mt-12 text-gray-900">الأمان في البنية المعمارية</h2>
          
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            الأمان ليس شيئاً يُضاف في النهاية، بل يجب أن يكون جزءاً من البنية من البداية. في تطبيق Ousif Group، طبقنا عدة مستويات أمان:
          </p>

          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-4 bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl">
              <Lock className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-black text-blue-900 mb-2">تشفير البيانات الحساسة</h4>
                <p className="text-gray-700 leading-relaxed">
                  جميع البيانات الحساسة مثل معلومات الدفع يتم تشفيرها قبل التخزين أو الإرسال. نستخدم معايير تشفير قوية مثل AES-256.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
              <Shield className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-black text-green-900 mb-2">التحقق من الهوية (Authentication)</h4>
                <p className="text-gray-700 leading-relaxed">
                  نستخدم JWT tokens للتحقق من هوية المستخدمين. التوكن يُخزن بشكل آمن ويُرسل مع كل طلب للـ API.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-2xl">
              <Cloud className="w-6 h-6 text-slate-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-black text-slate-900 mb-2">حماية API</h4>
                <p className="text-gray-700 leading-relaxed">
                  جميع الـ API endpoints محمية بمعدلات طلب (Rate Limiting) لمنع الهجمات. نستخدم أيضاً HTTPS فقط لجميع الاتصالات.
                </p>
              </div>
            </div>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-slate-700 font-bold underline">Hoska Dev</a>، نأخذ الأمان على محمل الجد. نتبع أفضل ممارسات OWASP ونجري اختبارات أمان دورية لجميع تطبيقاتنا.
          </p>

          <h2 className="text-3xl font-black mb-6 mt-12 text-gray-900">قابلية التوسع: التخطيط للمستقبل</h2>
          
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            عند تصميم بنية تطبيق Ousif Group، فكرنا في المستقبل. كيف سيبدو التطبيق عندما يكون لدينا 100,000 مستخدم بدلاً من 1,000؟ كيف سنضيف ميزات جديدة دون إعادة كتابة كل شيء؟
          </p>

          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            لهذا السبب، اخترنا بنية modular (معيارية) حيث يمكن إضافة ميزات جديدة كـ modules مستقلة. على سبيل المثال، عندما نريد إضافة نظام دفع إلكتروني، يمكننا إنشاء payment module جديد دون التأثير على الأجزاء الأخرى من التطبيق.
          </p>

          <div className="bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 text-white p-8 rounded-3xl my-12">
            <h3 className="text-2xl font-black mb-4">نصيحة ذهبية من Hoska Dev</h3>
            <p className="text-white/90 mb-4 leading-relaxed text-lg">
              "لا تحاول بناء كل شيء من اليوم الأول. ابدأ ببنية بسيطة وقابلة للتوسع، ثم أضف التعقيد حسب الحاجة. البنية الجيدة هي التي تدعم النمو دون الحاجة لإعادة كتابة كاملة."
            </p>
            <p className="text-white/80 text-sm">
              - فريق الهندسة المعمارية في Hoska Dev
            </p>
          </div>

          <h2 className="text-3xl font-black mb-6 mt-12 text-gray-900">الاختبار: جزء لا يتجزأ من البنية</h2>
          
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            البنية الجيدة تسهل الاختبار. في تطبيق Ousif Group، كل طبقة يمكن اختبارها بشكل مستقل. نستخدم عدة أنواع من الاختبارات:
          </p>

          <div className="grid md:grid-cols-3 gap-6 my-8">
            <div className="bg-white border-2 border-blue-300 p-6 rounded-2xl">
              <h4 className="font-black text-blue-900 mb-3">Unit Tests</h4>
              <p className="text-gray-700 text-sm leading-relaxed">
                اختبار الوظائف الفردية مثل حساب السعر أو التحقق من صحة البيانات.
              </p>
            </div>

            <div className="bg-white border-2 border-green-300 p-6 rounded-2xl">
              <h4 className="font-black text-green-900 mb-3">Integration Tests</h4>
              <p className="text-gray-700 text-sm leading-relaxed">
                اختبار تفاعل المكونات مع بعضها والتأكد من عمل التكامل بشكل صحيح.
              </p>
            </div>

            <div className="bg-white border-2 border-orange-300 p-6 rounded-2xl">
              <h4 className="font-black text-orange-900 mb-3">E2E Tests</h4>
              <p className="text-gray-700 text-sm leading-relaxed">
                اختبار رحلة المستخدم الكاملة من البداية للنهاية في سيناريوهات حقيقية.
              </p>
            </div>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-slate-700 font-bold underline">Hoska Dev</a>، نهدف إلى تغطية اختبارية (Code Coverage) لا تقل عن 80% لجميع المشاريع الكبيرة. هذا يضمن أن معظم الكود مختبر ويعمل بشكل صحيح.
          </p>

          <h2 className="text-3xl font-black mb-6 mt-12 text-gray-900">الأداء والتحسين</h2>
          
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            البنية الجيدة تؤثر بشكل مباشر على أداء التطبيق. في تطبيق Ousif Group، استخدمنا عدة تقنيات لتحسين الأداء:
          </p>

          <ul className="space-y-4 mb-8">
            <li className="flex items-start gap-3 text-gray-700 text-lg">
              <span className="text-blue-600 font-black text-2xl">•</span>
              <span><strong>Lazy Loading:</strong> تحميل المكونات فقط عند الحاجة إليها، مما يقلل وقت التحميل الأولي</span>
            </li>
            <li className="flex items-start gap-3 text-gray-700 text-lg">
              <span className="text-blue-600 font-black text-2xl">•</span>
              <span><strong>Memoization:</strong> حفظ نتائج العمليات المكلفة وإعادة استخدامها بدلاً من إعادة الحساب</span>
            </li>
            <li className="flex items-start gap-3 text-gray-700 text-lg">
              <span className="text-blue-600 font-black text-2xl">•</span>
              <span><strong>Code Splitting:</strong> تقسيم الكود إلى حزم صغيرة يتم تحميلها عند الحاجة</span>
            </li>
            <li className="flex items-start gap-3 text-gray-700 text-lg">
              <span className="text-blue-600 font-black text-2xl">•</span>
              <span><strong>Image Optimization:</strong> ضغط وتحسين الصور لتقليل استهلاك البيانات</span>
            </li>
          </ul>

          <h2 className="text-3xl font-black mb-6 mt-12 text-gray-900">التوثيق: البطل الخفي</h2>
          
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            أحد الدروس المهمة التي تعلمناها في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-slate-700 font-bold underline">Hoska Dev</a> هو أهمية التوثيق الجيد. البنية المعمارية الممتازة بدون توثيق هي مثل خريطة كنز بدون مفتاح.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            نوثق كل شيء: من البنية العامة للتطبيق، إلى كيفية عمل كل مكون، إلى قرارات التصميم التي اتخذناها ولماذا. هذا يساعد أعضاء الفريق الجدد على الفهم بسرعة، ويساعدنا على تذكر القرارات التي اتخذناها قبل شهور.
          </p>

          <h2 className="text-3xl font-black mb-6 mt-12 text-gray-900">الخلاصة: دروس من رحلة Ousif Group</h2>
          
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            بناء تطبيق Ousif Group علمنا في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-slate-700 font-bold underline">Hoska Dev</a> أن البنية المعمارية الجيدة هي استثمار طويل الأجل. قد تأخذ وقتاً أطول في البداية، لكنها توفر الكثير من الوقت والجهد على المدى الطويل.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            إذا كنت تخطط لبناء تطبيق جوال، لا تستعجل في كتابة الكود. خذ وقتك في تصميم البنية المناسبة. ابحث عن شركة متخصصة مثل Hoska Dev التي لديها الخبرة في بناء تطبيقات قابلة للتوسع والصيانة.
          </p>

          <div className="bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 text-white p-8 rounded-3xl my-12">
            <h3 className="text-2xl font-black mb-4">هل تحتاج مساعدة في تصميم بنية تطبيقك؟</h3>
            <p className="text-white/90 mb-6 leading-relaxed text-lg">
              فريق Hoska Dev جاهز لمساعدتك في تصميم وبناء تطبيق بمعايير عالمية!
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white text-blue-600 px-6 py-3 rounded-2xl font-bold hover:scale-105 transition-transform flex items-center gap-2"
              >
                تواصل معنا الآن
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="border-t-2 border-gray-200 pt-8 mt-12">
            <h3 className="text-xl font-black mb-4 text-gray-900">عن الكاتب</h3>
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-slate-600 via-gray-700 to-slate-800 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="font-black text-gray-900 mb-2">فريق الهندسة المعمارية - Hoska Dev</p>
                <p className="text-gray-600 leading-relaxed">
                  فريق متخصص في تصميم بنى البرمجيات القابلة للتوسع. نساعد الشركات على بناء تطبيقات قوية تدوم لسنوات.
                </p>
                <a 
                  href="https://hoskadev.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-slate-700 font-bold inline-flex items-center gap-2 mt-3"
                >
                  زر موقعنا
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      <div className="bg-gradient-to-br from-blue-50 via-slate-50 to-orange-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-black mb-6 text-gray-900">مقالات ذات صلة</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform cursor-pointer">
              <h4 className="font-black text-gray-900 mb-2">دليل شامل لتطوير تطبيقات React Native احترافية</h4>
              <p className="text-gray-600 text-sm">تعلم كيف قامت Hoska Dev ببناء تطبيق Ousif Group...</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform cursor-pointer">
              <h4 className="font-black text-gray-900 mb-2">تقنيات تطوير الويب الحديثة مع Hoska Dev</h4>
              <p className="text-gray-600 text-sm">استكشف أحدث تقنيات تطوير الويب...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
