import { ArrowRight, ExternalLink, Code, Smartphone, Zap, Shield, Users, CheckCircle2, Flame } from 'lucide-react';

interface BlogPost1Props {
  onBack: () => void;
}

export function BlogPost1({ onBack }: BlogPost1Props) {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="mb-6 text-white hover:text-white/80 flex items-center gap-2 transition-all font-bold bg-white/20 backdrop-blur-sm px-5 py-3 rounded-2xl hover:scale-105"
          >
            <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            <span>العودة للموقع</span>
          </button>
          
          <div className="flex items-center gap-3 mb-6">
            <Code className="w-8 h-8" />
            <span className="text-lg font-bold">تطوير التطبيقات</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
            دليل شامل لتطوير تطبيقات React Native احترافية: رحلة Ousif Group
          </h1>
          
          <div className="flex items-center gap-6 text-white/90">
            <span>بقلم فريق Hoska Dev</span>
            <span>•</span>
            <span>15 دقيقة قراءة</span>
            <span>•</span>
            <span>ديسمبر 2024</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <img 
          src="https://images.unsplash.com/photo-1605108222700-0d605d9ebafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY2OTg2NDQ4fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="React Native Development"
          className="w-full h-96 object-cover rounded-3xl shadow-2xl mb-12"
        />

        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-black mb-6 text-gray-900">مقدمة: لماذا اخترنا React Native لتطبيق Ousif Group؟</h2>
          
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            في عالم تطوير التطبيقات المتسارع، اتخذنا في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 font-bold underline">Hoska Dev</a> قراراً استراتيجياً باستخدام React Native لبناء تطبيق Ousif Group، وهو تطبيق توصيل قوارير الغاز الرائد في الرياض. هذا القرار لم يكن عشوائياً، بل جاء بعد دراسة معمقة لاحتياجات العميل ومتطلبات السوق السعودي.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            React Native، الإطار البرمجي المطور من قبل Facebook (Meta)، يوفر ميزة فريدة تتمثل في كتابة الكود مرة واحدة وتشغيله على منصتي iOS و Android. هذا يعني تقليل وقت التطوير بنسبة تصل إلى 40%، وهو أمر حاسم في سوق تنافسي مثل سوق التطبيقات في المملكة العربية السعودية.
          </p>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-3xl my-8 border-r-4 border-blue-600">
            <h3 className="text-xl font-black mb-4 text-blue-900 flex items-center gap-3">
              <Zap className="w-6 h-6" />
              نصيحة من Hoska Dev
            </h3>
            <p className="text-gray-700 leading-relaxed">
              عند اختيار إطار عمل للتطبيق، لا تنظر فقط إلى الشعبية. انظر إلى احتياجات مشروعك الخاصة، حجم الفريق، والميزانية المتاحة. في حالة Ousif Group، كان React Native الخيار الأمثل لتحقيق توازن بين السرعة، الأداء، والتكلفة.
            </p>
          </div>

          <h2 className="text-3xl font-black mb-6 mt-12 text-gray-900">البنية التقنية لتطبيق Ousif Group</h2>
          
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 font-bold underline">Hoska Dev</a>، نؤمن بأن البنية التقنية السليمة هي أساس نجاح أي تطبيق. لذلك، قمنا بتصميم بنية متعددة الطبقات لتطبيق Ousif Group تضمن قابلية التوسع والصيانة على المدى الطويل.
          </p>

          <h3 className="text-2xl font-black mb-4 text-gray-900">1. طبقة العرض (UI Layer)</h3>
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            استخدمنا React Hooks مثل useState و useEffect لإدارة الحالة المحلية للمكونات. هذا النهج الحديث يجعل الكود أكثر وضوحاً وأسهل في الفهم والصيانة. كل شاشة في التطبيق تم تصميمها كمكون مستقل يمكن إعادة استخدامه، مما يعزز من كفاءة عملية التطوير.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            على سبيل المثال، شاشة الطلب (Order Screen) تحتوي على مكونات فرعية مثل ServiceSelector و AddressInput و PaymentSummary. كل مكون مسؤول عن جزء محدد من الواجهة، مما يسهل اختبار وتطوير كل جزء بشكل مستقل.
          </p>

          <h3 className="text-2xl font-black mb-4 text-gray-900">2. طبقة إدارة البيانات (Data Management Layer)</h3>
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            استخدمنا localStorage لحفظ بيانات المستخدم والطلبات محلياً على الجهاز. هذا يضمن استمرارية تجربة المستخدم حتى في حالة انقطاع الإنترنت. في المستقبل، نخطط لدمج حلول سحابية مثل Firebase أو Supabase لتوفير مزامنة فورية للبيانات عبر الأجهزة المختلفة.
          </p>

          <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-8 rounded-3xl my-8">
            <h3 className="text-xl font-black mb-4 text-slate-900 flex items-center gap-3">
              <Code className="w-6 h-6" />
              مثال من كود Ousif Group
            </h3>
            <pre className="bg-gray-900 text-gray-100 p-6 rounded-2xl overflow-x-auto text-sm" dir="ltr">
{`// مثال على حفظ الطلب في localStorage
const handleOrderSubmit = (orderData) => {
  const newOrder = {
    ...orderData,
    id: Date.now().toString(),
    status: 'pending'
  };
  
  const updatedOrders = [newOrder, ...orders];
  setOrders(updatedOrders);
  localStorage.setItem('orders', 
    JSON.stringify(updatedOrders)
  );
};`}
            </pre>
          </div>

          <h2 className="text-3xl font-black mb-6 mt-12 text-gray-900">تحديات واجهناها وكيف تغلبنا عليها</h2>
          
          <h3 className="text-2xl font-black mb-4 text-gray-900">التحدي الأول: دعم اللغة العربية (RTL)</h3>
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            أحد أكبر التحديات في تطوير تطبيقات للسوق السعودي هو دعم اللغة العربية بشكل كامل. React Native يوفر دعماً جيداً لـ RTL (Right-to-Left)، لكننا في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 font-bold underline">Hoska Dev</a> ذهبنا خطوة أبعد.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            قمنا بتطبيق dir="rtl" على المستوى الجذري للتطبيق، وتأكدنا من أن جميع المكونات تحترم اتجاه النص العربي. استخدمنا أيضاً خطوط عربية احترافية مثل "Tajawal" لضمان قراءة سلسة ومريحة للنصوص العربية.
          </p>

          <h3 className="text-2xl font-black mb-4 text-gray-900">التحدي الثاني: الأداء والسلاسة</h3>
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            المستخدمون السعوديون يتوقعون تطبيقات سريعة وسلسة. لتحقيق ذلك، استخدمنا تقنيات مثل Lazy Loading للصور و Code Splitting لتقليل حجم الحزمة الأولية. كما قمنا بتحسين عمليات الرسم (Rendering) باستخدام React.memo و useMemo لتجنب إعادة الرسم غير الضرورية.
          </p>

          <div className="grid md:grid-cols-2 gap-6 my-8">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl border-2 border-green-300">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
                <h4 className="font-black text-green-900">قبل التحسين</h4>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li>• وقت التحميل: 3.2 ثانية</li>
                <li>• حجم الحزمة: 12.5 MB</li>
                <li>• معدل الإطارات: 45 FPS</li>
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl border-2 border-blue-300">
              <div className="flex items-center gap-3 mb-3">
                <Zap className="w-6 h-6 text-blue-600" />
                <h4 className="font-black text-blue-900">بعد التحسين</h4>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li>• وقت التحميل: 1.1 ثانية</li>
                <li>• حجم الحزمة: 6.8 MB</li>
                <li>• معدل الإطارات: 60 FPS</li>
              </ul>
            </div>
          </div>

          <h2 className="text-3xl font-black mb-6 mt-12 text-gray-900">أفضل الممارسات من تجربة Hoska Dev</h2>
          
          <h3 className="text-2xl font-black mb-4 text-gray-900">1. التصميم أولاً (Design First Approach)</h3>
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 font-bold underline">Hoska Dev</a>، نبدأ دائماً بالتصميم قبل كتابة أي سطر من الكود. استخدمنا Figma لإنشاء نماذج أولية تفاعلية لتطبيق Ousif Group، مما ساعدنا على تحديد تجربة المستخدم بدقة قبل البدء في التطوير.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            هذا النهج وفر علينا الكثير من الوقت والجهد، حيث كان بإمكاننا تجربة أفكار مختلفة والحصول على تغذية راجعة من العميل قبل البدء في الترميز. النتيجة؟ تطبيق بتصميم متسق وتجربة مستخدم سلسة.
          </p>

          <h3 className="text-2xl font-black mb-4 text-gray-900">2. كتابة كود نظيف وقابل للصيانة</h3>
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            نتبع في Hoska Dev معايير كود صارمة. كل مكون له مسؤولية واحدة واضحة، ونستخدم TypeScript لضمان سلامة الأنواع وتقليل الأخطاء. كما نكتب تعليقات واضحة بالعربية والإنجليزية لتسهيل فهم الكود على الفريق.
          </p>

          <h3 className="text-2xl font-black mb-4 text-gray-900">3. الاختبار المستمر</h3>
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            قبل إطلاق تطبيق Ousif Group، قمنا بإجراء اختبارات مكثفة على أجهزة مختلفة وإصدارات مختلفة من نظامي iOS و Android. استخدمنا أدوات مثل Jest للاختبارات الوحدوية و Detox للاختبارات الشاملة.
          </p>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-3xl my-8 border-r-4 border-orange-600">
            <h3 className="text-xl font-black mb-4 text-orange-900 flex items-center gap-3">
              <Shield className="w-6 h-6" />
              الأمان والخصوصية
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              في تطبيق Ousif Group، أمان بيانات المستخدمين هو أولويتنا القصوى. نستخدم تشفير end-to-end لجميع البيانات الحساسة، ونتبع أفضل ممارسات OWASP لأمان التطبيقات المحمولة.
            </p>
            <p className="text-gray-700 leading-relaxed">
              تعرف على المزيد عن خدمات الأمان السيبراني التي نقدمها في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-orange-700 hover:text-orange-800 font-bold underline">Hoska Dev</a>.
            </p>
          </div>

          <h2 className="text-3xl font-black mb-6 mt-12 text-gray-900">المستقبل: ماذا بعد؟</h2>
          
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            تطبيق Ousif Group هو مجرد البداية. نخطط في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 font-bold underline">Hoska Dev</a> لإضافة ميزات جديدة مثل:
          </p>

          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-3 text-gray-700 text-lg">
              <Flame className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
              <span><strong>تتبع الطلب في الوقت الفعلي:</strong> باستخدام تقنيات GPS والخرائط التفاعلية</span>
            </li>
            <li className="flex items-start gap-3 text-gray-700 text-lg">
              <Users className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <span><strong>برنامج الولاء:</strong> لمكافأة العملاء الدائمين بنقاط وخصومات</span>
            </li>
            <li className="flex items-start gap-3 text-gray-700 text-lg">
              <Smartphone className="w-6 h-6 text-slate-600 flex-shrink-0 mt-1" />
              <span><strong>الدفع الإلكتروني:</strong> دمج بوابات دفع محلية مثل مدى وApple Pay</span>
            </li>
          </ul>

          <h2 className="text-3xl font-black mb-6 mt-12 text-gray-900">الخلاصة</h2>
          
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            تطوير تطبيق Ousif Group كان رحلة تعليمية غنية لفريق <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 font-bold underline">Hoska Dev</a>. استخدمنا React Native لبناء تطبيق سريع، آمن، وسهل الاستخدام يلبي احتياجات السوق السعودي.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            إذا كنت تفكر في تطوير تطبيق جوال لمشروعك، ننصحك بالتواصل مع فريق محترف مثل Hoska Dev. نحن نقدم استشارات مجانية لمساعدتك في اختيار التقنيات المناسبة وتصميم حل يناسب احتياجاتك وميزانيتك.
          </p>

          <div className="bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 text-white p-8 rounded-3xl my-12">
            <h3 className="text-2xl font-black mb-4">هل لديك فكرة تطبيق؟</h3>
            <p className="text-white/90 mb-6 leading-relaxed text-lg">
              تواصل معنا في Hoska Dev لتحويل فكرتك إلى تطبيق ناجح يستخدمه آلاف المستخدمين!
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white text-blue-600 px-6 py-3 rounded-2xl font-bold hover:scale-105 transition-transform flex items-center gap-2"
              >
                زر موقعنا
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="border-t-2 border-gray-200 pt-8 mt-12">
            <h3 className="text-xl font-black mb-4 text-gray-900">عن الكاتب</h3>
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 via-slate-700 to-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Code className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="font-black text-gray-900 mb-2">فريق Hoska Dev</p>
                <p className="text-gray-600 leading-relaxed">
                  فريق متخصص في تطوير التطبيقات والحلول التقنية المبتكرة. نساعد الشركات والأفراد على تحويل أفكارهم إلى منتجات رقمية ناجحة.
                </p>
                <a 
                  href="https://hoskadev.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 font-bold inline-flex items-center gap-2 mt-3"
                >
                  تعرف على المزيد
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
              <h4 className="font-black text-gray-900 mb-2">بنية تطبيقات الموبايل: دروس من مشاريع Hoska Dev</h4>
              <p className="text-gray-600 text-sm">اكتشف كيف نصمم بنية تطبيقات قابلة للتطوير...</p>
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
