/* ===== المنتجات والاسئلة والمميزات: عدّل هنا ===== */

/* المنتجات والخدمات (سيارات الخلاطات, المزاريب, قطع الغيار, الصيانة...)
   لاضافة منتج: انسخ سطرا كاملا والصقه تحته وعدّل بياناته.
   c / c_en  = القسم بالعربي والانجليزي (نفس الاسم يجمع المنتجات في فلتر واحد)
   n / n_en  = اسم المنتج        d / d_en = وصف قصير
   x / x_en  = مواصفات وتفاصيل    pn = رقم القطعة او الماركة والطراز
   p         = السعر (اختياري)    imgs = صور المنتج, مثال: ["images/products/a.jpg","images/products/b.jpg"] */
var PRODUCTS=[
  {c:"الحلل والخلاطات",c_en:"Drums & mixers",n:"حلة خلاطة الخرسانة",n_en:"Concrete mixer drum",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758565/extracted_images_page_04_img_01_X65.jpg"]},
  {c:"الحلل والخلاطات",c_en:"Drums & mixers",n:"أطقم شفرات الحلة(ريش حله)",n_en:"Drum blade sets",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758867/extracted_images_page_21_img_01_X327.jpg"]},
  {c:"الحلل والخلاطات",c_en:"Drums & mixers",n:"خزان مياه",n_en:"Drum blade sets",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758575/extracted_images_page_05_img_01_X71.jpg"]},
  {c:"نظام المزاريب",c_en:"Chute system",n:"سبعاويه",n_en:"Discharge chute",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758646/extracted_images_page_08_img_04_X100.jpg"]},
  {c:"نظام المزاريب",c_en:"Chute system",n:"قمع التعبئه",n_en:"Discharge chute",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758625/extracted_images_page_08_img_02_X97.jpg"]},
  {c:"نظام المزاريب",c_en:"Chute system",n:"مزراب التفريغ",n_en:"Loading hopper",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758631/extracted_images_page_08_img_03_X91.jpg"]},
  {c:"نظام المزاريب",c_en:"Chute system",n:" كاوتش القمع",n_en:"Loading hopper",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758846/extracted_images_page_20_img_05_X314.jpg"]},
  {c:"نظام المزاريب",c_en:"Chute system",n:" كوريك مزراب  ",n_en:"Loading hopper",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758748/extracted_images_page_16_img_04_X228.jpg"]},
  {c:"نظام المزاريب",c_en:"Chute system",n:" راس حامل مزراب",n_en:"Loading hopper",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758742/extracted_images_page_16_img_03_X226.jpg"]},
  {c:"علب التروس",c_en:"Gearboxes",n:"عمود كردان  ",n_en:"Mixer gearbox",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758728/extracted_images_page_15_img_08_X215.jpg"]},
  {c:"علب التروس",c_en:"Gearboxes",n:" ماتور موزه خلفى ",n_en:"Mixer gearbox",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758679/extracted_images_page_14_img_07_X193.jpg"]},
  {c:"النظام الهيدروليكي",c_en:"Hydraulic system",n:"سربانتينه ",n_en:"Hydraulic pump",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758754/extracted_images_page_16_img_05_X230.jpg"]},
  {c:"النظام الهيدروليكي",c_en:"Hydraulic system",n:"مروحة سربانتينه ",n_en:"Hydraulic pump",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758778/extracted_images_page_17_img_06_X253.jpg"]},
  {c:"النظام الهيدروليكي",c_en:"Hydraulic system",n:"طرمبه خلفيه ",n_en:"Hydraulic motor",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758700/extracted_images_page_15_img_02_X204.jpg"]},
  {c:"النظام الهيدروليكي",c_en:"Hydraulic system",n:"خراطيم هيدروليك",n_en:"Hydraulic motor",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758653/extracted_images_page_09_img_05_X113.jpg"]},
  {c:"النظام الهيدروليكي",c_en:"Hydraulic system",n:"طرمبة هيدروليك 90 (ZF) ",n_en:"Hydraulic motor",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758671/extracted_images_page_14_img_06_X191.jpg"]},
  {c:"نظام المياه",c_en:"Water system",n:"محبس خط مياه",n_en:"Water pump",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758791/extracted_images_page_19_img_01_X285.jpg"]},
  {c:"البكرات والدعامات",c_en:"Rollers & supports",n:"  بكر حله تركى(مقاس 25)",n_en:"Drum roller",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758661/extracted_images_page_11_img_01_X135.jpg"]},
  {c:"البكرات والدعامات",c_en:"Rollers & supports",n:" بكر حله تركى(مقاس 28)",n_en:"Drum roller",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758661/extracted_images_page_11_img_01_X135.jpg"]},
  {c:"البكرات والدعامات",c_en:"Rollers & supports",n:"  افيز 25سم ",n_en:"Drum roller",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758859/extracted_images_page_20_img_09_X322.jpg"]},
  {c:"البكرات والدعامات",c_en:"Rollers & supports",n:" افيز جمل",n_en:"Drum roller",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758859/extracted_images_page_20_img_09_X322.jpg"]},
  {c:"تبريد الزيت",c_en:"Oil cooling",n:" سلك واير حله",n_en:"Oil cooler",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797764534/2-350x503.png"]},
  {c:"التحكم والكهرباء",c_en:"Control & electrical",n:"ديربوكس",n_en:"Electrical control parts",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758715/extracted_images_page_15_img_07_X213.jpg"]},
  {c:"التحكم والكهرباء",c_en:"Control & electrical",n:"ماكينة واير الحله  ",n_en:"Electrical control parts",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758814/extracted_images_page_19_img_08_X299.jpg"]},
  {c:"التحكم والكهرباء",c_en:"Control & electrical",n:"لوحة تحكم بالحله",n_en:"Electrical control parts",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758770/extracted_images_page_17_img_04_X249.jpg"]},
  {c:"الهيكل والملحقات",c_en:"Body & accessories",n:"جمل خلفى",n_en:"Mixer body and accessories",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758617/extracted_images_page_07_img_02_X86.jpg"]},
  {c:"الهيكل والملحقات",c_en:"Body & accessories",n:"  جمل امامى",n_en:"Mixer body and accessories",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758606/extracted_images_page_07_img_01_X84.jpg"]},
  {c:"الهيكل والملحقات",c_en:"Body & accessories",n:"سلم خلفى بالبلكونه  ",n_en:"Mixer body and accessories",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797756117/extracted_images_page_06_img_02_X79.jpg"]},
  {c:"الهيكل والملحقات",c_en:"Body & accessories",n:"قاعدة وصل",n_en:"Mixer body and accessories",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758828/extracted_images_page_20_img_01_X306.jpg"]},
  {c:"الهيكل والملحقات",c_en:"Body & accessories",n:"شداد وصل   ",n_en:"Mixer body and accessories",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758836/extracted_images_page_20_img_02_X308.jpg"]},
  {c:"سيارات الخلاطات الخرسانية",c_en:"Concrete mixer trucks",n:"خلاطة خرسانية (مجموعه خلط كامله )",n_en:"Concrete mixer truck (complete)",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758553/edited-image.png"]},
  {c:"الصيانة والتصليح",c_en:"Maintenance & repair",n:"حساس سربانتينه  ",n_en:"Mixer maintenance and repair",d:"",d_en:"",x:"",x_en:"",pn:"",p:"",imgs:["https://res.cloudinary.com/w1gkgem1/image/upload/v1797758760/extracted_images_page_17_img_02_X245.jpg"]},
];

/* الاسئلة الشائعة: q سؤال, a جواب (ومعهما نسخة انجليزية) */
var FAQ=[
  {q:"ماذا تقدم مؤسسة الوكيل؟",q_en:"What does Al Wakeel offer?",a:"صيانة وإصلاح خلاطات الخرسانة وتوفير قطع غيارها.",a_en:"Maintenance and repair of concrete mixers and supply of their spare parts."},
  {q:"لا أعرف اسم القطعة، كيف أحصل على سعر؟",q_en:"I do not know the part name. How do I get a price?",a:"أرسل صورة القطعة أو ماركة الخلاطة وطرازها عبر واتساب، وسنحدد القطعة معك.",a_en:"Send a photo of the part, or the mixer brand and model, on WhatsApp and we will identify it with you."},
  {q:"كيف أعرف أن القطعة تناسب خلاطتي؟",q_en:"How do I know a part fits my mixer?",a:"أرسل لنا الماركة والطراز والمقاسات، ونؤكد لك التوافق قبل الشراء.",a_en:"Send us the brand, model and sizes and we confirm the fit before you buy."},
  {q:"ما مواعيد العمل؟",q_en:"What are your working hours?",a:"من السبت إلى الخميس، من 8 صباحًا حتى 6 مساءً.",a_en:"Saturday to Thursday, 8 AM to 6 PM."},
];

/* بطاقات "لماذا الوكيل": ic ايموجي, t عنوان, d وصف */
var WHY=[
  {ic:"🔧",t:"صيانة متخصصة",t_en:"Specialised maintenance",d:"نعمل على الخلاطات فقط، فنعرف أعطالها الشائعة جيدًا.",d_en:"We work on mixers only, so we know their common faults well."},
  {ic:"⚙️",t:"قطع مناسبة",t_en:"The right parts",d:"نحدد القطعة المطابقة لماركة خلاطتك وطرازها.",d_en:"We match the part to your mixer brand and model."},
  {ic:"🛡️",t:"فحص قبل التسليم",t_en:"Checked before delivery",d:"نجرّب الخلاطة بعد الإصلاح ونتأكد من عملها.",d_en:"We test the mixer after repair to make sure it works."},
  {ic:"💬",t:"رد سريع",t_en:"Fast reply",d:"أرسل صورة القطعة عبر واتساب وسنرد عليك بالسعر.",d_en:"Send a photo on WhatsApp and we reply with a price."},
];
