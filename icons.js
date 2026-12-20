/* رسومات بديلة تظهر للمنتج لو لم تضف له صورة (مفتاح كل رسمة = اسم القسم بالعربي) */
var S0='<svg viewBox="0 0 120 90" fill="none" stroke="#0B7DC1" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">';
var ART={
"الحلل والخلاطات":S0+'<path d="M30 25 L80 15 L92 60 L24 68Z" fill="#0B7DC122"/><path d="M36 35 L84 27M33 47 L88 40M30 58 L91 52"/><circle cx="24" cy="72" r="6"/></svg>',
"نظام المزاريب":S0+'<path d="M14 20 L50 20 L106 62 L106 74 L70 74 L14 32Z" fill="#0B7DC122"/><path d="M22 28 L74 66"/></svg>',
"علب التروس":S0+'<circle cx="44" cy="45" r="20" fill="#0B7DC122"/><circle cx="44" cy="45" r="7"/><circle cx="86" cy="55" r="14"/><path d="M44 20V14M44 76V70M19 45H13M69 45H75"/></svg>',
"النظام الهيدروليكي":S0+'<rect x="14" y="34" width="60" height="22" rx="4" fill="#0B7DC122"/><path d="M74 45H106M106 38V52M30 34V24M58 34V24M24 24H64"/></svg>',
"نظام المياه":S0+'<path d="M60 12 C44 36 36 46 36 58 A24 24 0 0 0 84 58 C84 46 76 36 60 12Z" fill="#0B7DC122"/></svg>',
"البكرات والدعامات":S0+'<circle cx="60" cy="45" r="28" fill="#0B7DC122"/><circle cx="60" cy="45" r="10"/><path d="M22 78H98"/></svg>',
"تبريد الزيت":S0+'<rect x="22" y="16" width="76" height="58" rx="6" fill="#0B7DC122"/><path d="M34 26V64M46 26V64M58 26V64M70 26V64M82 26V64"/></svg>',
"التحكم والكهرباء":S0+'<rect x="28" y="14" width="64" height="62" rx="6" fill="#0B7DC122"/><path d="M44 32H76M44 46H76M44 60H62"/></svg>',
"الهيكل والملحقات":S0+'<path d="M12 60H96L108 48V60"/><path d="M24 24 L66 18 L72 52 L20 54Z" fill="#0B7DC122"/><circle cx="30" cy="68" r="7"/><circle cx="78" cy="68" r="7"/></svg>'};
ART["سيارات الخلاطات الخرسانية"]=ART["الهيكل والملحقات"];ART["الصيانة والتصليح"]=ART["علب التروس"];
