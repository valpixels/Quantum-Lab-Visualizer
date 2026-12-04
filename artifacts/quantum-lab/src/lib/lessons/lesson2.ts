import type { LessonModule } from "../lesson-types";
import { previewGate } from "../lesson-types";

export const lesson2: LessonModule = {
  id: "superposition",
  title: "Superposition & Gates",
  title_ar: "التراكب والبوابات",
  description: "Give a qubit instructions, discover the experiment that proves it is not secretly 0 or 1, and write your first quantum code.",
  description_ar: "أعطِ الكيوبت تعليمات، واكتشف التجربة التي تثبت أنه ليس سراً 0 أو 1، واكتب أول شيفرة كمومية لك.",
  topics: ["Quantum gates", "Hadamard", "Interference", "Double slit", "The Z gate", "Your first program", "Loops"],
  topics_ar: ["البوابات الكمومية", "هادامار", "التداخل", "الشق المزدوج", "بوابة Z", "برنامجك الأول", "الحلقات"],
  difficulty: "Beginner",
  dayIndex: 2,
  practice: [
    {
      id: "superposition-1",
      kind: "circuit",
      prompt: "Build a circuit that always measures 1 (the quantum NOT).",
      prompt_ar: "ابنِ دائرة تعطي 1 دائماً (NOT الكمومية).",
      hint: "One X gate is enough.",
      hint_ar: "بوابة X واحدة تكفي.",
      numSteps: 6,
      palette: ["X", "H", "Z"],
      spec: { numQubits: 1, expect: { "1": 1 }, requireGates: ["X"] },
    },
    {
      id: "superposition-2",
      kind: "circuit",
      prompt: "Build a circuit that gives 0 or 1 with a 50/50 chance.",
      prompt_ar: "ابنِ دائرة تعطي 0 أو 1 باحتمال 50/50.",
      hint: "Use the Hadamard (H) gate.",
      hint_ar: "استخدم بوابة هادامار (H).",
      numSteps: 6,
      palette: ["X", "H", "Z"],
      spec: { numQubits: 1, expect: { "0": 0.5, "1": 0.5 }, requireGates: ["H"] },
    },
    {
      id: "superposition-3",
      kind: "circuit",
      prompt: "Use two H gates so the result is always 0 again (interference!).",
      prompt_ar: "استخدم بوابتي H بحيث تكون النتيجة 0 دائماً مرة أخرى (تداخل!).",
      hint: "Put one H right after the other on the same wire.",
      hint_ar: "ضع بوابة H مباشرة بعد الأخرى على السلك نفسه.",
      numSteps: 6,
      palette: ["X", "H", "Z"],
      spec: { numQubits: 1, expect: { "0": 1 }, requireGates: ["H", "H"] },
    },
    {
      id: "superposition-4",
      kind: "circuit",
      prompt: "Use H, then Z, then H so the result is always 1, just like an X gate.",
      prompt_ar: "استخدم H ثم Z ثم H بحيث تكون النتيجة 1 دائماً، تماماً كبوابة X.",
      hint: "Place the three gates in order, one per column: H, Z, H.",
      hint_ar: "ضع البوابات الثلاث بالترتيب، واحدة في كل عمود: H ثم Z ثم H.",
      challenge: true,
      numSteps: 6,
      palette: ["X", "H", "Z"],
      spec: { numQubits: 1, expect: { "1": 1 }, requireGates: ["H", "H", "Z"] },
    },
    {
      id: "superposition-5",
      kind: "code",
      prompt: "Code: use a for loop to apply H twice, so the qubit always measures 0.",
      prompt_ar: "برمجة: استخدم حلقة for لتطبيق H مرتين، بحيث يعطي الكيوبت 0 دائماً.",
      hint: "Inside the loop, indented, write qc.h(0). Then set range(...) to 2.",
      hint_ar: "داخل الحلقة، مع إزاحة، اكتب qc.h(0). ثم اجعل range(...) تساوي 2.",
      starter: "qc = Circuit(1)\n\nfor i in range(1):\n    qc.h(0)\n",
      requireText: ["for"],
      spec: { numQubits: 1, expect: { "0": 1 } },
    },
    {
      id: "superposition-6",
      kind: "code",
      prompt: "Code: put 3 qubits into an equal superposition using a loop. All 8 results (000 to 111) should be equally likely.",
      prompt_ar: "برمجة: ضع 3 كيوبتات في تراكب متساوٍ باستخدام حلقة. يجب أن تكون النتائج الثماني (من 000 إلى 111) متساوية الاحتمال.",
      hint: "The loop variable i can be used as the qubit number: qc.h(i).",
      hint_ar: "يمكن استخدام متغير الحلقة i كرقم للكيوبت: qc.h(i).",
      starter: "n = 3\nqc = Circuit(n)\n\n# apply H to every qubit\n",
      requireText: ["for"],
      spec: {
        numQubits: 3,
        expect: { "000": 0.125, "001": 0.125, "010": 0.125, "011": 0.125, "100": 0.125, "101": 0.125, "110": 0.125, "111": 0.125 },
      },
    },
  ],
  content: [
    {
      id: "q2-1",
      title: "Instructions for a qubit",
      title_ar: "تعليمات للكيوبت",
      body: `A quantum program is a recipe. You start the qubit at |0⟩ (the north pole of the Bloch sphere), then apply a sequence of steps called gates. Each gate turns the arrow in a precise way.

In a circuit diagram time runs from left to right, and each horizontal line is one qubit.

The simplest gate is X. It turns the arrow half way round the globe: |0⟩ becomes |1⟩ and |1⟩ becomes |0⟩. It is the quantum version of NOT.

X is reversible: apply it twice and you are back where you started. That is a rule for every quantum gate, because the laws of physics inside an isolated quantum system can always be run backwards. (Measurement is the one exception, and it is not a gate.)

Try it: open the Circuit Lab, pick X, click a cell on the first wire, and press Run.`,
      body_ar: `البرنامج الكمومي وصفة. تبدأ بالكيوبت عند |0⟩ (القطب الشمالي لكرة بلوخ)، ثم تطبّق سلسلة من الخطوات تسمى البوابات. كل بوابة تدير السهم بطريقة دقيقة.

في مخطط الدائرة يسير الزمن من اليسار إلى اليمين، وكل خط أفقي هو كيوبت واحد.

أبسط البوابات هي X. إنها تدير السهم نصف دورة حول الكرة: يصبح |0⟩ هو |1⟩ ويصبح |1⟩ هو |0⟩. إنها النسخة الكمومية من NOT.

والبوابة X عكوسة: طبّقها مرتين فتعود إلى ما بدأت منه. وهذه قاعدة تنطبق على كل بوابة كمومية، لأن قوانين الفيزياء داخل نظام كمومي معزول يمكن تشغيلها دائماً إلى الوراء. (القياس هو الاستثناء الوحيد، وهو ليس بوابة.)

جرّب بنفسك: افتح مختبر الدوائر، واختر X، وانقر خلية على السلك الأول، ثم اضغط تشغيل.`,
      visualHint: "circuit",
      circuit: { numQubits: 1, numSteps: 4, gates: [previewGate("l2-x", "X", 0, 0)] },
    },
    {
      id: "q2-2",
      title: "Cutting the coin in half",
      title_ar: "تقسيم العملة إلى نصفين",
      body: `The gate that makes quantum computing interesting is the Hadamard gate, written H.

Start with |0⟩ and apply H. The arrow swings from the north pole down to the equator, to the state called |+⟩:

|+⟩ = (|0⟩ + |1⟩) / √2

Both amplitudes are 1/√2 ≈ 0.707, and 0.707² = 0.5, so a measurement now gives 0 or 1 with a 50/50 chance. This is a superposition: not a secret answer, but a state that leans equally toward both.

Apply H to |1⟩ instead and you get |−⟩ = (|0⟩ − |1⟩) / √2. Same 50/50 odds, but look at the minus sign. A measurement cannot tell |+⟩ and |−⟩ apart.

So far H looks like a fancy coin flip. If that were all it did, quantum computers would be a very expensive way to flip coins. The next page shows why it is not.`,
      body_ar: `البوابة التي تجعل الحوسبة الكمومية مثيرة هي بوابة هادامار، ويُرمز لها H.

ابدأ من |0⟩ وطبّق H. يتأرجح السهم من القطب الشمالي نزولاً إلى خط الاستواء، إلى الحالة المسماة |+⟩:

|+⟩ = (|0⟩ + |1⟩) / √2

كلتا السعتين 1/√2 ≈ 0.707، و0.707² = 0.5، لذا يعطي القياس الآن 0 أو 1 باحتمال 50/50. هذا هو التراكب (superposition): ليس إجابة سرية، بل حالة تميل بالتساوي نحو الاثنين.

وإذا طبّقت H على |1⟩ بدلاً من ذلك تحصل على |−⟩ = (|0⟩ − |1⟩) / √2. الاحتمالات نفسها 50/50، لكن انظر إلى الإشارة السالبة. فالقياس لا يستطيع التمييز بين |+⟩ و|−⟩.

حتى الآن تبدو H كأنها رمي عملة فاخر. لو كان هذا كل ما تفعله لكانت الحواسيب الكمومية طريقة باهظة جداً لرمي العملات. والصفحة التالية تُظهر لماذا ليس الأمر كذلك.`,
      visualHint: "bloch",
      blochState: { theta: Math.PI / 2, phi: 0 },
    },
    {
      id: "q2-exp",
      title: "Experiment: two slits, one electron",
      title_ar: "تجربة: شقّان وإلكترون واحد",
      body: `Is a superposition just a hidden coin? Before returning to gates, watch what happens when something has two routes to take.

Predict: electrons are fired one by one at a wall with two slits. What will the screen show after many hits, two bands or something else?

Run it:
1. Detector off. Fire until you have a few hundred electrons.
2. Switch the detector on (the screen clears) and fire again.
3. Compare the two pictures.`,
      body_ar: `هل التراكب مجرد عملة خفية؟ قبل العودة إلى البوابات، شاهد ما يحدث عندما يكون أمام شيء ما طريقان.

توقّع: تُطلق الإلكترونات واحداً واحداً على حاجز فيه شقان. ماذا ستُظهر الشاشة بعد ضربات كثيرة، شريطين أم شيئاً آخر؟

شغّلها:
1. الكاشف معطّل. أطلق حتى تجمع بضع مئات من الإلكترونات.
2. شغّل الكاشف (تُمسح الشاشة) وأطلق من جديد.
3. قارن الصورتين.`,
      reveal: `Connect it to your circuit:
• The two slits play the role of the two routes between a first and second H, as the next page shows.
• Dark stripes are places where the two amplitudes cancel, like the answer 1 in H·H.
• The detector records which route was taken. With that record, the routes can no longer cancel. In circuit terms, it is like measuring between two H gates: the result becomes 50/50.

"Detector" does not mean a person looking. Any physical record of the route is enough.`,
      reveal_ar: `اربطها بدائرتك:
• يؤدي الشقان دور الطريقين بين H أولى وH ثانية، كما تُظهر الصفحة التالية.
• الخطوط المظلمة مواضع تلغي فيها السعتان بعضهما، مثل الإجابة 1 في H·H.
• يسجّل الكاشف أي طريق سُلك. ومع هذا السجل لا يعود الطريقان قادرين على الإلغاء. وبلغة الدوائر يشبه ذلك القياس بين البوابتين: تصبح النتيجة 50/50.

«الكاشف» لا يعني شخصاً ينظر. يكفي أي سجل فيزيائي للطريق.`,
      visualHint: "none",
      experiment: "double-slit",
    },
    {
      id: "q2-3",
      title: "The surprise: do it twice",
      title_ar: "المفاجأة: افعلها مرتين",
      body: `Here is the experiment that settles the question from Lesson 1. Suppose H secretly made the qubit a random 0 or 1. Then a second H on a random 0 or 1 would give another random result, 50/50 again.

Run it: |0⟩ → H → H → measure. The answer is 0, every single time.

Why? Follow the amplitudes. After the first H the state is (|0⟩ + |1⟩)/√2. The second H turns each piece into a mix again:

• |0⟩ becomes (|0⟩ + |1⟩)/√2
• |1⟩ becomes (|0⟩ − |1⟩)/√2

Add them up, with the 1/√2 in front. The |0⟩ parts have the same sign and add: 1/2 + 1/2 = 1. The |1⟩ parts have opposite signs and cancel: 1/2 − 1/2 = 0.

There are two routes to the answer 1 and they cancel each other out. That is interference, the same thing that makes light waves cancel in the double-slit experiment. It only works because the amplitudes, minus signs included, are real. A hidden coin could never do this.

Interference is the engine of every quantum algorithm: arrange the gates so wrong answers cancel and right answers add up.`,
      body_ar: `هذه هي التجربة التي تحسم السؤال المطروح في الدرس الأول. افترض أن H تجعل الكيوبت سراً 0 أو 1 عشوائياً. إذن سيعطي تطبيق H ثانية على 0 أو 1 عشوائي نتيجة عشوائية أخرى، 50/50 من جديد.

شغّلها: |0⟩ ← H ← H ← قياس. الجواب هو 0 في كل مرة بلا استثناء.

لماذا؟ تتبّع السعات. بعد H الأولى تكون الحالة (|0⟩ + |1⟩)/√2. تحوّل H الثانية كل جزء إلى مزيج من جديد:

• |0⟩ يصبح (|0⟩ + |1⟩)/√2
• |1⟩ يصبح (|0⟩ − |1⟩)/√2

اجمعهما مع 1/√2 في المقدمة. أجزاء |0⟩ لها الإشارة نفسها فتجتمع: 1/2 + 1/2 = 1. وأجزاء |1⟩ إشارتاها متعاكستان فتلغيان بعضهما: 1/2 − 1/2 = 0.

هناك طريقان إلى الجواب 1 وهما يلغيان بعضهما. هذا هو التداخل (interference)، وهو ما يجعل موجات الضوء تلغي بعضها في تجربة الشقين. ولا يعمل إلا لأن السعات، بإشاراتها السالبة، حقيقية. ولا تستطيع عملة خفية أن تفعل ذلك أبداً.

والتداخل هو محرك كل خوارزمية كمومية: رتّب البوابات بحيث تلغي الإجابات الخاطئة بعضها وتجتمع الإجابات الصحيحة.`,
      visualHint: "circuit",
      circuit: { numQubits: 1, numSteps: 4, gates: [previewGate("l2-h1", "H", 0, 0), previewGate("l2-h2", "H", 0, 1)] },
    },
    {
      id: "q2-4",
      title: "Seeing the invisible sign",
      title_ar: "رؤية الإشارة الخفية",
      body: `Remember |+⟩ and |−⟩: same odds, different sign, and no measurement can tell them apart. Can we make the difference visible?

Yes, with the trick from the last page. H turns |+⟩ back into |0⟩, and it turns |−⟩ into |1⟩. So applying H just before measuring makes a hidden sign into a visible answer.

Now meet the Z gate. It leaves |0⟩ alone and flips the sign of the |1⟩ part. On |0⟩ it seems to do nothing. But look what happens when it sits between two Hadamards:

H, then Z, then H  →  the same as X

The qubit starts at |0⟩, H makes |+⟩, Z turns it into |−⟩ (a sign flip, invisible), and the last H makes the sign visible: the answer is 1.

This three-step pattern, "change something hidden, then reveal it", is how many quantum algorithms work. You will meet it again in Lesson 6.

There are other phase gates, S (a quarter turn around the equator) and T (an eighth turn). Two S gates make one Z, and four T gates make one Z too. Try it in code on the next pages.`,
      body_ar: `تذكّر |+⟩ و|−⟩: الاحتمالات نفسها، والإشارة مختلفة، ولا يستطيع أي قياس التمييز بينهما. هل يمكننا جعل الفرق مرئياً؟

نعم، بالحيلة التي رأيناها في الصفحة السابقة. تحوّل H الحالة |+⟩ إلى |0⟩، وتحوّل |−⟩ إلى |1⟩. لذا فإن تطبيق H قبل القياس مباشرة يحوّل الإشارة الخفية إلى إجابة مرئية.

والآن تعرّف على بوابة Z. إنها تترك |0⟩ كما هو وتقلب إشارة الجزء |1⟩. وعلى |0⟩ تبدو كأنها لا تفعل شيئاً. لكن انظر ماذا يحدث عندما توضع بين بوابتي هادامار:

H ثم Z ثم H  ←  مثل X تماماً

يبدأ الكيوبت عند |0⟩، وتصنع H الحالة |+⟩، وتحوّلها Z إلى |−⟩ (قلب إشارة غير مرئي)، وتجعل H الأخيرة الإشارة مرئية: الجواب هو 1.

وهذا النمط الثلاثي، "غيّر شيئاً مخفياً ثم اكشفه"، هو طريقة عمل كثير من الخوارزميات الكمومية. وستصادفه مجدداً في الدرس السادس.

وهناك بوابات طور أخرى، هي S (ربع دورة حول خط الاستواء) وT (ثُمن دورة). بوابتا S تصنعان Z واحدة، وأربع بوابات T تصنع Z أيضاً. جرّب ذلك بالشيفرة في الصفحات التالية.`,
      visualHint: "circuit",
      circuit: { numQubits: 1, numSteps: 4, gates: [previewGate("l2-a", "H", 0, 0), previewGate("l2-b", "Z", 0, 1), previewGate("l2-c", "H", 0, 2)] },
    },
    {
      id: "q2-5",
      title: "Your first quantum program",
      title_ar: "برنامجك الكمومي الأول",
      body: `Dragging gates is one way to build a circuit. The other is to write it. Here is the interference circuit as a program:

[code]
qc = Circuit(1)
qc.h(0)
qc.h(0)
[/code]

Read it line by line:
• Line 1 creates a circuit with 1 qubit and gives it a name, qc.
• qc.h(0) means "apply an H gate to qubit number 0". Programmers start counting at 0, so qubit 0 is the first one.
• The computer runs the lines from top to bottom, and the circuit grows from left to right in the same order. Order matters, because gates do not generally commute: H then Z is not the same as Z then H.

The lab speaks this language. Open the Circuit Lab, click the Code tab, type the program and press Run. Your gates appear on the Grid tab. And the other way round: build a circuit on the grid, press "Grid → code", and the lab writes the program for you.

If you make a typo, the lab shows the line number and a hint, for example if you write qc.hh(0). Bugs are normal; reading the message is the skill.

Other gates have the same shape: qc.x(0), qc.z(0), qc.s(0), qc.t(0). Open the cheat sheet in the Code tab for the rest.`,
      body_ar: `سحب البوابات طريقة لبناء الدائرة، والطريقة الأخرى أن تكتبها. وهذه دائرة التداخل على شكل برنامج:

[code]
qc = Circuit(1)
qc.h(0)
qc.h(0)
[/code]

اقرأه سطراً سطراً:
• السطر الأول ينشئ دائرة فيها كيوبت واحد ويعطيها اسماً هو qc.
• qc.h(0) تعني "طبّق بوابة H على الكيوبت رقم 0". يبدأ المبرمجون العدّ من 0، لذا فالكيوبت 0 هو الأول.
• يشغّل الحاسوب الأسطر من الأعلى إلى الأسفل، وتنمو الدائرة من اليسار إلى اليمين بالترتيب نفسه. والترتيب مهم لأن البوابات لا تتبادل الأماكن عموماً: H ثم Z ليست مثل Z ثم H.

ويتحدث المختبر هذه اللغة. افتح مختبر الدوائر، وانقر تبويب الشيفرة، واكتب البرنامج واضغط تشغيل. ستظهر بواباتك في تبويب الشبكة. وبالعكس: ابنِ دائرة على الشبكة، واضغط "من الشبكة إلى شيفرة"، فيكتب المختبر البرنامج لك.

وإذا أخطأت في الكتابة يعرض المختبر رقم السطر وتلميحاً، مثلاً إذا كتبت qc.hh(0). الأخطاء أمر طبيعي؛ والمهارة هي قراءة الرسالة.

وللبوابات الأخرى الشكل نفسه: qc.x(0) وqc.z(0) وqc.s(0) وqc.t(0). افتح الورقة المرجعية في تبويب الشيفرة لبقية الأوامر.`,
      visualHint: "none",
    },
    {
      id: "q2-6",
      title: "Let the computer repeat",
      title_ar: "دع الحاسوب يكرّر",
      body: `Programmers hate typing the same line twice. A for loop repeats lines for you:

[code]
qc = Circuit(1)
for i in range(2):
    qc.h(0)
[/code]

range(2) counts 0, 1, so the indented line runs twice. The indentation (four spaces) tells Python which lines are inside the loop.

Prediction time. What will happen with range(3)? With range(4)? Odd numbers of H leave a 50/50 qubit, even numbers return it to 0. Run it and check: a quick experiment beats an argument.

The loop variable i is a number you can use. And you can store numbers in variables:

[code]
n = 3
qc = Circuit(n)
for i in range(n):
    qc.h(i)
[/code]

This puts every one of 3 qubits into |+⟩. Now the three together can give any of 8 results, 000 to 111, all equally likely. Change n to 5 and you get 32 results from the same four lines of code. Remember this number: every qubit you add doubles the number of possibilities. That is the topic of the next lesson.

Practice tab: tasks 5 and 6 ask you to write these loops yourself.`,
      body_ar: `يكره المبرمجون كتابة السطر نفسه مرتين. وتكرر حلقة for الأسطر عنك:

[code]
qc = Circuit(1)
for i in range(2):
    qc.h(0)
[/code]

تعدّ range(2) القيمتين 0 و1، لذا يعمل السطر المُزاح مرتين. وتخبر الإزاحة (أربع مسافات) بايثون أي الأسطر داخل الحلقة.

حان وقت التوقع. ماذا سيحدث مع range(3)؟ ومع range(4)؟ العدد الفردي من بوابات H يترك كيوبتاً 50/50، والعدد الزوجي يعيده إلى 0. شغّله وتحقق: تجربة سريعة أفضل من جدال.

متغير الحلقة i رقم يمكنك استخدامه. ويمكنك تخزين الأعداد في متغيرات:

[code]
n = 3
qc = Circuit(n)
for i in range(n):
    qc.h(i)
[/code]

هذا يضع كل واحد من 3 كيوبتات في |+⟩. فيمكن للثلاثة معاً أن تعطي أياً من 8 نتائج، من 000 إلى 111، كلها متساوية الاحتمال. غيّر n إلى 5 فتحصل على 32 نتيجة من أسطر الشيفرة الأربعة نفسها. تذكّر هذا الرقم: كل كيوبت تضيفه يضاعف عدد الاحتمالات. وهذا موضوع الدرس القادم.

تبويب التدريب: المهمتان 5 و6 تطلبان منك كتابة هذه الحلقات بنفسك.`,
      visualHint: "none",
    },
  ],
  faqs: [
    {
      question: "Why do programmers start counting at 0?",
      question_ar: "لماذا يبدأ المبرمجون العدّ من 0؟",
      answer: "It is a long-standing convention in most programming languages: the first item is number 0, the second is number 1, and so on. Quantum circuits follow it, so range(3) gives 0, 1, 2 and the qubits of a 3-qubit circuit are called 0, 1 and 2.",
      answer_ar: "إنها قاعدة قديمة في معظم لغات البرمجة: العنصر الأول رقمه 0 والثاني رقمه 1 وهكذا. وتتبعها الدوائر الكمومية، فتعطي range(3) القيم 0 و1 و2 وتُسمّى كيوبتات دائرة من 3 كيوبتات 0 و1 و2.",
    },
    {
      question: "Does the order of gates matter?",
      question_ar: "هل ترتيب البوابات مهم؟",
      answer: "Usually, yes. Starting from |0⟩, H then Z ends at |−⟩, but Z then H ends at |+⟩. Those are different states, even though a single measurement cannot tell them apart. Gates on different qubits can swap places safely.",
      answer_ar: "عادةً نعم. بدءاً من |0⟩، تنتهي H ثم Z عند |−⟩، أما Z ثم H فتنتهي عند |+⟩. وهما حالتان مختلفتان، مع أن قياساً واحداً لا يستطيع التمييز بينهما. ويمكن للبوابات على كيوبتات مختلفة أن تتبادل أماكنها بأمان.",
    },
    {
      question: "|+⟩ and |−⟩ both give 50/50. Are they really different?",
      question_ar: "الحالتان |+⟩ و|−⟩ تعطيان 50/50. هل هما مختلفتان حقاً؟",
      answer: "Yes. Apply H to each and measure. |+⟩ becomes |0⟩ and |−⟩ becomes |1⟩, with certainty. Two states that always give different results under some test must be different states.",
      answer_ar: "نعم. طبّق H على كل منهما وقس. تصبح |+⟩ هي |0⟩ وتصبح |−⟩ هي |1⟩ بيقين. وحالتان تعطيان دائماً نتيجتين مختلفتين في اختبار ما لا بد أن تكونا مختلفتين.",
    },
    {
      question: "Should I use the grid or the code?",
      question_ar: "هل أستخدم الشبكة أم الشيفرة؟",
      answer: "Both describe the same circuit. The grid is great for exploring and seeing the shape. Code wins when the circuit is long or repetitive, because a loop can build 30 gates from 3 lines. Switch between them whenever you like.",
      answer_ar: "كلاهما يصف الدائرة نفسها. الشبكة ممتازة للاستكشاف ورؤية الشكل. والشيفرة تتفوق عندما تكون الدائرة طويلة أو متكررة، لأن حلقة واحدة تبني 30 بوابة من 3 أسطر. بدّل بينهما متى شئت.",
    },
  ],
  quiz: [
    {
      question: "What does an X gate do to |0⟩?",
      question_ar: "ماذا تفعل بوابة X بالحالة |0⟩؟",
      options: ["Leaves it alone", "Turns it into |1⟩", "Makes it 50/50", "Measures it"],
      options_ar: ["تتركها كما هي", "تحوّلها إلى |1⟩", "تجعلها 50/50", "تقيسها"],
      correctIndex: 1,
      explanation: "X is the quantum NOT: it swaps |0⟩ and |1⟩.",
      explanation_ar: "X هي NOT الكمومية: تبدّل بين |0⟩ و|1⟩.",
    },
    {
      question: "You apply H to |0⟩ and measure. What are the odds of 1?",
      question_ar: "تطبّق H على |0⟩ ثم تقيس. ما احتمال الحصول على 1؟",
      options: ["0%", "25%", "50%", "100%"],
      options_ar: ["0%", "25%", "50%", "100%"],
      correctIndex: 2,
      explanation: "H makes (|0⟩ + |1⟩)/√2, and each amplitude squared is 0.5.",
      explanation_ar: "تصنع H الحالة (|0⟩ + |1⟩)/√2، وتربيع كل سعة يعطي 0.5.",
    },
    {
      question: "You apply H twice to |0⟩ and measure. What do you get?",
      question_ar: "تطبّق H مرتين على |0⟩ ثم تقيس. ماذا تحصل؟",
      options: ["Always 0", "Always 1", "50/50", "It depends on the day"],
      options_ar: ["0 دائماً", "1 دائماً", "50/50", "يعتمد على اليوم"],
      correctIndex: 0,
      explanation: "The two routes to 1 have opposite signs and cancel. That is interference.",
      explanation_ar: "الطريقان إلى 1 لهما إشارتان متعاكستان فتلغيان بعضهما. هذا هو التداخل.",
    },
    {
      question: "Why does the HH experiment show that a qubit is NOT secretly 0 or 1?",
      question_ar: "لماذا تُظهر تجربة HH أن الكيوبت ليس سراً 0 أو 1؟",
      options: [
        "Because H is a measurement",
        "A secret random bit would give a random result after the second H, but we always get 0",
        "Because qubits are very small",
        "Because X gates are reversible",
      ],
      options_ar: [
        "لأن H قياس",
        "لأن بتاً سرياً عشوائياً سيعطي نتيجة عشوائية بعد H الثانية، لكننا نحصل دائماً على 0",
        "لأن الكيوبتات صغيرة جداً",
        "لأن بوابات X عكوسة",
      ],
      correctIndex: 1,
      explanation: "Only real amplitudes with signs can cancel. A hidden classical coin cannot produce a guaranteed 0.",
      explanation_ar: "السعات الحقيقية ذات الإشارات هي وحدها التي يمكن أن تلغي بعضها. أما عملة كلاسيكية خفية فلا تستطيع إنتاج 0 مضمون.",
    },
    {
      question: "A program runs qc.x(0) inside for i in range(3). What does the qubit measure at the end (starting from |0⟩)?",
      question_ar: "يشغّل برنامج qc.x(0) داخل for i in range(3). ماذا يعطي الكيوبت عند القياس في النهاية (بدءاً من |0⟩)؟",
      options: ["0, because 3 is odd", "1, because X was applied three times and each X flips it", "50/50", "An error"],
      options_ar: ["0 لأن 3 عدد فردي", "1 لأن X طُبّقت ثلاث مرات وكل واحدة تقلبه", "50/50", "خطأ"],
      correctIndex: 1,
      explanation: "0 → 1 → 0 → 1. An odd number of flips ends at 1.",
      explanation_ar: "0 ← 1 ← 0 ← 1. عدد فردي من القلبات ينتهي عند 1.",
    },
    {
      question: "Why does switching on the slit detector remove the stripes?",
      question_ar: "لماذا يزيل تشغيل كاشف الشقين الخطوط؟",
      options: ["The electrons run out of energy", "A record of which slit was taken stops the two routes from interfering", "The screen stops working", "The slits close"],
      options_ar: ["تنفد طاقة الإلكترونات", "سجلّ الشق المسلوك يمنع تداخل الطريقين", "تتعطل الشاشة", "ينغلق الشقان"],
      correctIndex: 1,
      explanation: "Interference needs the two routes to leave no record telling them apart.",
      explanation_ar: "يتطلب التداخل ألا يترك الطريقان سجلاً يميّز بينهما.",
    },
  ],
};
