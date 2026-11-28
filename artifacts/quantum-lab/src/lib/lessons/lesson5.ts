import type { LessonModule } from "../lesson-types";

export const lesson5: LessonModule = {
  id: "biochemistry",
  title: "Chemistry & Drug Discovery",
  title_ar: "الكيمياء واكتشاف الأدوية",
  description: "Feynman's 1981 idea, the molecule that feeds the world, and a game where you act as the optimizer in a quantum algorithm.",
  description_ar: "فكرة فاينمان عام 1981، والجزيء الذي يطعم العالم، ولعبة تؤدي فيها دور المُحسِّن في خوارزمية كمومية.",
  topics: ["Feynman's idea", "Why molecules are hard", "Nitrogen fixation", "VQE", "Drug discovery"],
  topics_ar: ["فكرة فاينمان", "لماذا الجزيئات صعبة", "تثبيت النيتروجين", "VQE", "اكتشاف الأدوية"],
  difficulty: "Intermediate",
  estimatedMinutes: 25,
  dayIndex: 5,
  practice: [
    {
      id: "chemistry-1",
      kind: "bloch",
      prompt: "You are the optimizer. A toy molecule has energy E = P(0) − P(1). Move the qubit to the state with the LOWEST energy.",
      prompt_ar: "أنت المُحسِّن. جزيء تجريبي طاقته E = P(0) − P(1). حرّك الكيوبت إلى الحالة ذات أقل طاقة.",
      hint: "P(0) − P(1) is +1 at |0⟩. What is it at the other pole? Watch the two percentages in the panel.",
      hint_ar: "تساوي P(0) − P(1) القيمة +1 عند |0⟩. فكم تساوي عند القطب الآخر؟ راقب النسبتين في اللوحة.",
      spec: { target: { theta: Math.PI, phi: 0 }, tolerance: 0.12 },
    },
    {
      id: "chemistry-2",
      kind: "bloch",
      prompt: "A different molecule has energy E = (how far the arrow points along the +X axis). Find the state with the lowest energy.",
      prompt_ar: "جزيء آخر طاقته E = (مدى إشارة السهم نحو المحور X الموجب). جد الحالة ذات أقل طاقة.",
      hint: "Lowest means pointing the opposite way from +X. Which preset state is that?",
      hint_ar: "الأقل هو الإشارة عكس اتجاه +X. فأي حالة جاهزة تمثل ذلك؟",
      spec: { target: { theta: Math.PI / 2, phi: Math.PI }, tolerance: 0.15 },
    },
    {
      id: "chemistry-3",
      kind: "bloch",
      prompt: "Challenge: real molecules add several terms. Here E = (Z part) + (X part), the sum of how far the arrow points up and how far it points along +X. Find the lowest-energy state.",
      prompt_ar: "تحدٍّ: تجمع الجزيئات الحقيقية عدة حدود. هنا E = (الجزء Z) + (الجزء X)، أي مجموع مدى إشارة السهم نحو الأعلى ونحو +X. جد الحالة ذات أقل طاقة.",
      hint: "Point the arrow exactly away from the direction up-and-toward-+X. That is below the equator, on the −X side: θ = 135° (3π/4) and φ = 180° (π).",
      hint_ar: "وجّه السهم عكس الاتجاه «أعلى ونحو +X» تماماً. أي تحت خط الاستواء وفي جهة −X: θ = 135° (3π/4) وφ = 180° (π).",
      challenge: true,
      spec: { target: { theta: (3 * Math.PI) / 4, phi: Math.PI }, tolerance: 0.15 },
    },
  ],
  content: [
    {
      id: "q5-1",
      title: "Feynman's challenge",
      title_ar: "تحدي فاينمان",
      body: `In 1981 the physicist Richard Feynman gave a talk with a blunt message: "Nature isn't classical, dammit, and if you want to make a simulation of nature, you'd better make it quantum mechanical."

His reasoning was this. A molecule is a pile of electrons and nuclei obeying quantum rules. Simulating it on an ordinary computer means tracking a state whose size explodes (you saw the 2ⁿ rule in Lesson 3). So why fight the maths? Build a machine that itself obeys quantum rules, set it up to imitate the molecule, and let it do the work.

That talk is where the idea of the quantum computer comes from. It was not about breaking codes: Shor's algorithm came 13 years later. Simulating nature came first.

The rest of this lesson is about why that is so hard for normal computers, what the idea looks like in practice, and how honest we should be about where things stand.`,
      body_ar: `في عام 1981 ألقى الفيزيائي ريتشارد فاينمان محاضرة برسالة صريحة: «الطبيعة ليست كلاسيكية، تباً، وإذا أردت محاكاة الطبيعة فمن الأفضل أن تجعلها كمومية.»

وكان تفكيره كالآتي. الجزيء كومة من الإلكترونات والنوى تخضع لقواعد كمومية. ومحاكاته على حاسوب عادي تعني تتبّع حالة يتفجر حجمها (رأيت قاعدة 2ⁿ في الدرس الثالث). فلماذا نحارب الرياضيات؟ ابنِ آلة تخضع بنفسها لقواعد الكم، واضبطها لتحاكي الجزيء، ودعها تقوم بالعمل.

ومن تلك المحاضرة جاءت فكرة الحاسوب الكمومي. لم تكن عن كسر الشيفرات: فخوارزمية شور جاءت بعدها بـ 13 عاماً. محاكاة الطبيعة جاءت أولاً.

وبقية هذا الدرس عن سبب صعوبة ذلك على الحواسيب العادية، وكيف تبدو الفكرة عملياً، ومدى الصراحة المطلوبة في وصف الوضع الحالي.`,
      visualHint: "none",
    },
    {
      id: "q5-2",
      title: "Why a molecule is so hard",
      title_ar: "لماذا الجزيء صعب جداً",
      body: `Chemistry is really about electrons: where they sit, how they share space, and how that sets the energy of a molecule. The lowest energy state is the one the molecule settles into, and it determines whether a reaction happens at all.

Here is the catch. Electrons repel each other and are entangled with each other, so you cannot treat them one at a time. Each additional orbital an electron can occupy doubles the size of the description, just like adding a qubit. For about 50 orbitals the exact description is already far beyond the memory of any computer. A molecule with a few hundred is hopeless by brute force.

Chemists are clever and they have good approximations. For many molecules these work wonderfully, and a great deal of modern chemistry and drug design relies on them. But for molecules where the electrons are strongly linked, approximations break down, and these are often exactly the interesting ones: catalysts, some metals, certain reactions.

For those, a quantum computer is attractive for a simple reason. Its qubits store that exponentially large state naturally, with no approximation. Nature does it, and a quantum computer can, too.`,
      body_ar: `الكيمياء في جوهرها عن الإلكترونات: أين تقع، وكيف تتشارك المكان، وكيف يحدد ذلك طاقة الجزيء. وحالة الطاقة الدنيا هي التي يستقر عندها الجزيء، وهي تحدد هل يحدث تفاعل أصلاً.

وهنا الإشكال. تتنافر الإلكترونات وتتشابك فيما بينها، فلا يمكنك معالجتها واحداً واحداً. وكل مدار إضافي يمكن أن يشغله إلكترون يضاعف حجم الوصف، تماماً كإضافة كيوبت. ومع نحو 50 مداراً يتجاوز الوصف الدقيق ذاكرة أي حاسوب بكثير. وجزيء فيه بضع مئات منها ميؤوس منه بالقوة الغاشمة.

والكيميائيون أذكياء ولديهم تقريبات جيدة. تعمل هذه بروعة في كثير من الجزيئات، ويعتمد عليها جزء كبير من الكيمياء الحديثة وتصميم الأدوية. لكن في الجزيئات التي ترتبط إلكتروناتها ارتباطاً قوياً تنهار التقريبات، وغالباً ما تكون هذه هي الجزيئات المثيرة تحديداً: المحفّزات وبعض الفلزات وتفاعلات معينة.

وبالنسبة لهذه، الحاسوب الكمومي جذاب لسبب بسيط. فكيوباته تخزّن تلك الحالة الهائلة الحجم بصورة طبيعية، دون تقريب. الطبيعة تفعل ذلك، ويستطيع الحاسوب الكمومي أن يفعله أيضاً.`,
      visualHint: "none",
    },
    {
      id: "q5-3",
      title: "The molecule that feeds the world",
      title_ar: "الجزيء الذي يطعم العالم",
      body: `Plants need nitrogen, and the air is 78% nitrogen, but plants cannot use it: the two atoms in a nitrogen molecule are held together by one of the strongest bonds in chemistry.

Fritz Haber showed a way in 1909, and Carl Bosch scaled it up for industry. The Haber–Bosch process squeezes nitrogen and hydrogen at high pressure and about 450°C to make ammonia for fertilizer. It is one of the most important inventions in history: it is estimated that roughly half of the world's population is fed with the help of synthetic fertilizer. The cost is large: the process is estimated to use 1–2% of all the energy humanity produces.

Meanwhile some soil bacteria do the same job at room temperature and ordinary pressure, using an enzyme called nitrogenase. At its heart sits a cluster of iron, molybdenum and sulphur atoms nicknamed FeMoco. How it works is still not fully understood, because its electrons are exactly the strongly linked kind that classical computers struggle with.

If we understood FeMoco we might design an efficient catalyst and make fertilizer with far less energy. That is why it has become the favourite target in discussions of what a future quantum computer could do for chemistry. It is a goal, not an achievement yet.`,
      body_ar: `تحتاج النباتات إلى النيتروجين، والهواء 78% نيتروجين، لكن النباتات لا تستطيع استخدامه: فالذرتان في جزيء النيتروجين ترتبطان برابطة من أقوى الروابط في الكيمياء.

وقد أظهر فريتس هابر طريقة لذلك عام 1909، وطوّرها كارل بوش للصناعة. وتضغط عملية هابر-بوش النيتروجين والهيدروجين بضغط عالٍ وعند نحو 450°م لإنتاج الأمونيا للأسمدة. وهي من أهم الاختراعات في التاريخ: إذ يُقدَّر أن نحو نصف سكان العالم يُطعَمون بمساعدة الأسمدة الصناعية. والثمن كبير: يُقدَّر أن العملية تستهلك 1–2% من كل الطاقة التي تنتجها البشرية.

وفي المقابل تؤدي بعض بكتيريا التربة العمل نفسه عند درجة حرارة الغرفة وضغط عادي، مستخدمةً إنزيماً يسمى النيتروجيناز. وفي قلبه عنقود من ذرات الحديد والموليبدنوم والكبريت يُلقَّب FeMoco. ولا تزال طريقة عمله غير مفهومة تماماً، لأن إلكتروناته هي بالضبط النوع الشديد الارتباط الذي تعاني منه الحواسيب الكلاسيكية.

ولو فهمنا FeMoco فقد نصمم محفّزاً فعالاً ونصنع الأسمدة بطاقة أقل بكثير. ولهذا صار الهدف المفضل في النقاشات حول ما قد يفعله حاسوب كمومي مستقبلي للكيمياء. إنه هدف، لا إنجاز حتى الآن.`,
      visualHint: "none",
    },
    {
      id: "q5-4",
      title: "Be the optimizer (VQE)",
      title_ar: "كن أنت المُحسِّن (VQE)",
      body: `Today's quantum computers are small and noisy, so researchers use a team approach, the Variational Quantum Eigensolver (VQE), first run in 2014:

1. The quantum computer prepares a trial state, controlled by a few knobs.
2. It measures the molecule's energy in that state, many times, and averages.
3. A normal computer reads the number and decides how to turn the knobs to lower it.
4. Repeat until the energy stops going down.

Why does lower mean better? Because of a fundamental rule in quantum physics (the variational principle): no trial state can ever have lower energy than the true lowest-energy state. So whenever you push the energy down, you are getting closer to the real answer, and you can never overshoot below it.

You can play this loop right now. The Bloch sphere is a one-qubit "computer", and your hands are the classical optimizer. Open the Practice tab: in each task, a toy molecule has an energy that depends on where the arrow points, and your job is to find the lowest value. In the first the energy is P(0) − P(1), which is +1 at the north pole and −1 at the south. The last one is a trap for guessing: the best answer is not on a pole at all.

Real molecules are the same game with many qubits and thousands of terms. The quantum computer's job is the part a classical computer cannot do: holding and measuring the huge state.`,
      body_ar: `الحواسيب الكمومية اليوم صغيرة ومضطربة بالضجيج، لذا يستخدم الباحثون نهج الفريق، المسمى حلّال القيم الذاتية المتغيّر (VQE)، الذي نُفّذ أول مرة عام 2014:

1. يحضّر الحاسوب الكمومي حالة تجريبية تتحكم بها بضعة مقابض.
2. يقيس طاقة الجزيء في تلك الحالة مرات كثيرة ويأخذ المتوسط.
3. يقرأ حاسوب عادي الرقم ويقرر كيف يدير المقابض لخفضه.
4. تُكرَّر العملية حتى تتوقف الطاقة عن الانخفاض.

لماذا الأقل أفضل؟ بسبب قاعدة أساسية في فيزياء الكم (المبدأ التغايري): لا يمكن لأي حالة تجريبية أن تكون طاقتها أقل من طاقة الحالة الدنيا الحقيقية. فكلما خفضت الطاقة اقتربت من الجواب الحقيقي، ولا يمكنك أبداً أن تهبط دونه.

ويمكنك لعب هذه الحلقة الآن. كرة بلوخ «حاسوب» بكيوبت واحد، ويداك هما المُحسِّن الكلاسيكي. افتح تبويب التدريب: في كل مهمة، لجزيء تجريبي طاقة تعتمد على اتجاه السهم، ومهمتك إيجاد أقل قيمة. في الأولى الطاقة P(0) − P(1)، وهي +1 عند القطب الشمالي و−1 عند الجنوبي. والأخيرة فخ للتخمين: فأفضل إجابة ليست عند قطب إطلاقاً.

والجزيئات الحقيقية هي اللعبة نفسها بكيوبتات كثيرة وآلاف الحدود. ومهمة الحاسوب الكمومي هي الجزء الذي لا يستطيعه الحاسوب الكلاسيكي: حمل الحالة الضخمة وقياسها.`,
      visualHint: "bloch",
      blochState: { theta: Math.PI / 2, phi: 0 },
    },
    {
      id: "q5-5",
      title: "From molecules to medicines, and an honest status report",
      title_ar: "من الجزيئات إلى الأدوية، وتقرير صريح عن الوضع",
      body: `Drugs work by fitting into proteins, like a key in a lock, and how tightly they fit is decided by electrons. Better energy calculations for the crucial part of the protein could mean fewer failed drug candidates, which today cost years and billions. Other targets are batteries, catalysts that capture carbon dioxide, and new materials. Qatar's planned quantum joint venture with Quantinuum, for example, lists quantum chemistry among its first focus areas.

Now the honest part. As of today, nobody has used a quantum computer to beat the best classical methods on a chemistry problem that matters. The reasons:

• Machines are small, and noise ruins long calculations.
• Doing chemistry accurately probably needs error-corrected qubits, thousands of reliable ones, which do not exist yet.
• Classical methods keep improving too, and they raise the bar every year.

A fair summary: the physics is sound, the target problems are real, and the hardware is racing to catch up. Some experts expect useful results within this decade, others later. Be wary of anyone who says it is already solved, or that it can never work.

Whoever solves FeMoco will need chemists, physicists and programmers who can talk to each other. That is a career path that does not yet have a name.`,
      body_ar: `تعمل الأدوية بالانطباق داخل البروتينات، كمفتاح في قفل، وتتحدد شدة الانطباق بالإلكترونات. وقد تعني حسابات طاقة أفضل للجزء الحاسم من البروتين عدداً أقل من المرشحين الفاشلين للأدوية، وهي اليوم تكلّف سنوات ومليارات. وهناك أهداف أخرى هي البطاريات والمحفّزات التي تلتقط ثاني أكسيد الكربون والمواد الجديدة. فمثلاً يضع المشروع المشترك الذي تخطط له قطر مع Quantinuum الكيمياء الكمومية بين أولى مجالات تركيزه.

والآن الجزء الصريح. حتى اليوم لم يستخدم أحد حاسوباً كمومياً للتفوق على أفضل الطرق الكلاسيكية في مسألة كيميائية مهمة. والأسباب:

• الآلات صغيرة، والضجيج يفسد الحسابات الطويلة.
• وإجراء الكيمياء بدقة يحتاج على الأرجح إلى كيوبتات مصححة الأخطاء، آلاف منها الموثوقة، وهي غير موجودة بعد.
• والطرق الكلاسيكية تتحسن هي أيضاً، وترفع المعيار كل عام.

ملخص عادل: الفيزياء سليمة، والمسائل المستهدفة حقيقية، والعتاد يسابق ليلحق بها. ويتوقع بعض الخبراء نتائج مفيدة خلال هذا العقد، وآخرون لاحقاً. فاحذر ممن يقول إن الأمر حُسم، أو إنه لن ينجح أبداً.

ومن سيحلّ FeMoco سيحتاج إلى كيميائيين وفيزيائيين ومبرمجين يستطيعون التفاهم معاً. وهذا مسار مهني ليس له اسم بعد.`,
      visualHint: "none",
    },
  ],
  faqs: [
    {
      question: "Why not just use bigger supercomputers?",
      question_ar: "لماذا لا نستخدم حواسيب فائقة أكبر؟",
      answer: "Because the cost doubles with every extra orbital. Making a supercomputer 1,000 times faster only lets you add about 10 orbitals (2¹⁰ ≈ 1,000). Approximations help, but for strongly linked electrons they run out.",
      answer_ar: "لأن التكلفة تتضاعف مع كل مدار إضافي. وجعل الحاسوب الفائق أسرع 1,000 مرة يتيح لك إضافة نحو 10 مدارات فقط (2¹⁰ ≈ 1,000). والتقريبات تساعد، لكنها تنفد عند الإلكترونات الشديدة الارتباط.",
    },
    {
      question: "What is a 'hybrid' algorithm?",
      question_ar: "ما الخوارزمية «الهجينة»؟",
      answer: "One where a quantum computer and a classical computer work in a loop. The quantum part does what only it can, like preparing and measuring a quantum state, and the classical part does the rest, like deciding what to try next. VQE is the classic example.",
      answer_ar: "هي التي يعمل فيها حاسوب كمومي وحاسوب كلاسيكي في حلقة. يؤدي الجزء الكمومي ما لا يقدر عليه غيره، كتحضير الحالة الكمومية وقياسها، ويؤدي الكلاسيكي الباقي، كتقرير ما يُجرَّب تالياً. وVQE هو المثال الكلاسيكي.",
    },
    {
      question: "Will a quantum computer design a drug by itself?",
      question_ar: "هل سيصمم حاسوب كمومي دواءً بنفسه؟",
      answer: "No. At best it will be one tool in a long pipeline, giving more accurate answers to certain energy questions. Biology, lab tests and clinical trials still do most of the work.",
      answer_ar: "لا. سيكون في أفضل الأحوال أداة واحدة في خط إنتاج طويل، تعطي إجابات أدق عن أسئلة طاقة معينة. وتبقى البيولوجيا والاختبارات المخبرية والتجارب السريرية تؤدي معظم العمل.",
    },
    {
      question: "Why does the optimizer game have a 'lowest' point at all?",
      question_ar: "لماذا توجد «أدنى» نقطة في لعبة المُحسِّن أصلاً؟",
      answer: "Every molecule has a lowest-energy state, called the ground state, and it is where the molecule naturally settles. Finding it is the goal. In the toy tasks the energy depends on the arrow's direction, so there is one best direction.",
      answer_ar: "لكل جزيء حالة أدنى طاقة تسمى الحالة الأرضية (ground state)، وعندها يستقر الجزيء طبيعياً. وإيجادها هو الهدف. وفي المهام التجريبية تعتمد الطاقة على اتجاه السهم، فيوجد اتجاه أفضل واحد.",
    },
  ],
  quiz: [
    {
      question: "Why are molecules hard to simulate on ordinary computers?",
      question_ar: "لماذا يصعب محاكاة الجزيئات على الحواسيب العادية؟",
      options: [
        "Atoms are too small to measure",
        "The description doubles in size with each extra orbital",
        "Computers can't do chemistry",
        "Molecules change every second",
      ],
      options_ar: [
        "الذرات أصغر من أن تُقاس",
        "يتضاعف حجم الوصف مع كل مدار إضافي",
        "الحواسيب لا تستطيع إجراء الكيمياء",
        "الجزيئات تتغير كل ثانية",
      ],
      correctIndex: 1,
      explanation: "Entangled electrons need an exponentially large description, the same 2ⁿ growth as qubits.",
      explanation_ar: "الإلكترونات المتشابكة تحتاج إلى وصف هائل الحجم، بنمو 2ⁿ نفسه كما في الكيوبتات.",
    },
    {
      question: "What was Feynman's idea in 1981?",
      question_ar: "ما فكرة فاينمان عام 1981؟",
      options: [
        "Build bigger classical computers",
        "Use a quantum system to simulate quantum nature",
        "Break codes with qubits",
        "Teleport molecules",
      ],
      options_ar: [
        "بناء حواسيب كلاسيكية أكبر",
        "استخدام نظام كمومي لمحاكاة الطبيعة الكمومية",
        "كسر الشيفرات بالكيوبتات",
        "نقل الجزيئات آنياً",
      ],
      correctIndex: 1,
      explanation: "Simulating nature, not code-breaking, was the original reason for quantum computers.",
      explanation_ar: "كان السبب الأصلي للحواسيب الكمومية هو محاكاة الطبيعة، لا كسر الشيفرات.",
    },
    {
      question: "In VQE, what does the classical computer do?",
      question_ar: "في VQE، ماذا يفعل الحاسوب الكلاسيكي؟",
      options: [
        "Prepares the qubits",
        "Reads the measured energy and adjusts the knobs to lower it",
        "Cools the machine",
        "Nothing, the quantum computer does it all",
      ],
      options_ar: [
        "يحضّر الكيوبتات",
        "يقرأ الطاقة المقيسة ويعدّل المقابض لخفضها",
        "يبرّد الآلة",
        "لا شيء، فالحاسوب الكمومي يفعل كل شيء",
      ],
      correctIndex: 1,
      explanation: "VQE is a loop: the quantum computer measures energy, the classical optimizer picks the next try.",
      explanation_ar: "VQE حلقة: يقيس الحاسوب الكمومي الطاقة، ويختار المُحسِّن الكلاسيكي المحاولة التالية.",
    },
    {
      question: "Why does a lower measured energy mean a better answer?",
      question_ar: "لماذا تعني الطاقة المقيسة الأقل إجابة أفضل؟",
      options: [
        "Lower numbers are always better",
        "No trial state can have energy below the true ground state, so lower means closer",
        "Because the machine is colder",
        "It does not, it is just a convention",
      ],
      options_ar: [
        "الأعداد الأقل أفضل دائماً",
        "لا يمكن لأي حالة تجريبية أن تكون طاقتها دون الحالة الأرضية الحقيقية، فالأقل أقرب",
        "لأن الآلة أبرد",
        "ليس كذلك، إنها مجرد اصطلاح",
      ],
      correctIndex: 1,
      explanation: "This is the variational principle. It guarantees that the true ground energy is a floor under every trial.",
      explanation_ar: "هذا هو المبدأ التغايري. إنه يضمن أن طاقة الحالة الأرضية الحقيقية هي أرضية تحت كل تجربة.",
    },
    {
      question: "What is the honest status of quantum chemistry today?",
      question_ar: "ما الوضع الصريح للكيمياء الكمومية اليوم؟",
      options: [
        "Solved: quantum computers design all new drugs",
        "Impossible: it will never work",
        "Promising, but no practical advantage over the best classical methods has been shown yet",
        "Only theory, no experiments exist",
      ],
      options_ar: [
        "محسومة: الحواسيب الكمومية تصمم كل الأدوية الجديدة",
        "مستحيلة: لن تنجح أبداً",
        "واعدة، لكن لم يظهر بعد تفوق عملي على أفضل الطرق الكلاسيكية",
        "نظرية فقط ولا توجد تجارب",
      ],
      correctIndex: 2,
      explanation: "Small molecules have been run on real hardware, but machines are still too small and noisy to beat the best classical methods on useful problems.",
      explanation_ar: "شُغّلت جزيئات صغيرة على عتاد حقيقي، لكن الآلات لا تزال أصغر وأكثر ضجيجاً من أن تتفوق على أفضل الطرق الكلاسيكية في مسائل مفيدة.",
    },
  ],
};
