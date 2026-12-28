export type BlogSection = { heading: string; paragraphs: string[]; list?: string[] };
export type BlogPost = {
  slug: string; title: string; metaTitle: string; description: string;
  keyword: string; course: string; courseHref: string; whatsappKeyword: string;
  date: string; readingMinutes: number; intro: string[];
  image: string; imageAlt: string; hookQuestion: string; hookAnswer: string;
  selfCheck: string[]; selfCheckResult: string; pullQuote: string;
  routine: { time: string; action: string }[]; sharePrompt: string;
  sections: BlogSection[]; checklist: string[]; faqs: { q: string; a: string }[];
  disclaimer?: string; urduLine: string;
};

export const BLOG_POSTS: BlogPost[] = [
{
  slug: "pcos-irregular-periods-lifestyle-habits-gulf-women",
  title: "Irregular Periods and PCOS: What Lifestyle Habits Can Support",
  metaTitle: "Irregular Periods and PCOS: Lifestyle Habits That Support",
  description: "PCOS irregular periods lifestyle guide for Pakistani women in Saudi Arabia and UAE: sleep, food timing, indoor movement and tracking habits that support your routine.",
  keyword: "pcos irregular periods lifestyle",
  course: "PCOS / PCOD Program", courseHref: "/programs/pcos-pcod", whatsappKeyword: "PCOS",
  date: "2026-12-28", readingMinutes: 6,
  image: "/training/prog-pcos.webp", imageAlt: "PCOS program at Fitness Studio for women with irregular periods",
  hookQuestion: "Period late again, and you are checking the calendar with worry every morning?",
  hookAnswer: "Irregular periods with PCOS are common, and worry is understandable. A steady daily routine supports your body, while your doctor guides diagnosis and treatment.",
  selfCheck: ["My period often comes late, or sometimes skips a month", "Sleep is late and mornings feel heavy", "I skip meals, then eat heavy at night", "Sweet cravings and tiredness come together", "I do not note my period dates anywhere"],
  selfCheckResult: "Ticked 3 or more? Start with tracking, sleep timing and regular meals. These habits support your routine, and your doctor remains your guide for treatment.",
  pullQuote: "Track your dates, fix your sleep, eat on time. Small steady habits support your body better than worry alone.",
  routine: [
    { time: "Morning", action: "Wake at a fixed time, note period dates in a diary or phone" },
    { time: "Breakfast", action: "Protein with breakfast, not only tea and biscuits" },
    { time: "After lunch", action: "10 to 15 minutes indoor walk" },
    { time: "Evening", action: "Light home exercise or movement breaks, planned meetha only" },
    { time: "Night", action: "Dinner 2 to 3 hours before sleep, screens off before bed" },
  ],
  sharePrompt: "Know a sister in Saudi Arabia or UAE worried about irregular periods with PCOS? Send her this guide on WhatsApp so she can start with calm, steady habits.",
  intro: [
    "When periods are irregular, many women with PCOS feel worried and confused. If you are a Pakistani woman living in Saudi Arabia or the UAE, late family dinners, Gulf heat and long hours indoors can make sleep and meal timing even harder to keep steady.",
    "This pcos irregular periods lifestyle guide explains which daily habits can support your routine: tracking your dates, regular meals, indoor movement and sleep timing. It is guidance for habits only. It does not promise that periods will become regular, and it never replaces your doctor.",
  ],
  sections: [
    { heading: "Why can periods be irregular with PCOS?", paragraphs: [
      "PCOS can affect hormones and ovulation, so periods may come late, come early, or sometimes skip. Stress, poor sleep, skipped meals and very late dinners can add tiredness and cravings on top, which makes the whole month feel harder.",
      "Miss Ayeesha Muzammil guides women in Urdu, in simple words, so you understand what is in your control: your daily routine. Diagnosis, tests and medicine stay with your doctor, always.",
    ]},
    { heading: "Habits that support your routine, day by day", paragraphs: [
      "First, note your period dates every month in a diary or phone, with how you felt: sleep, pain, tiredness and cravings. This record helps you, and it helps your doctor understand your pattern clearly.",
      "Eat 3 regular meals instead of skipping and then eating heavy at night. Add protein at breakfast, salad or vegetables with lunch and dinner, and keep roti or rice measured. Walk indoors for 10 to 15 minutes after your main meal, and keep a fixed sleep time, even on weekends.",
    ], list: ["Note period dates and symptoms every month", "3 regular meals, protein at breakfast", "10 to 15 minutes indoor walk after 1 main meal", "Fixed sleep time, screens off 30 minutes before bed", "Sweet drinks and meetha on planned days only"]},
    { heading: "When should you see a doctor without waiting?", paragraphs: [
      "Please see your doctor promptly if your period has stopped for 3 months or more, bleeding is very heavy, pain is severe, or you are planning pregnancy. Also follow your doctor if you are already taking medicine for PCOS. Exercise and food habits support your lifestyle; they do not replace medical care, and no honest guide promises a cure.",
      "Bring your date diary to the appointment. Clear notes about dates, sleep and symptoms make the visit more useful for you and your doctor.",
    ]},
    { heading: "How the 4-week PCOS course supports you", paragraphs: [
      "The Fitness Studio PCOS / PCOD Program runs for 4 weeks in Urdu, made for women at home in Saudi Arabia and the UAE. You build the routine step by step: meal timing, indoor movement, sleep and tracking. The course fee is 200 SAR in Saudi Arabia and 200 AED in the UAE. You create your own account, and our team confirms payment and batch details with you on WhatsApp.",
    ]},
  ],
  checklist: ["Period dates noted every month", "Fixed wake and sleep time", "3 regular meals, protein at breakfast", "Indoor walk after 1 main meal daily", "Doctor visit planned if period stops 3 months or pain is severe"],
  faqs: [
    { q: "Will these habits make my periods regular?", a: "No such promise can be made. These habits support your daily routine and health; your doctor guides diagnosis and treatment for irregular periods." },
    { q: "Can lifestyle habits cure PCOS?", a: "No. This is lifestyle guidance only. Diagnosis and treatment are your doctor's work." },
    { q: "I cannot go outside in Gulf heat. Can I still follow this?", a: "Yes. The routine is home based, with indoor walking and light home exercise, explained in Urdu." },
    { q: "What is the course fee and duration?", a: "4 weeks, 200 SAR in Saudi Arabia and 200 AED in the UAE." },
  ],
  disclaimer: "Doctor disclaimer: This article is general guidance for daily habits. It does not diagnose or treat PCOS or irregular periods. Please follow your own doctor for diagnosis, tests and medicine, and see a doctor promptly if your period stops for 3 months or more, bleeding is very heavy, or pain is severe.",
  urduLine: "PCOS course ki details ke liye WhatsApp par PCOS likh kar bhejein: +92 324 4696424",
},
{
  slug: "pcos-weight-stuck-home-routine-gulf-women",
  title: "PCOS and Weight Stuck: A Gentle Home Routine for Women in Saudi Arabia and UAE",
  metaTitle: "PCOS Weight Stuck? Gentle Home Routine for Gulf Women",
  description: "A gentle PCOS weight loss routine at home for Pakistani women in Saudi Arabia and UAE: food, walking, sleep and a simple weekly checklist.",
  keyword: "pcos weight loss routine at home",
  course: "PCOS / PCOD Program", courseHref: "/programs/pcos-pcod", whatsappKeyword: "PCOS",
  date: "2026-12-28", readingMinutes: 6,
  image: "/training/prog-pcos.webp", imageAlt: "PCOS program at Fitness Studio",
  hookQuestion: "Eating less than before, yet the weight will not move and tiredness will not leave?",
  hookAnswer: "With PCOS, the answer is rarely eating even less. It is a steady daily routine your body can trust.",
  selfCheck: ["My periods are irregular or often late", "I feel tired even after sleeping", "Weight stays stuck even when I eat less", "Sweet cravings hit hard in the evening", "Dinner is late and sleep is after midnight"],
  selfCheckResult: "Ticked 3 or more? Your routine, not your willpower, needs attention first. Start with the checklist below, and message us for guided support in Urdu.",
  pullQuote: "Do not fight your body. Build a routine it can trust, one calm day at a time.",
  routine: [
    { time: "Morning", action: "Wake at a fixed time, water first, breakfast with protein" },
    { time: "After lunch", action: "10 to 15 minutes indoor walk" },
    { time: "Evening", action: "Light home exercise or movement breaks, planned meetha only" },
    { time: "Dinner", action: "2 to 3 hours before sleep, salad and vegetables first" },
    { time: "Night", action: "Screens off 30 minutes before bed, fixed sleep time" },
  ],
  sharePrompt: "Know a sister in Saudi Arabia or UAE struggling with PCOS? Send her this guide on WhatsApp. It may be the gentle start she needs.",
  intro: [
    "Many women with PCOS tell us the same story: they eat less than before, yet the weight stays stuck and tiredness stays high. If you are a Pakistani woman living in Saudi Arabia or the UAE, Gulf heat, late dinners and long hours indoors can make a routine even harder to keep.",
    "This guide shares a gentle pcos weight loss routine at home. It is guidance for daily habits, not a promise about weight. Small steps done daily support your routine better than a hard plan that stops in one week.",
  ],
  sections: [
    { heading: "Why does weight feel stuck with PCOS?", paragraphs: [
      "PCOS can affect hormones, hunger, sleep and energy. When sleep is poor and meals are late or skipped, cravings often grow the next day. That is why a routine works on four things together: regular meals, daily movement, sleep timing and stress.",
      "Miss Ayeesha Muzammil guides women in Urdu, so every step is explained in simple words. The aim of the first weeks is a steady routine you can actually follow at home, with children and family around you.",
    ]},
    { heading: "A simple day routine you can repeat", paragraphs: [
      "Keep meal times close to the same time daily. Add protein and fibre at breakfast, such as eggs, daal, yoghurt or chickpeas with your usual roti or bread. At lunch and dinner, fill half the plate with salad or cooked vegetables, keep roti or rice in a measured portion, and avoid eating straight from the serving dish.",
      "Walk indoors for 10 to 15 minutes after your main meal. In Gulf heat, indoor walking, light home exercise and short movement breaks through the day are practical and safe for most women. Start light and build slowly.",
    ], list: ["Breakfast with protein, not only tea and biscuits", "10 to 15 minutes indoor walk after lunch or dinner", "Water through the day, less sweet drinks and juice", "Dinner 2 to 3 hours before sleep where possible", "Screens off 30 minutes before bed"]},
    { heading: "What should you track for 4 weeks?", paragraphs: [
      "Track habits, not only the scale. Note your sleep time, walk minutes, sweet drinks and how your energy feels. Many women first notice better sleep and less heaviness after meals. Weight change, if it comes, is personal and gradual, and no honest guide can promise a fixed number.",
      "If periods are very irregular, pain is severe, or you are taking medicine, your doctor must guide your treatment. Exercise and food habits support your lifestyle, they do not replace medical care.",
    ]},
    { heading: "How the 4-week PCOS course helps", paragraphs: [
      "The Fitness Studio PCOS / PCOD Program runs for 4 weeks in Urdu, made for women at home in Saudi Arabia and the UAE. The course fee is 200 SAR in Saudi Arabia and 200 AED in the UAE. You create your own account, and our team confirms payment and batch details with you on WhatsApp.",
    ]},
  ],
  checklist: ["Fixed wake and sleep time, even on weekends", "Protein at breakfast daily", "Indoor walk after 1 main meal daily", "Sweet drinks only on planned days", "Weekly note of sleep, energy and walk minutes"],
  faqs: [
    { q: "Can this routine cure PCOS?", a: "No. This is lifestyle guidance only. Diagnosis and treatment are your doctor's work." },
    { q: "How much weight will I lose in 4 weeks?", a: "No fixed number can be promised. The course builds your routine step by step, and results differ for every woman." },
    { q: "I cannot go outside in the heat. Can I still join?", a: "Yes. The routine is home based and explained in Urdu, with indoor movement options." },
    { q: "What is the course fee in the Gulf?", a: "200 SAR in Saudi Arabia and 200 AED in the UAE for the 4-week course." },
  ],
  disclaimer: "Doctor disclaimer: This article is general guidance for daily habits. It does not diagnose or treat PCOS. Please follow your own doctor for diagnosis, tests and medicine.",
  urduLine: "PCOS course ki details ke liye WhatsApp par PCOS likh kar bhejein: +92 324 4696424",
},
{
  slug: "weight-loss-at-home-pakistani-women-gulf",
  title: "Weight Loss at Home for Pakistani Women in the Gulf: Where to Start",
  metaTitle: "Weight Loss at Home for Pakistani Women in the Gulf",
  description: "Weight loss at home for women in the Gulf: a calm starting routine for Pakistani homemakers in Saudi Arabia and UAE, with food, walking and sleep steps.",
  keyword: "weight loss at home for women gulf",
  course: "Weight Loss Management", courseHref: "/programs/weight-loss-management", whatsappKeyword: "WEIGHT",
  date: "2026-12-30", readingMinutes: 6,
  image: "/training/prog-weight-loss.webp", imageAlt: "Weight Loss Management program at Fitness Studio",
  hookQuestion: "Started a diet on Monday, broke it by Friday, and blamed yourself again?",
  hookAnswer: "The diet failed you, not the other way. A routine that fits your real Gulf day lasts longer than any crash plan.",
  selfCheck: ["I skip breakfast, then eat heavy at night", "Sweet tea or meetha happens many times a day", "I sit most of the day and rarely walk", "Dinner is late and sleep is even later", "Every diet I start stops within 2 weeks"],
  selfCheckResult: "Ticked 3 or more? You do not need a harder diet. You need regular meals, indoor movement and sleep, in that order.",
  pullQuote: "You do not need to stop your home food. You need portions, timing and consistency.",
  routine: [
    { time: "Morning", action: "Breakfast with protein, not only tea and biscuits" },
    { time: "After lunch", action: "10 minutes indoor walk, salad before roti and rice" },
    { time: "Evening", action: "Light home exercise 4 to 5 days a week" },
    { time: "After dinner", action: "10 minutes indoor walk, kitchen closed after dinner" },
    { time: "Night", action: "Fixed sleep time, meetha only on planned days" },
  ],
  sharePrompt: "Send this guide to a friend in the Gulf who keeps restarting diets. A calm routine beats a crash diet every time.",
  intro: [
    "Weight loss at home for women in the Gulf starts with one honest question: what can you repeat every day? Pakistani women in Saudi Arabia and the UAE often manage children, home food, guests and late family dinners. A crash diet ignores all of that, so it breaks quickly.",
    "Start with a routine that fits your real day. This guide gives you the first steps Miss Ayeesha Muzammil teaches in Urdu: regular meals, indoor movement, sleep and a weekly check that keeps you honest without shame.",
  ],
  sections: [
    { heading: "Start with your plate, not with skipping meals", paragraphs: [
      "Skipping breakfast and then eating a heavy late dinner is a common pattern. Instead, eat 3 regular meals. Keep your home food, but measure roti and rice, add salad or vegetables first, and include daal, chicken, fish, eggs or yoghurt for protein so you stay full longer.",
      "Meetha and sweet tea do not need a total ban on day one. Plan them: for example, sweet tea once a day instead of 3 times, and dessert on 2 planned days a week. Planned control lasts longer than total stopping.",
    ]},
    { heading: "Move indoors, in short pieces", paragraphs: [
      "Gulf heat makes outdoor walking hard for much of the year. Walk inside your home for 10 minutes after meals, use stairs if your building allows, and add light home exercise on most days. Three short walks equal one long walk, and they fit around children.",
      "Begin with 15 minutes a day in week 1. Add 5 minutes each week if your body feels fine. If you have joint pain, dizziness or any medical condition, check with your doctor before increasing exercise.",
    ], list: ["10 minute indoor walk after lunch", "10 minute indoor walk after dinner", "Light home exercise 4 to 5 days a week", "Stand and move 2 minutes every hour in the day"]},
    { heading: "Sleep and late dinners", paragraphs: [
      "Late sleep usually means late snacking and a heavy breakfast skipped the next morning. Fix a sleep time first, then move dinner earlier in small steps, 15 minutes at a time. Keep the kitchen closed after dinner except water or unsweetened tea.",
    ]},
    { heading: "Your first 4 weeks, step by step", paragraphs: [
      "Week 1: fixed meal times and daily indoor walk. Week 2: measured roti and rice, salad first. Week 3: planned meetha days and earlier dinner. Week 4: review your notes and set the next target. The Fitness Studio Weight Loss Management course follows this kind of step-by-step routine for 4 weeks in Urdu. Fee is 200 SAR in Saudi Arabia and 200 AED in the UAE, with no fixed kilo promise, because honest guidance does not guarantee numbers.",
    ]},
  ],
  checklist: ["3 regular meals, no skipping then overeating", "Salad or vegetables before roti and rice", "Indoor walk after meals daily", "Meetha only on planned days", "Fixed sleep time, kitchen closed after dinner"],
  faqs: [
    { q: "Do I have to stop roti and rice?", a: "No. You learn portions and plate balance with your own home food." },
    { q: "How many kilos will I lose in a month?", a: "No fixed number is promised. Your routine, sleep and consistency decide your progress." },
    { q: "I have small children. Is home exercise possible?", a: "Yes. Short indoor walks and light exercise are planned around a homemaker's day." },
    { q: "What is the fee and duration?", a: "4 weeks, 200 SAR in Saudi Arabia and 200 AED in the UAE." },
  ],
  urduLine: "Weight Loss course ki details ke liye WhatsApp par WEIGHT likh kar bhejein: +92 324 4696424",
},
{
  slug: "4-weeks-before-wedding-calm-health-routine-brides",
  title: "4 Weeks Before the Wedding: A Calm Health Routine for Brides",
  metaTitle: "4 Weeks Before the Wedding: Calm Routine for Brides",
  description: "A pre marriage fitness routine for brides: 4 calm weeks of food, posture, sleep and home exercise for Pakistani brides in Saudi Arabia, UAE and Pakistan.",
  keyword: "pre marriage fitness routine for brides",
  course: "Pre-Marriage Program", courseHref: "/programs/pre-marriage-quick-weight-loss", whatsappKeyword: "BRIDE",
  date: "2027-01-01", readingMinutes: 6,
  image: "/training/prog-pre-marriage.webp", imageAlt: "Pre-Marriage program at Fitness Studio",
  hookQuestion: "Wedding in 4 weeks, dress fittings coming, and everyone is telling you to eat less?",
  hookAnswer: "Please do not starve before your big day. Regular food, posture and sleep will make you look fresher than any crash diet.",
  selfCheck: ["I am skipping meals because of wedding pressure", "Sleep is late and mornings feel heavy", "Back and neck hurt after shopping days", "I feel tired in photos, not fresh", "I have no daily movement routine right now"],
  selfCheckResult: "Ticked 3 or more? Your next 4 weeks need calm habits, not pressure. Start below, one week at a time.",
  pullQuote: "A bride should feel calm and confident, not hungry and tired, on her big day.",
  routine: [
    { time: "Morning", action: "Regular breakfast with protein, water through the day" },
    { time: "Daytime", action: "Indoor walk 15 to 20 minutes, comfortable shoes for shopping" },
    { time: "Evening", action: "Posture practice 5 minutes: wall stand, shoulder rolls, breathing" },
    { time: "Dinner", action: "Familiar food, not too late, planned meetha only" },
    { time: "Night", action: "Fixed sleep time, screens off before bed" },
  ],
  sharePrompt: "Know a bride with a wedding coming up? Send her this calm 4-week guide before someone puts her on a crash diet.",
  intro: [
    "The last 4 weeks before a wedding are full of shopping, guests, mehndi plans and family dinners. A pre marriage fitness routine for brides should calm this month, not add a crash diet on top of it. Pakistani brides in Saudi Arabia, the UAE and Pakistan all face the same pressure: look fresh, feel confident, and do not fall ill before the big day.",
    "This routine, guided in Urdu by Miss Ayeesha Muzammil, focuses on regular food, posture, sleep and light home exercise. No fixed weight promise, no starving, just steady habits that help you feel better in your dress and in your photos.",
  ],
  sections: [
    { heading: "Week 1 and 2: regular meals and daily movement", paragraphs: [
      "Eat 3 regular meals with protein, vegetables and measured roti or rice. Skipping meals before functions usually ends in heavy late eating and a tired face the next day. Drink water through the day and keep sweet drinks planned, not daily by habit.",
      "Walk indoors 15 to 20 minutes daily and add light home exercise 4 days a week. In Gulf heat, indoor movement is enough. Keep it light enough that you can repeat it tomorrow.",
    ]},
    { heading: "Posture and confidence practice", paragraphs: [
      "Good posture changes how a dress sits and how confident you look in photos. Stand tall, shoulders back and down, chin level. Practice 5 minutes daily: wall stand, shoulder rolls, gentle neck stretches and slow breathing. These small habits also ease the back and neck tiredness that comes with long shopping days.",
    ], list: ["Wall stand posture practice 2 minutes", "Shoulder rolls and neck stretch daily", "Slow breathing 5 minutes before sleep", "Comfortable shoes for shopping days"]},
    { heading: "Week 3 and 4: sleep, skin and calm", paragraphs: [
      "In the last 2 weeks, protect your sleep. Fixed sleep time, screens off before bed, and dinner not too late. Tiredness shows on the face more than anything else. Keep exercise light in the final week, eat familiar food, and do not try a new harsh diet or product close to the wedding.",
      "If you have a medical condition, are taking medicine, or feel unwell, follow your doctor's advice first. A bride's health comes before any routine.",
    ]},
    { heading: "The 4-week Pre-Marriage course", paragraphs: [
      "The Fitness Studio Pre-Marriage Program runs for 4 weeks in Urdu, with guidance on routine, posture and confidence for brides at home. Fee is 200 SAR in Saudi Arabia and 200 AED in the UAE. Message us on WhatsApp, create your own account, and our team will confirm batch and payment details with you.",
    ]},
  ],
  checklist: ["3 regular meals, no crash diet", "Indoor walk 15 to 20 minutes daily", "Posture practice 5 minutes daily", "Fixed sleep time in the last 2 weeks", "Light exercise only in the final week"],
  faqs: [
    { q: "Can I lose a fixed weight before my wedding?", a: "No fixed number is promised. The routine supports steady habits, posture and confidence." },
    { q: "My wedding is in 4 weeks. Is it too late to start?", a: "No. Four weeks of regular food, movement and sleep is a calm and sensible start." },
    { q: "Do I need a gym?", a: "No. The routine is home based and explained in Urdu." },
    { q: "What is the fee in Saudi Arabia and UAE?", a: "200 SAR in Saudi Arabia and 200 AED in the UAE for 4 weeks." },
  ],
  urduLine: "Pre-Marriage course ki details ke liye WhatsApp par BRIDE likh kar bhejein: +92 324 4696424",
},
];

export function getBlogPost(slug: string) { return BLOG_POSTS.find((p) => p.slug === slug); }
export function relatedPosts(post: BlogPost) { return BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2); }
