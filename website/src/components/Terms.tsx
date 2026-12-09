import { ArrowRight, FileText } from 'lucide-react';

interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="p-4 pb-24 bg-gradient-to-br from-slate-50 via-blue-50 to-gray-50 min-h-screen" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-blue-700 hover:text-blue-900 bg-white/60 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all"
        >
          <ArrowRight className="w-6 h-6" strokeWidth={2.5} />
        </button>
        <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-slate-700 to-orange-600 text-2xl font-black">شروط الاستخدام 📋</h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <strong>آخر تحديث:</strong> 29 ديسمبر 2024
            </p>
            <p className="text-sm text-blue-800 mt-2">
              مرحباً بك في تطبيق Ousif Group لخدمات توصيل الغاز المنزلي. باستخدامك للتط��يق، فإنك توافق على الالتزام بهذه الشروط والأحكام.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">1. قبول الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              باستخداك لتطبيق Ousif Group، سواء كزائر أو مستخدم مسجل، فإنك توافق على الالتزام بهذه الشروط والأحكام وسياسة الخصوصية الخاصة بنا. إذا لم توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">2. وصف الخدمات</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              Ousif Group منصة تقنية متخصصة في توصيل قوارير الغاز المنزلي. نحن نقدم:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li><strong>قارورة غاز 12 كجم:</strong> مناسبة للاستخدام الخفيف والعائلات الصغيرة</li>
              <li><strong>قارورة غاز 20 كجم:</strong> الأكثر طلباً للعائلات المتوسطة</li>
              <li><strong>قارورة غاز 45 كجم:</strong> مثالية للعائلات الكبيرة والمطاعم</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              <strong>ملاحظة مهمة:</strong> نوفر قوارير غاز أصلية ومعتمدة من الهيئات السعودية المختصة، مع التزامنا الكامل بمعايير السلامة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">3. التسجيل والحساب</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. متطلبات التسجيل:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>يجب أن تكون بعمر 18 عاماً أو أكثر</li>
                <li>تقديم معلومات دقيقة وكاملة وحديثة</li>
                <li>امتلاك عنوان بريد إلكتروني ورقم جوال صالحين</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. مسؤولية الحساب:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>أنت مسؤول عن الحفاظ على سرية كلمة المرور</li>
                <li>أنت مسؤول عن جميع الأنشطة التي تحدث في حسابك</li>
                <li>يجب إخطارنا فوراً بأي استخدام غير مصرح به</li>
                <li>لا يجوز نقل أو بيع حسابك لآخرين</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">4. الحجز والطلبات</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. تقديم الطلب:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>اختر الخدمة والتاريخ والوقت المناسبين</li>
                <li>قدم عنواناً دقيقاً وتفاصيل الوصول</li>
                <li>تأكد من صحة جميع المعلومات قبل التأكيد</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. الإلغاء والتعديل:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>يمكن إلغاء الطلب مجاناً قبل ساعة واحدة على الأقل من الموعد</li>
                <li>الإلغاء المتأخر (أقل من ساعة) قد يخضع لرسوم 20 ريال</li>
                <li>الإلغاء بعد وصول مقدم الخدمة يخضع لرسوم 50% من قيمة الطلب</li>
                <li>التعديل على الطلب متاح قبل 2 ساعة على اأقل</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">5. الأسعار والدفع</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>جميع الأسعار المعروضة <strong>شاملة ضريبة القيمة المضافة (15%)</strong></li>
                <li>الدفع حالياً <strong>نقداً فقط</strong> عند إتمام الخدمة</li>
                <li>نحتفظ بالحق في تغيير الأسعار في أي وقت</li>
                <li>الأسعار قد تختلف بناءً على نوع الخدمة والموقع</li>
                <li>قد تُطبق رسوم إضافية للخدمات الطارئة أو في أوقات الذروة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">6. المسؤولية والضمانات</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. مسؤوليتنا:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>نضمن اختيار مقدمي خدمات مؤهلين ومدربين</li>
                <li>نوفر خدمة عملاء لحل أي مشكلات</li>
                <li>مسؤوليتنا محدودة بقيمة الخدمة المطلوبة</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. إخلاء المسؤولية:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>لا نتحمل مسؤولية الأضرار الناتجة عن أخطاء مقدم الخدمة</li>
                <li>لا نضمن توفر الخدمة في جميع الأوقات والمواقع</li>
                <li>يجب الإبلاغ عن أي أضرار خلال 24 ساعة من الخدمة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">7. الاستخدام المقبول</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              يحظر استخدام التطبيق لأي من الأغراض التالية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li>أي نشاط غير قانوني أو احتيالي</li>
              <li>إرسال محتوى مسيء أو ضار</li>
              <li>محاولة اختراق أو تعطيل التطبيق</li>
              <li>انتحال شخصية الآخرين</li>
              <li>جمع معلومات المستخدمين الآخرين</li>
              <li>استخدام التطبيق لأغراض تجارية دون إذن</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              نحتفظ بالحق في تعليق أو إنهاء حسابك فوراً في حالة انتهاك هذه الشروط.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">8. الملكية الفكرية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              جميع المحتويات والعلامات التجارية والشعارات والتصاميم الموجودة في التطبيق هي ملكية حصرية لـ Ousif Group أو مرخصة لنا. لا يجوز نسخها أو توزيعها أو استخدامها تجارياً دون إذن كتابي مسبق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">9. حماية البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نلتزم بحماية بياناتك الشخصية وفقاً لسياسة الخصوصية الخاصة بنا. باستخدامك للتطبيق، فإنك توافق على جمع واستخدام معلوماتك كما هو موضح في سياسة الخصوصية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">10. التعديلات على الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إخطارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو إشعار داخل التطبيق. استمرارك في استخدام التطبيق بعد التعديلات يعني موافقتك على الشروط الجديدة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">11. إنهاء الخدمة</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                يمكنك إنهاء حسابك في أي وقت من خلال:
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>الذهاب إلى الإعدادات {'>'} حذف الحساب</li>
                <li>التواصل مع خدمة العملاء</li>
              </ul>
              <p className="leading-relaxed mt-2">
                نحتفظ بالحق في تعليق أو إنهاء حسابك إذا:
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>انتهكت هذه الشروط</li>
                <li>قدمت معلومات خاطئة أو مضللة</li>
                <li>أسأت استخدام التطبيق أو الخدمات</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">12. القانون الحاكم وحل النزاعات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              تخضع هذه الشروط وتفسر وفقاً لقوانين <strong>المملكة العربية السعودية</strong>. أي نزاع ينشأ عن استخدام التطبيق يُحل بالطرق الودية أولاً، وإذا تعذر ذلك، تُحال النزاعات إلى المحاكم المختصة في المملكة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">13. أحكام عا��ة</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li>إذا تبين أن أي بند من هذه الشروط غير قابل للتنفيذ، تبقى البنود الأخرى سارية</li>
              <li>عدم ممارستنا لأي حق لا يعني التنازل عنه</li>
              <li>هذه الشروط تمثل الاتفاق الكامل بيننا وبينك</li>
            </ul>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mt-6">
            <h3 className="text-gray-800 mb-3">📧 للاستفسارات والدعم</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-700">
                <strong>خدمة العملاء:</strong>{' '}
                <a href="mailto:support@ousifgroup.shop" className="text-orange-600 hover:text-orange-700 underline">
                  support@ousifgroup.shop
                </a>
              </p>
              <p className="text-gray-700">
                <strong>الاستفسارات القانونية:</strong>{' '}
                <a href="mailto:legal@ousifgroup.shop" className="text-orange-600 hover:text-orange-700 underline">
                  legal@ousifgroup.shop
                </a>
              </p>
              <p className="text-gray-700">
                <strong>الهاتف:</strong>{' '}
                <a href="tel:+966555123456" className="text-amber-600 hover:text-amber-700">
                  +966 555 123 456
                </a>
              </p>
              <p className="text-gray-700">
                <strong>الموقع الإلتروني:</strong>{' '}
                <a href="http://ousifgroup.shop" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 underline">
                  http://ousifgroup.shop
                </a>
              </p>
              <p className="text-gray-700 mt-3">
                <strong>شروط الاستخدام متاحة دائماً على:</strong>{' '}
                <a href="http://ousifgroup.shop/terms" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 underline">
                  http://ousifgroup.shop/terms
                </a>
              </p>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
            <p className="text-sm text-blue-900">
              شكراً لاستخدامك Ousif Group 🔥<br/>
              نسعى دائماً لتقديم أفضل خدمة لك
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}