import type { LessonModule } from "../lesson-types";

export const lesson1: LessonModule = {
  id: "qubits-intro",
  title: "Qubits",
  title_ar: "الكيوبتات",
  description: "Start with a 100-year-old experiment that broke classical physics, and meet the qubit.",
  description_ar: "ابدأ بتجربة عمرها نحو مئة عام كسرت الفيزياء الكلاسيكية، وتعرّف على الكيوبت.",
  topics: ["Stern–Gerlach", "Bits vs qubits", "Measurement", "Bloch sphere"],
  topics_ar: ["تجربة شتيرن وغيرلاخ", "البتات والكيوبتات", "القياس", "كرة بلوخ"],
  difficulty: "Beginner",
  dayIndex: 1,
  practice: [
    {
      id: "qubits-intro-1",
      kind: "bloch",
      prompt: "Make the qubit certain to measure 1 (P(|1⟩) = 100%).",
      prompt_ar: "اجعل الكيوبت يعطي 1 بيقين (احتمال |1⟩ = 100%).",
      hint: "|1⟩ is the South pole of the sphere.",
      hint_ar: "|1⟩ هو القطب الجنوبي للكرة.",
      spec: { target: { theta: Math.PI, phi: 0 }, tolerance: 0.1 },
    },
    {
      id: "qubits-intro-2",
      kind: "bloch",
      prompt: "Make a 50/50 state that points along +X (this is the state |+⟩).",
      prompt_ar: "اجعل حالة 50/50 تشير نحو المحور +X (وهي الحالة |+⟩).",
      hint: "Put the arrow on the equator (θ = π/2) with φ = 0.",
      hint_ar: "ضع السهم على خط الاستواء (θ = π/2) مع φ = 0.",
      spec: { target: { theta: Math.PI / 2, phi: 0 }, tolerance: 0.15 },
    },
    {
      id: "qubits-intro-3",
      kind: "bloch",
      prompt: "Find a state with about a 25% chance of measuring 0.",
      prompt_ar: "جد حالة احتمال الحصول على 0 فيها نحو 25%.",
      hint: "The arrow must be closer to the South pole than to the North pole. Watch the P(|0⟩) number change as you move θ.",
      hint_ar: "يجب أن يكون السهم أقرب إلى القطب الجنوبي منه إلى الشمالي. راقب تغيّر P(|0⟩) وأنت تحرّك θ.",
      spec: { p0: 0.25, tolerance: 0.04 },
    },
    {
      id: "qubits-intro-4",
      kind: "bloch",
      prompt: "Make |−⟩: it is also 50/50, but on the opposite side of the equator from |+⟩.",
      prompt_ar: "اجعل الحالة |−⟩: وهي أيضاً 50/50 لكنها على الجانب المقابل من خط الاستواء بالنسبة إلى |+⟩.",
      hint: "Same height as |+⟩, but turn φ half way round (φ = π).",
      hint_ar: "الارتفاع نفسه كما في |+⟩ لكن أدِر φ نصف دورة (φ = π).",
      spec: { target: { theta: Math.PI / 2, phi: Math.PI }, tolerance: 0.15 },
    },
  ],
  content: [
    {
      id: "q1-1",
      title: "A beam of silver atoms",
      title_ar: "حزمة من ذرات الفضة",
      body: `In 1922, in Frankfurt, Otto Stern and Walther Gerlach fired a beam of silver atoms through a strong, uneven magnet and caught them on a glass plate.

Every atom behaves like a tiny compass needle, and physics at the time said the needles could point any which way. So the atoms should have landed in one smooth smear, a vertical streak.

What would you expect to see on the plate? Decide, then test it on the next page.`,
      body_ar: `في عام 1922، في مدينة فرانكفورت، أطلق أوتو شتيرن ووالتر غيرلاخ حزمة من ذرات الفضة عبر مغناطيس قوي غير منتظم، والتقطاها على لوح زجاجي.

تتصرف كل ذرة كإبرة بوصلة صغيرة، وكانت الفيزياء في ذلك الوقت تقول إن الإبر قد تشير إلى أي اتجاه. لذلك كان المتوقع أن تسقط الذرات في بقعة متصلة واحدة، أي خط عمودي ممتد.

ماذا تتوقع أن ترى على اللوح؟ قرّر، ثم اختبر ذلك في الصفحة التالية.`,
      visualHint: "none",
    },
    {
      id: "q1-exp",
      title: "Experiment: ask twice",
      title_ar: "تجربة: اسأل مرتين",
      body: `Predict first. Write down what you expect from the last magnet in each chain:

• Z → Z: ask "up or down?" twice.
• Z → X: ask up/down, then sideways.
• Z → X → Z: up/down, sideways, then up/down again.

Now run all the chains and compare.

Explain what you saw:
1. Which chain gave a certain answer at the last magnet? Why?
2. In Z → X → Z, every atom entering the last magnet had once answered "Z+". What happened to that answer?
3. The counts are never exactly half. Fire again: how much do they wobble around 500 out of 1,000?`,
      body_ar: `توقّع أولاً. اكتب ما تنتظره من المغناطيس الأخير في كل سلسلة:

• Z → Z: اسأل «أعلى أم أسفل؟» مرتين.
• Z → X: اسأل أعلى/أسفل ثم السؤال الجانبي.
• Z → X → Z: أعلى/أسفل، ثم جانبي، ثم أعلى/أسفل من جديد.

الآن شغّل كل السلاسل وقارن.

فسّر ما رأيت:
1. أي سلسلة أعطت إجابة مؤكدة عند المغناطيس الأخير؟ ولماذا؟
2. في Z → X → Z، كل ذرة دخلت المغناطيس الأخير كانت قد أجابت «Z+» سابقاً. ماذا حدث لتلك الإجابة؟
3. العدد لا يكون النصف تماماً. أطلق من جديد: كم يتأرجح حول 500 من 1,000؟`,
      reveal: `Instead the plate showed two clean spots. Every single atom was pushed either up or down, never partway. The atom had been forced to answer a yes-or-no question: "are you pointing up or down?"

Later experiments and theory revealed something even stranger. Take only the atoms that said "up", and ask them the same question about a sideways direction. Now half say "left" and half say "right", at random, even though you had just found out which way they pointed. And if you now ask the up/down question again, the answer is random once more. The sideways question wiped out what you knew.

Nothing about a spinning magnet in everyday life behaves like that. That yes/no answer is exactly what we will call a qubit.`,
      reveal_ar: `لكن اللوح أظهر نقطتين واضحتين فقط. كل ذرة دُفعت إما إلى الأعلى وإما إلى الأسفل، ولم تتوقف أي ذرة في منتصف الطريق. أُجبرت الذرة على الإجابة عن سؤال بنعم أو لا: "هل تشيرين إلى الأعلى أم الأسفل؟"

وكشفت تجارب ونظرية لاحقة ما هو أغرب. خذ الذرات التي أجابت "أعلى" فقط، واسألها السؤال نفسه عن اتجاه جانبي. سيجيب نصفها "يسار" ونصفها "يمين" عشوائياً، مع أنك عرفت للتو اتجاهها. وإذا أعدت سؤال أعلى/أسفل بعد ذلك، تصبح الإجابة عشوائية من جديد. لقد محا السؤال الجانبي ما كنت تعرفه.

لا شيء في مغناطيس يدور في حياتنا اليومية يتصرف هكذا. وهذه الإجابة بنعم أو لا هي بالضبط ما سنسميه كيوبتاً.`,
      visualHint: "none",
      experiment: "stern-gerlach",
    },
    {
      id: "q1-2",
      title: "A bit that can lean",
      title_ar: "بت يستطيع أن يميل",
      body: `A normal bit is a light switch: 0 or 1, and you can look at it a million times without changing it.

A qubit also gives only 0 or 1 when you look. But before you look, it is described by two numbers called amplitudes, α and β, which say how strongly it leans toward each answer:

|ψ⟩ = α|0⟩ + β|1⟩

The rule that connects leaning to odds:
• chance of 0 = |α|²
• chance of 1 = |β|²
• the two chances add up to 100%

Example: α = 0.6 and β = 0.8. Then P(0) = 0.36 and P(1) = 0.64, and 0.36 + 0.64 = 1 ✓.

Amplitudes can even be negative. A minus sign changes nothing about the odds right now, but in the next lesson you will see it change everything.

One warning, because it is the most common mistake: a qubit is NOT "really 0 or 1, we just don't know which". If that were true, no experiment could tell the difference. Lesson 2 shows an experiment that can.`,
      body_ar: `البت العادي مثل مفتاح الإضاءة: 0 أو 1، ويمكنك النظر إليه مليون مرة دون أن تغيّره.

والكيوبت أيضاً لا يعطيك إلا 0 أو 1 عندما تنظر إليه. لكن قبل أن تنظر، تُوصَف حالته بعددين يسميان السعتين (amplitudes)، α وβ، يبيّنان مدى ميله نحو كل إجابة:

|ψ⟩ = α|0⟩ + β|1⟩

والقاعدة التي تربط الميل بالاحتمال:
• احتمال 0 = |α|²
• احتمال 1 = |β|²
• مجموع الاحتمالين 100%

مثال: α = 0.6 وβ = 0.8. إذن P(0) = 0.36 وP(1) = 0.64، و0.36 + 0.64 = 1 ✓.

يمكن أن تكون السعات سالبة أيضاً. الإشارة السالبة لا تغيّر الاحتمالات الآن، لكنك سترى في الدرس القادم كيف تغيّر كل شيء.

وتحذير لأنه أكثر خطأ شيوعاً: الكيوبت ليس "في الحقيقة 0 أو 1 ونحن لا نعرف أيهما". لو كان كذلك لما استطاعت أي تجربة التمييز بين الحالتين. وسيعرض الدرس الثاني تجربة تستطيع ذلك.`,
      visualHint: "bloch",
      blochState: { theta: 0, phi: 0 },
    },
    {
      id: "q1-3",
      title: "Looking changes it",
      title_ar: "النظر يغيّر الحالة",
      body: `Measuring a qubit is the moment of truth, and it has three rules.

1. You only ever see 0 or 1. You never see α or β directly.
2. Which one you see is random, with the odds from the last page.
3. After you look, the qubit stays at the answer you saw. This is called collapse. Measure again and you will get the same result.

So how does anyone know the amplitudes exist? By repeating. Prepare the same qubit 1,000 times and measure each one. With α = 0.6 you will see 0 about 360 times and 1 about 640 times. The pattern of results reveals the amplitudes; a single result reveals almost nothing.

This is why you cannot "copy the qubit first and measure the copy a thousand times". A famous result, the no-cloning theorem, says that an unknown quantum state cannot be copied perfectly. It will be the secret ingredient of quantum cryptography in Lesson 4.

Back to Stern and Gerlach: their atom was answering "up or down?", the measurement of a qubit. Asking a sideways question was measuring in a different way, and collapse destroyed the earlier answer.`,
      body_ar: `قياس الكيوبت لحظة الحقيقة، وله ثلاث قواعد.

1. لا ترى إلا 0 أو 1. ولا ترى α أو β مباشرة أبداً.
2. أيهما سترى أمر عشوائي، بالاحتمالات الواردة في الصفحة السابقة.
3. بعد أن تنظر، يبقى الكيوبت عند الإجابة التي رأيتها. وهذا يسمى الانهيار (collapse). أعد القياس وستحصل على النتيجة نفسها.

فكيف يعرف أحد أن السعات موجودة؟ بالتكرار. حضّر الكيوبت نفسه 1000 مرة وقس كلاً منها. مع α = 0.6 سترى 0 نحو 360 مرة و1 نحو 640 مرة. نمط النتائج يكشف السعات، أما نتيجة واحدة فلا تكشف شيئاً تقريباً.

ولهذا لا يمكنك "نسخ الكيوبت أولاً ثم قياس النسخة ألف مرة". فهناك نتيجة شهيرة تسمى مبرهنة عدم الاستنساخ (no-cloning) تقول إن الحالة الكمومية المجهولة لا يمكن نسخها نسخاً كاملاً. وستكون هذه هي المكوّن السري للتشفير الكمومي في الدرس الرابع.

ولنعد إلى شتيرن وغيرلاخ: كانت ذرتهما تجيب عن "أعلى أم أسفل؟"، وهذا قياس كيوبت. أما السؤال الجانبي فكان قياساً بطريقة أخرى، وقد دمّر الانهيارُ الإجابةَ السابقة.`,
      visualHint: "none",
    },
    {
      id: "q1-4",
      title: "A globe for a qubit",
      title_ar: "كرة أرضية للكيوبت",
      body: `Every pure qubit state can be drawn as an arrow from the centre of a sphere to its surface. This is the Bloch sphere, and you can drag the one beside this text.

• North pole = |0⟩. The qubit will say 0 every time.
• South pole = |1⟩. The qubit will say 1 every time.
• Equator = a perfect 50/50.
• In between, the closer to the north, the more likely a 0:  P(0) = cos²(θ/2), where θ is the angle down from the north pole.

The east-west position around the globe is called φ, the phase. Notice something odd: moving around the equator does not change the odds at all. |+⟩ and |−⟩ are both 50/50 yet they are different states, on opposite sides of the globe.

Why does a difference that no single measurement can see matter? Because in the next lesson gates will turn that hidden difference into a visible one. It is the qubit's secret weapon.

Press the preset buttons below the sphere and watch where each state lands.`,
      body_ar: `يمكن رسم كل حالة كيوبت نقية على شكل سهم من مركز كرة إلى سطحها. هذه هي كرة بلوخ، ويمكنك سحب الكرة المجاورة لهذا النص.

• القطب الشمالي = |0⟩. سيعطي الكيوبت 0 في كل مرة.
• القطب الجنوبي = |1⟩. سيعطي الكيوبت 1 في كل مرة.
• خط الاستواء = 50/50 تماماً.
• وبينهما، كلما اقتربت من الشمال زاد احتمال 0:  P(0) = cos²(θ/2)، حيث θ الزاوية النازلة من القطب الشمالي.

ويسمى الموضع شرقاً وغرباً حول الكرة φ، أي الطور (phase). لاحظ أمراً غريباً: التحرك على خط الاستواء لا يغيّر الاحتمالات إطلاقاً. فالحالتان |+⟩ و|−⟩ كلتاهما 50/50 لكنهما حالتان مختلفتان، على جانبين متقابلين من الكرة.

فلماذا يهم فرق لا يراه أي قياس منفرد؟ لأن البوابات في الدرس القادم ستحوّل هذا الفرق الخفي إلى فرق مرئي. إنه السلاح السري للكيوبت.

اضغط أزرار الحالات الجاهزة تحت الكرة وراقب أين تقع كل حالة.`,
      visualHint: "bloch",
      blochState: { theta: Math.PI / 2, phi: 0 },
    },
    {
      id: "q1-5",
      title: "What is a qubit made of?",
      title_ar: "مم يُصنع الكيوبت؟",
      body: `Anything with two distinguishable states that you can control precisely can be a qubit. Engineers have tried many:

• Superconducting circuits, cooled to about 0.01 degrees above absolute zero, where electrons flow with no resistance and the whole circuit behaves like one quantum object.
• Single atoms held in place by laser beams. In 2026 an Aramco and Pasqal machine of this kind, with 200 atoms, was switched on in Saudi Arabia.
• Trapped ions floating in electric fields.
• Single particles of light, called photons.

All of them face the same enemy: the environment. A stray vibration, a bit of heat or a passing radio wave acts like an accidental measurement, and the qubit collapses before the calculation is done. This is called decoherence, and fighting it is the biggest engineering challenge in the field.

Remember the Stern–Gerlach lesson: looking, even by accident, changes a quantum state. A quantum computer is a machine built to keep from "looking" until the right moment.

Your turn: open the Practice tab and set a qubit to |1⟩, |+⟩, |−⟩ and to a state with only a 25% chance of 0.`,
      body_ar: `يصلح أي شيء له حالتان يمكن التمييز بينهما والتحكم بهما بدقة ليكون كيوبتاً. وقد جرّب المهندسون أشياء كثيرة:

• دوائر فائقة التوصيل مبرّدة إلى نحو 0.01 درجة فوق الصفر المطلق، حيث تجري الإلكترونات بلا مقاومة وتتصرف الدائرة كلها كجسم كمومي واحد.
• ذرات منفردة تثبّتها حزم الليزر. وفي عام 2026 تم تشغيل حاسوب من هذا النوع بـ 200 ذرة، من أرامكو وPasqal، في السعودية.
• أيونات محتجزة تطفو في حقول كهربائية.
• جسيمات منفردة من الضوء تسمى الفوتونات.

وتواجه كلها العدو نفسه: البيئة. فاهتزاز عابر أو قدر من الحرارة أو موجة راديو تعمل كقياس عرضي، فينهار الكيوبت قبل أن ينتهي الحساب. ويسمى هذا فقدان الترابط (decoherence)، ومحاربته أكبر تحدٍّ هندسي في هذا المجال.

تذكّر درس شتيرن وغيرلاخ: النظر، ولو بالمصادفة، يغيّر الحالة الكمومية. والحاسوب الكمومي آلة صُنعت لتمتنع عن "النظر" حتى اللحظة المناسبة.

دورك الآن: افتح تبويب التدريب واضبط كيوبتاً على |1⟩ و|+⟩ و|−⟩ وعلى حالة احتمال 0 فيها 25% فقط.`,
      visualHint: "none",
    },
  ],
  faqs: [
    {
      question: "Is a qubit really 0 and 1 at the same time?",
      question_ar: "هل الكيوبت فعلاً 0 و1 في الوقت نفسه؟",
      answer: "That phrase is a shortcut and it can mislead. A better description: before measurement the qubit has a definite state, a particular arrow on the Bloch sphere, but that state is not a definite answer to the question 'is it 0 or 1?'. Only measuring forces a single answer.",
      answer_ar: "هذه العبارة اختصار وقد تضلّل. الوصف الأفضل: قبل القياس يكون للكيوبت حالة محددة، هي سهم معيّن على كرة بلوخ، لكنها ليست إجابة محددة عن سؤال 'هل هو 0 أم 1؟'. القياس وحده يفرض إجابة واحدة.",
    },
    {
      question: "Why can amplitudes be negative?",
      question_ar: "لماذا يمكن أن تكون السعات سالبة؟",
      answer: "Because they are not probabilities, they are the raw ingredient from which probabilities are made by squaring. A minus sign is invisible to one measurement, but when two paths meet, a plus and a minus can cancel out. That cancelling is called interference and quantum computers depend on it.",
      answer_ar: "لأنها ليست احتمالات، بل المادة الخام التي تُصنع منها الاحتمالات بالتربيع. الإشارة السالبة لا يراها قياس واحد، لكن عندما يلتقي مساران يمكن للموجب والسالب أن يلغي كلٌّ منهما الآخر. ويسمى هذا الإلغاء تداخلاً (interference)، وتعتمد عليه الحواسيب الكمومية.",
    },
    {
      question: "If I can only see 0 or 1, how do we know the amplitudes are real?",
      question_ar: "إذا كنا لا نرى إلا 0 أو 1، فكيف نعرف أن السعات حقيقية؟",
      answer: "Two ways. Repeating the experiment many times reveals the odds. And interference experiments, which you will build in Lesson 2, give results that are impossible unless the amplitudes, including their signs, are real.",
      answer_ar: "بطريقتين. تكرار التجربة مرات كثيرة يكشف الاحتمالات. وتجارب التداخل، التي ستبنيها في الدرس الثاني، تعطي نتائج مستحيلة ما لم تكن السعات، بما فيها إشاراتها، حقيقية.",
    },
    {
      question: "Why do real quantum computers have so few qubits?",
      question_ar: "لماذا يملك الحاسوب الكمومي الحقيقي عدداً قليلاً جداً من الكيوبتات؟",
      answer: "Every extra qubit has to be controlled precisely and kept from touching the environment. Today's machines have tens to hundreds of good qubits, and errors build up quickly. Making many reliable qubits is the main challenge in the field.",
      answer_ar: "كل كيوبت إضافي يجب التحكم به بدقة وإبعاده عن البيئة. تملك الآلات اليوم عشرات إلى مئات الكيوبتات الجيدة، وتتراكم الأخطاء بسرعة. وصنع كيوبتات كثيرة موثوقة هو التحدي الرئيسي في هذا المجال.",
    },
  ],
  quiz: [
    {
      question: "What did Stern and Gerlach see on the plate?",
      question_ar: "ماذا رأى شتيرن وغيرلاخ على اللوح؟",
      options: ["A smooth smear", "Two separate spots", "Nothing at all", "One spot in the middle"],
      options_ar: ["بقعة متصلة ممتدة", "نقطتين منفصلتين", "لا شيء إطلاقاً", "نقطة واحدة في الوسط"],
      correctIndex: 1,
      explanation: "Every atom was deflected up or down, never partway. That two-outcome behaviour is what a qubit measurement looks like.",
      explanation_ar: "انحرفت كل ذرة إلى الأعلى أو الأسفل ولم تتوقف في منتصف الطريق. وهذا السلوك ذو النتيجتين هو شكل قياس الكيوبت.",
    },
    {
      question: "A qubit has α = 0.6 and β = 0.8. What is the chance of measuring 1?",
      question_ar: "كيوبت فيه α = 0.6 وβ = 0.8. ما احتمال قياس 1؟",
      options: ["80%", "60%", "64%", "36%"],
      options_ar: ["80%", "60%", "64%", "36%"],
      correctIndex: 2,
      explanation: "The chance is |β|² = 0.8² = 0.64, so 64%. (36% is the chance of 0.)",
      explanation_ar: "الاحتمال هو |β|² = 0.8² = 0.64 أي 64%. (أما 36% فهو احتمال 0.)",
    },
    {
      question: "You measure a qubit and get 1. You measure it again straight away. What do you get?",
      question_ar: "قست كيوبتاً فحصلت على 1. ثم قسته مباشرة مرة ثانية. ماذا تحصل؟",
      options: ["Always 1", "Always 0", "A fresh 50/50 coin flip", "Depends on α"],
      options_ar: ["1 دائماً", "0 دائماً", "رمي عملة جديد 50/50", "يعتمد على α"],
      correctIndex: 0,
      explanation: "Measurement collapses the qubit to the answer you saw, so repeating the same measurement gives the same result.",
      explanation_ar: "يُنهي القياس تراكب الكيوبت إلى الإجابة التي رأيتها، فتكرار القياس نفسه يعطي النتيجة نفسها.",
    },
    {
      question: "Where on the Bloch sphere is a perfectly 50/50 qubit?",
      question_ar: "أين يقع الكيوبت 50/50 تماماً على كرة بلوخ؟",
      options: ["North pole", "South pole", "Anywhere on the equator", "At the centre"],
      options_ar: ["القطب الشمالي", "القطب الجنوبي", "في أي مكان على خط الاستواء", "في المركز"],
      correctIndex: 2,
      explanation: "On the equator θ = 90°, so P(0) = cos²(45°) = 0.5. Different points on the equator differ in phase φ, not in odds.",
      explanation_ar: "على خط الاستواء θ = 90° فيكون P(0) = cos²(45°) = 0.5. والنقاط المختلفة على خط الاستواء تختلف في الطور φ لا في الاحتمالات.",
    },
    {
      question: "Why can't we copy an unknown qubit and measure the copies?",
      question_ar: "لماذا لا يمكننا نسخ كيوبت مجهول وقياس النسخ؟",
      options: [
        "Copying machines are too slow",
        "The no-cloning theorem says unknown quantum states cannot be copied perfectly",
        "Qubits are too small to see",
        "It is allowed, we just don't bother",
      ],
      options_ar: [
        "آلات النسخ بطيئة جداً",
        "مبرهنة عدم الاستنساخ تقول إن الحالات الكمومية المجهولة لا يمكن نسخها نسخاً كاملاً",
        "الكيوبتات أصغر من أن تُرى",
        "هذا مسموح لكننا لا نكترث",
      ],
      correctIndex: 1,
      explanation: "No-cloning is a law of quantum mechanics. It is why quantum messages cannot be secretly copied, which Lesson 4 turns into security.",
      explanation_ar: "عدم الاستنساخ قانون من قوانين ميكانيكا الكم. ولهذا لا يمكن نسخ الرسائل الكمومية سراً، وهو ما يحوّله الدرس الرابع إلى أمان.",
    },
    {
      question: "In the chain Z → X → Z, what comes out of the last magnet?",
      question_ar: "في السلسلة Z → X → Z، ماذا يخرج من المغناطيس الأخير؟",
      options: ["All Z+", "All Z−", "About half Z+ and half Z−", "Nothing"],
      options_ar: ["كلها Z+", "كلها Z−", "نحو نصفها Z+ ونصفها Z−", "لا شيء"],
      correctIndex: 2,
      explanation: "The X measurement leaves the atom in an X state, which is 50/50 for the Z question.",
      explanation_ar: "يترك قياس X الذرة في حالة من حالات X، وهي 50/50 بالنسبة لسؤال Z.",
    },
  ],
};
