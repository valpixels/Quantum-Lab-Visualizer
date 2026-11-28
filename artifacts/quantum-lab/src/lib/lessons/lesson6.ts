import type { LessonModule } from "../lesson-types";
import { previewGate } from "../lesson-types";
import { EXAMPLE_CIRCUITS } from "../quantum";

const groverGates = (EXAMPLE_CIRCUITS.find((c) => c.id === "grover")?.gates ?? []).map((g) => ({ ...g, id: `l6-${g.id}` }));

export const lesson6: LessonModule = {
  id: "algorithms",
  title: "Algorithms",
  title_ar: "الخوارزميات",
  description: "Three famous quantum speedups, from the first proof in 1992 to the algorithm that threatens RSA. Write one yourself.",
  description_ar: "ثلاث تسريعات كمومية مشهورة، من أول برهان عام 1992 إلى الخوارزمية التي تهدد RSA. اكتب إحداها بنفسك.",
  topics: ["Deutsch–Jozsa", "Grover's search", "Shor's algorithm", "The big picture"],
  topics_ar: ["دويتش-يوزا", "بحث غروفر", "خوارزمية شور", "الصورة الكبيرة"],
  difficulty: "Advanced",
  estimatedMinutes: 35,
  dayIndex: 6,
  isFinalDay: true,
  practice: [
    {
      id: "algorithms-1",
      kind: "circuit",
      prompt: "Challenge: use Grover's recipe on 2 qubits so the answer is always 11.",
      prompt_ar: "تحدٍّ: استخدم وصفة غروفر على كيوبتين بحيث تكون الإجابة 11 دائماً.",
      hint: "Open the Circuit Lab, load Examples → Grover (finds 11) and copy its pattern: H on both, a phase-flip on 11 (H · CNOT · H on the second qubit), then the amplify step (H, X, phase-flip, X, H).",
      hint_ar: "افتح مختبر الدوائر وحمّل الأمثلة ← غروفر (يجد 11) وانسخ نمطها: H على الكيوبتين، ثم قلب إشارة 11 (H · CNOT · H على الكيوبت الثاني)، ثم خطوة التضخيم (H وX وقلب الإشارة وX وH).",
      challenge: true,
      numSteps: 12,
      palette: ["H", "X", "CNOT"],
      spec: { numQubits: 2, expect: { "11": 1 }, requireGates: ["H", "CNOT"], tolerance: 0.05 },
    },
    {
      id: "algorithms-2",
      kind: "code",
      prompt: "Deutsch–Jozsa: the hidden box is the balanced function f(x) = x. Add its gate so that reading qubit 0 gives 1 every time.",
      prompt_ar: "دويتش-يوزا: الصندوق المخفي هو الدالة المتوازنة f(x) = x. أضف بوابتها بحيث تعطي قراءة الكيوبت 0 القيمة 1 في كل مرة.",
      hint: "The box for f(x) = x copies the input into the helper qubit: qc.cx(0, 1).",
      hint_ar: "صندوق f(x) = x ينسخ المُدخَل إلى الكيوبت المساعد: qc.cx(0, 1).",
      starter:
        "qc = Circuit(2)       # qubit 0 = input, qubit 1 = helper\nqc.x(1)\nqc.h(0)\nqc.h(1)\n\n# the hidden box goes here\n\nqc.h(0)\n",
      requireText: ["cx"],
      spec: { numQubits: 2, expect: { "10": 0.5, "11": 0.5 } },
    },
    {
      id: "algorithms-3",
      kind: "code",
      prompt: "Now the hidden box is the constant function f(x) = 1 (it ignores the input and always flips the helper). Write the whole circuit so that qubit 0 reads 0 every time.",
      prompt_ar: "الآن الصندوق المخفي هو الدالة الثابتة f(x) = 1 (تتجاهل المُدخَل وتقلب المساعد دائماً). اكتب الدائرة كاملة بحيث يقرأ الكيوبت 0 القيمة 0 في كل مرة.",
      hint: "Same recipe as the balanced circuit: X on the helper, H on both qubits, then the box, then H on qubit 0. The constant box that flips the helper whatever the input is just qc.x(1).",
      hint_ar: "الوصفة نفسها كما في الدائرة المتوازنة: X على المساعد، ثم H على الكيوبتين، ثم الصندوق، ثم H على الكيوبت 0. والصندوق الثابت الذي يقلب المساعد أياً كان المُدخَل هو ببساطة qc.x(1).",
      challenge: true,
      starter:
        "qc = Circuit(2)       # qubit 0 = input, qubit 1 = helper\n\n# 1. put the helper in state 1, then H on both qubits\n# 2. the hidden box: a constant function that always flips the helper\n# 3. one more H on the input qubit\n",
      requireText: ["x"],
      spec: { numQubits: 2, expect: { "00": 0.5, "01": 0.5 } },
    },
  ],
  content: [
    {
      id: "q6-1",
      title: "A quantum computer is not a faster laptop",
      title_ar: "الحاسوب الكمومي ليس حاسوباً محمولاً أسرع",
      body: `A common picture is that a quantum computer is just a much faster computer. It is not. For most everyday jobs, from playing video to running a spreadsheet, a quantum computer would be worse than your phone.

What it offers is a different way to compute that is dramatically better for a small number of special problems. For these, someone has to find a clever circuit, and almost all of them follow the same four-step pattern you have been learning since Lesson 2:

1. Put the qubits in a superposition that covers all the possibilities.
2. Apply a step that marks or hides the information you care about in the signs (phases).
3. Use interference so wrong answers cancel and the right one grows.
4. Measure.

Three algorithms show the idea. Deutsch–Jozsa (1992) was the first proof that a quantum computer can beat any ordinary computer at something. Grover (1996) speeds up searching. Shor (1994) is the one that makes governments nervous. We will do them in the order of difficulty.`,
      body_ar: `من الصور الشائعة أن الحاسوب الكمومي مجرد حاسوب أسرع بكثير. وهذا غير صحيح. ففي معظم المهام اليومية، من تشغيل الفيديو إلى جدول البيانات، سيكون الحاسوب الكمومي أسوأ من هاتفك.

ما يقدمه هو طريقة مختلفة للحساب تفوق غيرها بدرجة كبيرة في عدد قليل من المسائل الخاصة. ولهذه المسائل يجب أن يجد أحدهم دائرة ذكية، ومعظمها يتبع النمط الرباعي نفسه الذي تتعلمه منذ الدرس الثاني:

1. ضع الكيوبتات في تراكب يغطي كل الاحتمالات.
2. طبّق خطوة تعلّم المعلومة التي تهمك أو تخبّئها في الإشارات (الأطوار).
3. استخدم التداخل لتلغى الإجابات الخاطئة وتنمو الصحيحة.
4. قِس.

وتُظهر ثلاث خوارزميات الفكرة. دويتش-يوزا (1992) كانت أول برهان على أن الحاسوب الكمومي يستطيع التفوق على أي حاسوب عادي في شيء ما. وغروفر (1996) تسرّع البحث. وشور (1994) هي التي تقلق الحكومات. وسنعرضها بترتيب الصعوبة.`,
      visualHint: "none",
    },
    {
      id: "q6-2",
      title: "Deutsch–Jozsa: one look instead of two",
      title_ar: "دويتش-يوزا: نظرة واحدة بدل اثنتين",
      body: `A game. A friend hides a rule f inside a black box. You can give the box a bit (0 or 1) and it answers with a bit. The friend promises that the rule is one of two kinds:

• constant: the answer is the same whatever you give it, or
• balanced: it gives one answer for 0 and the other for 1.

Your job: decide which kind it is. With an ordinary computer you must ask twice. One answer does not tell you: f(0) = 1 fits both a constant and a balanced rule. Two questions are needed.

A quantum computer asks once. Here is the circuit, with qubit 0 as the input and qubit 1 as a helper that starts at 1:

[code]
qc = Circuit(2)
qc.x(1)
qc.h(0)
qc.h(1)
qc.cx(0, 1)      # the hidden box (here: balanced, f(x) = x)
qc.h(0)
[/code]

Read qubit 0 at the end: 0 means constant, 1 means balanced. Run it: you get 1 every time. Delete the cx line (a constant box) and you get 0.

How? It is Lesson 2's trick. The box does not return an answer you can see; it hides the answer in a sign, in superposition, for both inputs at once. A final H turns that hidden sign into a visible 0 or 1. Interference does the job two questions would do.

Be honest about its value: this puzzle is artificial and the speedup is tiny (2 questions to 1). Its importance is historical. It was the first clean proof that a quantum computer can do something no ordinary computer can match, and it showed the recipe that Grover and Shor then used.`,
      body_ar: `لعبة. يخبّئ صديق قاعدة f داخل صندوق أسود. يمكنك أن تعطي الصندوق بتاً (0 أو 1) فيجيب بتاً. ويعدك الصديق بأن القاعدة من نوعين:

• ثابتة: الإجابة نفسها أياً كان ما تعطيه، أو
• متوازنة: تعطي إجابة للقيمة 0 والإجابة الأخرى للقيمة 1.

مهمتك: أن تقرر أي نوع هي. مع حاسوب عادي عليك أن تسأل مرتين. فإجابة واحدة لا تكفي: f(0) = 1 تناسب قاعدة ثابتة وقاعدة متوازنة معاً. ويلزم سؤالان.

أما الحاسوب الكمومي فيسأل مرة واحدة. وهذه هي الدائرة، والكيوبت 0 هو المُدخَل والكيوبت 1 مساعد يبدأ عند 1:

[code]
qc = Circuit(2)
qc.x(1)
qc.h(0)
qc.h(1)
qc.cx(0, 1)      # الصندوق المخفي (هنا: متوازن، f(x) = x)
qc.h(0)
[/code]

اقرأ الكيوبت 0 في النهاية: 0 يعني ثابتة، و1 يعني متوازنة. شغّلها: تحصل على 1 في كل مرة. احذف سطر cx (صندوق ثابت) فتحصل على 0.

كيف؟ إنها حيلة الدرس الثاني. فالصندوق لا يعيد إجابة تراها؛ بل يخبّئ الإجابة في إشارة، في تراكب، للمُدخَلين معاً. وتحوّل H الأخيرة الإشارة الخفية إلى 0 أو 1 مرئي. ويؤدي التداخل ما كان سيؤديه سؤالان.

وكن صريحاً بشأن قيمتها: هذا اللغز مصطنع والتسريع صغير (من سؤالين إلى واحد). وأهميته تاريخية. فقد كان أول برهان واضح على أن الحاسوب الكمومي يستطيع فعل ما لا يضاهيه أي حاسوب عادي، وأظهر الوصفة التي استخدمها غروفر وشور بعد ذلك.`,
      visualHint: "circuit",
      circuit: {
        numQubits: 2,
        numSteps: 6,
        gates: [
          previewGate("l6-x", "X", 1, 0),
          previewGate("l6-h0", "H", 0, 0),
          previewGate("l6-h1", "H", 1, 1),
          previewGate("l6-cx", "CNOT", 0, 2, 1),
          previewGate("l6-h2", "H", 0, 3),
        ],
      },
    },
    {
      id: "q6-3",
      title: "Grover: the needle in the haystack",
      title_ar: "غروفر: الإبرة في كومة القش",
      body: `Imagine a phone book with 1,000,000 names in no order, and you must find the one with a given phone number. A normal computer checks names one by one: about 500,000 checks on average, and 1,000,000 in the worst case.

In 1996 Lov Grover found a quantum recipe that needs only about 800 steps. In general, searching N items takes about √N steps instead of N. This is a quadratic speedup.

The recipe, in pictures. Put all the possibilities into equal superposition. Now repeat two moves:

• Mark: flip the sign of the right answer. A measurement would still see no difference, as in Lesson 2.
• Amplify: reflect every amplitude around their average. Because the right answer is below the average (its sign is flipped), it ends up a little above, and every wrong answer ends a little below.

Each round turns the state a small fixed angle towards the answer, like opening a door a bit at a time. After about √N rounds it points almost exactly at the right answer, and you measure.

Surprising twist: do not repeat too long. After the best number of rounds the arrow keeps turning, past the answer, and the chance of success falls again. Like pushing a swing at the wrong moment.

With 4 items (2 qubits) exactly one round is perfect, and the Circuit Lab has it: load Examples → Grover (finds 11). The picture below is that circuit. Run it and watch 11 come out 100% of the time. Compare with a normal search, which would need up to 3 guesses.

Do not oversell it: the speedup is only quadratic, not exponential, and it needs a machine with many reliable qubits to beat well-tuned classical searching.`,
      body_ar: `تخيّل دليل هاتف فيه 1,000,000 اسم بلا ترتيب، وعليك أن تجد صاحب رقم هاتف معين. يفحص الحاسوب العادي الأسماء واحداً واحداً: نحو 500,000 فحص في المتوسط، و1,000,000 في أسوأ الأحوال.

في عام 1996 وجد لوف غروفر وصفة كمومية تحتاج إلى نحو 800 خطوة فقط. وعموماً يستغرق البحث بين N عنصراً نحو √N خطوة بدل N. وهذا تسريع تربيعي.

والوصفة بالصور. ضع كل الاحتمالات في تراكب متساوٍ. ثم كرّر حركتين:

• علّم: اقلب إشارة الإجابة الصحيحة. وسيظل القياس لا يرى فرقاً، كما في الدرس الثاني.
• ضخّم: اعكس كل سعة حول متوسطها. ولأن الإجابة الصحيحة تقع تحت المتوسط (إشارتها مقلوبة) فإنها تنتهي أعلى قليلاً، وكل إجابة خاطئة تنتهي أدنى قليلاً.

وكل جولة تدير الحالة زاوية صغيرة ثابتة نحو الإجابة، كمن يفتح باباً شيئاً فشيئاً. وبعد نحو √N جولة يشير السهم تقريباً إلى الإجابة الصحيحة تماماً، فتقيس.

مفاجأة: لا تكرّر طويلاً. فبعد العدد الأمثل من الجولات يواصل السهم الدوران متجاوزاً الإجابة، فينخفض احتمال النجاح من جديد. كمن يدفع أرجوحة في اللحظة الخطأ.

ومع 4 عناصر (كيوبتان) تكون جولة واحدة بالضبط مثالية، ويملكها مختبر الدوائر: حمّل الأمثلة ← غروفر (يجد 11). والصورة أدناه هي تلك الدائرة. شغّلها وشاهد 11 يخرج بنسبة 100%. وقارنها بالبحث العادي الذي قد يحتاج إلى 3 تخمينات.

ولا تبالغ في تقدير الأمر: فالتسريع تربيعي فقط لا أسّي، ويحتاج إلى آلة بكيوبتات كثيرة موثوقة ليتفوق على البحث الكلاسيكي المضبوط جيداً.`,
      visualHint: "circuit",
      circuit: { numQubits: 2, numSteps: 11, gates: groverGates },
    },
    {
      id: "q6-4",
      title: "Shor: finding the rhythm",
      title_ar: "شور: إيجاد الإيقاع",
      body: `Shor's algorithm (1994) is the dramatic one: it factors huge numbers in a time that grows slowly, where the best known ordinary methods grow explosively. That is why it threatens RSA (Lesson 4).

The idea is not about trying factors at all. It is about rhythm. Pick a number a and look at the powers of a, but only keep the remainder after dividing by N. Take N = 15 and a = 2:

[code]
qc = Circuit(1)     # the lab wants a circuit, even if we don't use it
x = 1
for i in range(8):
    print(i, x)
    x = (x * 2) % 15
[/code]

Run it in the Code tab. The remainders go 1, 2, 4, 8, 1, 2, 4, 8, and repeat every 4 steps. The repeat length, 4, is called the period.

And now the magic trick: the period gives away the factors. Half the period is 2, and 2² = 4. Compute 4 − 1 = 3 and 4 + 1 = 5. The factors of 15 are 3 and 5. For large N the same recipe works (with a check that the period is even and a repeat if not).

The hard part is finding the period when N has 600 digits. That is where the quantum computer comes in. Put the exponent in superposition, compute all the remainders at once, and then use a quantum version of a Fourier transform, a kind of tuning fork for patterns. Interference cancels everything except the repeating rhythm, and measuring gives you a clue about the period. A short classical calculation does the rest.

This is the one with an exponential speedup in practice, and it is why the world is moving to post-quantum locks. Running it on real RSA keys needs a machine far larger than anything that exists, but research on how big keeps shrinking.`,
      body_ar: `خوارزمية شور (1994) هي الأكثر إثارة: فهي تحلّل أعداداً ضخمة في زمن ينمو ببطء، بينما تنمو أفضل الطرق العادية المعروفة نمواً انفجارياً. ولهذا تهدد RSA (الدرس الرابع).

والفكرة لا تتعلق بتجربة العوامل إطلاقاً. إنها تتعلق بالإيقاع. اختر عدداً a وانظر إلى قواه، لكن احتفظ فقط بالباقي بعد القسمة على N. خذ N = 15 وa = 2:

[code]
qc = Circuit(1)     # the lab wants a circuit, even if we don't use it
x = 1
for i in range(8):
    print(i, x)
    x = (x * 2) % 15
[/code]

شغّلها في تبويب الشيفرة. تسير البواقي 1 و2 و4 و8 و1 و2 و4 و8، وتتكرر كل 4 خطوات. وطول التكرار، 4، يسمى الدورة (period).

والآن الخدعة السحرية: الدورة تكشف العوامل. نصف الدورة هو 2، و2² = 4. احسب 4 − 1 = 3 و4 + 1 = 5. عاملا 15 هما 3 و5. ومع N كبير تنجح الوصفة نفسها (مع التحقق من أن الدورة زوجية وإعادة المحاولة إن لم تكن).

والجزء الصعب هو إيجاد الدورة عندما يكون في N ستمائة خانة. وهنا يأتي دور الحاسوب الكمومي. تضع الأس في تراكب، وتحسب كل البواقي دفعة واحدة، ثم تستخدم نسخة كمومية من تحويل فورييه، وهو أشبه بشوكة رنانة للأنماط. فيلغي التداخل كل شيء ما عدا الإيقاع المتكرر، ويعطيك القياس دليلاً على الدورة. وتقوم حسبة كلاسيكية قصيرة بالباقي.

هذه هي التي لها تسريع أسّي عملياً، ولهذا ينتقل العالم إلى أقفال ما بعد كمّية. وتشغيلها على مفاتيح RSA الحقيقية يحتاج إلى آلة أكبر بكثير من أي شيء موجود، لكن الأبحاث حول حجمها المطلوب تواصل الانكماش.`,
      visualHint: "none",
    },
    {
      id: "q6-5",
      title: "The big picture",
      title_ar: "الصورة الكبيرة",
      body: `You now have the whole map of the field.

• Qubits (Lesson 1) are two-outcome systems described by amplitudes.
• Gates (Lesson 2) steer them, and interference is the engine.
• Entanglement (Lesson 3) lets many qubits share one huge state.
• Cryptography (Lesson 4) is where quantum computers threaten and protect secrets.
• Chemistry (Lesson 5) is where they were first dreamed up.
• Algorithms (this lesson) show the few places where a clear speedup is proven.

Remember the cautions too. Quantum computers will be specialists working next to ordinary ones, not replacements. Hardware today is small and noisy. Outside the examples above, only a handful of problems have a known quantum advantage.

When you hear a headline about quantum, ask three questions. What exact problem is it solving? What is the best ordinary method on the same problem? How many reliable qubits would it need? Hype usually breaks on one of those.

Our region is investing in the machines and the people who will run them, from Abu Dhabi to Dhahran to Doha. Someone will build the circuits, write the code, and decide what to trust. After six lessons you can already read a circuit, write a short program, and spot hype. That is a good place to start.

Open the Practice tab for the Grover challenge and the two Deutsch–Jozsa code tasks, then send us your feedback with the Feedback button.`,
      body_ar: `أصبحت لديك الآن خريطة المجال كاملة.

• الكيوبتات (الدرس 1) أنظمة بنتيجتين تُوصَف بالسعات.
• البوابات (الدرس 2) توجّهها، والتداخل هو المحرك.
• التشابك (الدرس 3) يتيح لكيوبتات كثيرة أن تتشارك حالة ضخمة واحدة.
• التشفير (الدرس 4) هو حيث تهدد الحواسيب الكمومية الأسرار وتحميها.
• الكيمياء (الدرس 5) هي حيث نشأت فكرتها أول مرة.
• الخوارزميات (هذا الدرس) تُظهر المواضع القليلة التي ثبت فيها تسريع واضح.

وتذكّر التحفظات أيضاً. ستكون الحواسيب الكمومية متخصصة تعمل إلى جانب الحواسيب العادية، لا بديلاً عنها. والعتاد اليوم صغير ومضطرب بالضجيج. وخارج الأمثلة السابقة، لا يُعرف تفوق كمومي إلا لعدد قليل من المسائل.

وعندما تسمع عنواناً عن الكم، اسأل ثلاثة أسئلة. ما المسألة بالضبط التي يحلّها؟ وما أفضل طريقة عادية للمسألة نفسها؟ وكم كيوبتاً موثوقاً سيحتاج؟ وعادةً ما تنهار المبالغة عند أحد هذه الأسئلة.

وتستثمر منطقتنا في الآلات وفي الناس الذين سيشغّلونها، من أبوظبي إلى الظهران إلى الدوحة. وسيبني أحدهم الدوائر ويكتب الشيفرة ويقرر ما يستحق الثقة. وبعد ستة دروس صار بإمكانك قراءة دائرة، وكتابة برنامج قصير، وكشف المبالغة. وهذه بداية جيدة.

افتح تبويب التدريب لتحدي غروفر ومهمتي دويتش-يوزا بالشيفرة، ثم أرسل لنا ملاحظاتك بزر الملاحظات.`,
      visualHint: "none",
    },
  ],
  faqs: [
    {
      question: "Will quantum computers replace normal computers?",
      question_ar: "هل ستحل الحواسيب الكمومية محل الحواسيب العادية؟",
      answer: "No. They are expected to be specialized accelerators for particular problems, like chemistry simulation, certain searches and factoring, working beside ordinary computers.",
      answer_ar: "لا. يُتوقع أن تكون مسرّعات متخصصة لمسائل معينة، كمحاكاة الكيمياء وبعض عمليات البحث وتحليل الأعداد، تعمل إلى جانب الحواسيب العادية.",
    },
    {
      question: "Why did Grover need a 'mark' step that changes nothing you can measure?",
      question_ar: "لماذا احتاج غروفر إلى خطوة «تعليم» لا تغيّر شيئاً يمكن قياسه؟",
      answer: "Because the mark hides the answer in a sign. The next step, amplify, uses interference to turn that hidden sign into a bigger chance of the right result. It is the same trick as H, Z, H in Lesson 2.",
      answer_ar: "لأن التعليم يخبّئ الإجابة في إشارة. والخطوة التالية، التضخيم، تستخدم التداخل لتحويل تلك الإشارة الخفية إلى احتمال أكبر للنتيجة الصحيحة. إنها الحيلة نفسها H وZ وH في الدرس الثاني.",
    },
    {
      question: "Is Shor's algorithm only about breaking codes?",
      question_ar: "هل خوارزمية شور مخصصة لكسر الشيفرات فقط؟",
      answer: "Factoring is its famous use, but the core idea, finding a hidden period with interference, applies to a family of problems and inspired many later algorithms.",
      answer_ar: "تحليل الأعداد استخدامها المشهور، لكن الفكرة الجوهرية، إيجاد دورة مخفية بالتداخل، تنطبق على عائلة من المسائل وألهمت خوارزميات كثيرة لاحقاً.",
    },
    {
      question: "What should I learn next if I want to work in quantum?",
      question_ar: "ماذا أتعلم بعد ذلك إذا أردت العمل في الكم؟",
      answer: "Strong foundations: linear algebra (vectors and matrices), probability, and programming in Python. Then try a free toolkit like Qiskit, whose code looks very much like what you wrote here.",
      answer_ar: "أسس قوية: الجبر الخطي (المتجهات والمصفوفات) والاحتمالات والبرمجة بلغة بايثون. ثم جرّب حزمة مجانية مثل Qiskit، فشيفرتها تشبه كثيراً ما كتبته هنا.",
    },
  ],
  quiz: [
    {
      question: "How many questions does a normal computer need in the Deutsch–Jozsa game, and how many does the quantum circuit need?",
      question_ar: "كم سؤالاً يحتاج الحاسوب العادي في لعبة دويتش-يوزا، وكم تحتاج الدائرة الكمومية؟",
      options: ["1 and 1", "2 and 1", "2 and 2", "4 and 1"],
      options_ar: ["1 و1", "2 و1", "2 و2", "4 و1"],
      correctIndex: 1,
      explanation: "Classically you must try both inputs. The quantum circuit hides the answer in a sign and reveals it with one run.",
      explanation_ar: "كلاسيكياً يجب أن تجرّب المُدخَلين. وتخبّئ الدائرة الكمومية الإجابة في إشارة وتكشفها بتشغيل واحد.",
    },
    {
      question: "In the Deutsch–Jozsa circuit you built, qubit 0 reads 1 every time. What does that tell you?",
      question_ar: "في دائرة دويتش-يوزا التي بنيتها، يقرأ الكيوبت 0 القيمة 1 في كل مرة. ماذا يخبرك ذلك؟",
      options: ["The hidden box is balanced", "The hidden box is constant", "The qubit is broken", "Nothing"],
      options_ar: ["الصندوق المخفي متوازن", "الصندوق المخفي ثابت", "الكيوبت معطّل", "لا شيء"],
      correctIndex: 0,
      explanation: "Reading 1 means balanced, reading 0 means constant.",
      explanation_ar: "القراءة 1 تعني متوازناً، والقراءة 0 تعني ثابتاً.",
    },
    {
      question: "Roughly how many steps does Grover's algorithm need to search 1,000,000 unsorted items?",
      question_ar: "تقريباً كم خطوة تحتاج خوارزمية غروفر للبحث بين 1,000,000 عنصر غير مرتب؟",
      options: ["About 1,000,000", "About 500,000", "About 800 to 1,000", "Exactly 1"],
      options_ar: ["نحو 1,000,000", "نحو 500,000", "نحو 800 إلى 1,000", "خطوة واحدة بالضبط"],
      correctIndex: 2,
      explanation: "It needs about √N steps, and √1,000,000 = 1,000 (with a constant of about 0.8 in front).",
      explanation_ar: "تحتاج إلى نحو √N خطوة، و√1,000,000 = 1,000 (مع معامل نحو 0.8).",
    },
    {
      question: "What happens if you repeat Grover's rounds far too many times?",
      question_ar: "ماذا يحدث إذا كررت جولات غروفر مرات أكثر بكثير من اللازم؟",
      options: [
        "It gets even more accurate",
        "The chance of the right answer goes back down",
        "The computer overheats",
        "Nothing changes",
      ],
      options_ar: [
        "تزداد دقتها أكثر",
        "ينخفض احتمال الإجابة الصحيحة من جديد",
        "يسخن الحاسوب",
        "لا يتغير شيء",
      ],
      correctIndex: 1,
      explanation: "Each round turns the state by a fixed angle. Past the answer the arrow keeps turning away.",
      explanation_ar: "تدير كل جولة الحالة بزاوية ثابتة. وبعد تجاوز الإجابة يواصل السهم الابتعاد.",
    },
    {
      question: "For N = 15 and a = 2, the remainders repeat 1, 2, 4, 8, 1, 2, 4, 8. What is the period and what factors does it reveal?",
      question_ar: "عند N = 15 وa = 2 تتكرر البواقي 1 و2 و4 و8 و1 و2 و4 و8. ما الدورة وما العاملان اللذان تكشفهما؟",
      options: ["Period 2, factors 2 and 7", "Period 4, factors 3 and 5", "Period 8, factors 1 and 15", "There is no period"],
      options_ar: ["الدورة 2، العاملان 2 و7", "الدورة 4، العاملان 3 و5", "الدورة 8، العاملان 1 و15", "لا توجد دورة"],
      correctIndex: 1,
      explanation: "The period is 4. Half of it is 2, and 2² = 4; 4 − 1 = 3 and 4 + 1 = 5, and 15 = 3 × 5.",
      explanation_ar: "الدورة 4. ونصفها 2، و2² = 4؛ و4 − 1 = 3 و4 + 1 = 5، و15 = 3 × 5.",
    },
  ],
};
