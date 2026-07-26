const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

const i18n = {
  "t1": {
    "ar": "Baccora | منصة تعليم البرمجة لطلاب الثانوية",
    "en": "Baccora | Programming Education for Secondary Students"
  },
  "t2": {
    "ar": "الرئيسية",
    "en": "Home"
  },
  "t3": {
    "ar": "من نحن",
    "en": "About Us"
  },
  "t4": {
    "ar": "الأنظمة التعليمية",
    "en": "Educational Systems"
  },
  "t5": {
    "ar": "فريق المهندسين",
    "en": "Engineering Team"
  },
  "t6": {
    "ar": "مميزات المنصة",
    "en": "Platform Features"
  },
  "t7": {
    "ar": "طريقة الدراسة",
    "en": "How It Works"
  },
  "t8": {
    "ar": "تواصل معنا",
    "en": "Contact Us"
  },
  "t9": {
    "ar": "ابدأ رحلتك",
    "en": "Start Your Journey"
  },
  "t10": {
    "ar": "تعليم برمجة أونلاين لطلاب الثانوية",
    "en": "Online Programming Education for Secondary Students"
  },
  "t11": {
    "ar": "مادة البرمجة أبسط مع",
    "en": "Programming Is Easier with"
  },
  "t12": {
    "ar": "منصة تعليمية أونلاين متخصصة في شرح مادة البرمجة لطلاب الثانوية العامة والأزهر واللغات، مع نخبة من خريجي كليات الهندسة والحاسبات والمعلومات.",
    "en": "An online educational platform specializing in programming for general secondary, Al-Azhar, and language school students, taught by engineering and computer science graduates."
  },
  "t13": {
    "ar": "ابدأ التعلم الآن",
    "en": "Start Learning Now"
  },
  "t14": {
    "ar": "تعرف على فريقنا",
    "en": "Meet Our Team"
  },
  "t15": {
    "ar": "شرح",
    "en": "Clear"
  },
  "t16": {
    "ar": "مبسط",
    "en": "Explanation"
  },
  "t17": {
    "ar": "تطبيق",
    "en": "Practical"
  },
  "t18": {
    "ar": "عملي",
    "en": "Practice"
  },
  "t19": {
    "ar": "امتحانات",
    "en": "Regular"
  },
  "t20": {
    "ar": "دورية",
    "en": "Exams"
  },
  "t21": {
    "ar": "متابعة",
    "en": "Continuous"
  },
  "t22": {
    "ar": "مستمرة",
    "en": "Support"
  },
  "t23": {
    "ar": "نبذة عن المنصة",
    "en": "About the Platform"
  },
  "t24": {
    "ar": "من نحن؟",
    "en": "Who Are We?"
  },
  "t25": {
    "ar": "Baccora منصة تعليمية متخصصة في تدريس مادة البرمجة لطلاب المرحلة الثانوية بمختلف أنظمتها التعليمية. نجمع بين شرح المنهج والتطبيق العملي داخل تجربة تعليمية منظمة وواضحة.",
    "en": "Baccora is an educational platform specializing in programming for secondary students across different educational systems. We combine curriculum explanation with hands-on practice in a clear, structured learning experience."
  },
  "t26": {
    "ar": "رؤيتنا",
    "en": "Our Vision"
  },
  "t27": {
    "ar": "أن نكون المنصة التعليمية الرائدة في تبسيط مادة البرمجة وتأهيل طلاب المرحلة الثانوية لمستقبل التكنولوجيا.",
    "en": "To become the leading educational platform for simplifying programming and preparing secondary students for the future of technology."
  },
  "t28": {
    "ar": "رسالتنا",
    "en": "Our Mission"
  },
  "t29": {
    "ar": "تقديم تجربة تعليمية منظمة تجمع بين الفهم والتطبيق والمتابعة المستمرة، تحت إشراف مهندسين متخصصين.",
    "en": "To provide a structured learning experience that combines understanding, practice, and continuous support under the guidance of specialized engineers."
  },
  "t30": {
    "ar": "هدفنا",
    "en": "Our Goal"
  },
  "t31": {
    "ar": "مساعدة الطالب على فهم البرمجة كمهارة حقيقية، وليس مجرد حفظ الأكواد أو إجابات الامتحانات.",
    "en": "To help students understand programming as a real skill, not merely memorize code or exam answers."
  },
  "t32": {
    "ar": "كل الأنظمة التعليمية",
    "en": "All Educational Systems"
  },
  "t33": {
    "ar": "نظامك الدراسي موجود عندنا",
    "en": "Your Educational System Is Covered"
  },
  "t34": {
    "ar": "محتوى مناسب للمنهج واحتياجات الطالب في كل نظام تعليمي.",
    "en": "Content tailored to the curriculum and student needs in each educational system."
  },
  "t35": {
    "ar": "الثانوية العامة",
    "en": "General Secondary"
  },
  "t36": {
    "ar": "شرح منهجي مبسط، تدريبات، مراجعات وامتحانات تحاكي طبيعة الأسئلة.",
    "en": "Clear curriculum-based lessons, exercises, reviews, and exams that reflect real question styles."
  },
  "t37": {
    "ar": "اعرف المزيد ←",
    "en": "Learn More →"
  },
  "t38": {
    "ar": "الثانوية الأزهرية",
    "en": "Al-Azhar Secondary"
  },
  "t39": {
    "ar": "خطة تعليمية تراعي طبيعة المنهج والوقت المتاح للطالب الأزهري.",
    "en": "A learning plan designed around the Al-Azhar curriculum and student schedule."
  },
  "t40": {
    "ar": "اعرف المزيد ←",
    "en": "Learn More →"
  },
  "t41": {
    "ar": "مدارس اللغات",
    "en": "Language Schools"
  },
  "t42": {
    "ar": "شرح المصطلحات والمفاهيم البرمجية باللغة المناسبة للمنهج.",
    "en": "Programming concepts and terminology explained in the language appropriate for the curriculum."
  },
  "t43": {
    "ar": "اعرف المزيد ←",
    "en": "Learn More →"
  },
  "t44": {
    "ar": "فريق Baccora",
    "en": "Baccora Team"
  },
  "t45": {
    "ar": "تعلم مع مهندسين متخصصين",
    "en": "Learn with Specialized Engineers"
  },
  "t46": {
    "ar": "فريق من خريجي كليات الهندسة والحاسبات والمعلومات بخبرات تعليمية وتقنية متنوعة.",
    "en": "A team of engineering and computer science graduates with diverse teaching and technical experience."
  },
  "t47": {
    "ar": "الكل",
    "en": "All"
  },
  "t48": {
    "ar": "حاسبات ومعلومات",
    "en": "Computer Science"
  },
  "t49": {
    "ar": "هندسة",
    "en": "Engineering"
  },
  "t50": {
    "ar": "م. اسم المهندس الأول",
    "en": "Eng. First Engineer"
  },
  "t51": {
    "ar": "كلية الحاسبات والمعلومات — Computer Science",
    "en": "Faculty of Computers and Information — Computer Science"
  },
  "t52": {
    "ar": "عرض الملف الشخصي",
    "en": "View Profile"
  },
  "t53": {
    "ar": "م. اسم المهندس الثاني",
    "en": "Eng. Second Engineer"
  },
  "t54": {
    "ar": "كلية الهندسة — Computer Engineering",
    "en": "Faculty of Engineering — Computer Engineering"
  },
  "t55": {
    "ar": "عرض الملف الشخصي",
    "en": "View Profile"
  },
  "t56": {
    "ar": "م. اسم المهندس الثالث",
    "en": "Eng. Third Engineer"
  },
  "t57": {
    "ar": "كلية الحاسبات والمعلومات — Information Systems",
    "en": "Faculty of Computers and Information — Information Systems"
  },
  "t58": {
    "ar": "عرض الملف الشخصي",
    "en": "View Profile"
  },
  "t59": {
    "ar": "م. اسم المهندس الرابع",
    "en": "Eng. Fourth Engineer"
  },
  "t60": {
    "ar": "كلية الهندسة — Electronics & Communications",
    "en": "Faculty of Engineering — Electronics & Communications"
  },
  "t61": {
    "ar": "عرض الملف الشخصي",
    "en": "View Profile"
  },
  "t62": {
    "ar": "تجربة تعليمية متكاملة",
    "en": "A Complete Learning Experience"
  },
  "t63": {
    "ar": "لماذا تختار Baccora؟",
    "en": "Why Choose Baccora?"
  },
  "t64": {
    "ar": "شرح مبسط للمنهج",
    "en": "Clear Curriculum Explanation"
  },
  "t65": {
    "ar": "نبدأ من الأساس ونبني الفهم خطوة بخطوة.",
    "en": "We start from the basics and build understanding step by step."
  },
  "t66": {
    "ar": "تطبيقات عملية",
    "en": "Hands-On Practice"
  },
  "t67": {
    "ar": "تنفيذ الأكواد والمشروعات بدل الاكتفاء بالحفظ.",
    "en": "Write code and build projects instead of relying on memorization."
  },
  "t68": {
    "ar": "محاضرات Online",
    "en": "Live Online Classes"
  },
  "t69": {
    "ar": "تعلم من أي مكان مع تفاعل مباشر.",
    "en": "Learn from anywhere with live interaction."
  },
  "t70": {
    "ar": "فيديوهات مسجلة",
    "en": "Recorded Lessons"
  },
  "t71": {
    "ar": "راجع المحاضرة في الوقت المناسب لك.",
    "en": "Review lessons whenever it suits you."
  },
  "t72": {
    "ar": "واجبات واختبارات",
    "en": "Assignments and Exams"
  },
  "t73": {
    "ar": "قياس مستمر للفهم وتحديد نقاط التحسين.",
    "en": "Continuous assessment to identify strengths and areas for improvement."
  },
  "t74": {
    "ar": "متابعة للطالب",
    "en": "Student Progress Tracking"
  },
  "t75": {
    "ar": "متابعة الأداء والتقدم خلال كل مرحلة.",
    "en": "Track performance and progress throughout every stage."
  },
  "t76": {
    "ar": "دعم تعليمي",
    "en": "Academic Support"
  },
  "t77": {
    "ar": "إجابات واضحة عن الأسئلة والمشكلات.",
    "en": "Clear answers to questions and learning challenges."
  },
  "t78": {
    "ar": "تقارير لولي الأمر",
    "en": "Parent Reports"
  },
  "t79": {
    "ar": "صورة واضحة عن الالتزام والنتائج.",
    "en": "A clear view of attendance, commitment, and results."
  },
  "t80": {
    "ar": "خطوات واضحة",
    "en": "Clear Steps"
  },
  "t81": {
    "ar": "رحلتك التعليمية معنا",
    "en": "Your Learning Journey with Us"
  },
  "t82": {
    "ar": "اختيار النظام التعليمي",
    "en": "Choose Your Educational System"
  },
  "t83": {
    "ar": "الانضمام للمجموعة المناسبة",
    "en": "Join the Right Group"
  },
  "t84": {
    "ar": "حضور المحاضرات المباشرة",
    "en": "Attend Live Classes"
  },
  "t85": {
    "ar": "مشاهدة المحتوى المسجل",
    "en": "Watch Recorded Content"
  },
  "t86": {
    "ar": "تنفيذ الواجب والتطبيق",
    "en": "Complete Assignments and Practice"
  },
  "t87": {
    "ar": "دخول الاختبارات",
    "en": "Take the Exams"
  },
  "t88": {
    "ar": "متابعة المستوى والتطور",
    "en": "Track Your Progress"
  },
  "t89": {
    "ar": "المحتوى البرمجي",
    "en": "Programming Content"
  },
  "t90": {
    "ar": "ماذا ستتعلم؟",
    "en": "What Will You Learn?"
  },
  "t91": {
    "ar": "بناء هيكل صفحات الويب",
    "en": "Build Web Page Structure"
  },
  "t92": {
    "ar": "تصميم وتنسيق الصفحات",
    "en": "Style and Design Web Pages"
  },
  "t93": {
    "ar": "إضافة التفاعل والمنطق",
    "en": "Add Interactivity and Logic"
  },
  "t94": {
    "ar": "مشروعات عملية",
    "en": "Practical Projects"
  },
  "t95": {
    "ar": "طالب",
    "en": "Students"
  },
  "t96": {
    "ar": "محاضرة",
    "en": "Lessons"
  },
  "t97": {
    "ar": "اختبار",
    "en": "Exams"
  },
  "t98": {
    "ar": "مهندسين",
    "en": "Engineers"
  },
  "t99": {
    "ar": "تجارب حقيقية",
    "en": "Real Experiences"
  },
  "t100": {
    "ar": "آراء طلابنا",
    "en": "Student Testimonials"
  },
  "t101": {
    "ar": "محمد أحمد",
    "en": "Mohamed Ahmed"
  },
  "t102": {
    "ar": "الثانوية العامة",
    "en": "General Secondary"
  },
  "t103": {
    "ar": "الشرح منظم وسهل، والتطبيق العملي خلاني أفهم الكود بدل ما أحفظه.",
    "en": "The lessons are organized and clear, and practical work helped me understand code instead of memorizing it."
  },
  "t104": {
    "ar": "معلومات مهمة",
    "en": "Helpful Information"
  },
  "t105": {
    "ar": "الأسئلة الشائعة",
    "en": "Frequently Asked Questions"
  },
  "t106": {
    "ar": "هل الدراسة أونلاين بالكامل؟",
    "en": "Is the learning fully online?"
  },
  "t107": {
    "ar": "نعم، المنصة تعمل أونلاين ويمكن للطالب التعلم من أي مكان.",
    "en": "Yes. The platform is fully online, so students can learn from anywhere."
  },
  "t108": {
    "ar": "هل المحاضرات مباشرة أم مسجلة؟",
    "en": "Are the lessons live or recorded?"
  },
  "t109": {
    "ar": "توجد محاضرات مباشرة، بالإضافة إلى محتوى مسجل للمراجعة.",
    "en": "There are live classes as well as recorded content for revision."
  },
  "t110": {
    "ar": "هل المنصة مناسبة للمبتدئين؟",
    "en": "Is the platform suitable for beginners?"
  },
  "t111": {
    "ar": "نعم، الشرح يبدأ من الأساس ويتدرج حتى التطبيق العملي.",
    "en": "Yes. Lessons start from the basics and gradually move toward practical application."
  },
  "t112": {
    "ar": "ما الأنظمة التعليمية المتاحة؟",
    "en": "Which educational systems are available?"
  },
  "t113": {
    "ar": "الثانوية العامة، الثانوية الأزهرية، ومدارس اللغات.",
    "en": "General Secondary, Al-Azhar Secondary, and Language Schools."
  },
  "t114": {
    "ar": "هل يوجد امتحانات وواجبات؟",
    "en": "Are there assignments and exams?"
  },
  "t115": {
    "ar": "نعم، توجد واجبات واختبارات إلكترونية ومتابعة دورية.",
    "en": "Yes. There are assignments, online exams, and regular progress tracking."
  },
  "t116": {
    "ar": "ابدأ الآن",
    "en": "Start Now"
  },
  "t117": {
    "ar": "ابدأ رحلتك في تعلم البرمجة مع Baccora",
    "en": "Start Your Programming Journey with Baccora"
  },
  "t118": {
    "ar": "انضم إلى تجربة تعليمية تجمع بين الشرح المبسط، التطبيق العملي، والمتابعة المستمرة.",
    "en": "Join a learning experience that combines clear explanation, hands-on practice, and continuous support."
  },
  "t119": {
    "ar": "اشترك الآن",
    "en": "Enroll Now"
  },
  "t120": {
    "ar": "تواصل عبر واتساب",
    "en": "Contact Us on WhatsApp"
  },
  "t121": {
    "ar": "تواصل معنا",
    "en": "Contact Us"
  },
  "t122": {
    "ar": "جاهز تبدأ؟",
    "en": "Ready to Start?"
  },
  "t123": {
    "ar": "سجّل بياناتك وسيقوم فريق Baccora بالتواصل معك لتحديد النظام والمجموعة المناسبة.",
    "en": "Submit your details and the Baccora team will contact you to recommend the right system and group."
  },
  "t124": {
    "ar": "💻 منصة تعليمية أونلاين",
    "en": "💻 Online Educational Platform"
  },
  "t125": {
    "ar": "الاسم الكامل",
    "en": "Full Name"
  },
  "t126": {
    "ar": "رقم الهاتف",
    "en": "Phone Number"
  },
  "t127": {
    "ar": "البريد الإلكتروني",
    "en": "Email Address"
  },
  "t128": {
    "ar": "النظام التعليمي",
    "en": "Educational System"
  },
  "t129": {
    "ar": "اختر النظام",
    "en": "Select a System"
  },
  "t130": {
    "ar": "الثانوية العامة",
    "en": "General Secondary"
  },
  "t131": {
    "ar": "الثانوية الأزهرية",
    "en": "Al-Azhar Secondary"
  },
  "t132": {
    "ar": "مدارس اللغات",
    "en": "Language Schools"
  },
  "t133": {
    "ar": "الصف الدراسي",
    "en": "Grade"
  },
  "t134": {
    "ar": "اختر الصف",
    "en": "Select a Grade"
  },
  "t135": {
    "ar": "الأول الثانوي",
    "en": "First Secondary"
  },
  "t136": {
    "ar": "الثاني الثانوي",
    "en": "Second Secondary"
  },
  "t137": {
    "ar": "الثالث الثانوي",
    "en": "Third Secondary"
  },
  "t138": {
    "ar": "رسالتك",
    "en": "Your Message"
  },
  "t139": {
    "ar": "إرسال البيانات",
    "en": "Submit Information"
  },
  "t140": {
    "ar": "منصة تعليم البرمجة لطلاب الثانوية العامة والأزهر واللغات.",
    "en": "Programming education for General Secondary, Al-Azhar, and Language School students."
  },
  "t141": {
    "ar": "روابط سريعة",
    "en": "Quick Links"
  },
  "t142": {
    "ar": "من نحن",
    "en": "About Us"
  },
  "t143": {
    "ar": "الفريق",
    "en": "Team"
  },
  "t144": {
    "ar": "المميزات",
    "en": "Features"
  },
  "t145": {
    "ar": "الأنظمة التعليمية",
    "en": "Educational Systems"
  },
  "t146": {
    "ar": "الثانوية العامة",
    "en": "General Secondary"
  },
  "t147": {
    "ar": "الأزهر",
    "en": "Al-Azhar"
  },
  "t148": {
    "ar": "اللغات",
    "en": "Language Schools"
  },
  "t149": {
    "ar": "تواصل",
    "en": "Contact"
  },
  "t150": {
    "ar": "الموقع",
    "en": "Website"
  },
  "t151": {
    "ar": "البريد",
    "en": "Email"
  },
  "t152": {
    "ar": "نموذج التواصل",
    "en": "Contact Form"
  },
  "t153": {
    "ar": "© 2026 Baccora. جميع الحقوق محفوظة.",
    "en": "© 2026 Baccora. All rights reserved."
  },
  "a154": {
    "ar": "شعار Baccora",
    "en": "Baccora logo"
  },
  "a155": {
    "ar": "اختيار اللغة",
    "en": "Choose language"
  },
  "a156": {
    "ar": "عرض الموقع بالعربية",
    "en": "View website in Arabic"
  },
  "a157": {
    "ar": "View website in English",
    "en": "View website in English"
  },
  "a158": {
    "ar": "فتح القائمة",
    "en": "Open menu"
  },
  "a159": {
    "ar": "تعلم البرمجة مع Baccora",
    "en": "Learn programming with Baccora"
  },
  "a160": {
    "ar": "صورة المهندس الأول",
    "en": "First engineer photo"
  },
  "a161": {
    "ar": "صورة المهندس الثاني",
    "en": "Second engineer photo"
  },
  "a162": {
    "ar": "صورة المهندس الثالث",
    "en": "Third engineer photo"
  },
  "a163": {
    "ar": "صورة المهندس الرابع",
    "en": "Fourth engineer photo"
  },
  "a164": {
    "ar": "السابق",
    "en": "Previous"
  },
  "a165": {
    "ar": "التالي",
    "en": "Next"
  },
  "a166": {
    "ar": "شعار Baccora",
    "en": "Baccora logo"
  },
  "a167": {
    "ar": "العودة للأعلى",
    "en": "Back to top"
  },
  "a168": {
    "ar": "إغلاق",
    "en": "Close"
  }
};
i18n.pageTitle = {
  ar: "Baccora | منصة تعليم البرمجة لطلاب الثانوية",
  en: "Baccora | Programming Education for Secondary Students"
};
i18n.metaDescription = {
  ar: "منصة Baccora لتعليم مادة البرمجة لطلاب الثانوية العامة والأزهر واللغات، مع نخبة من خريجي الهندسة والحاسبات والمعلومات.",
  en: "Baccora is an online programming education platform for general secondary, Al-Azhar, and language school students, taught by engineering and computer science graduates."
};
i18n.ogDescription = {
  ar: "شرح مبسط، تطبيق عملي، امتحانات ومتابعة مستمرة مع مهندسين متخصصين.",
  en: "Clear explanation, hands-on practice, regular exams, and continuous support with specialized engineers."
};

let currentLanguage = localStorage.getItem("baccoraLanguage") || "ar";

i18n.mainNavAria = { ar: "التنقل الرئيسي", en: "Main navigation" };
i18n.mobileStartJourney = { ar: "ابدأ رحلتك", en: "Start Your Journey" };


function setLanguage(lang) {
  currentLanguage = lang === "en" ? "en" : "ar";
  localStorage.setItem("baccoraLanguage", currentLanguage);
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";

  $$("[data-i18n]").forEach(el => {
    const item = i18n[el.dataset.i18n];
    if (item) el.textContent = item[currentLanguage];
  });
  $$("[data-i18n-placeholder]").forEach(el => {
    const item = i18n[el.dataset.i18nPlaceholder];
    if (item) el.placeholder = item[currentLanguage];
  });
  $$("[data-i18n-alt]").forEach(el => {
    const item = i18n[el.dataset.i18nAlt];
    if (item) el.alt = item[currentLanguage];
  });
  $$("[data-i18n-aria]").forEach(el => {
    const item = i18n[el.dataset.i18nAria];
    if (item) el.setAttribute("aria-label", item[currentLanguage]);
  });
  $$("[data-i18n-content]").forEach(el => {
    const item = i18n[el.dataset.i18nContent];
    if (item) el.setAttribute("content", item[currentLanguage]);
  });

  document.title = i18n.pageTitle[currentLanguage];
  $$(".lang-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.lang === currentLanguage));
  const mainNav = $("#nav");
  if (mainNav) mainNav.setAttribute("aria-label", i18n.mainNavAria[currentLanguage]);
  const switcher = $(".language-switcher");
  if (switcher) switcher.setAttribute("aria-label", currentLanguage === "ar" ? "اختيار اللغة" : "Choose language");

  renderTestimonial();
  refreshProfileModal();
}

window.addEventListener("load", () => {
  setLanguage(currentLanguage);
  setTimeout(() => $("#loader").classList.add("hide"), 500);
});

$$(".lang-btn").forEach(btn => btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));

const header = $("#header");
const backToTop = $("#backToTop");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
  backToTop.classList.toggle("show", window.scrollY > 500);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const menuToggle = $("#menuToggle");
const nav = $("#nav");
menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", nav.classList.contains("open"));
});
$$(".nav a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

// Close mobile navigation with Escape or an outside click
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.focus();
  }
});
document.addEventListener("click", event => {
  if (!nav.classList.contains("open")) return;
  if (!nav.contains(event.target) && !menuToggle.contains(event.target)) {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});


const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add("visible"); });
}, { threshold: .12 });
$$(".reveal").forEach(el => revealObserver.observe(el));

const sections = $$("main section[id]");
const navLinks = $$(".nav a");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { threshold: .5 });
sections.forEach(section => sectionObserver.observe(section));

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting || entry.target.dataset.done) return;
    entry.target.dataset.done = "true";
    const target = +entry.target.dataset.count;
    let current = 0;
    const step = Math.max(1, Math.floor(target / 60));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      entry.target.textContent = current.toLocaleString(currentLanguage === "ar" ? "ar-EG" : "en-US");
    }, 25);
  });
}, { threshold: .6 });
$$("[data-count]").forEach(c => counterObserver.observe(c));

$$(".faq-item button").forEach(button => {
  button.addEventListener("click", () => {
    const item = button.parentElement;
    item.classList.toggle("open");
    button.querySelector("span").textContent = item.classList.contains("open") ? "−" : "+";
  });
});

const filterButtons = $$(".filter-btn");
const teamCards = $$(".team-card");
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    teamCards.forEach(card => {
      const tags = card.dataset.tags.split(" ");
      card.classList.toggle("hide", filter !== "all" && !tags.includes(filter));
    });
  });
});

const profiles = {
  1: {
    ar: {name:"م. اسم المهندس الأول",role:"Programming Instructor",faculty:"كلية الحاسبات والمعلومات — Computer Science",experience:"خبرة أكثر من 5 سنوات في تدريس البرمجة.",bio:"متخصص في تبسيط مفاهيم تطوير الويب وتحويلها إلى تطبيقات عملية مناسبة لطلاب المرحلة الثانوية."},
    en: {name:"Eng. First Engineer",role:"Programming Instructor",faculty:"Faculty of Computers and Information — Computer Science",experience:"More than 5 years of experience teaching programming.",bio:"Specializes in simplifying web development concepts and turning them into practical applications for secondary students."},
    skills:["HTML","CSS","JavaScript"], image:"assets/engineer-1.svg"
  },
  2: {
    ar: {name:"م. اسم المهندس الثاني",role:"Frontend Instructor",faculty:"كلية الهندسة — Computer Engineering",experience:"خبرة في تطوير الواجهات وتدريس أساسيات البرمجة.",bio:"يركز على بناء الفهم المنطقي وتطبيق المفاهيم داخل مشروعات عملية."},
    en: {name:"Eng. Second Engineer",role:"Frontend Instructor",faculty:"Faculty of Engineering — Computer Engineering",experience:"Experience in frontend development and teaching programming fundamentals.",bio:"Focuses on logical understanding and applying concepts through practical projects."},
    skills:["Web","Problem Solving"], image:"assets/engineer-2.svg"
  },
  3: {
    ar: {name:"م. اسم المهندس الثالث",role:"Python Instructor",faculty:"كلية الحاسبات والمعلومات — Information Systems",experience:"خبرة في Python وAlgorithms.",bio:"يساعد الطلاب على فهم التفكير البرمجي وكتابة حلول واضحة ومنظمة."},
    en: {name:"Eng. Third Engineer",role:"Python Instructor",faculty:"Faculty of Computers and Information — Information Systems",experience:"Experience in Python and Algorithms.",bio:"Helps students develop computational thinking and write clear, structured solutions."},
    skills:["Python","Algorithms"], image:"assets/engineer-3.svg"
  },
  4: {
    ar: {name:"م. اسم المهندس الرابع",role:"Programming Fundamentals Instructor",faculty:"كلية الهندسة — Electronics & Communications",experience:"خبرة في Programming Fundamentals والتدريب العملي.",bio:"متخصص في تأسيس الطلاب من البداية وربط البرمجة بالمشكلات الحقيقية."},
    en: {name:"Eng. Fourth Engineer",role:"Programming Fundamentals Instructor",faculty:"Faculty of Engineering — Electronics & Communications",experience:"Experience in programming fundamentals and practical training.",bio:"Specializes in building strong foundations and connecting programming to real-world problems."},
    skills:["Fundamentals","Python"], image:"assets/engineer-4.svg"
  }
};

const modal = $("#profileModal");
let activeProfileId = null;
function fillProfile(id) {
  const p = profiles[id];
  const t = p[currentLanguage];
  $("#modalImage").src = p.image;
  $("#modalTitle").textContent = t.name;
  $("#modalRole").textContent = t.role;
  $("#modalFaculty").textContent = t.faculty;
  $("#modalExperience").textContent = t.experience;
  $("#modalBio").textContent = t.bio;
  $("#modalSkills").innerHTML = p.skills.map(s => `<span>${s}</span>`).join("");
}
function refreshProfileModal() { if (activeProfileId) fillProfile(activeProfileId); }
const closeModal = () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.classList.remove("modal-open");
  activeProfileId = null;
};
$$(".profile-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    activeProfileId = btn.dataset.profile;
    fillProfile(activeProfileId);
    modal.classList.add("open");
    modal.setAttribute("aria-hidden","false");
    document.body.classList.add("modal-open");
  });
});
$("#modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

const testimonials = [
  {
    ar:{name:"محمد أحمد",system:"الثانوية العامة",text:"الشرح منظم وسهل، والتطبيق العملي خلاني أفهم الكود بدل ما أحفظه."},
    en:{name:"Mohamed Ahmed",system:"General Secondary",text:"The lessons are organized and clear, and practical work helped me understand code instead of memorizing it."}
  },
  {
    ar:{name:"أحمد خالد",system:"الثانوية الأزهرية",text:"المحاضرات مختصرة وواضحة، والامتحانات ساعدتني أعرف نقاط ضعفي."},
    en:{name:"Ahmed Khaled",system:"Al-Azhar Secondary",text:"The lessons are concise and clear, and the exams helped me identify my weak points."}
  },
  {
    ar:{name:"سارة محمود",system:"مدارس اللغات",text:"أكتر حاجة عجبتني إن المصطلحات الإنجليزية بتتشرح بالعربي بطريقة بسيطة."},
    en:{name:"Sara Mahmoud",system:"Language Schools",text:"I liked how English terminology is explained clearly and simply."}
  }
];
let testimonialIndex = 0;
function renderTestimonial() {
  const t = testimonials[testimonialIndex][currentLanguage];
  $("#testimonialName").textContent = t.name;
  $("#testimonialSystem").textContent = t.system;
  $("#testimonialText").textContent = t.text;
}
function moveTestimonial(direction) {
  const rtlFactor = currentLanguage === "ar" ? -1 : 1;
  testimonialIndex = (testimonialIndex + direction * rtlFactor + testimonials.length) % testimonials.length;
  renderTestimonial();
}
$("#nextTestimonial").addEventListener("click", () => moveTestimonial(1));
$("#prevTestimonial").addEventListener("click", () => moveTestimonial(-1));
setInterval(() => {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  renderTestimonial();
}, 6000);

$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#name").value.trim();
  const phone = $("#phone").value.trim();
  const email = $("#email").value.trim();
  const system = $("#educationSystem").value;
  const grade = $("#grade").value;
  const message = $("#message").value.trim();
  const formMessage = $("#formMessage");
  const egyptianPhone = /^01[0125][0-9]{8}$/;
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const messages = {
    ar: {
      required:"من فضلك أكمل جميع البيانات المطلوبة.",
      phone:"اكتب رقم هاتف مصري صحيحًا مكوّنًا من 11 رقمًا.",
      email:"اكتب بريدًا إلكترونيًا صحيحًا.",
      success:"تم إرسال بياناتك بنجاح، وسيتواصل معك فريق Baccora قريبًا."
    },
    en: {
      required:"Please complete all required fields.",
      phone:"Please enter a valid 11-digit Egyptian phone number.",
      email:"Please enter a valid email address.",
      success:"Your information has been submitted successfully. The Baccora team will contact you soon."
    }
  }[currentLanguage];

  let error = "";
  if (!name || !phone || !email || !system || !grade || !message) error = messages.required;
  else if (!egyptianPhone.test(phone)) error = messages.phone;
  else if (!validEmail.test(email)) error = messages.email;

  if (error) {
    formMessage.textContent = error;
    formMessage.className = "form-message error";
    return;
  }
  formMessage.textContent = messages.success;
  formMessage.className = "form-message success";
  e.target.reset();
});
