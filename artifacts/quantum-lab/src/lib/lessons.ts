export interface QuizQuestion {
  question: string;
  question_ar?: string;
  options: string[];
  options_ar?: string[];
  correctIndex: number;
  explanation: string;
  explanation_ar?: string;
}

export interface FAQItem {
  question: string;
  question_ar?: string;
  answer: string;
  answer_ar?: string;
}

export interface LessonSection {
  id: string;
  title: string;
  title_ar?: string;
  body: string;
  body_ar?: string;
  visualHint?: "bloch" | "circuit" | "none";
  blochState?: { theta: number; phi: number };
}

export interface LessonModule {
  id: string;
  title: string;
  title_ar?: string;
  description: string;
  description_ar?: string;
  topics: string[];
  topics_ar?: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedMinutes: number;
  dayIndex: number;
  isFinalDay?: boolean;
  content: LessonSection[];
  faqs: FAQItem[];
  quiz: QuizQuestion[];
}

export const LESSONS: LessonModule[] = [
  {
    id: "double-slit-experiment",
    title: "The Double-Slit Experiment",
    title_ar: "تجربة الشق المزدوج",
    description: "The moment physics stopped making sense — and why it matters for quantum computing.",
    description_ar: "اللحظة التي توقفت فيها الفيزياء عن المنطق — ولماذا يهم ذلك للحوسبة الكمومية.",
    topics: ["Wave-Particle Duality", "Superposition", "Wavefunction Collapse", "Measurement"],
    topics_ar: ["ازدواجية الموجة-الجسيم", "التراكب", "انهيار دالة الموجة", "القياس"],
    difficulty: "Beginner",
    estimatedMinutes: 20,
    dayIndex: 1,
    content: [
      {
        id: "ds-1",
        title: "Start With What You Know",
        title_ar: "ابدأ بما تعرفه",
        body: `You've seen waves before. Drop a pebble into a still pond and ripples spread outward in circles. Now drop two pebbles close together and watch what happens where the ripples meet: where two crests arrive at the same point, they add up into a bigger wave. Where a crest meets a trough, they cancel out and the water goes flat. This push-and-pull is called interference, and it's the defining signature of waves — light does it, sound does it, water does it.

Particles, on the other hand, don't do any of that. Fire a tennis ball at a wall and it hits one spot. It doesn't spread, it doesn't cancel, it doesn't interfere with anything. Particles go somewhere specific and stop. The distinction between waves and particles felt completely obvious and settled for centuries.

Then physicists fired electrons at a wall with two slits, and everything fell apart.`,
        body_ar: `لقد رأيت الأمواج من قبل. ألقِ حصاة في بركة ساكنة وستنتشر التموجات إلى الخارج في دوائر. الآن ألقِ حصاتين قريبتين وراقب ما يحدث حيث تلتقي التموجات: حيث تصل قمتان إلى نفس النقطة، تتجمعان في موجة أكبر. وحيث تلتقي قمة بقاع، تلغيان بعضهما ويهدأ الماء. هذا الشد والجذب يسمى التداخل، وهو السمة المميزة للأمواج — الضوء يفعله، والصوت يفعله، والماء يفعله.

الجسيمات، من ناحية أخرى، لا تفعل أياً من ذلك. أطلق كرة تنس على جدار فتصطدم بنقطة واحدة. لا تنتشر، ولا تلغي، ولا تتداخل مع أي شيء. الجسيمات تذهب إلى مكان محدد وتتوقف. كان التمييز بين الأمواج والجسيمات واضحاً تماماً ومستقراً لقرون.

ثم أطلق الفيزيائيون إلكترونات على جدار بشقين، وانهار كل شيء.`,
        visualHint: "none",
      },
      {
        id: "ds-2",
        title: "The Experiment",
        title_ar: "التجربة",
        body: `The setup is simple: a barrier with two narrow slits cut into it, and a detector screen behind it that lights up wherever something hits it. The question is just: what pattern appears on the screen?

First, imagine firing bullets. Most embed in the barrier, but some pass through one slit or the other. On the screen you get two bands — one behind each slit. Predictable, sensible, exactly what you'd expect from particles.

Now send water waves through instead. The wave passes through both slits simultaneously, fans out on the other side, and the two spreading wavefronts interfere with each other. The result on the screen is a striped pattern — multiple bright bands separated by dark gaps where the waves cancelled. This is the interference pattern, and it's the unmistakable fingerprint of wave behavior.

Now fire electrons.

Electrons are particles. Definite mass, definite charge — you can detect a single one hitting the screen at one precise point. Every instinct says you should get the bullet pattern: two bands, one per slit.

You get the striped interference pattern.`,
        body_ar: `الإعداد بسيط: حاجز به شقان ضيقان، وخلفه شاشة كاشفة تضيء أينما اصطدم بها شيء. السؤال فقط: ما النمط الذي يظهر على الشاشة؟

أولاً، تخيّل إطلاق رصاص. معظمه يغوص في الحاجز، لكن بعضه يمر عبر أحد الشقين. على الشاشة تحصل على شريطين — أحدهما خلف كل شق. متوقع، منطقي، تماماً كما تتوقع من الجسيمات.

الآن أرسل أمواجاً مائية بدلاً من ذلك. تمر الموجة عبر الشقين في آنٍ واحد، وتنتشر على الجانب الآخر، ويتداخل الجبهتان الموجيتان المتسعتان مع بعضهما. النتيجة على الشاشة نمط مخطط — أشرطة ساطعة متعددة تفصل بينها فجوات داكنة حيث ألغت الأمواج بعضها. هذا هو نمط التداخل، وهو البصمة التي لا لبس فيها لسلوك الموجة.

الآن أطلق إلكترونات.

الإلكترونات جسيمات. كتلة محددة، شحنة محددة — يمكنك رصد إلكترون واحد يصطدم بالشاشة في نقطة دقيقة واحدة. كل غريزة تقول يجب أن تحصل على نمط الرصاص: شريطان، أحدهما لكل شق.

لكنك تحصل على نمط التداخل المخطط.`,
        visualHint: "none",
      },
      {
        id: "ds-3",
        title: "Why This Should Stop You Cold",
        title_ar: "لماذا يجب أن يوقفك هذا",
        body: `Take a moment to appreciate how strange this is. Interference patterns are produced by waves passing through both slits at once and interacting with each other. But you fired a particle — something with a specific location — at the barrier. A particle can only go through one slit. If it goes through the left slit, what is there coming through the right slit to interfere with?

Nothing, if the electron is just a particle.

And yet the interference pattern appears. Which means the electron must have, somehow, gone through both slits at once. Not split in two — a single, indivisible electron, passing through two openings simultaneously, interfering with itself, and then arriving at one point on the screen.

Here is the conclusion physicists were forced to accept: before it hits the screen, the electron does not have a single definite location. It exists as a spread-out wave of probability — simultaneously exploring every possible path, including both slits at once. This is superposition: a quantum object occupying multiple states at the same time, not as a figure of speech, but as a physical reality.`,
        body_ar: `خذ لحظة لتقدير مدى غرابة هذا. تنتجها الأمواج التي تمر عبر الشقين في آنٍ واحد وتتفاعل مع بعضها. لكنك أطلقت جسيماً — شيئاً له موقع محدد — نحو الحاجز. الجسيم يمكنه المرور عبر شق واحد فقط. إذا مر عبر الشق الأيسر، فما الذي يأتي عبر الشق الأيمن ليتداخل معه؟

لا شيء، إذا كان الإلكترون مجرد جسيم.

ومع ذلك يظهر نمط التداخل. مما يعني أن الإلكترون لابد وقد مر بطريقة ما عبر الشقين في آنٍ واحد. لم ينقسم إلى نصفين — إلكترون واحد غير قابل للانقسام، يمر عبر فتحتين في آنٍ واحد، يتداخل مع نفسه، ثم يصل إلى نقطة واحدة على الشاشة.

هذا هو الاستنتاج الذي اضطر الفيزيائيون لقبوله: قبل اصطدامه بالشاشة، لا يملك الإلكترون موقعاً واحداً محدداً. إنه موجود كموجة احتمالية منتشرة — يستكشف في آنٍ واحد كل مسار ممكن، بما في ذلك كلا الشقين. هذا هو التراكب: جسيم كمومي يحتل حالات متعددة في نفس الوقت، ليس كمجاز، بل كواقع فيزيائي.`,
        visualHint: "none",
      },
      {
        id: "ds-4",
        title: "One at a Time — It Gets Worse",
        title_ar: "واحداً في كل مرة — يزداد الأمر سوءاً",
        body: `You might wonder: maybe the electrons are bumping into each other in flight and creating the pattern collectively, like a crowd. Fair thought. So physicists slowed the experiment down dramatically — firing one electron at a time, with long gaps in between, so there was never more than one electron in the apparatus at once.

Each electron hits the screen at a single random-looking point. After ten electrons, you see ten dots — no pattern. After a hundred, still mostly random. But after thousands of electrons, one by one, each with no other electron to interact with — the striped interference pattern emerges, dot by dot.

Every electron interfered only with itself. Each one, alone, somehow passed through both slits and arrived where the interference pattern told it to. The pattern isn't a collective effect. It's baked into the behavior of each individual particle.

There is no classical explanation for this. None.`,
        body_ar: `ربما تتساءل: ربما الإلكترونات تصطدم ببعضها أثناء الطيران وتخلق النمط بشكل جماعي، كالحشد. فكرة منطقية. لذا أبطأ الفيزيائيون التجربة بشكل كبير — أطلقوا إلكتروناً واحداً في كل مرة، مع فجوات طويلة بين كل إطلاق، بحيث لا يكون هناك أبداً أكثر من إلكترون واحد في الجهاز في آنٍ واحد.

كل إلكترون يصطدم بالشاشة في نقطة واحدة تبدو عشوائية. بعد عشرة إلكترونات، ترى عشر نقاط — لا نمط. بعد مئة، لا يزال عشوائياً في معظمه. لكن بعد آلاف الإلكترونات، واحداً تلو الآخر، كل منها بلا إلكترون آخر يتفاعل معه — يظهر نمط التداخل المخطط، نقطة بنقطة.

كل إلكترون تداخل مع نفسه فقط. كل واحد منها، بمفرده، مر بطريقة ما عبر الشقين ووصل حيث أخبره نمط التداخل. النمط ليس تأثيراً جماعياً. إنه متجذر في سلوك كل جسيم منفرد.

لا يوجد تفسير كلاسيكي لهذا. لا شيء.`,
        visualHint: "none",
      },
      {
        id: "ds-5",
        title: "Now Watch — And Ruin It",
        title_ar: "الآن راقب — وأفسد كل شيء",
        body: `At this point, the natural question is: fine, but which slit is the electron actually going through? Surely it must be one or the other — we just can't tell. So physicists added a detector right at the slits, sensitive enough to register which one each electron passed through without stopping it.

The interference pattern vanished instantly. With the detector on, the screen showed two bands — the bullet pattern.

Turn the detector off: interference pattern returns. Turn it on: gone. The experiment was run every way imaginable, with detectors of different types, using different particles. The result never changed. As long as there exists any way — any way at all — to determine which slit the particle used, the interference disappears.

This is not a measurement error. What destroys the interference is not the physical act of detection — it's the mere existence of information about which path was taken.

The conclusion is inescapable: the electron was in superposition — genuinely passing through both slits — precisely because no information existed about which path it took. The moment that information exists in the world, in any form, the superposition collapses. The particle is forced to "choose" a definite path.

This is called wavefunction collapse, and it is one of the most argued-over ideas in all of science.`,
        body_ar: `في هذه المرحلة، السؤال الطبيعي هو: حسناً، لكن أي شق يمر منه الإلكترون فعلاً؟ بالتأكيد يجب أن يكون أحدهما أو الآخر — نحن فقط لا نستطيع معرفة ذلك. لذا أضاف الفيزيائيون كاشفاً مباشرةً عند الشقين، حساساً بما يكفي لتسجيل أي شق مر منه كل إلكترون دون إيقافه.

اختفى نمط التداخل فوراً. مع تشغيل الكاشف، أظهرت الشاشة شريطين — نمط الرصاص.

أطفئ الكاشف: يعود نمط التداخل. شغّله: يختفي. أُجريت التجربة بكل طريقة ممكنة، بأنواع مختلفة من الكواشف، باستخدام جسيمات مختلفة. لم تتغير النتيجة أبداً. طالما توجد أي طريقة — أي طريقة على الإطلاق — لتحديد الشق الذي استخدمه الجسيم، يختفي التداخل.

هذا ليس خطأ في القياس. ما يدمر التداخل ليس الفعل المادي للكشف — بل مجرد وجود معلومات عن المسار الذي تم سلوكه.

الاستنتاج لا مفر منه: كان الإلكترون في تراكب — يمر فعلاً عبر الشقين — بالضبط لأنه لا توجد معلومات عن المسار الذي سلكه. في اللحظة التي توجد فيها تلك المعلومات في العالم، بأي شكل، ينهار التراكب. يُجبر الجسيم على "اختيار" مسار محدد.

يسمى هذا انهيار دالة الموجة، وهو أحد أكثر الأفكار جدلاً في تاريخ العلوم.`,
        visualHint: "none",
      },
      {
        id: "ds-6",
        title: "Reality and the Observer",
        title_ar: "الواقع والمراقب",
        body: `What the double-slit experiment forces us to confront is something philosophers had argued about but physicists had always assumed was settled: the nature of reality before observation.

In classical physics — the physics of Newton, of billiard balls and planets — objects have definite properties whether or not anyone is looking. The Moon is somewhere specific even if no one is watching it. That seems obvious. It's how the everyday world works.

Quantum mechanics says this is not how the microscopic world works. Before measurement, a quantum particle does not have a definite position, a definite path, or a definite state. These properties don't exist yet. Measurement doesn't reveal a pre-existing answer — it creates the answer. The question "which slit did the electron go through?" has no answer until something in the universe registers it.

This isn't a gap in our knowledge. It's a feature of nature itself — confirmed by decades of experiments.`,
        body_ar: `ما تجبرنا تجربة الشق المزدوج على مواجهته هو شيء جادل فيه الفلاسفة لكن الفيزيائيين افترضوا دائماً أنه محسوم: طبيعة الواقع قبل الملاحظة.

في الفيزياء الكلاسيكية — فيزياء نيوتن، الكرات البلياردية والكواكب — تمتلك الأجسام خصائص محددة سواء كان أحد ينظر إليها أم لا. القمر في مكان محدد حتى لو لم يكن أحد يراقبه. هذا يبدو واضحاً. هكذا يعمل العالم اليومي.

تقول ميكانيكا الكم إن هذا ليس كيف يعمل العالم المجهري. قبل القياس، لا يمتلك الجسيم الكمومي موقعاً محدداً، ولا مساراً محدداً، ولا حالة محددة. هذه الخصائص لم توجد بعد. القياس لا يكشف عن إجابة موجودة مسبقاً — بل يخلق الإجابة. السؤال "أي شق مر منه الإلكترون؟" لا توجد له إجابة حتى يسجله شيء ما في الكون.

هذا ليس ثغرة في معرفتنا. إنه سمة الطبيعة نفسها — مؤكدة بعقود من التجارب.`,
        visualHint: "none",
      },
      {
        id: "ds-7",
        title: "The Bridge to Qubits",
        title_ar: "الجسر إلى الكيوبتات",
        body: `Everything above is the foundation of quantum computing.

A classical computer bit is like a bullet through one slit: it's either 0 or 1. Always. Definitely. At every moment.

A qubit is like an electron before measurement. It can be in a superposition of 0 and 1 simultaneously — with a certain probability of being found as each when measured. Before measurement, it isn't secretly a 0 or secretly a 1. It's both, in the same way the electron is at both slits. And just like the electron's interference lets it "explore" both paths at once, a qubit's superposition lets a quantum computer process multiple possibilities simultaneously.

This is not a metaphor or an approximation. The physics is identical. The double-slit experiment isn't a curiosity from the history of science — it's a live demonstration of the operating principle behind the quantum computers being built right now.`,
        body_ar: `كل ما سبق هو أساس الحوسبة الكمومية.

البت الحاسوبي الكلاسيكي كالرصاصة عبر شق واحد: إما 0 أو 1. دائماً. بشكل محدد. في كل لحظة.

الكيوبت كالإلكترون قبل القياس. يمكن أن يكون في تراكب من 0 و1 في آنٍ واحد — مع احتمال معين لإيجاده في كل منهما عند القياس. قبل القياس، ليس في سره 0 ولا في سره 1. إنه كلاهما، بنفس الطريقة التي يكون فيها الإلكترون عند كلا الشقين. وتماماً كما يتيح تداخل الإلكترون له "استكشاف" كلا المسارين في آنٍ واحد، يتيح تراكب الكيوبت للحاسوب الكمومي معالجة احتمالات متعددة في آنٍ واحد.

هذه ليست استعارة أو تقريباً. الفيزياء متطابقة. تجربة الشق المزدوج ليست فضولاً من تاريخ العلوم — إنها عرض حي للمبدأ التشغيلي وراء الحواسيب الكمومية التي تُبنى الآن.`,
        visualHint: "bloch",
        blochState: { theta: Math.PI / 2, phi: 0 },
      },
    ],
    faqs: [
      {
        question: "Why does the interference pattern appear even when electrons are fired one at a time?",
        question_ar: "لماذا يظهر نمط التداخل حتى عند إطلاق الإلكترونات واحداً في كل مرة؟",
        answer: "Each individual electron travels as a wave of probability — it passes through both slits simultaneously and interferes with itself. Over many electrons, their landing positions build up the striped pattern. There is nothing else for the electron to interfere with; it is genuinely interfering with its own superimposed paths.",
        answer_ar: "كل إلكترون منفرد يسافر كموجة احتمالية — يمر عبر كلا الشقين في آنٍ واحد ويتداخل مع نفسه. مع كثير من الإلكترونات، تتراكم مواضع سقوطها لتشكل النمط المخطط. لا يوجد شيء آخر يتداخل معه الإلكترون؛ فهو يتداخل حقاً مع مساراته المتراكبة.",
      },
      {
        question: "Why does observing which slit the electron uses destroy the interference pattern?",
        question_ar: "لماذا تدمر ملاحظة الشق الذي يستخدمه الإلكترون نمط التداخل؟",
        answer: "When you gain information about which path the electron took, you force it to have a definite path. A particle with one definite path cannot interfere with itself across two paths. The interference relies on the electron being in superposition of both paths at once — the moment that superposition collapses, the wave-like behaviour vanishes. What matters is not the physical disturbance of the detector, but the mere existence of which-path information.",
        answer_ar: "عندما تكتسب معلومات عن المسار الذي سلكه الإلكترون، تجبره على امتلاك مسار محدد. الجسيم ذو المسار الواحد المحدد لا يستطيع التداخل مع نفسه عبر مسارين. يعتمد التداخل على وجود الإلكترون في تراكب كلا المسارين في آنٍ واحد — في اللحظة التي ينهار فيها التراكب، يختفي السلوك الموجي. ما يهم ليس الاضطراب المادي للكاشف، بل مجرد وجود معلومات عن المسار.",
      },
      {
        question: "Is the electron actually a wave, or a particle?",
        question_ar: "هل الإلكترون موجة فعلاً، أم جسيم؟",
        answer: "Neither — and both. Electrons are quantum objects that don't fit neatly into either classical category. They exhibit wave behaviour (interference patterns) when unobserved and particle behaviour (discrete hits on a screen) when measured. Quantum mechanics doesn't say an electron is a wave that becomes a particle — it says the classical concepts of 'wave' and 'particle' are both incomplete descriptions of something genuinely new.",
        answer_ar: "لا هذا ولا ذاك — وكلاهما. الإلكترونات أجسام كمومية لا تنتمي بدقة لأي من الفئتين الكلاسيكيتين. تُظهر سلوكاً موجياً (أنماط التداخل) حين لا تُرصد، وسلوكاً جسيمياً (اصطدامات منفصلة على الشاشة) حين تُقاس. لا تقول ميكانيكا الكم أن الإلكترون موجة تصبح جسيماً — بل تقول إن المفهومين الكلاسيكيين 'الموجة' و'الجسيم' كلاهما وصف غير مكتمل لشيء جديد حقاً.",
      },
      {
        question: "What is wavefunction collapse?",
        question_ar: "ما هو انهيار دالة الموجة؟",
        answer: "Before measurement, a quantum particle is described by a wavefunction — a mathematical object encoding the probabilities of all possible outcomes. When a measurement happens, this wavefunction 'collapses' to a single definite value. Why this happens — and what it means physically — is called the measurement problem. Physicists have proposed many interpretations (Copenhagen, many-worlds, pilot wave) and none has been experimentally ruled out.",
        answer_ar: "قبل القياس، يُوصف الجسيم الكمومي بدالة موجة — كائن رياضي يُشفّر احتمالات جميع النتائج الممكنة. عند حدوث القياس، 'تنهار' دالة الموجة إلى قيمة واحدة محددة. لماذا يحدث هذا — وما معناه فيزيائياً — يُسمى مشكلة القياس. اقترح الفيزيائيون تفسيرات عديدة (كوبنهاغن، العوالم المتعددة، نظرية الموجة الدليلة) ولم يُستبعد أي منها تجريبياً.",
      },
    ],
    quiz: [
      {
        question: "When electrons are fired at a double slit with no detector, what pattern appears on the screen?",
        question_ar: "عند إطلاق إلكترونات نحو شق مزدوج بدون كاشف، ما النمط الذي يظهر على الشاشة؟",
        options: ["Two clumps, like bullets", "A single central band", "A striped interference pattern", "A random scatter with no pattern"],
        options_ar: ["كتلتان، مثل الرصاص", "شريط مركزي واحد", "نمط تداخل مخطط", "تناثر عشوائي بدون نمط"],
        correctIndex: 2,
        explanation: "Electrons behave as waves when unobserved, passing through both slits simultaneously and interfering with themselves. This produces a striped interference pattern — bright bands where paths reinforce, dark bands where they cancel.",
        explanation_ar: "تتصرف الإلكترونات كأمواج حين لا تُرصد، وتمر عبر كلا الشقين في آنٍ واحد وتتداخل مع نفسها. هذا ينتج نمطاً مخططاً — أشرطة ساطعة حيث تتعزز المسارات، وأشرطة داكنة حيث تلغي بعضها.",
      },
      {
        question: "What happens to the interference pattern when a detector is added to watch which slit each electron uses?",
        question_ar: "ماذا يحدث لنمط التداخل عند إضافة كاشف لمراقبة الشق الذي يستخدمه كل إلكترون؟",
        options: ["The pattern becomes sharper", "The pattern disappears — two clumps appear instead", "The pattern shifts sideways", "Nothing changes"],
        options_ar: ["يصبح النمط أكثر حدة", "يختفي النمط — تظهر كتلتان بدلاً منه", "ينزاح النمط جانباً", "لا شيء يتغير"],
        correctIndex: 1,
        explanation: "The mere existence of which-path information collapses the electron's superposition, forcing it to take one definite path. Without superposition across both paths, there is no interference — the pattern reverts to two clumps.",
        explanation_ar: "مجرد وجود معلومات عن المسار ينهار تراكب الإلكترون، مجبراً إياه على سلوك مسار واحد محدد. بدون تراكب عبر كلا المسارين، لا يوجد تداخل — يعود النمط إلى كتلتين.",
      },
      {
        question: "What is superposition, as demonstrated by the double-slit experiment?",
        question_ar: "ما هو التراكب، كما تُظهره تجربة الشق المزدوج؟",
        options: ["A particle secretly being in one state we don't know", "A quantum object genuinely occupying multiple states simultaneously", "Two particles travelling together", "A wave splitting into two pieces"],
        options_ar: ["جسيم يكون سراً في حالة واحدة لا نعرفها", "جسيم كمومي يحتل حالات متعددة في آنٍ واحد بشكل حقيقي", "جسيمان يسافران معاً", "موجة تنقسم إلى قطعتين"],
        correctIndex: 1,
        explanation: "Superposition is not ignorance — the electron genuinely has no single definite path before measurement. It simultaneously explores all possible paths. This is a physical reality, confirmed by the fact that each electron interferes with itself.",
        explanation_ar: "التراكب ليس جهلاً — الإلكترون فعلاً لا يملك مساراً واحداً محدداً قبل القياس. يستكشف في آنٍ واحد جميع المسارات الممكنة. هذا واقع فيزيائي، مؤكد بحقيقة أن كل إلكترون يتداخل مع نفسه.",
      },
      {
        question: "How is a qubit analogous to an electron in the double-slit experiment?",
        question_ar: "كيف يشبه الكيوبت الإلكترون في تجربة الشق المزدوج؟",
        options: ["Both travel through physical slits", "Both exist in superposition before measurement and collapse to a definite value when measured", "Both are always in a definite state", "Both are unaffected by observation"],
        options_ar: ["كلاهما يسافر عبر شقوق فيزيائية", "كلاهما يوجد في تراكب قبل القياس وينهار إلى قيمة محددة عند القياس", "كلاهما دائماً في حالة محددة", "كلاهما غير متأثر بالملاحظة"],
        correctIndex: 1,
        explanation: "Just as the electron exists in superposition of both paths until measured, a qubit exists in superposition of 0 and 1 simultaneously until measured — at which point it collapses to one definite value. The physics is identical.",
        explanation_ar: "تماماً كما يوجد الإلكترون في تراكب كلا المسارين حتى القياس، يوجد الكيوبت في تراكب 0 و1 في آنٍ واحد حتى القياس — حيث ينهار إلى قيمة واحدة محددة. الفيزياء متطابقة.",
      },
    ],
  },
  {
    id: "bells-theorem",
    title: "Bell's Theorem and the Aspect Experiment",
    title_ar: "مبرهنة بيل وتجربة أسبيكت",
    description: "How Einstein's objection to quantum mechanics was proven wrong — and what entanglement actually means.",
    description_ar: "كيف ثبت خطأ اعتراض أينشتاين على ميكانيكا الكم — وما الذي يعنيه التشابك فعلاً.",
    topics: ["Hidden Variables", "Bell Inequalities", "Entanglement", "Quantum Technology"],
    topics_ar: ["المتغيرات الخفية", "متراجحات بيل", "التشابك", "التكنولوجيا الكمومية"],
    difficulty: "Beginner",
    estimatedMinutes: 25,
    dayIndex: 2,
    content: [
      {
        id: "bell-1",
        title: "A Reasonable Objection",
        title_ar: "اعتراض معقول",
        body: `After the double-slit experiment, you might think: maybe we just don't understand electrons well enough yet. Maybe each electron secretly "knows" which way it's going, and we just can't see it. Maybe superposition is just our ignorance, not something real about nature.

This was exactly what Einstein thought. He found quantum mechanics deeply unsatisfying — not because he made a math error, but because he believed physics should describe a reality that exists whether or not anyone is measuring it. In 1935, he and two colleagues wrote a famous paper arguing that quantum mechanics must be incomplete. There must be hidden variables — some deeper layer of information that determines how particles behave, which quantum mechanics just hasn't captured yet.

It seemed like a reasonable escape route. For nearly thirty years, nobody could prove Einstein wrong. Then, in 1964, a physicist named John Bell found a way to test it.`,
        body_ar: `بعد تجربة الشق المزدوج، ربما تفكر: ربما لا نفهم الإلكترونات جيداً بعد. ربما كل إلكترون يعرف سراً أين يذهب، ونحن فقط لا نستطيع رؤية ذلك. ربما التراكب مجرد جهل من جانبنا، وليس شيئاً حقيقياً في الطبيعة.

هذا بالضبط ما فكر فيه أينشتاين. وجد ميكانيكا الكم مُقلقة بعمق — ليس لأنه ارتكب خطأ رياضياً، بل لأنه آمن بأن الفيزياء يجب أن تصف واقعاً موجوداً سواء كان أحد يقيس أم لا. في عام 1935، كتب مع زميلين ورقة بحثية شهيرة تجادل بأن ميكانيكا الكم يجب أن تكون ناقصة. لابد من وجود متغيرات خفية — طبقة أعمق من المعلومات تحدد كيف تتصرف الجسيمات، لم تلتقطها ميكانيكا الكم بعد.

بدا هذا مخرجاً معقولاً. لما يقرب من ثلاثين عاماً، لم يستطع أحد إثبات خطأ أينشتاين. ثم، في عام 1964، وجد فيزيائي يدعى جون بيل طريقة لاختبار ذلك.`,
        visualHint: "none",
      },
      {
        id: "bell-2",
        title: "The Gloves Analogy — And Why It Breaks Down",
        title_ar: "تشبيه القفازات — ولماذا ينهار",
        body: `Let's start with something classical to make the problem clear. Suppose you and a friend each take one glove from a pair and travel to opposite sides of the world. When you open your box and find a left glove, you instantly know your friend has the right one — no matter how far away they are. But nothing spooky happened. The gloves were always left and right; you just didn't know which was which until you looked.

Einstein's hidden variables idea is essentially this: maybe quantum particles are like gloves. They have definite properties all along, and measurement just reveals what was already there.

Bell's brilliant insight was that you can design an experiment to tell the difference between "gloves" (pre-existing hidden properties) and genuine quantum superposition. The key is to measure particles in different directions and count how often the results match or mismatch. If particles are like gloves, the statistics of those matches must stay within a certain mathematical limit — now called a Bell inequality. If quantum mechanics is right and superposition is real, experiments should violate that limit. The results should be more correlated than any hidden-variable theory can explain.

Bell had turned a philosophical argument into a testable prediction.`,
        body_ar: `لنبدأ بشيء كلاسيكي لتوضيح المشكلة. افترض أنك وصديقك أخذ كل منكم قفازاً واحداً من زوج وسافرتما إلى جانبي العالم المتقابلين. عندما تفتح صندوقك وتجد القفاز الأيسر، تعرف فوراً أن صديقك لديه القفاز الأيمن — بغض النظر عن المسافة. لكن لا شيء غريب حدث. القفازات كانت دائماً يساراً ويميناً؛ أنت فقط لم تعرف أيهما أيهما حتى نظرت.

فكرة المتغيرات الخفية لأينشتاين هي بالأساس هذه: ربما الجسيمات الكمومية كالقفازات. لديها خصائص محددة طوال الوقت، والقياس يكشف فقط ما كان موجوداً بالفعل.

كانت الفكرة العبقرية لبيل أنه يمكنك تصميم تجربة للتمييز بين "القفازات" (خصائص خفية موجودة مسبقاً) والتراكب الكمومي الحقيقي. المفتاح هو قياس الجسيمات في اتجاهات مختلفة وعد تطابق النتائج أو عدمه. إذا كانت الجسيمات كالقفازات، يجب أن تبقى إحصاءات تلك التطابقات ضمن حد رياضي معين — يُسمى الآن متراجحة بيل. إذا كانت ميكانيكا الكم صحيحة والتراكب حقيقياً، يجب أن تنتهك التجارب ذلك الحد.

لقد حوّل بيل حجة فلسفية إلى تنبؤ قابل للاختبار.`,
        visualHint: "none",
      },
      {
        id: "bell-3",
        title: "Alain Aspect's Experiment",
        title_ar: "تجربة آلان أسبيكت",
        body: `In 1981–1982, French physicist Alain Aspect and his team in Paris conducted the most rigorous test of Bell's inequality anyone had attempted.

A calcium atom is excited with a laser and then emits two photons — particles of light — in opposite directions simultaneously. Because they were produced together, these two photons are entangled: their properties are linked in a way that persists no matter how far apart they travel.

The two photons fly to detectors on opposite sides of the lab. Each detector measures the photon's polarization — the direction in which the light wave is oscillating. The detectors can be rotated to measure at different angles, and crucially, Aspect's team switched the detector angles while the photons were in flight. This closed a loophole: it ruled out any possibility that the photons had communicated with each other or with the detectors beforehand.

The results were unambiguous. The correlations between the two detectors exceeded what Bell's inequality allows. Not by a little — by an amount that matched quantum mechanics almost perfectly. Hidden variable theories were ruled out. The universe does not work like gloves.

Aspect shared the 2022 Nobel Prize in Physics for this work.`,
        body_ar: `في عامَي 1981-1982، أجرى الفيزيائي الفرنسي آلان أسبيكت وفريقه في باريس أكثر اختبار صارم لمتراجحة بيل حاول أحد إجراءه.

يُثار ذرة كالسيوم بليزر ثم تُصدر فوتونين — جسيمَي ضوء — في اتجاهين متعاكسين في آنٍ واحد. لأنهما أُنتجا معاً، هذان الفوتونان متشابكان: خصائصهما مرتبطة بطريقة تستمر بغض النظر عن مدى ابتعادهما.

يطير الفوتونان إلى كواشف على جانبين متقابلين من المختبر. يقيس كل كاشف استقطاب الفوتون — الاتجاه الذي تتذبذب فيه الموجة الضوئية. يمكن تدوير الكواشف للقياس بزوايا مختلفة، والأهم أن فريق أسبيكت غيّر زوايا الكاشف بينما كانت الفوتونات في الطيران. هذا أغلق ثغرة: استبعد أي إمكانية أن الفوتونات تواصلت مع بعضها أو مع الكواشف مسبقاً.

كانت النتائج لا لبس فيها. تجاوزت الترابطات بين الكاشفين ما تسمح به متراجحة بيل. ليس بفارق ضئيل — بمقدار يطابق ميكانيكا الكم بشكل شبه مثالي. استُبعدت نظريات المتغيرات الخفية. الكون لا يعمل كالقفازات.

حاز أسبيكت على جائزة نوبل في الفيزياء 2022 على هذا العمل.`,
        visualHint: "none",
      },
      {
        id: "bell-4",
        title: "What Entanglement Actually Is",
        title_ar: "ما التشابك فعلاً",
        body: `So what is happening between those two photons? This is where we have to be careful with words, because our everyday intuitions genuinely don't apply.

When two particles are entangled, they don't each have their own independent quantum state. Instead, they share a single combined state. You can't fully describe one particle without referring to the other. They are, in a real mathematical sense, one system — even if they're on opposite sides of the planet.

When you measure one particle and it "chooses" a definite value, its partner instantly reflects a correlated outcome — not because a signal traveled between them, but because they were never fully separate to begin with. Einstein called this "spooky action at a distance" and hated it. Aspect's experiment confirmed it happens.

One thing this does not allow: sending information faster than light. You can't control what value your particle lands on when measured, so you can't use the correlation to transmit a message. The spookiness is real, but it doesn't break relativity.`,
        body_ar: `إذن ما الذي يحدث بين الفوتونين؟ هنا يجب أن نكون حذرين في الكلمات، لأن حدوسنا اليومية لا تنطبق حقاً.

عندما يتشابك جسيمان، لا يمتلك كل منهما حالة كمومية مستقلة. بدلاً من ذلك، يتشاركان حالة مجمعة واحدة. لا يمكنك وصف أحد الجسيمين بالكامل دون الإشارة إلى الآخر. إنهما، بالمعنى الرياضي الحقيقي، نظام واحد — حتى لو كانا على جانبين متقابلين من الكوكب.

عندما تقيس أحد الجسيمين ويختار قيمة محددة، يعكس شريكه فوراً نتيجة مترابطة — ليس لأن إشارة انتقلت بينهما، بل لأنهما لم يكونا منفصلين تماماً في البداية. أسمى أينشتاين هذا "الفعل الشبحي عن بُعد" وكرهه. أكدت تجربة أسبيكت أن هذا يحدث.

شيء واحد لا يسمح به هذا: إرسال معلومات أسرع من الضوء. لا تستطيع التحكم في القيمة التي يصل إليها جسيمك عند القياس، لذا لا يمكنك استخدام الترابط لنقل رسالة. الغرابة حقيقية، لكنها لا تكسر النسبية.`,
        visualHint: "none",
      },
      {
        id: "bell-5",
        title: "Why This Matters for Quantum Technology",
        title_ar: "لماذا يهم هذا للتكنولوجيا الكمومية",
        body: `Entanglement isn't just philosophically interesting — it's a resource. Once physicists confirmed it was real and not just a gap in their knowledge, the question became: what can we do with it?

In quantum computing, entangled qubits can work together in ways classical bits cannot. When qubits are entangled, an operation on one can affect the state of another instantaneously. This allows quantum algorithms to process certain kinds of problems — like breaking encryption or simulating molecules — in fundamentally fewer steps than any classical computer could manage.

In quantum cryptography, entanglement enables a form of communication that is provably secure. Any eavesdropper trying to intercept an entangled signal disturbs the system in a detectable way — a direct consequence of the measurement problem from Lesson 1.

In quantum sensing, entangled particles can make measurements of extraordinary precision — detecting gravitational waves, imaging biological structures, and navigating without GPS.

All of this traces back to Aspect's lab in Paris in 1982, and to Bell's equation scribbled out in 1964. The technology of the coming decades is being built on the answer to a question that started as pure philosophy: is superposition real, or are we just missing something? It's real.`,
        body_ar: `التشابك ليس مثيراً للاهتمام فلسفياً فحسب — إنه مورد. بمجرد أن أكد الفيزيائيون أنه حقيقي وليس مجرد ثغرة في معرفتهم، أصبح السؤال: ما الذي يمكننا فعله به؟

في الحوسبة الكمومية، يمكن للكيوبتات المتشابكة أن تعمل معاً بطرق لا تستطيع البتات الكلاسيكية فعلها. عندما تتشابك الكيوبتات، يمكن لعملية على أحدها أن تؤثر على حالة أخرى فوراً. هذا يتيح لخوارزميات كمومية معالجة أنواع معينة من المسائل — ككسر التشفير أو محاكاة الجزيئات — في خطوات أقل جوهرياً مما يمكن أي حاسوب كلاسيكي إدارته.

في التشفير الكمومي، يُتيح التشابك شكلاً من أشكال الاتصال آمناً بشكل مثبت. أي متنصت يحاول اعتراض إشارة متشابكة يُخلّ بالنظام بطريقة قابلة للكشف.

في الاستشعار الكمومي، يمكن للجسيمات المتشابكة إجراء قياسات بدقة استثنائية — الكشف عن الأمواج الجاذبية، وتصوير التراكيب البيولوجية، والملاحة بدون GPS.`,
      },
    ],
    faqs: [
      {
        question: "What exactly is a Bell inequality?",
        question_ar: "ما هي متراجحة بيل بالضبط؟",
        answer: "A Bell inequality is a mathematical limit on how correlated two particles can be if their properties were fixed in advance (hidden variables). Bell proved that any hidden-variable theory must produce correlations within a certain bound. Quantum mechanics predicts — and experiments confirm — that entangled particles violate this bound. Violating a Bell inequality is proof that no hidden-variable description of the particles can be correct.",
        answer_ar: "متراجحة بيل هي حد رياضي على مدى ترابط جسيمين إذا كانت خصائصهما محددة مسبقاً (متغيرات خفية). أثبت بيل أن أي نظرية متغيرات خفية يجب أن تنتج ترابطات ضمن حد معين. تتنبأ ميكانيكا الكم — وتؤكد التجارب — أن الجسيمات المتشابكة تنتهك هذا الحد. انتهاك متراجحة بيل دليل على أن أي وصف بمتغيرات خفية للجسيمات لا يمكن أن يكون صحيحاً.",
      },
      {
        question: "Can entanglement be used to send information faster than light?",
        question_ar: "هل يمكن استخدام التشابك لإرسال معلومات أسرع من الضوء؟",
        answer: "No. While measuring one entangled particle instantly affects the other, the outcome is random — you cannot control it to encode a message. To convey any useful information about the outcome, you need classical communication, which is limited by the speed of light. This is called the no-communication theorem, and it means entanglement, while real and strange, does not violate relativity.",
        answer_ar: "لا. رغم أن قياس أحد الجسيمين المتشابكين يؤثر على الآخر فوراً، فإن النتيجة عشوائية — لا يمكنك التحكم فيها لتشفير رسالة. لنقل أي معلومات مفيدة عن النتيجة، تحتاج إلى اتصال كلاسيكي، المحدود بسرعة الضوء. يسمى هذا مبرهنة عدم التواصل، مما يعني أن التشابك، رغم كونه حقيقياً وغريباً، لا ينتهك النسبية.",
      },
      {
        question: "Why did it take until 1982 to confirm Bell's theorem experimentally?",
        question_ar: "لماذا استغرق الأمر حتى عام 1982 لتأكيد مبرهنة بيل تجريبياً؟",
        answer: "Bell published his theorem in 1964, but running a clean test required producing entangled particles reliably and measuring them with enough precision to distinguish quantum predictions from hidden-variable predictions. Early experiments had loopholes — ways a hidden-variable theory might still explain the results. Aspect's 1982 experiment closed the most important loophole by switching detector angles while the photons were in flight, making any pre-arranged agreement between particles impossible.",
        answer_ar: "نشر بيل مبرهنته في 1964، لكن إجراء اختبار نظيف تطلب إنتاج جسيمات متشابكة بشكل موثوق وقياسها بدقة كافية لتمييز تنبؤات ميكانيكا الكم عن تنبؤات المتغيرات الخفية. كانت التجارب الأولى تحتوي على ثغرات — طرق قد تفسر بها نظرية المتغيرات الخفية النتائج. أغلقت تجربة أسبيكت 1982 أهم ثغرة بتغيير زوايا الكاشف بينما كانت الفوتونات في الطيران، مما جعل أي اتفاق مسبق بين الجسيمات مستحيلاً.",
      },
    ],
    quiz: [
      {
        question: "What was Einstein's hidden variables argument?",
        question_ar: "ما كانت حجة المتغيرات الخفية لأينشتاين؟",
        options: ["Quantum mechanics is mathematically wrong", "Particles have definite properties all along; measurement just reveals them", "Superposition is physically impossible", "Entanglement can send information instantly"],
        options_ar: ["ميكانيكا الكم خاطئة رياضياً", "الجسيمات لها خصائص محددة طوال الوقت؛ القياس يكشفها فقط", "التراكب مستحيل فيزيائياً", "يمكن للتشابك إرسال المعلومات فوراً"],
        correctIndex: 1,
        explanation: "Einstein argued that quantum particles have definite pre-existing properties (hidden variables) that determine their behaviour — quantum mechanics is just incomplete and doesn't capture this deeper layer. Bell's theorem provided a way to test this, and Aspect's experiment disproved it.",
        explanation_ar: "جادل أينشتاين بأن الجسيمات الكمومية لها خصائص موجودة مسبقاً محددة (متغيرات خفية) تحدد سلوكها — ميكانيكا الكم ناقصة فقط ولا تلتقط هذه الطبقة الأعمق. قدمت مبرهنة بيل طريقة لاختبار هذا، وكذّبتها تجربة أسبيكت.",
      },
      {
        question: "What did Aspect's experiment prove?",
        question_ar: "ماذا أثبتت تجربة أسبيكت؟",
        options: ["Hidden variable theories are correct", "Entanglement allows faster-than-light signalling", "The correlations between entangled particles violate Bell inequalities, ruling out hidden variables", "Quantum mechanics is incomplete"],
        options_ar: ["نظريات المتغيرات الخفية صحيحة", "يسمح التشابك بالإشارات أسرع من الضوء", "الترابطات بين الجسيمات المتشابكة تنتهك متراجحات بيل، مستبعدةً المتغيرات الخفية", "ميكانيكا الكم ناقصة"],
        correctIndex: 2,
        explanation: "Aspect's experiment measured correlations between entangled photons at different detector angles and found they exceeded the limits Bell inequalities set for any hidden-variable theory — matching quantum mechanical predictions almost perfectly.",
        explanation_ar: "قاست تجربة أسبيكت الترابطات بين الفوتونات المتشابكة بزوايا كاشف مختلفة ووجدت أنها تتجاوز الحدود التي تضعها متراجحات بيل لأي نظرية متغيرات خفية — تطابق تنبؤات ميكانيكا الكم بشكل شبه مثالي.",
      },
      {
        question: "What is entanglement, precisely?",
        question_ar: "ما هو التشابك بالضبط؟",
        options: ["Two particles sending signals to each other", "Two particles sharing one combined quantum state, such that measuring one instantly determines the other's outcome", "Two particles with the same hidden properties", "A wave connecting two distant particles"],
        options_ar: ["جسيمان يرسلان إشارات لبعضهما", "جسيمان يتشاركان حالة كمومية مجمعة واحدة، بحيث يحدد قياس أحدهما نتيجة الآخر فوراً", "جسيمان بنفس الخصائص الخفية", "موجة تربط جسيمين بعيدين"],
        correctIndex: 1,
        explanation: "Entanglement means two particles share a single quantum state — not that each has its own state. Neither particle has a definite value before measurement. When one is measured and collapses, the other's value is instantly determined — not because a signal traveled, but because they were never fully separate.",
        explanation_ar: "التشابك يعني أن جسيمين يتشاركان حالة كمومية واحدة — ليس أن لكل منهما حالته الخاصة. لا يمتلك أيٌّ من الجسيمين قيمة محددة قبل القياس. عندما يُقاس أحدهما وينهار، تُحدد قيمة الآخر فوراً — ليس لأن إشارة انتقلت، بل لأنهما لم يكونا منفصلين تماماً.",
      },
    ],
  },
  {
    id: "qubits",
    title: "Qubits",
    title_ar: "الكيوبتات",
    description: "The quantum bit — what makes it fundamentally different from a classical bit, and how to think about it.",
    description_ar: "البت الكمومي — ما الذي يجعله مختلفاً جوهرياً عن البت الكلاسيكي، وكيف نفكر فيه.",
    topics: ["Classical Bits", "Superposition", "Ket Notation", "Bloch Sphere", "Measurement"],
    topics_ar: ["البتات الكلاسيكية", "التراكب", "تدوين كيت", "كرة بلوخ", "القياس"],
    difficulty: "Beginner",
    estimatedMinutes: 25,
    dayIndex: 3,
    content: [
      {
        id: "q-1",
        title: "Bits: The Language of Classical Computers",
        title_ar: "البتات: لغة الحواسيب الكلاسيكية",
        body: `Every piece of information inside a classical computer — every photo, message, video, and calculation — is ultimately stored and processed as a sequence of bits. A bit is the simplest possible unit of information: it has exactly two possible values, 0 or 1. On or off. True or false. Every moment of a computer's operation, every bit in the machine is one or the other. Never both. Never in between. Always definite.

This works extraordinarily well. The devices you use every day — phones, laptops, game consoles — are built entirely from billions of bits switching between 0 and 1 at billions of times per second. Classical computing is a mature, powerful technology.

But there are certain kinds of problems where the "try everything one at a time" approach of classical bits hits a hard wall. Problems where the number of possible answers is so vast that no classical computer, however fast, could check them all in any reasonable time. This is where quantum computing proposes something different — starting with a different kind of bit entirely.`,
        body_ar: `كل قطعة من المعلومات داخل الحاسوب الكلاسيكي — كل صورة، رسالة، فيديو، وحساب — تُخزَّن وتُعالَج في نهاية المطاف كتسلسل من البتات. البت هو أبسط وحدة ممكنة للمعلومات: له قيمتان ممكنتان فقط، 0 أو 1. تشغيل أو إيقاف. صحيح أو خطأ. في كل لحظة من عمل الحاسوب، كل بت في الجهاز إما هذا أو ذاك. أبداً كلاهما. أبداً بينهما. دائماً محدد.

هذا يعمل بشكل استثنائي. الأجهزة التي تستخدمها يومياً — الهواتف، الحواسيب المحمولة، وحدات الألعاب — مبنية بالكامل من مليارات البتات التي تتبدل بين 0 و1 بمليارات المرات في الثانية. الحوسبة الكلاسيكية تكنولوجيا ناضجة وقوية.

لكن هناك أنواع معينة من المسائل حيث يصطدم نهج "جرّب كل شيء واحداً في كل مرة" للبتات الكلاسيكية بجدار صلب. مسائل يكون فيها عدد الإجابات الممكنة شاسعاً لدرجة أن أي حاسوب كلاسيكي، مهما كان سريعاً، لا يستطيع فحصها جميعاً في أي وقت معقول. هنا تقترح الحوسبة الكمومية شيئاً مختلفاً.`,
        visualHint: "none",
      },
      {
        id: "q-2",
        title: "Introducing the Qubit",
        title_ar: "مقدمة الكيوبت",
        body: `A qubit — short for quantum bit — is the quantum equivalent of a classical bit. Like a classical bit, it can be measured as 0 or as 1. But unlike a classical bit, before you measure it, a qubit doesn't have to be either one.

You already know why from Lesson 1. An electron passing through the double-slit experiment doesn't take a definite path until it's detected — it exists in superposition, genuinely occupying both possibilities at once. A qubit works by the same principle. Before measurement, it can be in a superposition of 0 and 1 simultaneously — not secretly one or the other, but both, in a precise quantum combination.

Think of a classical bit like a coin lying flat on a table. It's either heads (1) or tails (0). Fixed. Definite. A qubit is like that coin while it's spinning in the air — it has a relationship to both heads and tails at once, and only when it lands (when you measure it) does it commit to one.

What makes superposition powerful is that a qubit in superposition isn't just "maybe 0, maybe 1." It's a genuine physical combination of both states — and quantum operations can act on both possibilities at the same time.`,
        body_ar: `الكيوبت — اختصار للبت الكمومي — هو المقابل الكمومي للبت الكلاسيكي. مثل البت الكلاسيكي، يمكن قياسه كـ0 أو كـ1. لكن خلافاً للبت الكلاسيكي، قبل قياسه، لا يجب أن يكون الكيوبت أياً منهما.

أنت تعرف بالفعل لماذا من الدرس الأول. إلكترون يمر عبر تجربة الشق المزدوج لا يسلك مساراً محدداً حتى يُكتشف — إنه موجود في تراكب، يحتل كلا الاحتمالين في آنٍ واحد. الكيوبت يعمل بنفس المبدأ. قبل القياس، يمكن أن يكون في تراكب من 0 و1 في آنٍ واحد — ليس أحدهما أو الآخر سراً، بل كلاهما، في تركيبة كمومية دقيقة.

فكّر في البت الكلاسيكي كعملة معدنية مستلقية على طاولة. إما وجه (1) أو ظهر (0). ثابت. محدد. الكيوبت كتلك العملة بينما تدور في الهواء — لها علاقة بكلا الوجه والظهر في آنٍ واحد، وفقط عندما تسقط (عند قياسها) تلتزم بأحدهما.

ما يجعل التراكب قوياً هو أن الكيوبت في التراكب ليس مجرد "ربما 0، ربما 1." إنه تركيبة فيزيائية حقيقية لكلتا الحالتين — ويمكن للعمليات الكمومية التصرف على كلا الاحتمالين في نفس الوقت.`,
        visualHint: "bloch",
        blochState: { theta: Math.PI / 2, phi: 0 },
      },
      {
        id: "q-3",
        title: "A New Language: Ket Notation",
        title_ar: "لغة جديدة: تدوين كيت",
        body: `Physicists needed a clean way to write down qubit states without using a paragraph of words every time. The notation they settled on looks unusual at first, but it's actually very simple — it's just a label with a specific shape.

The two definite states of a qubit — the equivalents of a classical 0 and 1 — are written like this:

|0⟩ — pronounced "ket zero" — means the qubit is definitely in state 0.
|1⟩ — pronounced "ket one" — means the qubit is definitely in state 1.

The vertical bar | and the angle bracket ⟩ are just the brackets of this notation system, called ket notation (or Dirac notation, after Paul Dirac who invented it). The symbol inside is the label for the state.

|0⟩ and |1⟩ are the two "poles" — the definite, unambiguous states. But a qubit in superposition sits somewhere between them: a combination of |0⟩ and |1⟩, leaning more toward one or the other, with some probability of landing on each when measured. An equal superposition sits perfectly in the middle, with a 50/50 chance of either outcome.

That's all the notation you need for now. |0⟩ and |1⟩ are just compact, precise labels for things you already understand.`,
        body_ar: `احتاج الفيزيائيون إلى طريقة واضحة لكتابة حالات الكيوبت دون استخدام فقرة من الكلمات في كل مرة. التدوين الذي استقروا عليه يبدو غير مألوف في البداية، لكنه في الحقيقة بسيط جداً — إنه مجرد تسمية بشكل محدد.

تُكتب الحالتان المحددتان للكيوبت — مكافئا الـ0 والـ1 الكلاسيكيين — هكذا:

|0⟩ — تُنطق "كيت صفر" — تعني أن الكيوبت في الحالة 0 بشكل محدد.
|1⟩ — تُنطق "كيت واحد" — تعني أن الكيوبت في الحالة 1 بشكل محدد.

الشريط العمودي | والقوس الزاوي ⟩ هما مجرد أقواس نظام التدوين هذا، المسمى تدوين كيت (أو تدوين ديراك، نسبة لبول ديراك الذي اخترعه). الرمز الداخلي هو تسمية الحالة.

|0⟩ و|1⟩ هما "القطبان" — الحالتان المحددتان الواضحتان. لكن كيوبت في التراكب يجلس في مكان ما بينهما: تركيبة من |0⟩ و|1⟩، يميل أكثر نحو أحدهما أو الآخر، مع بعض احتمال السقوط على كل منهما عند القياس.`,
        visualHint: "bloch",
        blochState: { theta: 0, phi: 0 },
      },
      {
        id: "q-4",
        title: "The Bloch Sphere: A Map of Every Qubit State",
        title_ar: "كرة بلوخ: خريطة لكل حالة كيوبت",
        body: `Because a qubit can be in so many different states — not just |0⟩ and |1⟩ but any superposition between and around them — physicists found it useful to draw a map. That map is the Bloch sphere.

The Bloch sphere is a globe, and every possible state of a single qubit corresponds to exactly one point on its surface. The rules are:

• The north pole is |0⟩ — the qubit is definitely 0.
• The south pole is |1⟩ — the qubit is definitely 1.
• Any point on the equator is an equal superposition — 50/50 chance of either outcome.
• Points in between are superpositions leaning one way or another — the closer to a pole, the more likely that outcome when measured.

One thing the sphere makes immediately visible: there are infinitely many different superposition states, not just one. Every point on the surface of the globe is a valid qubit state. Two points on opposite sides of the equator both give a 50/50 measurement outcome — but they are not the same state. The sphere captures the full picture in a way that words alone can't.

In the interactive module, the Bloch sphere lets you see your qubit's state at every step. As you apply operations in the next lesson, you'll watch the point move across the surface — rotating from pole to equator, flipping sides, tracing paths that correspond to real physical transformations of the qubit.`,
        body_ar: `لأن الكيوبت يمكن أن يكون في حالات مختلفة كثيرة — ليس فقط |0⟩ و|1⟩ بل أي تراكب بينهما وحولهما — وجد الفيزيائيون أنه من المفيد رسم خريطة. تلك الخريطة هي كرة بلوخ.

كرة بلوخ كرة أرضية، وكل حالة ممكنة لكيوبت واحد تقابل نقطة واحدة بالضبط على سطحها. القواعد هي:

• القطب الشمالي هو |0⟩ — الكيوبت هو 0 بشكل محدد.
• القطب الجنوبي هو |1⟩ — الكيوبت هو 1 بشكل محدد.
• أي نقطة على خط الاستواء هي تراكب متساوٍ — احتمال 50/50 لأي نتيجة.
• النقاط بينهما هي تراكبات تميل لأحد الاتجاهين — كلما اقتربت من القطب، كلما كانت تلك النتيجة أكثر احتمالاً عند القياس.

شيء واحد تُظهره الكرة فوراً: هناك ما لا نهاية من حالات التراكب المختلفة، وليس واحدة فقط. كل نقطة على سطح الكرة حالة كيوبت صالحة.`,
        visualHint: "bloch",
        blochState: { theta: Math.PI / 2, phi: Math.PI / 4 },
      },
      {
        id: "q-5",
        title: "Measurement: The Collapse",
        title_ar: "القياس: الانهيار",
        body: `Everything above describes what a qubit can be. But at some point, you need an answer — you need to read the qubit out. That's measurement, and it works exactly as Lesson 1 described.

When you measure a qubit, its superposition collapses. The qubit snaps to either |0⟩ or |1⟩ — with probabilities determined by where on the Bloch sphere it was sitting. A qubit at the north pole gives 0 with certainty. A qubit on the equator gives 0 or 1 with equal probability. A qubit three-quarters of the way toward the south pole is more likely to give 1, but not guaranteed.

Crucially, after measurement, the superposition is gone. The qubit is now definitely |0⟩ or |1⟩. If you measure again immediately, you'll get the same result. The quantum information that existed in the superposition — all the richness of the sphere — has collapsed to a single classical bit.

This is why quantum computing isn't just about putting qubits in superposition and reading them out. A random 0 or 1 isn't useful. The art of quantum algorithms is in using interference — the same phenomenon as the double-slit experiment — to steer the qubit's state so that when you measure, the right answer comes out with high probability.`,
        body_ar: `كل ما سبق يصف ما يمكن أن يكون عليه الكيوبت. لكن في مرحلة ما، تحتاج إلى إجابة — تحتاج إلى قراءة الكيوبت. هذا هو القياس، ويعمل تماماً كما وصفه الدرس الأول.

عند قياس الكيوبت، ينهار تراكبه. ينقلب الكيوبت فجأة إما إلى |0⟩ أو |1⟩ — باحتمالات تحددها موضعه على كرة بلوخ. كيوبت عند القطب الشمالي يعطي 0 بيقين. كيوبت على خط الاستواء يعطي 0 أو 1 باحتمال متساوٍ. كيوبت في ثلاثة أرباع الطريق نحو القطب الجنوبي من المرجح أن يعطي 1، لكن ليس مضموناً.

الأهم من ذلك، بعد القياس، يختفي التراكب. الكيوبت الآن محدداً كـ|0⟩ أو |1⟩. إذا قست مرة أخرى فوراً، ستحصل على نفس النتيجة. المعلومات الكمومية التي كانت موجودة في التراكب — كل ثراء الكرة — انهارت إلى بت كلاسيكي واحد.

هذا هو سبب عدم اقتصار الحوسبة الكمومية على وضع الكيوبتات في تراكب وقراءتها. 0 أو 1 عشوائي ليس مفيداً. فن الخوارزميات الكمومية هو استخدام التداخل لتوجيه حالة الكيوبت بحيث تظهر الإجابة الصحيحة باحتمال عالٍ عند القياس.`,
        visualHint: "bloch",
        blochState: { theta: Math.PI * 0.75, phi: 0 },
      },
    ],
    faqs: [
      {
        question: "Why can't we just say a qubit is 'both 0 and 1 at the same time'?",
        question_ar: "لماذا لا يمكننا القول إن الكيوبت '0 و1 في نفس الوقت'؟",
        answer: "It's not wrong, but it's incomplete. A qubit in superposition is a precise mathematical combination of |0⟩ and |1⟩, with specific probability amplitudes. The 'both at once' description misses the phase — the direction the qubit points on the equator of the Bloch sphere — which is essential for quantum interference. Two qubits can have the same 50/50 measurement probabilities but different phases, and they behave completely differently when further operations are applied.",
        answer_ar: "إنه ليس خاطئاً، لكنه غير مكتمل. الكيوبت في التراكب هو تركيبة رياضية دقيقة من |0⟩ و|1⟩، بسعات احتمالية محددة. وصف 'كلاهما في آنٍ واحد' يُغفل الطور — الاتجاه الذي يشير إليه الكيوبت على خط استواء كرة بلوخ — وهو ضروري للتداخل الكمومي. يمكن لكيوبتين أن يكون لهما نفس احتمالات القياس 50/50 لكن طور مختلف، ويتصرفان بشكل مختلف تماماً عند تطبيق عمليات إضافية.",
      },
      {
        question: "How is a qubit physically built?",
        question_ar: "كيف يُبنى الكيوبت فيزيائياً؟",
        answer: "There are several physical implementations: superconducting circuits (IBM, Google) use tiny loops of superconducting wire cooled near absolute zero; trapped ions (IonQ, Quantinuum) use individual charged atoms held in place by electromagnetic fields; photonic qubits use the polarisation of single photons. Each approach has different trade-offs in coherence time, error rates, and scalability. No single approach has proven definitively superior.",
        answer_ar: "هناك عدة تطبيقات فيزيائية: الدوائر فائقة التوصيل (IBM، Google) تستخدم حلقات صغيرة من الأسلاك فائقة التوصيل مبردة بالقرب من الصفر المطلق؛ الأيونات المحصورة (IonQ، Quantinuum) تستخدم ذرات مشحونة منفردة محتجزة بحقول كهرومغناطيسية؛ الكيوبتات الضوئية تستخدم استقطاب الفوتونات المنفردة. لكل نهج مقايضات مختلفة في زمن التماسك ومعدلات الأخطاء والقابلية للتوسع.",
      },
      {
        question: "If measurement destroys superposition, how do quantum computers do useful work?",
        question_ar: "إذا كان القياس يدمر التراكب، كيف تقوم الحواسيب الكمومية بعمل مفيد؟",
        answer: "The key is that quantum algorithms manipulate the qubit's state before the final measurement. Through carefully designed sequences of gates, the algorithm uses interference to make the probability of the correct answer very high by the time measurement happens. You measure once at the end, and the answer — which has been amplified through interference — comes out with near certainty. The superposition isn't wasted; it's the working medium of the computation.",
        answer_ar: "المفتاح هو أن الخوارزميات الكمومية تُعالج حالة الكيوبت قبل القياس النهائي. من خلال تسلسلات مُصممة بعناية من البوابات، تستخدم الخوارزمية التداخل لجعل احتمال الإجابة الصحيحة مرتفعاً جداً بحلول وقت القياس. تقيس مرة واحدة في النهاية، وتظهر الإجابة — التي تضخمت من خلال التداخل — بيقين شبه تام. التراكب ليس مضيعة؛ إنه الوسط العامل للحساب.",
      },
    ],
    quiz: [
      {
        question: "What is the fundamental difference between a classical bit and a qubit?",
        question_ar: "ما الفرق الجوهري بين البت الكلاسيكي والكيوبت؟",
        options: ["A qubit is faster", "A qubit can be in superposition of 0 and 1 before measurement; a classical bit is always definitely one or the other", "A qubit stores more information after measurement", "A qubit can only be 0 or 1 when measured"],
        options_ar: ["الكيوبت أسرع", "يمكن للكيوبت أن يكون في تراكب من 0 و1 قبل القياس؛ البت الكلاسيكي دائماً محدد بأحدهما أو الآخر", "يخزن الكيوبت معلومات أكثر بعد القياس", "لا يمكن للكيوبت إلا أن يكون 0 أو 1 عند قياسه"],
        correctIndex: 1,
        explanation: "Before measurement, a qubit exists in superposition — a genuine combination of both states simultaneously. A classical bit is always definitively 0 or 1. After measurement, the qubit collapses to one classical value, just like a bit.",
        explanation_ar: "قبل القياس، يوجد الكيوبت في تراكب — تركيبة حقيقية لكلتا الحالتين في آنٍ واحد. البت الكلاسيكي دائماً 0 أو 1 بشكل قاطع. بعد القياس، ينهار الكيوبت إلى قيمة كلاسيكية واحدة، تماماً كالبت.",
      },
      {
        question: "On the Bloch sphere, where is the |0⟩ state located?",
        question_ar: "على كرة بلوخ، أين تقع الحالة |0⟩؟",
        options: ["South pole", "Equator", "North pole", "Centre of the sphere"],
        options_ar: ["القطب الجنوبي", "خط الاستواء", "القطب الشمالي", "مركز الكرة"],
        correctIndex: 2,
        explanation: "|0⟩ is at the north pole of the Bloch sphere. |1⟩ is at the south pole. Superposition states are represented by all other points on the surface.",
        explanation_ar: "|0⟩ عند القطب الشمالي لكرة بلوخ. |1⟩ عند القطب الجنوبي. حالات التراكب تُمثَّل بجميع النقاط الأخرى على السطح.",
      },
      {
        question: "What does measuring a qubit in equal superposition give you?",
        question_ar: "ماذا تعطيك قياس كيوبت في تراكب متساوٍ؟",
        options: ["Always 0", "Always 1", "Always both 0 and 1 simultaneously", "Either 0 or 1, each with 50% probability"],
        options_ar: ["دائماً 0", "دائماً 1", "دائماً كلا 0 و1 في آنٍ واحد", "إما 0 أو 1، كل منهما باحتمال 50%"],
        correctIndex: 3,
        explanation: "A qubit on the equator of the Bloch sphere is in equal superposition. Measurement collapses it to either 0 or 1, each with 50% probability — randomly, with no way to predict which outcome will occur.",
        explanation_ar: "كيوبت على خط استواء كرة بلوخ في تراكب متساوٍ. القياس ينهاره إما إلى 0 أو 1، كل منهما باحتمال 50% — بشكل عشوائي، دون طريقة للتنبؤ بالنتيجة.",
      },
    ],
  },
  {
    id: "quantum-gates",
    title: "Quantum Gates",
    title_ar: "البوابات الكمومية",
    description: "The operations that move a qubit — and how they build quantum algorithms.",
    description_ar: "العمليات التي تحرك الكيوبت — وكيف تبني الخوارزميات الكمومية.",
    topics: ["X Gate", "Hadamard Gate", "Phase Gates", "CNOT Gate", "Quantum Circuits"],
    topics_ar: ["بوابة X", "بوابة هادامار", "بوابات الطور", "بوابة CNOT", "الدوائر الكمومية"],
    difficulty: "Beginner",
    estimatedMinutes: 30,
    dayIndex: 4,
    content: [
      {
        id: "gate-1",
        title: "From States to Operations",
        title_ar: "من الحالات إلى العمليات",
        body: `In Lesson 3 you learned what a qubit is: a quantum system that can exist in superposition, represented as a point on the Bloch sphere. But a qubit sitting still doesn't compute anything. To do useful work, you need to be able to move it — to deliberately transform its state from one point on the sphere to another.

The operations that do this are called quantum gates. In a classical computer, logic gates like AND, OR, and NOT take bits as inputs and produce new bits as outputs. Quantum gates do the same for qubits — but because qubits are richer objects than classical bits, quantum gates are richer operations too.

Every quantum gate is a rotation of the Bloch sphere. Some are large, dramatic flips. Some are subtle quarter-turns. Some act on a single qubit; others link two qubits together. Strung into sequences, these rotations are the building blocks of every quantum algorithm ever designed.

One important property all quantum gates share: they are reversible. Unlike classical AND or OR gates, which can lose information, every quantum gate can be run backwards. Information is always preserved. This isn't just a design choice — it's a requirement imposed by the laws of quantum mechanics.`,
        body_ar: `في الدرس الثالث تعلمت ما هو الكيوبت: نظام كمومي يمكنه الوجود في تراكب، يُمثَّل كنقطة على كرة بلوخ. لكن كيوبت ثابت لا يحسب أي شيء. للقيام بعمل مفيد، تحتاج إلى تحريكه — تحويل حالته عمداً من نقطة على الكرة إلى أخرى.

العمليات التي تفعل هذا تسمى البوابات الكمومية. في الحاسوب الكلاسيكي، تأخذ البوابات المنطقية مثل AND وOR وNOT بتات كمدخلات وتنتج بتات جديدة كمخرجات. البوابات الكمومية تفعل الشيء ذاته للكيوبتات — لكن لأن الكيوبتات أغنى من البتات الكلاسيكية، فالبوابات الكمومية أغنى أيضاً.

كل بوابة كمومية هي دوران لكرة بلوخ. بعضها انقلابات كبيرة درامية. بعضها أدوار ربع دورة خفية. بعضها يعمل على كيوبت واحد؛ بعضها يربط كيوبتين معاً.

خاصية مهمة تشترك فيها جميع البوابات الكمومية: إنها قابلة للعكس. على عكس بوابات AND أو OR الكلاسيكية، التي يمكنها فقدان المعلومات، يمكن تشغيل كل بوابة كمومية بالعكس. المعلومات دائماً محفوظة.`,
        visualHint: "bloch",
        blochState: { theta: 0, phi: 0 },
      },
      {
        id: "gate-2",
        title: "The X Gate and the H Gate",
        title_ar: "بوابة X وبوابة H",
        body: `The X Gate — Quantum NOT

The X gate is the quantum equivalent of the classical NOT gate. It flips the qubit: |0⟩ becomes |1⟩, and |1⟩ becomes |0⟩. On the Bloch sphere, it's a 180° rotation around the X-axis — the point swings directly from the north pole to the south pole, or vice versa.

For a qubit already in superposition, X mirrors it through the equatorial plane. Try it in the Circuit Lab: start at |0⟩, apply X, confirm you're at |1⟩, apply X again — you're back to |0⟩.

The H Gate — Hadamard

The Hadamard gate is one of the most important in all of quantum computing, and you'll use it constantly. Applied to |0⟩, it produces a perfect equal superposition: the qubit moves from the north pole to the equator of the Bloch sphere, exactly halfway between 0 and 1, with a 50/50 chance of measuring either.

Applied to |1⟩, it also produces an equal superposition — but on the opposite side of the equator. These two equatorial states look identical in terms of measurement probability, but they are genuinely different quantum states and behave differently when further gates are applied. This distinction — same probabilities, different states — is part of what makes quantum interference possible.

The Hadamard gate is how you create superposition deliberately. Almost every quantum algorithm begins with H applied to each qubit, putting them all into superposition simultaneously.`,
        body_ar: `بوابة X — NOT الكمومي

بوابة X هي المقابل الكمومي لبوابة NOT الكلاسيكية. تقلب الكيوبت: |0⟩ يصبح |1⟩، و|1⟩ يصبح |0⟩. على كرة بلوخ، إنها دوران 180° حول محور X — النقطة تتأرجح مباشرةً من القطب الشمالي إلى الجنوبي، أو العكس.

بوابة H — هادامار

بوابة هادامار من أهم البوابات في كل الحوسبة الكمومية، وستستخدمها باستمرار. مُطبَّقة على |0⟩، تنتج تراكباً متساوياً مثالياً: ينتقل الكيوبت من القطب الشمالي إلى خط استواء كرة بلوخ، في منتصف المسافة بين 0 و1، باحتمال 50/50 لقياس أي منهما.

مُطبَّقة على |1⟩، تنتج أيضاً تراكباً متساوياً — لكن على الجانب الآخر من خط الاستواء. تبدو هاتان الحالتان الاستوائيتان متطابقتين من حيث احتمال القياس، لكنهما حالتان كمومية مختلفتان فعلاً وتتصرفان بشكل مختلف عند تطبيق بوابات إضافية.

بوابة هادامار هي كيفية إنشاء التراكب عمداً. تبدأ تقريباً كل خوارزمية كمومية بتطبيق H على كل كيوبت.`,
        visualHint: "bloch",
        blochState: { theta: Math.PI / 2, phi: 0 },
      },
      {
        id: "gate-3",
        title: "Z, S, and T Gates — Phase Rotations",
        title_ar: "بوابات Z وS وT — دورانات الطور",
        body: `The Z Gate — Phase Flip

The Z gate leaves |0⟩ completely unchanged, and flips the phase of |1⟩. On the Bloch sphere, it's a 180° rotation around the vertical Z-axis. A qubit at either pole stays put. A qubit in superposition on the equator rotates to the opposite side of the equator.

What Z changes is called the phase of the qubit. Phase doesn't affect what you'd measure if you stopped here — both equatorial states give 50/50 — but it profoundly affects how the qubit responds to subsequent gates. Phase is the mechanism behind quantum interference: it's how quantum algorithms make correct answers reinforce and wrong answers cancel, exactly like the bright and dark bands in the double-slit experiment. Without phase control, there is no quantum speedup.

The S and T Gates — Partial Rotations

Where Z rotates the Bloch sphere 180° around the Z-axis, the S gate rotates it 90°, and the T gate rotates it 45°. Both are phase operations — they don't change measurement probabilities on their own, but they shift the qubit's position around the equator in precise increments.

These small rotations are the fine-tuning tools of quantum computation. The T gate in particular appears in a deep result: any quantum operation can be approximated to arbitrary precision using only H and T gates. Two gates, and you can do anything.`,
        body_ar: `بوابة Z — قلب الطور

بوابة Z تترك |0⟩ دون تغيير تماماً، وتقلب طور |1⟩. على كرة بلوخ، إنها دوران 180° حول محور Z الرأسي. كيوبت عند أي قطب يبقى في مكانه. كيوبت في تراكب على خط الاستواء يدور إلى الجانب الآخر من خط الاستواء.

ما تغيره Z يسمى طور الكيوبت. الطور لا يؤثر على ما ستقيسه لو توقفت هنا — كلتا الحالتين الاستوائيتين تعطيان 50/50 — لكنه يؤثر بعمق على كيفية استجابة الكيوبت للبوابات اللاحقة. الطور هو آلية التداخل الكمومي: هو كيف تجعل الخوارزميات الكمومية الإجابات الصحيحة تتعزز والإجابات الخاطئة تلغي، تماماً كالأشرطة الساطعة والداكنة في تجربة الشق المزدوج.

بوابات S وT — الدورانات الجزئية

حيث تُدير Z كرة بلوخ 180° حول محور Z، تُديرها بوابة S 90°، وبوابة T 45°. كلتاهما عمليتا طور — لا تغيران احتمالات القياس بمفردهما، لكنهما تُزيحان موضع الكيوبت حول خط الاستواء بزيادات دقيقة.`,
        visualHint: "bloch",
        blochState: { theta: Math.PI / 2, phi: Math.PI / 2 },
      },
      {
        id: "gate-4",
        title: "Two-Qubit Gates: CNOT, CZ, and SWAP",
        title_ar: "بوابات ثنائية الكيوبت: CNOT وCZ وSWAP",
        body: `Single-qubit gates rotate one qubit at a time. But the real power of quantum computing comes from linking qubits together — creating entanglement. Two-qubit gates are how that happens.

The CNOT Gate — Controlled NOT

The CNOT gate takes two qubits as input: a control qubit and a target qubit. The rule is simple:
• If the control qubit is |0⟩, the target qubit is left alone.
• If the control qubit is |1⟩, the target qubit is flipped (X is applied to it).

When the control qubit is in a definite state, this behaves like a classical conditional. But here's where it gets quantum: if the control qubit is in superposition — which it will be after an H gate — then the CNOT creates entanglement.

Start with both qubits at |0⟩. Apply H to the first. Now apply CNOT with the first as control. The result: measuring the first and finding 0 guarantees the second is also 0; finding 1 guarantees the second is also 1. Neither qubit has a definite state on its own. This is a Bell state.

The CZ Gate applies a Z (phase flip) to the target if the control is |1⟩. Like CNOT, it creates entanglement from superposition. CZ has a useful symmetry: control and target can be swapped with the same effect.

The SWAP Gate exchanges the states of two qubits entirely — used to move qubit states around a chip when qubits can only interact with neighbours.`,
        body_ar: `بوابات أحادية الكيوبت تُدير كيوبتاً واحداً في كل مرة. لكن القوة الحقيقية للحوسبة الكمومية تأتي من ربط الكيوبتات معاً — إنشاء التشابك. البوابات ثنائية الكيوبت هي كيف يحدث ذلك.

بوابة CNOT — التحكم NOT

تأخذ بوابة CNOT كيوبتين كمدخلات: كيوبت تحكم وكيوبت هدف. القاعدة بسيطة:
• إذا كان كيوبت التحكم |0⟩، يُترك كيوبت الهدف وحده.
• إذا كان كيوبت التحكم |1⟩، يُقلب كيوبت الهدف (تُطبَّق X عليه).

عندما يكون كيوبت التحكم في تراكب — وهو ما سيكون عليه بعد بوابة H — تُنشئ CNOT تشابكاً. ابدأ بكلا الكيوبتين عند |0⟩. طبّق H على الأول. ثم طبّق CNOT. النتيجة: قياس الأول ووجوده 0 يضمن أن الثاني أيضاً 0؛ وجوده 1 يضمن أن الثاني أيضاً 1. هذه حالة بيل.`,
        visualHint: "circuit",
      },
      {
        id: "gate-5",
        title: "How Gates Combine Into Circuits",
        title_ar: "كيف تتجمع البوابات في دوائر",
        body: `A quantum circuit is a sequence of gates applied to a set of qubits, read left to right. Each horizontal line represents one qubit, and each box or symbol on the line is a gate. The circuit is the program; the qubits are the memory; measurement at the end is the output.

The design of a quantum circuit is a craft. The goal is always the same: arrange gates so that when you reach the measurement step, the qubit states have been steered — through superposition, interference, and entanglement — to make the correct answer overwhelmingly probable. Wrong answers should have cancelled out through destructive interference. Right answers should have reinforced through constructive interference.

You already know this principle. It's exactly the double-slit experiment: paths that lead to the right answer add up; paths that lead to wrong answers cancel. The gates are how you engineer that cancellation deliberately.

In the Circuit Lab, try building simple sequences. Apply H to a qubit, then H again — you return to |0⟩, because the two superpositions interfere and cancel perfectly. Apply H, then Z, then H — you get X, a complete bit flip, assembled from three other gates. Circuits reveal relationships between gates that aren't obvious from their individual descriptions.`,
        body_ar: `الدائرة الكمومية هي تسلسل من البوابات تُطبَّق على مجموعة من الكيوبتات، تُقرأ من اليسار إلى اليمين. كل خط أفقي يمثل كيوبتاً واحداً، وكل مربع أو رمز على الخط هو بوابة. الدائرة هي البرنامج؛ الكيوبتات هي الذاكرة؛ القياس في النهاية هو المخرج.

تصميم الدائرة الكمومية حرفة. الهدف دائماً هو ذاته: رتّب البوابات بحيث عند الوصول إلى خطوة القياس، تكون حالات الكيوبت قد وُجِّهت — من خلال التراكب والتداخل والتشابك — لجعل الإجابة الصحيحة راجحة بشكل ساحق. يجب أن تلغي الإجابات الخاطئة من خلال التداخل الهدام. يجب أن تتعزز الإجابات الصحيحة من خلال التداخل البنّاء.

أنت تعرف هذا المبدأ بالفعل. إنه تماماً تجربة الشق المزدوج: المسارات المؤدية إلى الإجابة الصحيحة تتجمع؛ المسارات المؤدية إلى الإجابات الخاطئة تلغي. البوابات هي كيف تُهندس تلك الإلغاء عمداً.`,
        visualHint: "circuit",
      },
    ],
    faqs: [
      {
        question: "Why must all quantum gates be reversible?",
        question_ar: "لماذا يجب أن تكون جميع البوابات الكمومية قابلة للعكس؟",
        answer: "Quantum mechanics is governed by unitary evolution, which is mathematically reversible — information is never destroyed. This is a fundamental law, not an engineering choice. Classical gates like AND are irreversible (you can't tell from the output '0' whether the inputs were 0,0 or 0,1 or 1,0), but quantum gates must preserve all information, so every operation has a unique inverse.",
        answer_ar: "تخضع ميكانيكا الكم للتطور الأحادي، وهو قابل للعكس رياضياً — لا تُدمَّر المعلومات أبداً. هذا قانون أساسي، وليس خياراً هندسياً. البوابات الكلاسيكية مثل AND غير قابلة للعكس (لا يمكنك معرفة المخرج '0' إذا كانت المدخلات 0,0 أو 0,1 أو 1,0)، لكن البوابات الكمومية يجب أن تحفظ كل المعلومات، لذا كل عملية لها معكوس فريد.",
      },
      {
        question: "What makes the Hadamard gate so important?",
        question_ar: "ما الذي يجعل بوابة هادامار مهمة جداً؟",
        answer: "The H gate is the primary tool for creating superposition — it takes a definite classical state (|0⟩ or |1⟩) and puts it into equal superposition. Since superposition is the starting point for almost all quantum algorithms (you need the qubit to be 'exploring both possibilities'), H is how nearly every quantum computation begins. Without H, you can't exploit quantum parallelism or interference.",
        answer_ar: "بوابة H هي الأداة الأساسية لإنشاء التراكب — تأخذ حالة كلاسيكية محددة (|0⟩ أو |1⟩) وتضعها في تراكب متساوٍ. بما أن التراكب هو نقطة البداية لتقريباً جميع الخوارزميات الكمومية (تحتاج الكيوبت إلى 'استكشاف كلا الاحتمالين')، فـH هي كيف تبدأ كل حوسبة كمومية تقريباً.",
      },
      {
        question: "How does the CNOT gate create entanglement?",
        question_ar: "كيف تنشئ بوابة CNOT التشابك؟",
        answer: "When the control qubit is in superposition (placed there by an H gate), the CNOT applies its flip 'to both branches of the superposition simultaneously.' The target qubit becomes correlated with the control in a way that can't be described independently for each qubit — this is entanglement. The resulting state (called a Bell state) means measuring one qubit instantly determines the other's value, with perfect correlation.",
        answer_ar: "عندما يكون كيوبت التحكم في تراكب (وُضع هناك ببوابة H)، تُطبّق CNOT قلبها 'على كلا فرعَي التراكب في آنٍ واحد.' يصبح كيوبت الهدف مترابطاً مع التحكم بطريقة لا يمكن وصفها بشكل مستقل لكل كيوبت — هذا هو التشابك. الحالة الناتجة (تسمى حالة بيل) تعني أن قياس كيوبت يحدد قيمة الآخر فوراً، مع ترابط مثالي.",
      },
    ],
    quiz: [
      {
        question: "What does the X gate do to |0⟩?",
        question_ar: "ماذا تفعل بوابة X بـ|0⟩؟",
        options: ["Leaves it unchanged", "Puts it in superposition", "Flips it to |1⟩", "Applies a phase shift"],
        options_ar: ["تتركه دون تغيير", "تضعه في تراكب", "تقلبه إلى |1⟩", "تُطبّق إزاحة طور"],
        correctIndex: 2,
        explanation: "The X gate is the quantum NOT — it flips |0⟩ to |1⟩ and |1⟩ to |0⟩. On the Bloch sphere, it is a 180° rotation around the X-axis.",
        explanation_ar: "بوابة X هي NOT الكمومي — تقلب |0⟩ إلى |1⟩ و|1⟩ إلى |0⟩. على كرة بلوخ، إنها دوران 180° حول محور X.",
      },
      {
        question: "What does the Hadamard gate do to |0⟩?",
        question_ar: "ماذا تفعل بوابة هادامار بـ|0⟩؟",
        options: ["Flips it to |1⟩", "Creates an equal superposition with 50/50 measurement probability", "Applies a phase flip", "Leaves it unchanged"],
        options_ar: ["تقلبه إلى |1⟩", "تنشئ تراكباً متساوياً باحتمال قياس 50/50", "تُطبّق قلب طور", "تتركه دون تغيير"],
        correctIndex: 1,
        explanation: "H|0⟩ produces an equal superposition — the qubit moves from the north pole to the equator of the Bloch sphere, with equal probability of measuring 0 or 1. This is how superposition is created deliberately in quantum algorithms.",
        explanation_ar: "H|0⟩ ينتج تراكباً متساوياً — ينتقل الكيوبت من القطب الشمالي إلى خط استواء كرة بلوخ، باحتمال متساوٍ لقياس 0 أو 1. هذا كيف يُنشأ التراكب عمداً في الخوارزميات الكمومية.",
      },
      {
        question: "Why does the Z gate matter even though it doesn't change measurement probabilities?",
        question_ar: "لماذا تهم بوابة Z رغم أنها لا تُغير احتمالات القياس؟",
        options: ["It doesn't — it has no effect", "It changes the phase, which controls quantum interference between subsequent operations", "It creates entanglement", "It converts superposition to a definite state"],
        options_ar: ["لا تهم — ليس لها أثر", "تُغير الطور، الذي يتحكم في التداخل الكمومي بين العمليات اللاحقة", "تنشئ التشابك", "تُحول التراكب إلى حالة محددة"],
        correctIndex: 1,
        explanation: "The Z gate changes the phase of the qubit. Phase doesn't affect immediate measurement results, but it determines how the qubit interferes with itself and other qubits in later gate operations. Phase control is the mechanism behind quantum speedup — it's how algorithms suppress wrong answers through destructive interference.",
        explanation_ar: "تُغير بوابة Z طور الكيوبت. الطور لا يؤثر على نتائج القياس الفوري، لكنه يحدد كيف يتداخل الكيوبت مع نفسه ومع كيوبتات أخرى في عمليات البوابة اللاحقة. التحكم في الطور هو آلية التسريع الكمومي.",
      },
      {
        question: "What sequence of gates creates a Bell state from |00⟩?",
        question_ar: "ما تسلسل البوابات الذي ينشئ حالة بيل من |00⟩؟",
        options: ["Two X gates", "H on qubit 0, then CNOT with qubit 0 as control", "Z gate then CNOT", "SWAP gate"],
        options_ar: ["بوابتا X", "H على الكيوبت 0، ثم CNOT مع الكيوبت 0 كمتحكم", "بوابة Z ثم CNOT", "بوابة SWAP"],
        correctIndex: 1,
        explanation: "H puts the first qubit into equal superposition. CNOT with the first qubit as control then correlates the two qubits — the second qubit's state becomes linked to the first's superposition, creating entanglement. The result is (|00⟩ + |11⟩)/√2.",
        explanation_ar: "H تضع الكيوبت الأول في تراكب متساوٍ. CNOT مع الكيوبت الأول كمتحكم تربط الكيوبتين — تصبح حالة الكيوبت الثاني مرتبطة بتراكب الأول، مُنشئةً التشابك. النتيجة (|00⟩ + |11⟩)/√2.",
      },
    ],
  },
  {
    id: "bell-states",
    title: "The Bell State",
    title_ar: "حالة بيل",
    description: "Entanglement in a circuit — building it from two gates and understanding what it really means.",
    description_ar: "التشابك في دائرة — بناؤه من بوابتين وفهم ما يعنيه حقاً.",
    topics: ["Building Entanglement", "Bell States", "Correlations", "Quantum Technology"],
    topics_ar: ["بناء التشابك", "حالات بيل", "الترابطات", "التكنولوجيا الكمومية"],
    difficulty: "Intermediate",
    estimatedMinutes: 25,
    dayIndex: 5,
    content: [
      {
        id: "bs-1",
        title: "The Thread So Far",
        title_ar: "الخيط حتى الآن",
        body: `Take a moment to see how far the ideas have come. In Lesson 2, you learned that entanglement is real — Aspect's experiment confirmed it. In Lesson 3, you learned that a qubit's state lives on the Bloch sphere, and that before measurement it can occupy a superposition of |0⟩ and |1⟩. In Lesson 4, you learned that quantum gates are rotations of that sphere, and that the CNOT gate — applied to a qubit already in superposition — creates entanglement.

This lesson is where those threads meet. You're going to see exactly how entanglement is built from two gates, understand what the resulting state actually means, and encounter the four Bell states — the simplest and most important entangled states in quantum computing.

Everything in the remaining lessons, from teleportation to cryptography to algorithms, is built on what you learn here.`,
        body_ar: `خذ لحظة لترى مدى تقدم الأفكار. في الدرس الثاني، تعلمت أن التشابك حقيقي — أكدته تجربة أسبيكت. في الدرس الثالث، تعلمت أن حالة الكيوبت تعيش على كرة بلوخ، وأنه قبل القياس يمكنه أن يحتل تراكباً من |0⟩ و|1⟩. في الدرس الرابع، تعلمت أن البوابات الكمومية دورانات لتلك الكرة، وأن بوابة CNOT — مُطبَّقة على كيوبت في تراكب بالفعل — تُنشئ التشابك.

هذا الدرس هو حيث تلتقي تلك الخيوط. ستتمكن من رؤية بالضبط كيف يُبنى التشابك من بوابتين، وفهم ما تعنيه الحالة الناتجة فعلاً، والتعرف على حالات بيل الأربع — أبسط الحالات المتشابكة وأهمها في الحوسبة الكمومية.`,
        visualHint: "none",
      },
      {
        id: "bs-2",
        title: "Building Entanglement: Two Gates",
        title_ar: "بناء التشابك: بوابتان",
        body: `Start with two qubits, both initialised to |0⟩. Neither has anything special about it — they're just two independent qubits sitting at the north pole of their respective Bloch spheres. Now apply two gates in sequence:

Step 1: Apply an H gate to the first qubit.
The first qubit moves from |0⟩ to an equal superposition — it's now simultaneously "0" and "1" with equal probability, sitting on the equator. The second qubit is still |0⟩, untouched.

Step 2: Apply a CNOT gate, with the first qubit as control and the second as target.
CNOT flips the target if the control is |1⟩. But the control qubit is in superposition — neither definitely |0⟩ nor definitely |1⟩. So the CNOT applies both conditionally at once: the part of the state where the first qubit is |0⟩ leaves the second qubit unchanged, and the part where the first qubit is |1⟩ flips the second qubit to |1⟩.

The result is a state that cannot be described by talking about the two qubits separately. The system is in a superposition of two joint possibilities: either both qubits are |0⟩, or both qubits are |1⟩. There is no mixture, no in-between — just those two outcomes, equally weighted.

This is a Bell state. And it is entangled.`,
        body_ar: `ابدأ بكيوبتين، كلاهما مُهيَّأ على |0⟩. لا يوجد في أيٍّ منهما شيء خاص — إنهما مجرد كيوبتين مستقلين يجلسان عند القطب الشمالي من كرتَي بلوخ الخاصتين بهما. الآن طبّق بوابتين بالتسلسل:

الخطوة الأولى: طبّق بوابة H على الكيوبت الأول.
ينتقل الكيوبت الأول من |0⟩ إلى تراكب متساوٍ — إنه الآن "0" و"1" في آنٍ واحد باحتمال متساوٍ، يجلس على خط الاستواء. الكيوبت الثاني لا يزال |0⟩، دون مساس.

الخطوة الثانية: طبّق بوابة CNOT، مع الكيوبت الأول كمتحكم والثاني كهدف.
CNOT تقلب الهدف إذا كان المتحكم |1⟩. لكن كيوبت المتحكم في تراكب — لا هو |0⟩ بشكل محدد ولا |1⟩. لذا تُطبّق CNOT كلا الشرطين في آنٍ واحد.

النتيجة حالة لا يمكن وصفها بالحديث عن الكيوبتين بشكل منفصل. النظام في تراكب من احتمالين مشتركين: إما كلا الكيوبتين |0⟩، أو كلاهما |1⟩. هذه حالة بيل. وهي متشابكة.`,
        visualHint: "circuit",
      },
      {
        id: "bs-3",
        title: "What Entanglement Means Here",
        title_ar: "ما يعنيه التشابك هنا",
        body: `Here is the precise statement of what the Bell state means:

Before measurement, neither qubit has a definite value. The first qubit is not secretly 0 or secretly 1 — it genuinely has no definite value. The same is true of the second. This is not ignorance. This is the quantum state of the system.

When you measure the first qubit, it collapses — randomly — to either 0 or 1, each with 50% probability. At that exact moment, the second qubit's value is determined: if the first gave 0, the second is 0; if the first gave 1, the second is 1. The correlation is perfect, every single time, regardless of how far apart the two qubits are.

And as Lesson 2 established — this correlation cannot be explained by the qubits having carried pre-agreed values from the start. Bell's theorem and Aspect's experiment ruled that out. The qubits are genuinely undecided until one is measured, and then both are decided simultaneously.

What the circuit makes concrete is something Lesson 2 described in the abstract: entanglement isn't a mysterious property that nature occasionally bestows on particles. It's something you can deliberately engineer with two gates. H creates superposition. CNOT links two qubits so their superpositions are correlated. The result is entanglement, produced on demand.`,
        body_ar: `إليك البيان الدقيق لما تعنيه حالة بيل:

قبل القياس، لا يمتلك أيٌّ من الكيوبتين قيمة محددة. الكيوبت الأول لا هو سراً 0 ولا سراً 1 — فعلاً لا يملك قيمة محددة. الأمر نفسه ينطبق على الثاني. هذا ليس جهلاً. هذه هي الحالة الكمومية للنظام.

عند قياس الكيوبت الأول، ينهار — بشكل عشوائي — إما إلى 0 أو 1، كل منهما باحتمال 50%. في تلك اللحظة بالضبط، تُحدَّد قيمة الكيوبت الثاني: إذا أعطى الأول 0، فالثاني 0؛ إذا أعطى الأول 1، فالثاني 1. الترابط مثالي، في كل مرة واحدة، بغض النظر عن مدى بُعد الكيوبتين.

ما تجعله الدائرة ملموساً هو ما وصفه الدرس الثاني بشكل مجرد: التشابك ليس خاصية غامضة تُسبغها الطبيعة أحياناً على الجسيمات. إنه شيء يمكنك هندسته عمداً ببوابتين.`,
        visualHint: "circuit",
      },
      {
        id: "bs-4",
        title: "The Four Bell States",
        title_ar: "حالات بيل الأربع",
        body: `The H + CNOT circuit produces one specific Bell state. By choosing different starting conditions — applying X gates to one or both qubits before H and CNOT — you can produce four distinct Bell states. These four are the maximally entangled two-qubit states: no two-qubit state can be more entangled than these.

Φ+ (Phi-plus): The state produced by H + CNOT starting from |00⟩. Measuring always gives matching results: both 0, or both 1, with equal probability. This is the Bell state you built in the circuit above.

Φ− (Phi-minus): Measuring still gives matching results — both 0 or both 1 — but with a different phase from Φ+. The measurement statistics look identical, but the states behave differently under further gate operations. This is a concrete example of why phase matters.

Ψ+ (Psi-plus): The correlation is flipped — measuring always gives opposite results. If the first qubit is 0, the second is 1; if the first is 1, the second is 0. Perfect anti-correlation, every time.

Ψ− (Psi-minus): Also perfectly anti-correlated, but with a different phase from Ψ+.

All four Bell states can be produced in the Circuit Lab by modifying the starting qubits. Try applying X to the second qubit before the H + CNOT sequence and watch which Bell state you arrive at.`,
        body_ar: `دائرة H + CNOT تُنتج حالة بيل محددة واحدة. باختيار ظروف بداية مختلفة — تطبيق بوابات X على أحد الكيوبتين أو كليهما قبل H وCNOT — يمكنك إنتاج أربع حالات بيل مميزة. هذه الأربع هي الحالات المتشابكة بالكامل ثنائية الكيوبت: لا توجد حالة كيوبتين أكثر تشابكاً من هذه.

Φ+ (فاي-زائد): الحالة المنتجة بـ H + CNOT بدءاً من |00⟩. القياس دائماً يُعطي نتائج متطابقة: كلاهما 0، أو كلاهما 1، باحتمال متساوٍ.

Φ− (فاي-ناقص): القياس لا يزال يُعطي نتائج متطابقة — كلاهما 0 أو كلاهما 1 — لكن بطور مختلف عن Φ+.

Ψ+ (سي-زائد): الترابط معكوس — القياس دائماً يُعطي نتائج متعاكسة. إذا كان الكيوبت الأول 0، فالثاني 1.

Ψ− (سي-ناقص): أيضاً مترابط تماماً بشكل معاكس، لكن بطور مختلف عن Ψ+.`,
        visualHint: "circuit",
      },
      {
        id: "bs-5",
        title: "Why Bell States Are Everywhere in Quantum Technology",
        title_ar: "لماذا حالات بيل في كل مكان في التكنولوجيا الكمومية",
        body: `Bell states appear throughout quantum computing and quantum communication not because they're the most complex entangled states — they're actually the simplest — but because their properties are clean, well-understood, and extraordinarily useful.

In quantum teleportation (Lesson 6), a Bell state is the shared resource between sender and receiver. The entanglement allows the quantum state of a third qubit to be transmitted using only classical information.

In quantum cryptography (Lesson 7), Bell states are used in protocols where the correlations between two parties' measurements allow them to generate a shared secret key — and any eavesdropper who disturbs the entanglement is immediately detectable.

In quantum error correction — the engineering challenge of keeping qubits from degrading — Bell states and their multi-qubit generalisations are used to encode logical qubits redundantly, so physical errors can be detected and corrected without ever directly measuring the qubit.

And in quantum computing more broadly, entanglement — created qubit pair by qubit pair using exactly the H + CNOT circuit you've now learned — is the resource that gives quantum computers their advantage. Without entanglement, a quantum computer is just a slow classical computer.`,
        body_ar: `تظهر حالات بيل في جميع أنحاء الحوسبة الكمومية والاتصالات الكمومية ليس لأنها الحالات المتشابكة الأكثر تعقيداً — بل هي في الواقع الأبسط — ولكن لأن خصائصها نظيفة ومفهومة جيداً وذات فائدة استثنائية.

في الإرسال الكمومي (الدرس 6)، حالة بيل هي المورد المشترك بين المرسل والمستقبل.

في التشفير الكمومي (الدرس 7)، تُستخدم حالات بيل في بروتوكولات حيث تتيح الترابطات بين قياسات طرفين توليد مفتاح سري مشترك.

في تصحيح الأخطاء الكمومية، تُستخدم حالات بيل وتعمياتها متعددة الكيوبتات لترميز الكيوبتات المنطقية بشكل مكرر.

وفي الحوسبة الكمومية بشكل أوسع، التشابك — المنشأ زوجاً زوجاً باستخدام بالضبط دائرة H + CNOT التي تعلمتها للتو — هو المورد الذي يمنح الحواسيب الكمومية ميزتها.`,
        visualHint: "none",
      },
    ],
    faqs: [
      {
        question: "Is the Bell state the only entangled state?",
        question_ar: "هل حالة بيل هي الحالة المتشابكة الوحيدة؟",
        answer: "No — Bell states are the simplest and most entangled two-qubit states, but entanglement is a general phenomenon. Three or more qubits can be entangled in many different ways (GHZ states, W states, cluster states). For two qubits, Bell states are special because they are maximally entangled — no two-qubit state can have stronger correlations.",
        answer_ar: "لا — حالات بيل هي الأبسط والأكثر تشابكاً لكيوبتين، لكن التشابك ظاهرة عامة. يمكن لثلاثة كيوبتات أو أكثر أن تكون متشابكة بطرق مختلفة كثيرة (حالات GHZ، حالات W، حالات الكتلة). لكيوبتين، حالات بيل مميزة لأنها متشابكة بالكامل — لا توجد حالة كيوبتين ترابطاتها أقوى.",
      },
      {
        question: "How is quantum entanglement different from classical correlation?",
        question_ar: "كيف يختلف التشابك الكمومي عن الترابط الكلاسيكي؟",
        answer: "Classical correlations exist before measurement — like two gloves from a pair, one is always left and one is always right, we just don't know which until we look. Quantum entanglement is different: neither qubit has a definite value before measurement. The correlations are stronger than any pre-existing arrangement could produce — proven by violations of Bell inequalities. The entangled qubits' values are created at the moment of measurement, not revealed.",
        answer_ar: "الترابطات الكلاسيكية موجودة قبل القياس — كقفازين من زوج، أحدهما دائماً أيسر والآخر دائماً أيمن، نحن فقط لا نعرف أيهما حتى نرى. التشابك الكمومي مختلف: لا يمتلك أيٌّ من الكيوبتين قيمة محددة قبل القياس. الترابطات أقوى مما يمكن لأي ترتيب موجود مسبقاً إنتاجه.",
      },
      {
        question: "Can I create entanglement without the CNOT gate?",
        question_ar: "هل يمكنني إنشاء التشابك بدون بوابة CNOT؟",
        answer: "Yes — any two-qubit gate that creates correlations between qubits can produce entanglement. CZ (controlled-Z) is another common choice and creates the same Bell states as H + CNOT (with a minor phase difference). In physical hardware, different gate implementations are more natural on different qubit types — superconducting qubits often use CZ, trapped ions often use a different gate called Mølmer-Sørensen. The result — entanglement — is the same.",
        answer_ar: "نعم — أي بوابة ثنائية الكيوبت تُنشئ ترابطات بين الكيوبتات يمكنها إنتاج التشابك. CZ (Z متحكم) خيار شائع آخر وتُنشئ نفس حالات بيل مثل H + CNOT (مع اختلاف طور طفيف). في الأجهزة الفيزيائية، تطبيقات البوابات المختلفة أكثر طبيعية على أنواع مختلفة من الكيوبتات.",
      },
    ],
    quiz: [
      {
        question: "What two gates, applied in sequence, create a Bell state from |00⟩?",
        question_ar: "ما البوابتان اللتان، مُطبَّقتان بالتسلسل، تُنشئان حالة بيل من |00⟩؟",
        options: ["X then Z", "H on qubit 0, then CNOT", "Z then SWAP", "Two H gates"],
        options_ar: ["X ثم Z", "H على الكيوبت 0، ثم CNOT", "Z ثم SWAP", "بوابتا H"],
        correctIndex: 1,
        explanation: "H puts the first qubit into equal superposition. CNOT then correlates the two qubits, creating entanglement. The resulting state (|00⟩ + |11⟩)/√2 is the Φ+ Bell state.",
        explanation_ar: "H تضع الكيوبت الأول في تراكب متساوٍ. CNOT ثم تربط الكيوبتين، مُنشئةً التشابك. الحالة الناتجة (|00⟩ + |11⟩)/√2 هي حالة بيل Φ+.",
      },
      {
        question: "In a Bell state, what happens when you measure the first qubit and get 0?",
        question_ar: "في حالة بيل، ماذا يحدث عند قياس الكيوبت الأول والحصول على 0؟",
        options: ["The second qubit stays in superposition", "The second qubit is guaranteed to also be 0", "The second qubit is guaranteed to be 1", "The result of the second qubit is random"],
        options_ar: ["يبقى الكيوبت الثاني في التراكب", "الكيوبت الثاني مضمون أن يكون أيضاً 0", "الكيوبت الثاني مضمون أن يكون 1", "نتيجة الكيوبت الثاني عشوائية"],
        correctIndex: 1,
        explanation: "In the Φ+ Bell state, the two qubits always give matching results. Measuring the first as 0 instantly determines the second is also 0, regardless of distance. This is the perfect correlation of entanglement.",
        explanation_ar: "في حالة بيل Φ+، يُعطي الكيوبتان دائماً نتائج متطابقة. قياس الأول كـ0 يُحدد فوراً أن الثاني أيضاً 0، بغض النظر عن المسافة. هذا هو الترابط المثالي للتشابك.",
      },
      {
        question: "What distinguishes Φ+ from Φ− if both give matching measurement outcomes?",
        question_ar: "ما الذي يُميّز Φ+ عن Φ− إذا كان كلاهما يُعطي نتائج قياس متطابقة؟",
        options: ["They are identical states", "Their phase is different, which affects how they respond to further gate operations", "Φ− gives anti-correlated results", "Φ+ is more entangled than Φ−"],
        options_ar: ["هما حالتان متطابقتان", "طورهما مختلف، مما يؤثر على كيفية استجابتهما لعمليات البوابة اللاحقة", "Φ− يُعطي نتائج معاكسة الترابط", "Φ+ أكثر تشابكاً من Φ−"],
        correctIndex: 1,
        explanation: "Φ+ and Φ− have identical measurement statistics — both always give matching results. But they have different phases, meaning they behave differently when additional gates are applied. This illustrates why phase is important even when it doesn't appear in measurement probabilities.",
        explanation_ar: "Φ+ وΦ− لهما إحصاءات قياس متطابقة — كلاهما يُعطي دائماً نتائج متطابقة. لكن لهما طوران مختلفان، مما يعني أنهما يتصرفان بشكل مختلف عند تطبيق بوابات إضافية. هذا يوضح لماذا يهم الطور حتى عندما لا يظهر في احتمالات القياس.",
      },
    ],
  },
  {
    id: "quantum-teleportation",
    title: "Quantum Teleportation",
    title_ar: "الإرسال الكمومي",
    description: "Transmitting a quantum state without moving it — and what makes this genuinely strange.",
    description_ar: "نقل حالة كمومية دون تحريكها — وما الذي يجعل هذا غريباً حقاً.",
    topics: ["Bell Pairs", "The Protocol", "No-Cloning Theorem", "Quantum Networks"],
    topics_ar: ["أزواج بيل", "البروتوكول", "مبرهنة عدم الاستنساخ", "الشبكات الكمومية"],
    difficulty: "Intermediate",
    estimatedMinutes: 30,
    dayIndex: 6,
    content: [
      {
        id: "tele-1",
        title: "First, What It Isn't",
        title_ar: "أولاً، ما ليس عليه",
        body: `"Teleportation" is one of the most misunderstood words in quantum computing. It conjures science fiction: matter beamed across space, people dissolved in one place and rebuilt in another. Quantum teleportation is something genuinely stranger and more subtle than that — and in some ways more impressive.

No matter moves. No particles travel from sender to receiver. What gets transmitted is the quantum state of a qubit — the complete description of its superposition, its position on the Bloch sphere — transferred from one location to another perfectly, without the qubit itself making the journey.

And here is the part that should seem impossible: the transfer is achieved using only ordinary classical communication — a phone call, an email, any normal channel — plus a Bell state shared between sender and receiver in advance. No quantum channel is needed at the moment of transmission. The entanglement does the work.`,
        body_ar: `"الإرسال" أحد أكثر الكلمات سوء فهم في الحوسبة الكمومية. يستدعي الخيال العلمي: مادة تُنقل عبر الفضاء، أشخاص يذوبون في مكان ويُعاد بناؤهم في آخر. الإرسال الكمومي شيء أغرب وأكثر دقة من ذلك — وبعض الأوجه أكثر إثارة للإعجاب.

لا تتحرك أي مادة. لا تنتقل أي جسيمات من المرسل إلى المستقبل. ما يُنقل هو الحالة الكمومية للكيوبت — الوصف الكامل لتراكبه، موضعه على كرة بلوخ — مُنقَّلة من موضع إلى آخر بشكل مثالي، دون أن يقطع الكيوبت نفسه الرحلة.

وهنا الجزء الذي يبدو مستحيلاً: يتحقق النقل باستخدام اتصالات كلاسيكية عادية فقط — مكالمة هاتفية، بريد إلكتروني، أي قناة عادية — بالإضافة إلى حالة بيل مشتركة بين المرسل والمستقبل مسبقاً. لا تُحتاج قناة كمومية في لحظة الإرسال. التشابك يقوم بالعمل.`,
        visualHint: "none",
      },
      {
        id: "tele-2",
        title: "The Setup",
        title_ar: "الإعداد",
        body: `Quantum teleportation involves three qubits and two people, traditionally called Alice and Bob.

• Alice has a qubit in some unknown quantum state — call it the message qubit. She wants to transmit this state to Bob. She doesn't know what state it's in (if she measured it to find out, she'd collapse it and destroy the information).

• Bob is somewhere else — across the lab, across the city, across the world.

• A Bell pair has been prepared in advance and shared: Alice holds one qubit of the pair, Bob holds the other. These two qubits are entangled with each other.

So Alice has two qubits: the message qubit (unknown state) and her half of the Bell pair. Bob has one qubit: his half of the Bell pair. The entanglement between Alice's Bell qubit and Bob's Bell qubit is the resource that makes everything possible.`,
        body_ar: `يشمل الإرسال الكمومي ثلاثة كيوبتات وشخصين، يُسميان تقليدياً أليس وبوب.

• تمتلك أليس كيوبتاً في حالة كمومية مجهولة — نسميه كيوبت الرسالة. تريد نقل هذه الحالة إلى بوب. لا تعرف في أي حالة هو (لو قاسته لتعرف، كانت ستُنهاره وتدمر المعلومات).

• بوب في مكان آخر — عبر المختبر، عبر المدينة، عبر العالم.

• تم تحضير زوج بيل مسبقاً ومشاركته: تمتلك أليس كيوبتاً من الزوج، وبوب يمتلك الآخر. هذان الكيوبتان متشابكان مع بعضهما.

إذن لدى أليس كيوبتان: كيوبت الرسالة (حالة مجهولة) ونصفها من زوج بيل. لدى بوب كيوبت واحد: نصفه من زوج بيل.`,
        visualHint: "none",
      },
      {
        id: "tele-3",
        title: "The Protocol: Step by Step",
        title_ar: "البروتوكول: خطوة بخطوة",
        body: `The teleportation protocol is three steps. Each one is straightforward. The combined effect is remarkable.

Step 1: Alice entangles the message qubit with her Bell qubit.
Alice applies a CNOT gate to her two qubits — the message qubit as control, her Bell qubit as target. This entangles the message qubit with her half of the Bell pair, which is already entangled with Bob's qubit. All three qubits are now linked in a single three-way entangled state.

Step 2: Alice applies an H gate to the message qubit, then measures both of her qubits.
The H gate rotates the message qubit, and then Alice measures both of her qubits. Each measurement gives one classical bit — 0 or 1 — so Alice ends up with two classical bits. The measurement collapses her qubits. The message qubit no longer exists in its original state anywhere — it's been destroyed in Alice's hands. But depending on Alice's two measurement results, Bob's qubit is now in one of four possible states — each a specific transformation of the original message state.

Step 3: Alice sends her two classical bits to Bob. Bob applies the right correction gate.
• If Alice measured 00: Bob does nothing.
• If Alice measured 01: Bob applies an X gate.
• If Alice measured 10: Bob applies a Z gate.
• If Alice measured 11: Bob applies both Z and X.

After the correction, Bob's qubit is in exactly the state the message qubit started in — perfectly reproduced. The quantum state has been teleported.`,
        body_ar: `بروتوكول الإرسال ثلاث خطوات. كل منها مباشرة. التأثير المجمع رائع.

الخطوة 1: تُشابك أليس كيوبت الرسالة مع كيوبت بيل الخاص بها.
تُطبّق أليس بوابة CNOT على كيوبتيها — كيوبت الرسالة كمتحكم، وكيوبت بيل الخاص بها كهدف. هذا يُشابك كيوبت الرسالة مع نصفها من زوج بيل، المتشابك بالفعل مع كيوبت بوب. جميع الكيوبتات الثلاث مرتبطة الآن في حالة متشابكة ثلاثية الاتجاه.

الخطوة 2: تُطبّق أليس بوابة H على كيوبت الرسالة، ثم تقيس كلا كيوبتيها.
يُدير بوابة H كيوبت الرسالة، ثم تقيس أليس كلا كيوبتيها. كل قياس يُعطي بتاً كلاسيكياً — 0 أو 1 — فتنتهي أليس بإجمالي بتين كلاسيكيين. يُنهار قياسها كيوبتيها.

الخطوة 3: ترسل أليس بتيها الكلاسيكيين إلى بوب. يُطبّق بوب بوابة التصحيح الصحيحة.
• إذا قاست أليس 00: لا يفعل بوب شيئاً.
• إذا قاست أليس 01: يُطبّق بوب بوابة X.
• إذا قاست أليس 10: يُطبّق بوب بوابة Z.
• إذا قاست أليس 11: يُطبّق بوب كلاً من Z وX.

بعد التصحيح، كيوبت بوب في الحالة التي بدأ فيها كيوبت الرسالة — مُعادة بشكل مثالي.`,
        visualHint: "circuit",
      },
      {
        id: "tele-4",
        title: "Why This Is So Strange — The No-Cloning Theorem",
        title_ar: "لماذا هذا غريب جداً — مبرهنة عدم الاستنساخ",
        body: `Pause on what just happened. Alice had a qubit in an unknown quantum state. She couldn't copy it — there is a theorem in quantum mechanics, called the no-cloning theorem, that proves it is physically impossible to make a perfect copy of an unknown quantum state. She couldn't measure it to find out what it was — measurement collapses and destroys the superposition. And yet the state arrived at Bob's location, intact.

Notice also that the original was destroyed. After Alice's measurement, her message qubit collapsed. The state exists now only at Bob's end. This is consistent with the no-cloning theorem — the state wasn't copied, it was moved.

No quantum information travelled through the classical channel. Alice's two classical bits tell Bob which correction to apply, but they carry no information about what the original state actually was — Alice herself doesn't know. The quantum information was transferred by the entanglement, established before the protocol began. The classical bits just complete the picture.

And this does not violate faster-than-light communication. Bob's qubit changes the moment Alice measures — but Bob can't extract the message state without Alice's classical bits, which travel at normal speeds. The entanglement alone isn't enough. Both pieces are required.`,
        body_ar: `توقف لحظة عما حدث للتو. كانت لدى أليس كيوبت في حالة كمومية مجهولة. لم تستطع نسخه — توجد مبرهنة في ميكانيكا الكم، تسمى مبرهنة عدم الاستنساخ، تثبت أنه مستحيل فيزيائياً عمل نسخة مثالية من حالة كمومية مجهولة. لم تستطع قياسه لمعرفة ما هو عليه — القياس يُنهار ويدمر التراكب. ومع ذلك وصلت الحالة إلى موضع بوب، سليمة.

لاحظ أيضاً أن الأصل دُمِّر. بعد قياس أليس، انهار كيوبت رسالتها. الحالة موجودة الآن فقط في طرف بوب. هذا متسق مع مبرهنة عدم الاستنساخ — الحالة لم تُنسَّخ، بل نُقلت.

لم تنتقل أي معلومات كمومية عبر القناة الكلاسيكية. البتان الكلاسيكيتان لأليس تُخبران بوباً بالتصحيح الذي يُطبّقه، لكنهما لا تحملان أي معلومات عن الحالة الأصلية — أليس نفسها لا تعرف. نُقلت المعلومات الكمومية بالتشابك.`,
        visualHint: "none",
      },
      {
        id: "tele-5",
        title: "What Teleportation Is Actually Used For",
        title_ar: "ما الذي يُستخدم له الإرسال الكمومي فعلاً",
        body: `Quantum teleportation isn't primarily about sending messages — classical channels do that fine. Its real importance is in quantum networking and quantum computing.

In quantum networks, the goal is to connect quantum computers and quantum devices over long distances. Qubits can't be sent directly through optical fibres the way classical bits can — they decohere, losing their quantum state to environmental noise. Teleportation offers an alternative: distribute Bell pairs in advance (a more tractable engineering problem), then use the classical channel to complete the transfer. Quantum repeaters — devices that extend the range of quantum networks — use teleportation as their core operation.

In quantum computing, teleportation is used internally to move qubit states between parts of a processor without requiring every qubit to be physically adjacent. Some architectures use a technique called gate teleportation to perform certain operations more efficiently than applying gates directly.

Teleportation has been experimentally demonstrated many times — with photons, with trapped ions, with superconducting qubits, across distances of hundreds of kilometres via satellite. It is not a theoretical curiosity. It is a tested, reproducible phenomenon, and it is the backbone of the quantum internet being developed right now.`,
        body_ar: `الإرسال الكمومي ليس أساساً لإرسال الرسائل — القنوات الكلاسيكية تفعل ذلك بشكل جيد. أهميته الحقيقية في الشبكات الكمومية والحوسبة الكمومية.

في الشبكات الكمومية، الهدف هو ربط الحواسيب الكمومية والأجهزة الكمومية عبر مسافات طويلة. لا يمكن إرسال الكيوبتات مباشرةً عبر الألياف الضوئية كما يمكن للبتات الكلاسيكية — تتفكك، تفقد حالتها الكمومية للضوضاء البيئية. يقدم الإرسال بديلاً: توزيع أزواج بيل مسبقاً، ثم استخدام القناة الكلاسيكية لإكمال النقل.

ثبت تجريبياً الإرسال الكمومي مرات عديدة — مع فوتونات، مع أيونات محصورة، مع كيوبتات فائقة التوصيل، عبر مسافات مئات الكيلومترات عبر القمر الصناعي. إنه ليس فضولاً نظرياً. إنه ظاهرة مُختبَرة وقابلة للإعادة.`,
        visualHint: "none",
      },
    ],
    faqs: [
      {
        question: "Is quantum teleportation faster than light?",
        question_ar: "هل الإرسال الكمومي أسرع من الضوء؟",
        answer: "No. Even though Bob's qubit changes the moment Alice measures, Bob can't use it without receiving Alice's two classical bits over a normal channel. Without knowing which correction to apply, his qubit is useless — it's in one of four states but he has no way to tell which. The classical communication is the bottleneck, and classical information can't travel faster than light.",
        answer_ar: "لا. رغم أن كيوبت بوب يتغير في اللحظة التي تقيس فيها أليس، لا يستطيع بوب استخدامه دون تلقي بتَي أليس الكلاسيكيين عبر قناة عادية. بدون معرفة التصحيح الذي يُطبّقه، كيوبته عديم الفائدة — إنه في إحدى أربع حالات لكن ليس لديه طريقة لمعرفة أيها. الاتصال الكلاسيكي هو عنق الزجاجة.",
      },
      {
        question: "What is the no-cloning theorem and why does it matter?",
        question_ar: "ما مبرهنة عدم الاستنساخ ولماذا تهم؟",
        answer: "The no-cloning theorem states that it is physically impossible to create a perfect copy of an arbitrary unknown quantum state. This follows from the linearity of quantum mechanics. It matters for two reasons: (1) It means quantum information can be moved but not copied — which is what teleportation does. (2) It makes quantum cryptography naturally secure: an eavesdropper can't copy a qubit and pass the original on undetected. Any interception disturbs the state.",
        answer_ar: "تنص مبرهنة عدم الاستنساخ على أنه مستحيل فيزيائياً إنشاء نسخة مثالية من حالة كمومية مجهولة عشوائية. هذا يتبع من خطية ميكانيكا الكم. تهم لسببين: (1) تعني أن المعلومات الكمومية يمكن نقلها لكن لا نسخها — وهو ما يفعله الإرسال. (2) تجعل التشفير الكمومي آمناً بطبيعته: لا يستطيع المتنصت نسخ كيوبت وتمرير الأصل دون اكتشافه.",
      },
      {
        question: "Has quantum teleportation been demonstrated in the real world?",
        question_ar: "هل ثُبِّت الإرسال الكمومي في العالم الحقيقي؟",
        answer: "Yes, many times. Teleportation has been demonstrated with photons over optical fibre and free space, with trapped ions, and with superconducting qubits in circuit architectures. In 2017, Chinese researchers used the Micius satellite to teleport photon states between ground stations over 1,400 km. These are not simulations — the quantum state transfer is physically happening and has been verified experimentally.",
        answer_ar: "نعم، مرات عديدة. ثُبِّت الإرسال مع الفوتونات عبر الألياف الضوئية والفضاء الحر، ومع الأيونات المحصورة، ومع الكيوبتات فائقة التوصيل. في عام 2017، استخدم باحثون صينيون قمر Micius الصناعي لإرسال حالات الفوتون بين محطات أرضية على مسافة 1,400 كم. هذه ليست محاكاة — نقل الحالة الكمومية يحدث فيزيائياً.",
      },
    ],
    quiz: [
      {
        question: "What shared resource makes quantum teleportation possible?",
        question_ar: "ما المورد المشترك الذي يجعل الإرسال الكمومي ممكناً؟",
        options: ["A quantum communication channel", "A shared Bell pair (entangled qubit pair) established in advance", "A faster-than-light connection", "Shared classical memory"],
        options_ar: ["قناة اتصال كمومية", "زوج بيل مشترك (زوج كيوبتات متشابك) مُنشَأ مسبقاً", "اتصال أسرع من الضوء", "ذاكرة كلاسيكية مشتركة"],
        correctIndex: 1,
        explanation: "Quantum teleportation requires a Bell pair shared between sender and receiver before the protocol begins. The entanglement in this pair is the resource that allows the quantum state to be transferred. No quantum channel is needed at the moment of actual transmission.",
        explanation_ar: "يتطلب الإرسال الكمومي زوج بيل مشترك بين المرسل والمستقبل قبل بدء البروتوكول. التشابك في هذا الزوج هو المورد الذي يتيح نقل الحالة الكمومية. لا تُحتاج قناة كمومية في لحظة الإرسال الفعلي.",
      },
      {
        question: "After Alice's measurement in the teleportation protocol, where does the original quantum state exist?",
        question_ar: "بعد قياس أليس في بروتوكول الإرسال، أين توجد الحالة الكمومية الأصلية؟",
        options: ["It still exists in Alice's qubit", "It exists in both Alice's and Bob's qubits simultaneously", "It has been destroyed at Alice's end and now exists only at Bob's end", "It no longer exists anywhere"],
        options_ar: ["لا تزال موجودة في كيوبت أليس", "موجودة في كيوبتَي أليس وبوب في آنٍ واحد", "دُمِّرت في طرف أليس وتوجد الآن فقط في طرف بوب", "لم تعد موجودة في أي مكان"],
        correctIndex: 2,
        explanation: "Measurement collapses Alice's message qubit — the original state is destroyed at her end. After Bob applies his correction gate, the state exists only at Bob's location. This is consistent with the no-cloning theorem: the state was moved, not copied.",
        explanation_ar: "القياس يُنهار كيوبت رسالة أليس — تُدمَّر الحالة الأصلية في طرفها. بعد تطبيق بوب لبوابة التصحيح، توجد الحالة فقط في موضع بوب. هذا متسق مع مبرهنة عدم الاستنساخ: الحالة نُقلت، ولم تُنسَّخ.",
      },
      {
        question: "What do Alice's two classical bits tell Bob?",
        question_ar: "ماذا تُخبر بتا أليس الكلاسيكيان بوباً؟",
        options: ["The exact quantum state of the message qubit", "Which correction gate to apply to his qubit", "The measurement result of his qubit", "Nothing — they are just confirmation signals"],
        options_ar: ["الحالة الكمومية الدقيقة لكيوبت الرسالة", "بوابة التصحيح التي يُطبّقها على كيوبته", "نتيجة قياس كيوبته", "لا شيء — هي مجرد إشارات تأكيد"],
        correctIndex: 1,
        explanation: "Alice's two bits encode which of four possible corrections Bob needs to apply (nothing, X, Z, or Z+X). They don't reveal what the original state was — Alice herself doesn't know. The quantum information travels through the entanglement; the classical bits just complete the decoding step.",
        explanation_ar: "بتا أليس تُشفّران أيَّ الأربعة تصحيحات محتملة يحتاج بوب تطبيقها (لا شيء، X، Z، أو Z+X). لا تكشفان عن الحالة الأصلية — أليس نفسها لا تعرف. تنتقل المعلومات الكمومية عبر التشابك؛ البتان الكلاسيكيتان تُكملان فقط خطوة الفك.",
      },
    ],
  },
  {
    id: "bb84-cryptography",
    title: "BB84 and Quantum Cryptography",
    title_ar: "BB84 والتشفير الكمومي",
    description: "How the laws of physics enforce a secret — and why BB84 is a fundamentally stronger guarantee than classical cryptography.",
    description_ar: "كيف تُفرض أسرار فيزياء الكون — ولماذا BB84 ضمان أقوى جوهرياً من التشفير الكلاسيكي.",
    topics: ["Key Distribution", "BB84 Protocol", "Measurement Bases", "Eavesdropping Detection"],
    topics_ar: ["توزيع المفاتيح", "بروتوكول BB84", "أسس القياس", "كشف التنصت"],
    difficulty: "Intermediate",
    estimatedMinutes: 30,
    dayIndex: 7,
    content: [
      {
        id: "bb-1",
        title: "The Problem With Secrets",
        title_ar: "مشكلة الأسرار",
        body: `Keeping a message secret requires a key — some shared piece of information that allows the recipient to decode what the sender encrypted. The problem has always been the same: how do you share the key securely in the first place? If you could already communicate securely, you wouldn't need the key.

Classical cryptography solves this with mathematics. The most widely used system today — RSA, which secures most of the internet — relies on the fact that multiplying two enormous prime numbers together is easy, but working backwards from the product to find the original primes is computationally hard. So hard that even the fastest classical computers would take longer than the age of the universe to crack a well-chosen key.

The word "hard" is doing a lot of work there. RSA is not proven to be unbreakable — it's just that no one has found an efficient way to break it on a classical computer. As you'll see in Lesson 8, a sufficiently large quantum computer running Shor's algorithm could factor those primes efficiently, rendering RSA obsolete.

BB84 takes a completely different approach. Rather than relying on a mathematical problem that might one day be solved, it relies on the laws of physics — specifically, on measurement collapse and the no-cloning theorem. Its security isn't computational. It's fundamental.`,
        body_ar: `الحفاظ على سرية رسالة يتطلب مفتاحاً — قطعة مشتركة من المعلومات تتيح للمستلم فك تشفير ما أرسله المرسل. المشكلة كانت دائماً نفسها: كيف تشارك المفتاح بشكل آمن في المقام الأول؟

يحل التشفير الكلاسيكي هذا بالرياضيات. النظام الأكثر استخداماً اليوم — RSA، الذي يؤمّن معظم الإنترنت — يعتمد على حقيقة أن ضرب عددين أوليين ضخمين معاً سهل، لكن العمل بشكل عكسي من الناتج لإيجاد الأعداد الأولية الأصلية صعب حسابياً.

كلمة "صعب" تعمل كثيراً هناك. RSA لم يُثبَت أنه لا يمكن كسره — ببساطة لم يجد أحد طريقة فعّالة لكسره على حاسوب كلاسيكي. كما ستتعلم في الدرس 8، حاسوب كمومي كبير بما يكفي يعمل بخوارزمية شور يمكنه تحليل تلك الأعداد الأولية بكفاءة.

BB84 يتخذ نهجاً مختلفاً تماماً. بدلاً من الاعتماد على مسألة رياضية قد تُحَل يوماً ما، يعتمد على قوانين الفيزياء — تحديداً، انهيار القياس ومبرهنة عدم الاستنساخ.`,
        visualHint: "none",
      },
      {
        id: "bb-2",
        title: "What BB84 Actually Does",
        title_ar: "ما الذي يفعله BB84 فعلاً",
        body: `BB84 is a quantum key distribution (QKD) protocol. It doesn't encrypt a message directly. What it does is allow two parties — Alice and Bob — to generate a shared random secret key over a public channel, with a mathematical guarantee that any eavesdropping will be detected.

Once Alice and Bob have the key, they can use it to encrypt messages with perfectly provable security using a classical technique called a one-time pad. A key used exactly once, the same length as the message, is mathematically unbreakable. The quantum part isn't encrypting the message — it's safely establishing the key that will.

BB84 was invented in 1984 by Charles Bennett and Gilles Brassard — the "BB" and "84" in the name. It was the first quantum cryptography protocol ever devised, and it remains the most widely implemented in real quantum networks today.`,
        body_ar: `BB84 هو بروتوكول توزيع المفاتيح الكمومية (QKD). لا يُشفّر رسالة مباشرةً. ما يفعله هو السماح لطرفين — أليس وبوب — بتوليد مفتاح سري عشوائي مشترك عبر قناة عامة، مع ضمان رياضي بأن أي تنصت سيُكتشف.

بمجرد أن يمتلك أليس وبوب المفتاح، يمكنهما استخدامه لتشفير الرسائل بأمان مثبت بشكل مثالي باستخدام تقنية كلاسيكية تسمى اللوح لمرة واحدة. مفتاح يُستخدم مرة واحدة بالضبط، بنفس طول الرسالة، لا يمكن كسره رياضياً.

اخترع BB84 عام 1984 تشارلز بينيت وجيل براسار — "BB" و"84" في الاسم. كان أول بروتوكول تشفير كمومي على الإطلاق، ولا يزال الأكثر تطبيقاً في شبكات كمومية حقيقية اليوم.`,
        visualHint: "none",
      },
      {
        id: "bb-3",
        title: "The Key Ingredient: Two Bases",
        title_ar: "المكوّن الرئيسي: أساسان",
        body: `To understand BB84, you need one new concept: a measurement basis. When you measure a qubit, you're always measuring in some basis — a choice of which axis of the Bloch sphere you're collapsing the qubit onto.

BB84 uses two bases:

The rectilinear basis (Z basis): measuring collapses the qubit to |0⟩ or |1⟩ — the north or south pole. A qubit prepared as |0⟩ or |1⟩ will always give the correct result when measured in this basis.

The diagonal basis (X basis): measuring collapses the qubit to the equatorial states |+⟩ and |−⟩, which are the two outputs of the H gate. A qubit prepared in this basis will always give the correct result when measured in this basis.

Here is the critical property: if you prepare a qubit in one basis and measure it in the other, you get a completely random result — 50/50, no information recovered. Preparing in the rectilinear basis and measuring in the diagonal basis gives pure noise.

This is not a flaw. It is the security mechanism.`,
        body_ar: `لفهم BB84، تحتاج مفهوماً جديداً واحداً: أساس القياس. عند قياس كيوبت، أنت دائماً تقيس في أساس ما — اختيار أي محور من كرة بلوخ تُنهار الكيوبت عليه.

BB84 يستخدم أساسين:

الأساس المستقيمي (أساس Z): القياس يُنهار الكيوبت إلى |0⟩ أو |1⟩ — القطب الشمالي أو الجنوبي.

الأساس القطري (أساس X): القياس يُنهار الكيوبت إلى الحالتين الاستوائيتين |+⟩ و|−⟩، وهما مخرجا بوابة H.

إليك الخاصية الحاسمة: إذا حضّرت كيوبتاً في أساس وقِسته في الأساس الآخر، تحصل على نتيجة عشوائية تماماً — 50/50، لا معلومات تُستعاد. هذا ليس عيباً. إنه آلية الأمان.`,
        visualHint: "none",
      },
      {
        id: "bb-4",
        title: "The Protocol: Step by Step",
        title_ar: "البروتوكول: خطوة بخطوة",
        body: `Step 1: Alice sends qubits
Alice wants to send a random string of bits to Bob. For each bit, she randomly chooses one of the two bases, then encodes her bit as a qubit in that basis:
• Bit 0 in the rectilinear basis → send |0⟩
• Bit 1 in the rectilinear basis → send |1⟩
• Bit 0 in the diagonal basis → send |+⟩
• Bit 1 in the diagonal basis → send |−⟩
She keeps a record of which basis she used, but tells Bob nothing yet.

Step 2: Bob measures
For each qubit received, Bob randomly chooses a basis and measures. About half the time, Bob will choose the same basis as Alice — giving the correct result. The other half, he chose wrong, and his result is random.

Step 3: Basis reconciliation
Alice and Bob talk publicly. Alice announces which basis she used for each qubit. Bob announces which basis he used. They keep only results where their bases matched — discarding roughly half the bits. The remaining bits form the sifted key. Alice only announces her basis choices — not her bit values, so an eavesdropper learns nothing useful.

Step 4: Eavesdropper check
Before using the key, Alice and Bob sacrifice a random sample — perhaps 10-20% — and compare publicly. If the key is clean, their values match perfectly. If an eavesdropper intercepted any qubits, errors appear. If the error rate is above a safe threshold, they abort and start again.`,
        body_ar: `الخطوة 1: ترسل أليس كيوبتات
تريد أليس إرسال سلسلة عشوائية من البتات إلى بوب. لكل بت، تختار عشوائياً أحد الأساسين، ثم تُشفّر بتها ككيوبت في ذلك الأساس. تحتفظ بسجل الأساس الذي استخدمته، لكنها لا تُخبر بوباً بعد.

الخطوة 2: يقيس بوب
لكل كيوبت يصله، يختار بوب عشوائياً أساساً ويقيس. حوالي نصف الوقت، يختار بوب نفس الأساس مثل أليس — مُعطياً النتيجة الصحيحة. النصف الآخر، اختار خطأً، ونتيجته عشوائية.

الخطوة 3: مطابقة الأساس
يتحدث أليس وبوب علناً. تُعلن أليس أي أساس استخدمته لكل كيوبت. يُعلن بوب أي أساس استخدمه. يحتفظان فقط بالنتائج التي تطابق فيها أساساهما — متجاهلَين ما يقرب من نصف البتات. تُشكّل البتات المتبقية المفتاح المُصفَّى.

الخطوة 4: التحقق من التنصت
قبل استخدام المفتاح، يُضحي أليس وبوب بعينة عشوائية — ربما 10-20% — ويقارنان علناً. إذا كان المفتاح نظيفاً، تتطابق قيمهما بشكل مثالي. إذا اعترض متنصت أي كيوبتات، تظهر أخطاء.`,
        visualHint: "none",
      },
      {
        id: "bb-5",
        title: "Why Eavesdropping Always Leaves a Trace",
        title_ar: "لماذا يترك التنصت دائماً أثراً",
        body: `This is the heart of BB84, and it follows directly from Lessons 1 and 6.

An eavesdropper — traditionally called Eve — is trying to intercept Alice's qubits, learn the bits, and pass them on to Bob undetected.

To read a qubit, Eve must measure it. But she doesn't know which basis Alice used. So she guesses — and half the time she picks the wrong basis. When she measures in the wrong basis, she gets a random result, and she collapses the qubit into her basis. When she then forwards the qubit to Bob (or prepares a new one), it's now in Eve's basis, not Alice's.

When Bob measures in the same basis as Alice — which should give the right answer — he now has a 50% chance of getting the wrong result, because Eve's interception scrambled the state. Errors appear in the sifted key that wouldn't be there without eavesdropping.

Eve cannot avoid this. The no-cloning theorem means she cannot copy the qubit and measure the copy while passing the original on intact. She has to touch the original, and touching it — measuring it — disturbs it irreversibly.

This is what makes BB84 qualitatively different from classical cryptography. RSA's security depends on Eve not being smart enough or having enough computing power. BB84's security depends on Eve not being able to violate quantum mechanics. These are very different guarantees.`,
        body_ar: `هذا هو جوهر BB84، ويتبع مباشرةً من الدرسين 1 و6.

متنصت — يُسمى تقليدياً إيف — يحاول اعتراض كيوبتات أليس، تعلّم البتات، وتمريرها إلى بوب دون اكتشافه.

لقراءة كيوبت، يجب على إيف قياسه. لكنها لا تعرف أي أساس استخدمت أليس. لذا تخمّن — ونصف الوقت تختار الأساس الخاطئ. عندما تقيس في الأساس الخاطئ، تحصل على نتيجة عشوائية، وتُنهار الكيوبت في أساسها. عندما تُعيد الكيوبت إلى بوب، إنه الآن في أساس إيف، وليس أليس.

عندما يقيس بوب في نفس الأساس كأليس — الذي يجب أن يُعطي الإجابة الصحيحة — لديه الآن احتمال 50% للحصول على النتيجة الخاطئة، لأن اعتراض إيف شوّه الحالة. تظهر أخطاء في المفتاح المُصفَّى.

لا تستطيع إيف تجنب هذا. مبرهنة عدم الاستنساخ تعني أنها لا تستطيع نسخ الكيوبت وقياس النسخة بينما تُمرر الأصل سليماً. هذا ما يجعل BB84 مختلفاً نوعياً عن التشفير الكلاسيكي.`,
        visualHint: "none",
      },
    ],
    faqs: [
      {
        question: "Is BB84 being used in the real world today?",
        question_ar: "هل يُستخدم BB84 في العالم الحقيقي اليوم؟",
        answer: "Yes. Commercial QKD systems using BB84 or close variants have been deployed in banking networks in Switzerland, government communications in China, and financial infrastructure in several other countries. China's Micius satellite demonstrated QKD between ground stations over 1,200 km in 2017. The practical challenges are real — photons get lost in fibres, detectors are imperfect — but the core protocol is operational.",
        answer_ar: "نعم. نُشرت أنظمة QKD التجارية التي تستخدم BB84 أو متغيرات قريبة في شبكات مصرفية في سويسرا، واتصالات حكومية في الصين، وبنية تحتية مالية في عدة دول أخرى. أظهر قمر Micius الصيني QKD بين محطات أرضية على مسافة 1,200 كم عام 2017.",
      },
      {
        question: "What happens if the error rate is too high — does that always mean eavesdropping?",
        question_ar: "ماذا يحدث إذا كان معدل الخطأ مرتفعاً جداً — هل هذا يعني دائماً تنصتاً؟",
        answer: "Not necessarily. Errors can arise from imperfect hardware — noisy detectors, photon loss, channel noise — rather than eavesdropping. A lot of engineering goes into distinguishing genuine eavesdropping signatures from equipment imperfections. Classical error correction and privacy amplification are applied after the quantum steps to distil a clean, secure final key from a noisy sifted key. If the error rate stays above a safe threshold after accounting for hardware noise, Alice and Bob abort the session.",
        answer_ar: "ليس بالضرورة. يمكن أن تنشأ الأخطاء من أجهزة غير مثالية — كواشف صاخبة، فقدان فوتونات، ضوضاء القناة — بدلاً من التنصت. يُبذَل الكثير من الهندسة للتمييز بين توقيعات التنصت الحقيقية وعيوب المعدات.",
      },
      {
        question: "How is BB84 different from post-quantum cryptography?",
        question_ar: "كيف يختلف BB84 عن التشفير ما بعد الكمومي؟",
        answer: "BB84 is quantum cryptography — it uses quantum physics (qubits, measurement collapse) to establish keys, with security guaranteed by physical laws. Post-quantum cryptography (like CRYSTALS-Kyber) is classical cryptography — it uses conventional algorithms based on mathematical problems believed hard for quantum computers. Both aim to resist quantum attacks, but through completely different mechanisms. BB84 requires quantum hardware; post-quantum crypto runs on ordinary computers.",
        answer_ar: "BB84 تشفير كمومي — يستخدم الفيزياء الكمومية (الكيوبتات، انهيار القياس) لإنشاء المفاتيح، مع أمان مضمون بقوانين فيزيائية. التشفير ما بعد الكمومي (كـCRYSTALS-Kyber) تشفير كلاسيكي — يستخدم خوارزميات تقليدية مبنية على مسائل رياضية يُعتقد أنها صعبة على الحواسيب الكمومية. كلاهما يهدف إلى مقاومة الهجمات الكمومية، لكن بآليات مختلفة تماماً.",
      },
    ],
    quiz: [
      {
        question: "What is the purpose of BB84?",
        question_ar: "ما هدف BB84؟",
        options: ["To encrypt messages directly using qubits", "To allow two parties to establish a shared secret key with eavesdropping guaranteed to be detectable", "To transmit quantum states between parties", "To break RSA encryption"],
        options_ar: ["تشفير الرسائل مباشرةً باستخدام الكيوبتات", "السماح لطرفين بإنشاء مفتاح سري مشترك مع ضمان كشف التنصت", "نقل الحالات الكمومية بين الأطراف", "كسر تشفير RSA"],
        correctIndex: 1,
        explanation: "BB84 is a quantum key distribution (QKD) protocol. It doesn't encrypt messages — it establishes a shared secret key between Alice and Bob. The key can then be used with a classical one-time pad for theoretically unbreakable encryption. Any eavesdropping on the key establishment process is guaranteed to introduce detectable errors.",
        explanation_ar: "BB84 بروتوكول توزيع المفاتيح الكمومية (QKD). لا يُشفّر الرسائل — بل يُنشئ مفتاحاً سرياً مشتركاً بين أليس وبوب. يمكن استخدام المفتاح بعد ذلك مع لوح لمرة واحدة كلاسيكي للتشفير غير القابل للكسر نظرياً.",
      },
      {
        question: "Why does measuring a qubit in the wrong basis help detect eavesdropping?",
        question_ar: "لماذا يساعد قياس الكيوبت في الأساس الخاطئ على كشف التنصت؟",
        options: ["It destroys the qubit completely", "It gives a random result and collapses the qubit into the wrong basis, introducing errors Bob can detect", "It slows down the transmission", "It has no effect on the qubit"],
        options_ar: ["يدمر الكيوبت تماماً", "يُعطي نتيجة عشوائية ويُنهار الكيوبت في الأساس الخاطئ، مُدخِلاً أخطاء يمكن لبوب اكتشافها", "يُبطئ الإرسال", "لا يؤثر على الكيوبت"],
        correctIndex: 1,
        explanation: "When Eve measures in the wrong basis, she gets a random result and the qubit collapses into her basis. When she re-sends it to Bob, it's now in Eve's basis, not Alice's. When Bob measures in the correct (Alice's) basis, he has a 50% chance of getting the wrong result — introducing detectable errors in the sifted key.",
        explanation_ar: "عندما تقيس إيف في الأساس الخاطئ، تحصل على نتيجة عشوائية ويُنهار الكيوبت في أساسها. عندما تُعيد إرساله إلى بوب، إنه الآن في أساس إيف، وليس أليس. عندما يقيس بوب في الأساس الصحيح (أساس أليس)، لديه احتمال 50% للحصول على النتيجة الخاطئة.",
      },
      {
        question: "What makes BB84's security fundamentally stronger than RSA?",
        question_ar: "ما الذي يجعل أمان BB84 أقوى جوهرياً من RSA؟",
        options: ["BB84 uses longer keys", "BB84 security is based on the laws of quantum physics, not on computational difficulty that might be solved", "BB84 is faster to implement", "RSA can already be broken by classical computers"],
        options_ar: ["BB84 يستخدم مفاتيح أطول", "أمان BB84 مبني على قوانين الفيزياء الكمومية، وليس على صعوبة حسابية قد تُحَل", "BB84 أسرع في التطبيق", "يمكن بالفعل كسر RSA بالحواسيب الكلاسيكية"],
        correctIndex: 1,
        explanation: "RSA's security relies on the hardness of factoring large numbers — a mathematical assumption that could be broken by better algorithms (like Shor's) or faster computers. BB84's security relies on the no-cloning theorem and measurement collapse — physical laws that cannot be circumvented by any computational improvement.",
        explanation_ar: "يعتمد أمان RSA على صعوبة تحليل أعداد كبيرة — افتراض رياضي يمكن كسره بخوارزميات أفضل (كخوارزمية شور) أو حواسيب أسرع. أمان BB84 يعتمد على مبرهنة عدم الاستنساخ وانهيار القياس — قوانين فيزيائية لا يمكن التحايل عليها بأي تحسين حسابي.",
      },
    ],
  },
  {
    id: "grovers-shors-algorithms",
    title: "Grover's and Shor's Algorithms",
    title_ar: "خوارزميتا غروفر وشور",
    description: "What quantum computers can actually do better — and what they can't.",
    description_ar: "ما الذي يمكن للحواسيب الكمومية فعله بشكل أفضل فعلاً — وما الذي لا تستطيعه.",
    topics: ["Quantum Speedup", "Grover's Search", "Amplitude Amplification", "Shor's Factoring", "Post-Quantum Cryptography"],
    topics_ar: ["التسريع الكمومي", "بحث غروفر", "تضخيم السعة", "تحليل شور", "التشفير ما بعد الكمومي"],
    difficulty: "Advanced",
    estimatedMinutes: 35,
    dayIndex: 8,
    content: [
      {
        id: "algo-1",
        title: "The Promise — and the Reality",
        title_ar: "الوعد — والواقع",
        body: `Quantum computers are often described as machines that will solve everything faster. This is not quite right, and it's worth being precise about what quantum computers actually speed up and why — because the answer is more interesting than the hype.

Quantum speedup isn't free and it isn't universal. It comes from specific structural properties of certain problems — properties that quantum interference can exploit. For problems without that structure, a quantum computer offers no advantage over a classical one. For problems with it, the advantage can be extraordinary.

Two algorithms, both published in the 1990s, demonstrate this most clearly. Grover's algorithm solves unstructured search problems faster than any classical method possibly could. Shor's algorithm factors large numbers exponentially faster than any known classical approach — and in doing so, threatens the encryption protecting most of the internet.

Together they show the range of what quantum computation can achieve — and what it cannot.`,
        body_ar: `كثيراً ما تُوصف الحواسيب الكمومية بأنها آلات ستحل كل شيء أسرع. هذا ليس صحيحاً تماماً، ومن المفيد التحديد في ما تُسرّعه الحواسيب الكمومية فعلاً ولماذا — لأن الإجابة أكثر إثارة من الضجيج.

التسريع الكمومي ليس مجانياً وليس عاماً. يأتي من خصائص هيكلية محددة لمسائل معينة — خصائص يمكن للتداخل الكمومي استغلالها. للمسائل التي تفتقر لتلك البنية، لا تقدم الحاسوب الكمومي أي ميزة على الكلاسيكية. للمسائل التي تمتلكها، يمكن أن تكون الميزة استثنائية.

خوارزميتان، كلتاهما نُشرتا في التسعينيات، تُظهران هذا بأوضح شكل.`,
        visualHint: "none",
      },
      {
        id: "algo-2",
        title: "Grover's Algorithm: The Search Problem",
        title_ar: "خوارزمية غروفر: مسألة البحث",
        body: `Suppose you have a phone book with one million entries, but the names are listed in completely random order — no alphabet, no structure, no index. You want to find one specific person. The only method available is to check entries one at a time.

On average, a classical computer would need to check half the entries before finding the right one: 500,000 checks for a million-entry list. For N entries, the expected number of checks is N/2. Double the list size, double the work. This is the best any classical algorithm can possibly do on an unstructured list — there is a mathematical proof of this.

Grover's algorithm, published by Lov Grover in 1996, finds the answer in roughly √N steps — the square root of the list size. For one million entries: about 1,000 steps instead of 500,000. For one trillion entries: about one million steps instead of 500 billion. The bigger the list, the more dramatic the advantage.

This is called a quadratic speedup. It is provably optimal — no quantum algorithm can do better on an unstructured search. And it is provably better than any classical algorithm. Grover's algorithm occupies a rare position: it is both the best possible quantum solution and a genuine improvement over classical.`,
        body_ar: `افترض أن لديك دليل هاتف بمليون إدخال، لكن الأسماء مُدرَجة بترتيب عشوائي تماماً — لا ألفبائي، لا بنية، لا فهرس. تريد إيجاد شخص بعينه. الطريقة الوحيدة المتاحة هي فحص الإدخالات واحداً تلو الآخر.

في المتوسط، سيحتاج حاسوب كلاسيكي إلى فحص نصف الإدخالات قبل العثور على الصحيح: 500,000 فحص لقائمة بمليون إدخال. هذا أفضل ما يمكن لأي خوارزمية كلاسيكية على الإطلاق على قائمة غير منظمة — وهناك برهان رياضي على هذا.

خوارزمية غروفر، نشرها لوف غروفر عام 1996، تجد الإجابة في ما يقرب من √N خطوة — الجذر التربيعي لحجم القائمة. لمليون إدخال: حوالي 1,000 خطوة بدلاً من 500,000. هذا تسريع تربيعي. إنه مثبت على أنه الأمثل — لا توجد خوارزمية كمومية يمكنها الأداء بشكل أفضل في بحث غير منظم.`,
        visualHint: "none",
      },
      {
        id: "algo-3",
        title: "How It Works: Amplitude Amplification",
        title_ar: "كيف تعمل: تضخيم السعة",
        body: `The mechanism behind Grover's algorithm is called amplitude amplification, and it is the double-slit experiment's interference principle put to deliberate use.

Recall from the double-slit experiment: paths that lead to a bright band reinforce each other (constructive interference), while paths that lead to a dark band cancel out (destructive interference). Grover's algorithm engineers exactly this — making the correct answer reinforce and all wrong answers cancel.

The algorithm begins by putting all N possible answers into equal superposition using H gates. Every possible answer now has an equal, tiny probability amplitude. Then a two-step procedure is repeated:

Step A — The Oracle (mark the answer): A quantum operation flips the phase of the correct answer — and only the correct answer — while leaving all others unchanged. It doesn't reveal what the answer is; it just marks it with a phase flip.

Step B — The Diffusion (amplify the marked answer): A second operation reflects all the amplitudes around their average value. Because the marked answer has a flipped phase, it sits below the average — reflecting around the average pushes it up above the others. Wrong answers, sitting above average, get pushed slightly down.

Repeat these two steps √N times. Each iteration, the correct answer's probability grows and the wrong answers' shrink. After √N repetitions, the correct answer has amplitude close to 1 — measuring gives the right answer with near certainty.`,
        body_ar: `الآلية وراء خوارزمية غروفر تسمى تضخيم السعة، وهي مبدأ التداخل في تجربة الشق المزدوج مُوظَّفاً عمداً.

تذكّر من تجربة الشق المزدوج: المسارات المؤدية إلى شريط ساطع تتعزز (تداخل بنّاء)، بينما المسارات المؤدية إلى شريط داكن تلغي (تداخل هدام). خوارزمية غروفر تُهندس هذا بالضبط.

تبدأ الخوارزمية بوضع جميع N إجابة ممكنة في تراكب متساوٍ. ثم تتكرر عملية خطوتين:

الخطوة A — الأوراكل (وسم الإجابة): تُقلب سعة الإجابة الصحيحة — فقط الإجابة الصحيحة — بينما تُترك جميع الأخرى.

الخطوة B — الانتشار (تضخيم الإجابة الموسومة): تعكس عملية ثانية جميع السعات حول قيمتها المتوسطة. لأن الإجابة الموسومة لها طور مقلوب، ترتفع فوق الأخريات.

كرّر هاتين الخطوتين √N مرة. بعد √N تكرار، احتمال الإجابة الصحيحة قريب من 1.`,
        visualHint: "none",
      },
      {
        id: "algo-4",
        title: "Shor's Algorithm: Factoring Large Numbers",
        title_ar: "خوارزمية شور: تحليل الأعداد الكبيرة",
        body: `Take the number 15. Its factors are 3 and 5 — straightforward. Now take a number with 600 digits, constructed by multiplying two 300-digit prime numbers together. Finding those two primes from the product alone — factoring the large number — is computationally intractable on a classical computer. The best classical algorithms would take longer than the age of the universe.

This intractability underpins RSA encryption, which protects almost all encrypted internet traffic today.

In 1994, mathematician Peter Shor published an algorithm that factors large numbers exponentially faster than any known classical method. On a sufficiently large quantum computer, Shor's algorithm would reduce problems that take classical computers millions of years to ones that take hours.

Why can quantum computers do this? Factoring turns out to be equivalent — through classical mathematics — to finding the period of a particular repeating pattern. Quantum computers can find periods efficiently using the quantum Fourier transform — a quantum version of a classical tool for detecting repeating patterns. Just as a prism splits white light into component frequencies, the quantum Fourier transform reveals hidden periodicity in a quantum superposition of all possible values simultaneously. The correct period is amplified through interference; wrong answers cancel. The same principle as Grover's, and the same principle as the double-slit experiment.`,
        body_ar: `خذ الرقم 15. عوامله هي 3 و5 — مباشر. الآن خذ رقماً بـ600 رقم، بُني بضرب عددين أوليين بـ300 رقم معاً. إيجاد هذين العددين الأوليين من الناتج وحده — تحليل العدد الكبير — غير قابل للحل حسابياً على حاسوب كلاسيكي. أفضل الخوارزميات الكلاسيكية ستأخذ وقتاً أطول من عمر الكون.

هذه العدم القابلية للحل تدعم تشفير RSA، الذي يحمي تقريباً كل حركة مرور الإنترنت المشفرة اليوم.

عام 1994، نشر الرياضي بيتر شور خوارزمية تُحلّل الأعداد الكبيرة بشكل أسرع بكثير من أي طريقة كلاسيكية معروفة.

لماذا يمكن للحواسيب الكمومية فعل هذا؟ يتضح أن التحليل مكافئ — عبر الرياضيات الكلاسيكية — لإيجاد دورة نمط متكرر بعينه. يمكن للحواسيب الكمومية إيجاد الدورات بكفاءة باستخدام تحويل فورييه الكمومي. الدورة الصحيحة تتضخم من خلال التداخل؛ الإجابات الخاطئة تلغي. نفس المبدأ كغروفر، ونفس مبدأ تجربة الشق المزدوج.`,
        visualHint: "none",
      },
      {
        id: "algo-5",
        title: "The Threat and Post-Quantum Cryptography",
        title_ar: "التهديد والتشفير ما بعد الكمومي",
        body: `A quantum computer capable of running Shor's algorithm at scale would break RSA and related systems that collectively protect almost all encrypted communication today. This is not a distant theoretical concern — it is shaping policy and research right now.

One particularly sobering threat is called "harvest now, decrypt later": adversaries can intercept and store encrypted communications today, then decrypt them retroactively once sufficiently powerful quantum computers exist. Sensitive data with a long shelf life — medical records, state secrets, long-term financial information — is potentially already being collected for future decryption.

The response is post-quantum cryptography: developing classical encryption algorithms whose security does not rely on factoring or discrete logarithms, and which are believed to resist both classical and quantum attacks. In 2024, NIST finalised the first set of post-quantum cryptographic standards, marking the beginning of a global migration away from RSA.

Shor's algorithm has been demonstrated experimentally — the number 15 was factored on a quantum computer in 2001. But running Shor's on cryptographically relevant numbers (hundreds of digits) would require millions of high-quality, error-corrected qubits. Current quantum computers have thousands of noisy physical qubits, with full error correction still years away.

The threat is real but not immediate. The migration to post-quantum standards is underway now precisely because the transition takes years and the stakes are too high to wait.`,
        body_ar: `حاسوب كمومي قادر على تشغيل خوارزمية شور على نطاق واسع سيكسر RSA والأنظمة ذات الصلة التي تحمي تقريباً جميع الاتصالات المشفرة اليوم.

أحد أكثر التهديدات إيلاماً يسمى "اجمع الآن، فكّ التشفير لاحقاً": يمكن للخصوم اعتراض الاتصالات المشفرة اليوم وتخزينها، ثم فك تشفيرها بأثر رجعي بمجرد وجود حواسيب كمومية قوية بما يكفي.

الاستجابة هي التشفير ما بعد الكمومي: تطوير خوارزميات تشفير كلاسيكية لا يعتمد أمانها على التحليل إلى عوامل أو اللوغاريتمات المنفصلة. في عام 2024، أنجز NIST أول مجموعة من معايير التشفير ما بعد الكمومي.

ثُبِّت خوارزمية شور تجريبياً — حُلِّل العدد 15 على حاسوب كمومي عام 2001. لكن تشغيل شور على أعداد ذات صلة بالتشفير (مئات الأرقام) سيتطلب ملايين الكيوبتات عالية الجودة المصححة للأخطاء. التهديد حقيقي لكنه ليس فورياً.`,
        visualHint: "none",
      },
    ],
    faqs: [
      {
        question: "Does Grover's algorithm make quantum computers always twice as fast?",
        question_ar: "هل تجعل خوارزمية غروفر الحواسيب الكمومية دائماً أسرع بمرتين؟",
        answer: "No — the speedup is quadratic, not a constant factor. For a list of N items, Grover's takes √N steps versus N/2 classically. For small N, the advantage is modest. For very large N — a trillion items — Grover's takes about 1 million steps versus 500 billion classically. The bigger the problem, the more dramatic the advantage. But it only applies to unstructured search; problems with structure can be solved faster (or slower) than this.",
        answer_ar: "لا — التسريع تربيعي، وليس عاملاً ثابتاً. لقائمة من N عنصر، تأخذ خوارزمية غروفر √N خطوة مقابل N/2 كلاسيكياً. للأعداد الصغيرة، الميزة متواضعة. للأعداد الكبيرة جداً — تريليون عنصر — تأخذ غروفر حوالي مليون خطوة مقابل 500 مليار كلاسيكياً. كلما كانت المسألة أكبر، كانت الميزة أكثر إثارة.",
      },
      {
        question: "Why can't classical computers factor large numbers efficiently?",
        question_ar: "لماذا لا تستطيع الحواسيب الكلاسيكية تحليل الأعداد الكبيرة بكفاءة؟",
        answer: "No classical algorithm is known that can factor large numbers in polynomial time — meaning time that grows manageably with the size of the number. The best known classical algorithms (like the general number field sieve) take sub-exponential but super-polynomial time — fast enough for small numbers, but impossibly slow for 600-digit numbers. This isn't proven to be impossible — it's an open mathematical question. It's just that no one has found a fast classical method in decades of trying.",
        answer_ar: "لا توجد خوارزمية كلاسيكية معروفة يمكنها تحليل الأعداد الكبيرة في وقت متعدد الحدود — أي وقت ينمو بشكل قابل للإدارة مع حجم العدد. أفضل الخوارزميات الكلاسيكية المعروفة تأخذ وقتاً أكبر من متعدد الحدود — لا بأس للأعداد الصغيرة، لكنه مستحيل للأعداد ذات 600 رقم.",
      },
      {
        question: "Are quantum computers better than classical for all problems?",
        question_ar: "هل الحواسيب الكمومية أفضل من الكلاسيكية لجميع المسائل؟",
        answer: "No — and this is important to understand. Quantum speedup is not universal. It only helps for problems with specific structure that quantum interference can exploit. For most everyday computing tasks — word processing, web browsing, running spreadsheets — quantum computers offer no advantage. Even for search problems, Grover's quadratic speedup is helpful but not transformative for most practical applications. Quantum computers are specialised tools, not universal accelerators.",
        answer_ar: "لا — وهذا مهم للفهم. التسريع الكمومي ليس عاماً. يساعد فقط للمسائل ذات البنية المحددة التي يمكن للتداخل الكمومي استغلالها. لمعظم المهام الحسابية اليومية — معالجة النصوص، تصفح الويب، تشغيل جداول البيانات — لا تقدم الحواسيب الكمومية أي ميزة. الحواسيب الكمومية أدوات متخصصة، وليست مسرّعات عامة.",
      },
    ],
    quiz: [
      {
        question: "How many steps does Grover's algorithm need to search a list of one million items?",
        question_ar: "كم عدد الخطوات التي تحتاجها خوارزمية غروفر للبحث في قائمة من مليون عنصر؟",
        options: ["500,000 (same as classical)", "About 1,000 (√1,000,000)", "About 100 (log of 1,000,000)", "Just 1 step"],
        options_ar: ["500,000 (نفس الكلاسيكي)", "حوالي 1,000 (√1,000,000)", "حوالي 100 (لوغاريتم 1,000,000)", "خطوة واحدة فقط"],
        correctIndex: 1,
        explanation: "Grover's algorithm achieves a quadratic speedup: it takes √N steps for a list of N items. √1,000,000 = 1,000. Classically, checking a random list of 1 million items takes on average 500,000 steps.",
        explanation_ar: "تحقق خوارزمية غروفر تسريعاً تربيعياً: تأخذ √N خطوة لقائمة من N عنصر. √1,000,000 = 1,000. كلاسيكياً، فحص قائمة عشوائية من مليون عنصر يأخذ في المتوسط 500,000 خطوة.",
      },
      {
        question: "What mechanism does Grover's algorithm use to find the correct answer?",
        question_ar: "ما الآلية التي تستخدمها خوارزمية غروفر لإيجاد الإجابة الصحيحة؟",
        options: ["Checking all answers simultaneously and outputting all of them", "Amplitude amplification — iteratively boosting the correct answer's probability while suppressing wrong answers through interference", "Classical sorting followed by a quantum lookup", "Entanglement between the answer and a reference qubit"],
        options_ar: ["فحص جميع الإجابات في آنٍ واحد وإخراجها جميعاً", "تضخيم السعة — تعزيز احتمال الإجابة الصحيحة بشكل متكرر مع إخماد الإجابات الخاطئة من خلال التداخل", "ترتيب كلاسيكي متبوع ببحث كمومي", "التشابك بين الإجابة وكيوبت مرجعي"],
        correctIndex: 1,
        explanation: "Grover's uses amplitude amplification: an oracle marks the correct answer with a phase flip, then a diffusion step reflects amplitudes around their average, boosting the marked answer and suppressing others. After √N repetitions, the correct answer's probability approaches 1.",
        explanation_ar: "تستخدم غروفر تضخيم السعة: أوراكل يضع علامة على الإجابة الصحيحة بقلب الطور، ثم خطوة الانتشار تعكس السعات حول متوسطها، مُعززةً الإجابة الموسومة ومُخمدةً الأخريات. بعد √N تكرار، يقترب احتمال الإجابة الصحيحة من 1.",
      },
      {
        question: "Why does Shor's algorithm threaten RSA encryption?",
        question_ar: "لماذا تُهدد خوارزمية شور تشفير RSA؟",
        options: ["It can break any encryption algorithm", "RSA's security relies on the hardness of factoring large numbers, which Shor's can do exponentially faster than any classical method", "It makes quantum computers faster at guessing keys", "RSA keys are too short for classical computers"],
        options_ar: ["يمكنها كسر أي خوارزمية تشفير", "يعتمد أمان RSA على صعوبة تحليل الأعداد الكبيرة، الذي يمكن لشور فعله بشكل أسرع بكثير من أي طريقة كلاسيكية", "تجعل الحواسيب الكمومية أسرع في تخمين المفاتيح", "مفاتيح RSA قصيرة جداً للحواسيب الكلاسيكية"],
        correctIndex: 1,
        explanation: "RSA encrypts data using a public key derived from two large prime numbers multiplied together. Security depends on the fact that factoring the product back into the primes is computationally intractable. Shor's algorithm factors large numbers exponentially faster than any classical method, so a large enough quantum computer would break RSA.",
        explanation_ar: "يُشفّر RSA البيانات باستخدام مفتاح عام مشتق من عددين أوليين كبيرين مضروبين معاً. يعتمد الأمان على أن تحليل الناتج إلى العددين الأوليين غير قابل للحل حسابياً. خوارزمية شور تُحلّل الأعداد الكبيرة بشكل أسرع بكثير من أي طريقة كلاسيكية.",
      },
      {
        question: "What is 'harvest now, decrypt later'?",
        question_ar: "ما المقصود بـ 'اجمع الآن، فكّ التشفير لاحقاً'؟",
        options: ["A technique for speeding up Shor's algorithm", "Collecting encrypted data today to decrypt it when quantum computers become powerful enough", "A method for improving quantum error correction", "A classical cryptography attack"],
        options_ar: ["تقنية لتسريع خوارزمية شور", "جمع البيانات المشفرة اليوم لفك تشفيرها عندما تصبح الحواسيب الكمومية قوية بما يكفي", "طريقة لتحسين تصحيح الأخطاء الكمومية", "هجوم تشفير كلاسيكي"],
        correctIndex: 1,
        explanation: "'Harvest now, decrypt later' refers to adversaries intercepting and storing today's encrypted communications, planning to decrypt them retroactively once quantum computers powerful enough to run Shor's algorithm exist. This is why post-quantum cryptography migration is urgent — data with a long shelf life is already at risk.",
        explanation_ar: "'اجمع الآن، فكّ التشفير لاحقاً' يشير إلى خصوم يعترضون ويخزنون الاتصالات المشفرة اليوم، يخططون لفك تشفيرها بأثر رجعي بمجرد وجود حواسيب كمومية قوية بما يكفي. هذا هو سبب الإلحاح في الانتقال إلى تشفير ما بعد الكمومي.",
      },
    ],
  },
  {
    id: "quantum-biochemistry",
    title: "Quantum Computing in Biochemistry",
    title_ar: "الحوسبة الكمومية في الكيمياء الحيوية",
    description: "Simulating life at the level where life actually works — and why this may be quantum computing's most important application.",
    description_ar: "محاكاة الحياة عند المستوى الذي تعمل فيه الحياة فعلاً — ولماذا قد يكون هذا أهم تطبيق للحوسبة الكمومية.",
    topics: ["Molecular Simulation", "VQE Algorithm", "QAOA", "Drug Discovery", "Nitrogen Fixation"],
    topics_ar: ["محاكاة الجزيئات", "خوارزمية VQE", "QAOA", "اكتشاف الأدوية", "تثبيت النيتروجين"],
    difficulty: "Advanced",
    estimatedMinutes: 40,
    dayIndex: 9,
    isFinalDay: true,
    content: [
      {
        id: "bio-1",
        title: "The Problem With Simulating Nature",
        title_ar: "مشكلة محاكاة الطبيعة",
        body: `Every drug you have ever taken, every protein in your body, every chemical reaction that keeps you alive — all of it is ultimately governed by quantum mechanics. Electrons in atoms don't sit in fixed orbits like planets around a sun. They exist in quantum states — superpositions of positions and energies, described by wavefunctions that spread across space. The shape of a molecule, the way it binds to a receptor, whether a drug will work or cause side effects — all of this emerges from quantum behaviour at the level of electrons.

To design better drugs or understand diseases, scientists need to simulate these quantum systems. And here is the fundamental problem: simulating quantum systems on a classical computer is extraordinarily hard.

Adding one qubit to a quantum system doubles the size of the state space needed to describe it. A molecule with 50 electrons involves a quantum state that would require more classical memory to store exactly than there are atoms in the observable universe. Classical computers can only approximate — and for many biologically important molecules, even the best approximations are too crude to be useful.

Richard Feynman observed this in 1982 and proposed the solution: use a quantum system to simulate a quantum system. A quantum computer, whose qubits naturally obey the same laws as electrons and molecules, could in principle simulate chemistry exactly — not as an approximation, but as a faithful representation of what nature actually does. This is arguably the most important near-term application of quantum computing.`,
        body_ar: `كل دواء تناولته على الإطلاق، كل بروتين في جسمك، كل تفاعل كيميائي يبقيك حياً — كل ذلك يخضع في نهاية المطاف لميكانيكا الكم. الإلكترونات في الذرات لا تجلس في مدارات ثابتة كالكواكب حول الشمس. إنها موجودة في حالات كمومية — تراكبات من المواضع والطاقات، تصفها دوال موجية تنتشر عبر الفضاء.

لتصميم أدوية أفضل أو فهم الأمراض، يحتاج العلماء إلى محاكاة هذه الأنظمة الكمومية. وهنا المشكلة الجوهرية: محاكاة الأنظمة الكمومية على حاسوب كلاسيكي صعبة بشكل استثنائي.

إضافة إلكترون واحد إلى نظام كمومي يُضاعف حجم فضاء الحالة اللازم لوصفه. جزيء يحتوي على 50 إلكتروناً يتضمن حالة كمومية ستتطلب ذاكرة كلاسيكية أكبر من ذرات الكون المرصود.

لاحظ ريتشارد فاينمان هذا عام 1982 واقترح الحل: استخدم نظاماً كمومياً لمحاكاة نظام كمومي.`,
        visualHint: "none",
      },
      {
        id: "bio-2",
        title: "Electrons, Orbitals, and Why They're Hard to Compute",
        title_ar: "الإلكترونات والمدارات ولماذا يصعب حسابها",
        body: `An atomic orbital is the quantum state of an electron around a nucleus — the region of space where the electron is likely to be found. Unlike a planet's orbit, an orbital is not a path. It is a probability cloud: a three-dimensional map of where measurement might find the electron, spread out in space according to its wavefunction.

Hydrogen has one electron and its orbitals can be calculated exactly — one of the few cases in quantum mechanics where a perfect analytical solution exists. But add a second electron and everything changes. The two electrons interact with each other quantum mechanically; their states are entangled. The system can no longer be solved exactly — only approximated. Add more electrons, as in any molecule of biological interest, and the entanglement grows, the approximations compound, and classical computers start to strain.

The energy of a molecule — how stable it is, how it reacts — depends on the precise configuration of all its electrons across all their orbitals simultaneously. Finding the ground state energy (the lowest energy configuration, which is the stable one nature settles into) requires accounting for all the quantum correlations between every electron. For a molecule like caffeine, with 102 electrons, a classical exact simulation is already intractable.

This is where quantum computers enter. Qubits can naturally encode the quantum states of electrons. Entanglement between qubits mirrors the quantum correlations between electrons. A quantum computer is, in a deep sense, the right kind of machine for this problem — because it is itself a quantum system.`,
        body_ar: `المدار الذري هو الحالة الكمومية للإلكترون حول نواة — منطقة الفضاء حيث من المرجح العثور على الإلكترون. على عكس مدار الكوكب، المدار الذري ليس مساراً. إنه سحابة احتمالية: خريطة ثلاثية الأبعاد لأماكن القياس الممكن للإلكترون.

هيدروجين يمتلك إلكتروناً واحداً ويمكن حساب مداراته بدقة تامة. لكن أضف إلكتروناً ثانياً وكل شيء يتغير. يتفاعل الإلكترونان مع بعضهما كمومياً؛ حالتاهما متشابكتان.

طاقة جزيء — مدى استقراره، كيف يتفاعل — تعتمد على التهيئة الدقيقة لجميع إلكتروناته عبر جميع مداراتها في آنٍ واحد. لجزيء مثل الكافيين، بـ102 إلكترون، المحاكاة الدقيقة الكلاسيكية غير قابلة للحل بالفعل.

هنا تدخل الحواسيب الكمومية. الكيوبتات يمكنها ترميز الحالات الكمومية للإلكترونات بشكل طبيعي.`,
        visualHint: "none",
      },
      {
        id: "bio-3",
        title: "VQE: The Variational Quantum Eigensolver",
        title_ar: "VQE: محلّل القيم الذاتية التغيّري الكمومي",
        body: `The most widely used quantum algorithm for molecular simulation is the Variational Quantum Eigensolver, or VQE. It is a hybrid algorithm — part quantum, part classical — designed to run on the noisy, imperfect quantum computers available today, while still extracting meaningful results.

The goal is to find the ground state energy of a molecule. VQE approaches this through a mathematical principle called the variational method: for any quantum state you can prepare, the energy you measure will always be greater than or equal to the true ground state energy. The ground state is the minimum. So finding the ground state energy becomes an optimisation problem: find the quantum state that gives the lowest measured energy.

VQE works like this:
1. Prepare a trial state. The quantum computer prepares a qubit state using a parameterised circuit — a sequence of gates whose angles can be adjusted. This trial state is a guess at what the molecule's ground state might look like.
2. Measure the energy. The quantum computer measures the energy of the trial state. This measurement is repeated many times and averaged.
3. Optimise classically. A classical computer adjusts the circuit parameters to try to lower the energy, using standard optimisation techniques.
4. Repeat. The new parameters are sent back to the quantum computer, which prepares the updated trial state and measures again. This loop continues until the energy converges.

VQE has already been used to simulate small molecules — hydrogen, lithium hydride, beryllium hydride — on real quantum hardware.`,
        body_ar: `أكثر خوارزمية كمومية استخداماً لمحاكاة الجزيئات هي محلّل القيم الذاتية التغيّري الكمومي، أو VQE. إنها خوارزمية هجينة — جزء كمومي، جزء كلاسيكي — مُصمَّمة للتشغيل على الحواسيب الكمومية الصاخبة غير الكاملة المتاحة اليوم.

الهدف هو إيجاد طاقة الحالة الأرضية للجزيء. تقترب VQE من هذا عبر مبدأ رياضي يسمى الطريقة التغيّرية: لأي حالة كمومية يمكنك تحضيرها، ستكون الطاقة التي تقيسها دائماً أكبر من أو تساوي طاقة الحالة الأرضية الحقيقية.

VQE تعمل هكذا:
1. حضّر حالة تجريبية باستخدام دائرة ذات معاملات.
2. قِس الطاقة.
3. حسّن كلاسيكياً: حاسوب كلاسيكي يضبط معاملات الدائرة لمحاولة خفض الطاقة.
4. كرّر حتى تتقارب الطاقة.`,
        visualHint: "none",
      },
      {
        id: "bio-4",
        title: "QAOA and Optimisation in Drug Discovery",
        title_ar: "QAOA والتحسين في اكتشاف الأدوية",
        body: `VQE finds the lowest energy state of a quantum system. But many problems in biochemistry and drug discovery are not energy calculations — they are optimisation problems: finding the best configuration among an enormous number of possibilities.

How should a protein fold? Which molecular configuration will bind most tightly to a target receptor? Which combination of candidate drugs should be prioritised for testing? These are all optimisation problems — searching a vast landscape of possibilities for the configuration that scores best.

The Quantum Approximate Optimisation Algorithm, or QAOA, is designed for exactly these problems. Like VQE, it is a hybrid quantum-classical algorithm. QAOA encodes the optimisation problem into the quantum computer's energy landscape — the problem's best solution corresponds to the lowest energy quantum state — and then uses quantum operations to drive the system toward that configuration.

In biochemistry, QAOA has been applied to protein folding — modelling how an amino acid chain collapses into its functional three-dimensional structure. Misfolded proteins are implicated in diseases including Alzheimer's, Parkinson's, and cystic fibrosis.

QAOA is approximate by design — it does not guarantee finding the exact optimum, only a good solution. But for problems where even good approximate solutions are valuable, QAOA on near-term quantum hardware may outperform classical approaches before fully error-corrected quantum computers arrive.`,
        body_ar: `VQE تجد أدنى حالة طاقة لنظام كمومي. لكن كثيراً من المسائل في الكيمياء الحيوية واكتشاف الأدوية ليست حسابات طاقة — إنها مسائل تحسين: إيجاد أفضل تهيئة بين عدد هائل من الاحتمالات.

كيف يجب أن يطوي بروتين؟ أي تهيئة جزيئية ستترابط بأشد مع مستقبل هدف؟ هذه كلها مسائل تحسين.

خوارزمية التحسين الكمومي التقريبي، أو QAOA، مُصمَّمة لهذه المسائل بالضبط. مثل VQE، إنها خوارزمية هجينة كمومية-كلاسيكية.

في الكيمياء الحيوية، طُبِّق QAOA على طي البروتين — نمذجة كيفية انهيار سلسلة أحماض أمينية إلى بنيتها الثلاثية الأبعاد الوظيفية. البروتينات المطوية بشكل خاطئ متورطة في أمراض تشمل ألزهايمر وباركنسون والتليف الكيسي.`,
        visualHint: "none",
      },
      {
        id: "bio-5",
        title: "Drug Discovery and the Full Picture",
        title_ar: "اكتشاف الأدوية والصورة الكاملة",
        body: `Developing a new drug takes, on average, over a decade and costs more than a billion dollars. The central bottleneck is molecular simulation: to know whether a candidate molecule will bind to its target protein, how strongly, and without causing harmful side effects, you need to model the quantum mechanical interactions with high accuracy.

Quantum computing attacks this at the root. With VQE calculating ground state energies accurately, and QAOA optimising molecular configurations, the drug discovery pipeline could be transformed: virtual screening of millions of candidates using accurate quantum simulation; reaction pathway analysis to predict toxic byproducts; catalyst design for pharmaceutical synthesis; personalised medicine based on a patient's specific molecular biology.

One of the most cited near-term targets is the nitrogenase enzyme — the biological catalyst that converts atmospheric nitrogen into ammonia, essential for plant life and the food chain. Industrial nitrogen fixation (the Haber-Bosch process) consumes around 1-2% of the world's total energy supply. Nitrogenase does the same thing at room temperature. If quantum computers could simulate nitrogenase accurately enough to understand its mechanism, chemists could design artificial catalysts that replicate it — with enormous energy and environmental implications.

Looking back across all nine lessons, a structure emerges. The foundational physics — superposition, measurement collapse, entanglement — was established by the double-slit experiment and confirmed by Aspect. The information primitives — qubits, gates, circuits, Bell states — translate physics into something manipulable. The protocols — teleportation, BB84 — show how quantum information can be moved and protected. The algorithms — Grover's, Shor's, VQE, QAOA — exploit the physics to solve problems classical computers cannot. And the applications — drug discovery, cryptography, sensing — are where the stack meets the world.

You have now seen the entire stack.`,
        body_ar: `تطوير دواء جديد يستغرق، في المتوسط، أكثر من عقد ويكلف أكثر من مليار دولار. عنق الزجاجة المركزي هو محاكاة الجزيئات.

الحوسبة الكمومية تهاجم هذا في جذره. مع VQE تحسب طاقات الحالة الأرضية بدقة، وQAOA يُحسّن تهيئات الجزيئات، يمكن تحويل مسار اكتشاف الأدوية.

أحد أكثر الأهداف القريبة المدى استشهاداً هو إنزيم النيتروجيناز — المحفز البيولوجي الذي يحول نيتروجين الغلاف الجوي إلى أمونيا، ضروري لحياة النبات والسلسلة الغذائية. إذا استطاعت الحواسيب الكمومية محاكاة النيتروجيناز بدقة كافية، يمكن للكيميائيين تصميم محفزات صناعية تُكرره.

بالنظر إلى جميع الدروس التسعة، تظهر بنية. الفيزياء الأساسية — التراكب، انهيار القياس، التشابك — ثُبِّتت بتجربة الشق المزدوج وأُكِّدت بأسبيكت. البدائيات المعلوماتية — الكيوبتات، البوابات، الدوائر، حالات بيل — تترجم الفيزياء إلى شيء قابل للتعامل. البروتوكولات — الإرسال، BB84 — تُظهر كيف يمكن نقل المعلومات الكمومية وحمايتها. الخوارزميات — غروفر، شور، VQE، QAOA — تستغل الفيزياء لحل مسائل لا تستطيع الحواسيب الكلاسيكية حلها. والتطبيقات — اكتشاف الأدوية، التشفير، الاستشعار — حيث تلتقي المنظومة بالعالم.

لقد رأيت الآن المنظومة بأكملها.`,
        visualHint: "none",
      },
    ],
    faqs: [
      {
        question: "Has a quantum computer discovered any drugs yet?",
        question_ar: "هل اكتشف حاسوب كمومي أي أدوية حتى الآن؟",
        answer: "Not yet — current quantum computers are still too small and noisy for practical drug discovery. However, companies like IBM, Google, Roche, and Pfizer are actively researching this. VQE has been demonstrated on small molecules (hydrogen, lithium hydride) on real hardware. The consensus is that meaningful results on biologically relevant molecules are likely 10-20 years away, depending on progress in error correction.",
        answer_ar: "ليس بعد — الحواسيب الكمومية الحالية لا تزال صغيرة وصاخبة جداً لاكتشاف الأدوية العملي. لكن شركات مثل IBM وGoogle وRoche وPfizer تبحث في هذا بنشاط. ثُبِّت VQE على جزيئات صغيرة على أجهزة حقيقية. الإجماع هو أن النتائج المجدية على الجزيئات ذات الصلة بيولوجياً على الأرجح بعد 10-20 سنة.",
      },
      {
        question: "Why is simulating even a small molecule so hard for classical computers?",
        question_ar: "لماذا محاكاة حتى جزيء صغير صعبة جداً على الحواسيب الكلاسيكية؟",
        answer: "Because electrons are entangled — their quantum states are correlated with each other in ways that can't be described independently. To fully describe the quantum state of N electrons, you need to track the joint probability amplitude for every possible combination of electron positions and spins. This scales exponentially: 50 electrons require a state space with 2^50 components (over a quadrillion), and the number grows by a factor of 2 for every additional electron.",
        answer_ar: "لأن الإلكترونات متشابكة — حالاتها الكمومية مترابطة مع بعضها بطرق لا يمكن وصفها بشكل مستقل. لوصف الحالة الكمومية لـ N إلكترون بالكامل، تحتاج إلى تتبع السعة الاحتمالية المشتركة لكل تركيبة ممكنة من مواضع الإلكترون والأزواج. يتصاعد هذا بشكل أسي: 50 إلكتروناً يتطلب فضاء حالة بـ2^50 مكوناً.",
      },
      {
        question: "What is the difference between VQE and QAOA?",
        question_ar: "ما الفرق بين VQE وQAOA؟",
        answer: "VQE (Variational Quantum Eigensolver) is designed to find the ground state energy of a quantum system — primarily used for molecular simulation in chemistry. QAOA (Quantum Approximate Optimisation Algorithm) is designed for combinatorial optimisation problems — finding the best configuration from many possibilities. In biochemistry, VQE calculates molecular energies; QAOA solves problems like protein folding or molecular configuration optimisation. Both are hybrid quantum-classical algorithms.",
        answer_ar: "VQE (محلّل القيم الذاتية التغيّري الكمومي) مُصمَّم لإيجاد طاقة الحالة الأرضية لنظام كمومي — يُستخدم أساساً لمحاكاة الجزيئات في الكيمياء. QAOA (خوارزمية التحسين الكمومي التقريبي) مُصمَّم لمسائل التحسين التجميعي — إيجاد أفضل تهيئة من بين احتمالات كثيرة. في الكيمياء الحيوية، VQE يحسب طاقات الجزيئات؛ QAOA يحل مسائل كطي البروتين.",
      },
    ],
    quiz: [
      {
        question: "Why is quantum computing well-suited for simulating molecules?",
        question_ar: "لماذا الحوسبة الكمومية مناسبة لمحاكاة الجزيئات؟",
        options: ["Molecules are digital systems that quantum computers process naturally", "Molecules are quantum systems, and quantum computers naturally represent quantum states — including electron entanglement — without exponential overhead", "Quantum computers are faster at all numerical calculations", "Molecules are too small for classical computers to model"],
        options_ar: ["الجزيئات أنظمة رقمية تعالجها الحواسيب الكمومية بشكل طبيعي", "الجزيئات أنظمة كمومية، والحواسيب الكمومية تمثل الحالات الكمومية — بما فيها تشابك الإلكترون — بشكل طبيعي دون حمل أسي", "الحواسيب الكمومية أسرع في جميع الحسابات العددية", "الجزيئات صغيرة جداً لنمذجة الحواسيب الكلاسيكية"],
        correctIndex: 1,
        explanation: "Molecules obey quantum mechanics, and their properties emerge from entangled electron states. Classical computers require exponentially many bits to represent these joint quantum states exactly. A quantum computer's qubits naturally mirror electron quantum states, making the representation efficient.",
        explanation_ar: "تخضع الجزيئات لميكانيكا الكم، وتنبثق خصائصها من حالات الإلكترون المتشابكة. تحتاج الحواسيب الكلاسيكية إلى عدد أسي من البتات لتمثيل هذه الحالات الكمومية المشتركة بدقة. كيوبتات الحاسوب الكمومي تُعكس بشكل طبيعي الحالات الكمومية للإلكترون.",
      },
      {
        question: "What is the variational principle that VQE relies on?",
        question_ar: "ما المبدأ التغيّري الذي يعتمد عليه VQE؟",
        options: ["Any prepared state will give exactly the ground state energy", "For any quantum state you prepare, the measured energy is always greater than or equal to the true ground state energy", "The ground state is always the highest energy state", "Measurement always collapses to the ground state"],
        options_ar: ["أي حالة تُحضّرها ستعطي طاقة الحالة الأرضية بالضبط", "لأي حالة كمومية تُحضّرها، الطاقة المقاسة دائماً أكبر من أو تساوي طاقة الحالة الأرضية الحقيقية", "الحالة الأرضية دائماً أعلى حالة طاقة", "القياس ينهار دائماً إلى الحالة الأرضية"],
        correctIndex: 1,
        explanation: "The variational principle states that for any trial quantum state, the measured energy is always greater than or equal to the true ground state energy. This means finding the ground state becomes an optimisation problem: minimise the measured energy over all possible trial states. VQE does this iteratively using a quantum computer to prepare states and a classical computer to optimise parameters.",
        explanation_ar: "ينص المبدأ التغيّري على أنه لأي حالة كمومية تجريبية، تكون الطاقة المقاسة دائماً أكبر من أو تساوي طاقة الحالة الأرضية الحقيقية. هذا يعني أن إيجاد الحالة الأرضية يصبح مسألة تحسين: صغّر الطاقة المقاسة على جميع الحالات التجريبية الممكنة.",
      },
      {
        question: "Why is simulating nitrogenase a significant target for quantum computing?",
        question_ar: "لماذا محاكاة النيتروجيناز هدف مهم للحوسبة الكمومية؟",
        options: ["It is the simplest possible molecule", "Understanding its quantum mechanism could enable room-temperature nitrogen fixation, with enormous energy and food security implications", "It is the only molecule that contains quantum entanglement", "Classical computers can already simulate it, but quantum computers would be faster"],
        options_ar: ["إنه أبسط جزيء ممكن", "فهم آليته الكمومية قد يُتيح تثبيت النيتروجين في درجة حرارة الغرفة، مع تداعيات ضخمة على الطاقة والأمن الغذائي", "إنه الجزيء الوحيد الذي يحتوي على تشابك كمومي", "يمكن للحواسيب الكلاسيكية بالفعل محاكاته، لكن الكمومية ستكون أسرع"],
        correctIndex: 1,
        explanation: "Nitrogenase is the enzyme that performs biological nitrogen fixation — converting atmospheric nitrogen to ammonia at room temperature. Industrial fixation (Haber-Bosch) consumes 1-2% of global energy. Understanding nitrogenase's quantum mechanism well enough to replicate it artificially could have transformative implications for energy use and food production. Its active site is too complex for classical exact simulation.",
        explanation_ar: "النيتروجيناز هو الإنزيم الذي يُجري تثبيت النيتروجين البيولوجي — تحويل نيتروجين الغلاف الجوي إلى أمونيا في درجة حرارة الغرفة. التثبيت الصناعي (هابر-بوش) يستهلك 1-2% من الطاقة العالمية. فهم الآلية الكمومية للنيتروجيناز بدرجة كافية لتكرارها اصطناعياً قد يكون له تداعيات تحويلية على استخدام الطاقة وإنتاج الغذاء.",
      },
    ],
  },
];

export const TOTAL_DAYS = LESSONS.length;

export function getLessonById(id: string): LessonModule | undefined {
  return LESSONS.find((l) => l.id === id);
}

const STORAGE_KEY = "quantum_program_start";

export function getProgramStartDate(): string | null {
  return localStorage.getItem(STORAGE_KEY);
}

export function setProgramStartDate(): string {
  const date = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, date);
  return date;
}

export function getCurrentDay(startDateISO: string): number {
  const start = new Date(startDateISO);
  const now = new Date();
  const diffMs = now.getTime() - start.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  return Math.min(Math.max(diffDays + 1, 1), TOTAL_DAYS);
}
