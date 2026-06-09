const fs = require('fs');
const arPath = 'messages/ar.json';
const enPath = 'messages/en.json';

const ar = JSON.parse(fs.readFileSync(arPath, 'utf8'));
const en = JSON.parse(fs.readFileSync(enPath, 'utf8'));

ar.Legal = {
  titleTerms: "الشروط و الأحكام",
  titlePrivacy: "سياسة الخصوصية",
  descTerms: "يرجى قراءة هذه الشروط بعناية قبل استخدام خدماتنا",
  descPrivacy: "نحن نهتم بخصوصيتك وأمان بياناتك",
  btnTerms: "الشروط والأحكام",
  btnPrivacy: "سياسة الخصوصية",
  questions: "هل لديك أسئلة؟ تواصل معنا وسيسعدنا مساعدتك",
  termsData: [
    { title: "1. مقدمة", content: "مرحباً بك في HiNet. هذه الشروط والأحكام تحكم استخدامك لتطبيق وخدمات HiNet. باستخدامك لخدماتنا، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام خدماتنا.\n\nتاريخ آخر تحديث: 29 أكتوبر 2025" },
    { title: "2. تعريف الخدمة", content: "HiNet هي منصة توفر خدمات الشرائح الإلكترونية (eSIM) للاستخدام في أكثر من 200 دولة حول العالم. تتيح الخدمة للمستخدمين شراء وتفعيل باقات البيانات الخلوية عبر التطبيق دون الحاجة لشريحة فعلية." },
    { title: "3. الأهلية والتسجيل", items: ["يجب أن تكون بالغاً وفقاً لقوانين بلدك لاستخدام خدماتنا.", "باستخدام HiNet، فإنك تؤكد أنك تمتلك الأهلية القانونية لإبرام عقد ملزم.", "عند التسجيل، يجب عليك تقديم معلومات دقيقة وكاملة.", "أنت مسؤول عن الحفاظ على سرية بيانات حسابك وعن جميع الأنشطة التي تتم من خلاله."] },
    { title: "4. الخدمات والباقات", items: ["يمكنك شراء باقات البيانات من خلال التطبيق. جميع الأسعار تشمل الضرائب المطبقة.", "بعد الشراء، ستتلقى تعليمات التفعيل عبر التطبيق.", "كل باقة لها فترة صلاحية محددة تبدأ من تاريخ التفعيل.", "لن يتم استرداد أو تمديد الباقات التي انتهت صلاحيتها."] },
    { title: "5. الدفع والفوترة", items: ["نقبل الدفع عبر بطاقات الائتمان والخصم والمحافظ الإلكترونية.", "نحتفظ بالحق في تغيير أسعار الخدمات مع إشعار مسبق.", "ستتلقى فاتورة إلكترونية لكل عملية شراء عبر البريد الإلكتروني."] },
    { title: "6. سياسة الاسترداد والإلغاء", items: ["يمكنك طلب استرداد الأموال خلال 24 ساعة من الشراء إذا لم تقم بتفعيل الباقة.", "بعد التفعيل، لا يمكن استرداد الأموال إلا في حالات الأعطال الفنية الموثقة.", "يمكنك إلغاء اشتراكك في أي وقت من خلال التطبيق."] },
    { title: "7. الاستخدام المقبول", items: ["استخدام الخدمة فقط للأغراض القانونية والمشروعة.", "يحظر استخدام الخدمة في أي نشاط غير قانوني أو ضار.", "يحظر محاولة اختراق أو تعطيل أمن الخدمة.", "يحظر إعادة بيع أو نقل الخدمة دون إذن مسبق."] },
    { title: "8. حدود المسؤولية", content: "HiNet غير مسؤولة عن أي أضرار مباشرة أو غير مباشرة ناتجة عن استخدام أو عدم القدرة على استخدام الخدمة، بما في ذلك فقدان البيانات أو الأرباح. جودة الاتصال قد تتأثر بعوامل خارجة عن سيطرتنا." },
    { title: "9. الملكية الفكرية", content: "جميع الحقوق والملكية الفكرية في التطبيق والخدمة والمحتوى مملوكة لـ HiNet. لا يجوز لك نسخ أو تعديل أو توزيع أي جزء من الخدمة دون إذن كتابي مسبق." },
    { title: "10. القانون المطبق", content: "تخضع هذه الشروط والأحكام لقوانين المملكة العربية السعودية. أي نزاع ناشئ عن هذه الشروط سيخضع للاختصاص الحصري للمحاكم المختصة في المملكة العربية السعودية." },
    { title: "11. الاتصال بنا", content: "إذا كان لديك أي أسئلة حول هذه الشروط والأحكام، يمكنك التواصل معنا عبر: support@hinet.sa" }
  ],
  privacyData: [
    { title: "1. مقدمة", content: "في HiNet، نلتزم بحماية خصوصيتك وأمان معلوماتك الشخصية. توضح سياسة الخصوصية هذه كيفية جمعنا واستخدامنا وحمايتنا للمعلومات التي نحصل عليها منك عند استخدامك لتطبيقنا وخدماتنا.\n\nتاريخ آخر تحديث: 29 أكتوبر 2025" },
    { title: "2. المعلومات التي نجمعها", items: ["معلومات الحساب: الاسم، عنوان البريد الإلكتروني، رقم الهاتف.", "معلومات الدفع: تفاصيل بطاقة الائتمان أو طرق الدفع (مشفرة بالكامل).", "معلومات الجهاز: نوع الجهاز، نظام التشغيل، معرف الجهاز الفريد.", "معلومات الاستخدام: الباقات المشتراة، استهلاك البيانات، سجل المعاملات.", "عنوان IP وموقعك الجغرافي التقريبي.", "ملفات تعريف الارتباط وتقنيات التتبع المشابهة."] },
    { title: "3. كيف نستخدم معلوماتك", items: ["تقديم الخدمة: لتفعيل وإدارة حساب eSIM الخاص بك.", "معالجة المدفوعات: لمعالجة المعاملات والفواتير.", "التواصل معك: لإرسال التحديثات والإشعارات المهمة.", "تحسين الخدمة: لتحليل الاستخدام وتحسين التطبيق.", "الأمان والحماية: لمنع الاحتيال وحماية خدماتنا.", "الامتثال القانوني: للالتزام بالقوانين واللوائح."] },
    { title: "4. مشاركة المعلومات", content: "لا نبيع معلوماتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك فقط مع مزودي خدمات موثوقين لمعالجة المدفوعات وتقديم خدمات الشبكة والاستضافة، أو عند وجود متطلبات قانونية تلزمنا بذلك." },
    { title: "5. أمان البيانات", items: ["تشفير البيانات أثناء النقل والتخزين (SSL/TLS).", "خوادم آمنة مع جدران حماية متقدمة.", "المصادقة متعددة العوامل.", "المراقبة المستمرة للأنشطة المشبوهة.", "تقييمات أمنية منتظمة وتدريب الموظفين."] },
    { title: "6. حقوقك", items: ["الوصول: طلب نسخة من المعلومات التي نحتفظ بها عنك.", "التصحيح: تحديث أو تصحيح معلوماتك الشخصية.", "الحذف: طلب حذف معلوماتك الشخصية.", "الاعتراض: الاعتراض على معالجة معلوماتك.", "سحب الموافقة: سحب موافقتك في أي وقت."] },
    { title: "7. ملفات تعريف الارتباط", items: ["تذكر تفضيلاتك وإعداداتك.", "تحليل كيفية استخدامك لخدماتنا.", "تحسين تجربة المستخدم.", "قياس فعالية الحملات التسويقية."] },
    { title: "8. خصوصية الأطفال", content: "خدماتنا غير موجهة للأطفال دون سن 18 عاماً. لا نجمع عن قصد معلومات شخصية من الأطفال. إذا علمنا بذلك، سنتخذ خطوات فورية لحذف تلك المعلومات." },
    { title: "9. التغييرات على سياسة الخصوصية", content: "قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر. سنقوم بإعلامك بأي تغييرات جوهرية من خلال نشر السياسة المحدثة وتحديث تاريخ (آخر تحديث) أو إرسال إشعار عبر البريد الإلكتروني." },
    { title: "10. الاتصال بنا", content: "إذا كان لديك أي أسئلة أو مخاوف حول سياسة الخصوصية، يرجى التواصل معنا: support@hinet.sa" }
  ]
};

en.Legal = {
  titleTerms: "Terms & Conditions",
  titlePrivacy: "Privacy Policy",
  descTerms: "Please read these terms carefully before using our services",
  descPrivacy: "We care about your privacy and data security",
  btnTerms: "Terms & Conditions",
  btnPrivacy: "Privacy Policy",
  questions: "Have questions? Contact us and we will be happy to help",
  termsData: [
    { title: "1. Introduction", content: "Welcome to HiNet. These terms and conditions govern your use of the HiNet app and services. By using our services, you agree to be bound by these terms. If you do not agree, please do not use our services.\n\nLast updated: October 29, 2025" },
    { title: "2. Service Definition", content: "HiNet is a platform providing eSIM services for use in over 200 countries worldwide. The service allows users to purchase and activate cellular data plans via the app without needing a physical SIM." },
    { title: "3. Eligibility & Registration", items: ["You must be of legal age in your country to use our services.", "By using HiNet, you confirm you have the legal capacity to enter a binding contract.", "You must provide accurate and complete information during registration.", "You are responsible for maintaining the confidentiality of your account details."] },
    { title: "4. Services & Plans", items: ["You can purchase data plans through the app. All prices include applicable taxes.", "After purchase, you will receive activation instructions via the app.", "Each plan has a specific validity period starting from the activation date.", "Expired plans cannot be refunded or extended."] },
    { title: "5. Payment & Billing", items: ["We accept payments via credit cards, debit cards, and e-wallets.", "We reserve the right to change service prices with prior notice.", "You will receive an electronic receipt for each purchase via email."] },
    { title: "6. Refund & Cancellation Policy", items: ["You can request a refund within 24 hours of purchase if the plan is unactivated.", "Once activated, refunds are only issued for documented technical failures.", "You can cancel your subscription at any time through the app."] },
    { title: "7. Acceptable Use", items: ["Use the service only for lawful and legitimate purposes.", "Do not use the service for illegal or harmful activities.", "Do not attempt to hack or disrupt the security of the service.", "Do not resell or transfer the service without prior permission."] },
    { title: "8. Limitation of Liability", content: "HiNet is not liable for direct or indirect damages resulting from the use or inability to use the service, including data loss or profit loss. Connection quality may be affected by factors beyond our control." },
    { title: "9. Intellectual Property", content: "All rights and intellectual property in the app, service, and content belong to HiNet. You may not copy, modify, or distribute any part of the service without written permission." },
    { title: "10. Governing Law", content: "These terms are governed by the laws of Saudi Arabia. Any disputes arising from these terms will be subject to the exclusive jurisdiction of the competent courts in Saudi Arabia." },
    { title: "11. Contact Us", content: "If you have questions about these terms, contact us at: support@hinet.sa" }
  ],
  privacyData: [
    { title: "1. Introduction", content: "At HiNet, we are committed to protecting your privacy and personal information. This Privacy Policy explains how we collect, use, and protect the information we obtain when you use our app and services.\n\nLast updated: October 29, 2025" },
    { title: "2. Information We Collect", items: ["Account info: Name, email address, phone number.", "Payment info: Credit card details or payment methods (fully encrypted).", "Device info: Device type, OS, unique device identifier.", "Usage info: Purchased plans, data consumption, transaction history.", "IP address and approximate geographic location.", "Cookies and similar tracking technologies."] },
    { title: "3. How We Use Your Information", items: ["Service Delivery: To activate and manage your eSIM account.", "Payment Processing: To process transactions and billing.", "Communication: To send updates, important notices, and support.", "Service Improvement: To analyze usage and improve the app.", "Security & Protection: To prevent fraud and protect our services.", "Legal Compliance: To comply with applicable laws and regulations."] },
    { title: "4. Information Sharing", content: "We do not sell your personal information to third parties. We only share information with trusted service providers for payment processing, network services, and hosting, or when legally required." },
    { title: "5. Data Security", items: ["Data encryption during transmission and storage (SSL/TLS).", "Secure servers with advanced firewalls.", "Multi-factor authentication.", "Continuous monitoring for suspicious activities.", "Regular security assessments and employee training."] },
    { title: "6. Your Rights", items: ["Access: Request a copy of the information we hold about you.", "Correction: Update or correct your personal info.", "Deletion: Request deletion of your personal info.", "Objection: Object to the processing of your info.", "Withdraw Consent: Withdraw your consent at any time."] },
    { title: "7. Cookies", items: ["Remembering your preferences and settings.", "Analyzing how you use our services.", "Improving user experience.", "Measuring marketing campaign effectiveness."] },
    { title: "8. Children's Privacy", content: "Our services are not directed to children under 18. We do not knowingly collect personal info from children. If we learn of this, we will take immediate steps to delete it." },
    { title: "9. Changes to Privacy Policy", content: "We may update this policy periodically. We will notify you of material changes by posting the updated policy and updating the date or sending an email notice." },
    { title: "10. Contact Us", content: "If you have questions or concerns about this policy, please contact us: support@hinet.sa" }
  ]
};

fs.writeFileSync(arPath, JSON.stringify(ar, null, 2));
fs.writeFileSync(enPath, JSON.stringify(en, null, 2));
