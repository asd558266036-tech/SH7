# القرآن يصنع الإنسان — فيلم تربوي سينمائي

**إنتاج:** حلقات تاج الجلال · **المدة:** 3:10 · **الأبعاد:** 16:9 (1920×1080، ويُصدَّر بدقة 4K) · **الأداة:** Remotion (React)

تبني ريموشن الفيلم كاملًا في الكود: المشاهد، وحركات الكاميرا، والتدريج اللوني، والنصوص العربية، والشاشة الختامية.
لكل لقطة نسخة مرسومة متحركة تجعل الفيلم قابلًا للعرض فورًا، ويمكن استبدال أي لقطة بمقطع حقيقي أو مولَّد بالذكاء الاصطناعي دون تعديل الكود.

---

## التشغيل

```bash
cd quran-film
npm i
npm run dev                      # فتح Remotion Studio للمعاينة والتعديل
npx remotion render QuranMakesMan out/film-1080p.mp4
npx remotion render QuranMakesMan out/film-4k.mp4 --scale=2   # نسخة 4K
```

> إذا تعذّر تنزيل Chrome في بيئتك، حدّد متصفحًا محليًا:
> `REMOTION_BROWSER=/path/to/chrome npx remotion render ...`

تظهر في الاستوديو أيضًا تركيبة منفصلة لكل مشهد (`Scene-1` … `Scene-7`) لمراجعته وحده.

---

## استبدال اللقطات بمقاطع حقيقية أو مولَّدة

ضع المقطع باسم اللقطة في `public/footage/` مثل `public/footage/s2c.mp4`.
سيستخدمه الفيلم تلقائيًا مكان الرسم، مع نفس حركة الكاميرا والتدريج اللوني (ذهبي/كحلي) ليبقى الشكل متسقًا.

- اجعل مدة المقطع مساوية لمدة اللقطة في الجدول أدناه أو أطول منها.
- لا تضع نصوصًا عربية داخل المقاطع المولَّدة، فكل النصوص تضاف من الكود بخط Amiri وNoto Kufi Arabic.
- للحفاظ على ثبات ملامح الطفل: ولّد صورة مرجعية واحدة له (طفل سعودي في التاسعة، ثوب أبيض، طاقية بيضاء)، واستخدمها مرجعًا في كل اللقطات.

## الصوت (بلا موسيقى)

| الملف | الاستخدام |
|---|---|
| `public/audio/vo-s1.mp3` … `vo-s7.mp3` | التعليق الصوتي لكل مشهد، ويبدأ بعد 0.6 ثانية من بداية المشهد (أدق للمزامنة) |
| `public/audio/voiceover.mp3` | بديل: ملف تعليق واحد للفيلم كاملًا |
| `public/audio/amb-s1.mp3` … `amb-s7.mp3` | أصوات البيئة فقط: خطوات، تقليب صفحات، أجواء المسجد (مستوى الصوت `ambienceVolume`) |
| `public/logo.png` | شعار حلقات تاج الجلال الرسمي، ويحلّ محل الشعار المرسوم في الخاتمة |

أصوات البيئة الحالية مبنية بالسكربت `scripts/build-ambience.sh`: نغمة قاعة المسجد، وهواء خارجي، ودقات الساعة في المشهد الأول، ولا توجد أي موسيقى.
لإضافة مؤثرات فولي حقيقية، ضع ملفات WAV في `public/audio/sfx/` بهذه الأسماء ثم أعد تشغيل السكربت، وسيضعها في توقيتها تلقائيًا:
`pageturn` و`pageturn_short` (تقليب صفحات)، `steps_out` و`steps_hall` (خطوات)، `door` (باب).

مواصفات التعليق: صوت رجولي عميق دافئ، فصحى واضحة المخارج، أداء هادئ واثق بعيد عن الخطابة، مع وقفات عند علامات «...».
توقيت ظهور كل عبارة على الشاشة محدد في `src/film/script.ts`. بعد تسجيل التعليق الحقيقي عدّل قيم `at` و`to` لتطابقه بدقة.
لإخفاء النص من الشاشة اجعل `showSubtitles: false` في خصائص التركيبة.

---

## جدول اللقطات (السيناريو التنفيذي)

الهوية: ذهبي `#C9A24B` · كحلي `#0A1830` · ألوان طبيعية دافئة · حبيبات فيلمية خفيفة · تظليل الأطراف (Vignette) · وهج ذهبي.

### المشهد 1: سؤال المستقبل (0:00–0:25)
| اللقطة | المدة | الصورة | حركة الشخصيات | الكاميرا | الإضاءة | الزاوية |
|---|---|---|---|---|---|---|
| s1a | 9ث | مجلس سعودي بجلسة أرضية ونقش السدو، والطفل جالس بالهاتف | الطفل منحنٍ على الهاتف بلا حراك | دفع بطيء للأمام (Push-in) | غروب يخفت من النافذة، وتوهج أزرق للهاتف | متوسطة، بمستوى العين |
| s1b | 7ث | ساعة الحائط بلقطة قريبة | العقارب تتسارع | دفع بطيء | ظلام بارد وانعكاس أزرق | قريبة جدًا، أمامية |
| s1c | 9ث | شروق ذهبي خلف مسجد بين بيوت نجدية ونخيل، ثم يظهر العنوان | الشمس تشرق وأشعة الضوء تتمدد | سحب للخلف (Pull-back) | ساعة ذهبية، أشعة ضوء (God rays) | واسعة جدًا |

### المشهد 2: بداية الطريق (0:25–0:50)
| s2a | 8ث | باب البيت ودفء الداخل | الطفل يتجه للباب، ويلوّح للأب فيرد التحية | انجراف جانبي خفيف | نهار دافئ وضوء ذهبي من الداخل | متوسطة واسعة |
| s2b | 8ث | الطريق إلى المسجد | الطفل يمشي بخطوات صغيرة | تتبّع جانبي بمنظور متعدد الطبقات (Parallax) | ضوء الصباح | جانبية بمستوى الطفل |
| s2c | 9ث | داخل المسجد: أقواس وفوانيس، والحلقة في الخلفية | الطفل يدخل، والمعلم يستقبله ويومئ مرحبًا | دفع للخلف مع نزول | ضوء المحراب الدافئ وذرات الغبار في الضوء | واسعة بعمق ميدان |

### المشهد 3: القرآن يبني الإرادة (0:50–1:20)
| s3a | 7ث | الطفل يقرأ أمام معلمه وبينهما الرحل | المعلم يصحّح بيده ويومئ | دفع بطيء | ضوء جانبي دافئ | متوسطة جانبية |
| s3b | 8ث | المصحف بلقطة قريبة، وإصبع يتابع السطر | تكرار السطر ثلاث مرات حتى الإتقان | دفع قريب جدًا | ضوء ذهبي ناعم | قريبة جدًا من الأعلى |
| s3c | 8ث | الحلقة من الأعلى | الطلاب يراجعون مثنى مثنى ويتوهجون تباعًا | ارتفاع بطيء | علوي | عمودية من الأعلى (Top-down) |
| s3d | 7ث | المعلم يشجّع الطالب | يمدّ يده مشجعًا، ويتوهج الطالب | دفع بطيء | ضوء خلفي ذهبي | متوسطة قريبة |
تظهر كلمات القيم (الصبر، الإتقان، الانضباط، التواضع، الثقة) متزامنة مع التعليق.

### المشهد 4: القرآن ينعكس على الأخلاق (1:20–1:55)
| s4a | 9ث | من باب المسجد إلى البيت | الطفل يحمل صينية القهوة لوالده | حركة أفقية (Pan) | نهار دافئ | واسعة |
| s4b | 5ث | المجلس | يستمع لتوجيهات والده باحترام | دفع خفيف | ضوء مصباح دافئ | متوسطة |
| s4c | 7ث | المدرسة | يساعد زميلًا في جمع كتبه | حركة أفقية مع دفع | ضوء النهار | متوسطة واسعة |
| s4d | 14ث | الحي | يضع المخلفات في الحاوية، والشمس تميل للغروب | سحب للخلف | ساعة ذهبية | واسعة |

### المشهد 5: رفقة تصنع الفرق (1:55–2:22)
| s5a | 14ث | الحلقة من الأعلى وخيوط ذهبية تربط الطلاب | يتمّ أحدهم حفظ سورة، فيتوهج وتتموّج حوله الحلقات | ارتفاع بطيء | توهج مركزي | عمودية من الأعلى |
| s5b | 13ث | لحظة النجاح | الزملاء يشجعونه والمعلم يشاركهم، وشرر ذهبي يصعد | سحب للخلف ببطء | ضوء خلفي ذهبي | متوسطة واسعة |

### المشهد 6: المستقبل الذي نصنعه اليوم (2:22–2:47)
| s6a | 12ث | انتقال زمني: الأيام تمر سريعًا أمام المسجد | الطفل يكبر ويصبح شابًا يحمل المصحف | دفع بطيء | دورات شروق وغروب سريعة | متوسطة أمامية |
| s6b | 13ث | الشاب يعلّم طفلًا أصغر | يشير إلى الآيات ويتابع معه | سحب للخلف | أشعة ضوء من نافذة علوية | متوسطة جانبية |

### المشهد 7: الخاتمة والرسالة (2:47–3:10)
| s7a | 6ث | صفوف طلاب القرآن في المسجد | سكون وخشوع | دفع بطيء | فوانيس وضوء المحراب | واسعة جدًا متماثلة |
| s7b | 7ث | المصحف بلقطة قريبة | يُغلق المصحف بعد المراجعة | سحب للخلف | ضوء ذهبي ناعم | قريبة من الأعلى |
| s7c | 10ث | الشاشة الختامية: كحلي وزخارف ذهبية | النص الختامي، ثم الشعار والاسم والشعار اللفظي | ثابتة | — | — |

---

## مقترحات أوامر توليد اللقطات بالذكاء الاصطناعي (بالإنجليزية)

مقدمة ثابتة تُضاف لكل أمر:
`Cinematic documentary, photorealistic, 16:9, warm golden and navy color grade, natural light, shallow depth of field, Saudi setting, no text, no writing, no subtitles.`
الطفل في كل الأوامر: `the same 9-year-old Saudi boy, natural features, white thobe and white taqiyah`.

- **s1a** — boy sitting cross-legged on a Saudi floor majlis with Sadu-patterned cushions, absorbed in a phone, blue screen glow on his face, fading sunset through the window, slow push-in.
- **s1b** — extreme close-up of a wall clock, hands moving, dim room, soft blue reflection.
- **s1c** — golden sunrise behind a Saudi mosque with dome and two minarets, mud-brick Najdi houses and palm trees, light rays, slow pull-back.
- **s2a** — boy waves goodbye to his father (white thobe, red shemagh) at a warm-lit doorway of a traditional house, morning.
- **s2b** — side tracking shot of the boy walking along a quiet sandy street toward a mosque, morning light.
- **s2c** — boy enters a mosque hall with arches and lanterns; a dignified, kind Quran teacher in a white ghutra and brown bisht welcomes him with a smile; a circle of students with open Mushafs in the background.
- **s3a** — the boy reciting from a Mushaf on a wooden rahl in front of his teacher, who gently corrects him, side view.
- **s3b** — macro close-up of a child's finger following lines in an open Mushaf; the text is soft and out of focus, golden light.
- **s3c** — overhead shot of a Quran circle, students reviewing in pairs on a red mosque carpet.
- **s3d** — teacher puts a hand on the boy's shoulder and encourages him, warm backlight.
- **s4a** — the boy carries a tray of Arabic coffee and cups to his father in the majlis.
- **s4b** — the boy listens respectfully as his father speaks.
- **s4c** — schoolyard: the boy helps a classmate pick up dropped books.
- **s4d** — neighborhood street at golden hour: the boy puts litter in a bin.
- **s5a** — overhead shot of a circle of students around a teacher; one student finishes memorizing a surah and the others smile.
- **s5b** — classmates congratulate the boy; the teacher smiles with them, warm golden backlight.
- **s6a** — time-lapse transition in front of a mosque: the boy matures into a confident young man holding a Mushaf.
- **s6b** — the young man teaches a younger child some verses from a Mushaf on a rahl.
- **s7a** — symmetrical wide shot of rows of Quran students in a serene mosque hall.
- **s7b** — a child closes a Mushaf gently and with reverence, close-up.

---

## تحسينات الصورة المطبّقة

- عمق ميدان: تمويه الخلفيات والمقدمات في اللقطات القريبة والتتبّعية.
- إضاءة حافّة ذهبية على الشخصيات، مع طيّات القماش وتظليل الوجه والجسد.
- اهتزاز يدوي خفيف جدًا للكاميرا، وضباب جوي، وتدرج لوني موحّد على كل اللقطات، وتباين وتشبّع سينمائيان.
- ضوء ذهبي عابر عند بداية كل مشهد، وظهور العنوان كتابةً من اليمين إلى اليسار.

## بنية الكود

```
src/film/
  script.ts      السيناريو: المشاهد واللقطات ونص التعليق وتوقيتاته
  theme.ts       الألوان والمقاييس
  fonts.ts       الخطوط العربية (Amiri و Noto Kufi Arabic)
  fx.tsx         الكاميرا، التدريج اللوني، الحبيبات، الوهج، الغبار، واستبدال اللقطات
  figures.tsx    الشخصيات (طفل، أب، معلم، شاب، طلاب) والرحل والزخارف
  sets.tsx       المواقع: السماء، المسجد من الخارج والداخل، المجلس، البيوت النجدية، المصحف
  scenes/S1..S7  المشاهد السبعة
  Film.tsx       تجميع الفيلم والانتقالات والصوت
```

احترامًا لقدسية النص: يظهر المصحف بسطور مجرّدة، ولا يُعرض أي نص قرآني مولَّد. وإن أردت إظهار آية حقيقية فأضفها كصورة من مصحف معتمد.
