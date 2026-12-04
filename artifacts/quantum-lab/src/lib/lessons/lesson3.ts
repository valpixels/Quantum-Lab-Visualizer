import type { LessonModule } from "../lesson-types";
import { previewGate } from "../lesson-types";

export const lesson3: LessonModule = {
  id: "entanglement",
  title: "Entanglement",
  title_ar: "التشابك الكمومي",
  description: "Einstein's 'spooky action', the experiment that settled the argument, and teleportation you can build yourself.",
  description_ar: "«الفعل الشبحي» عند أينشتاين، والتجربة التي حسمت الجدل، والانتقال الآني للحالة الذي يمكنك بناؤه بنفسك.",
  topics: ["Einstein vs Bell", "CHSH test", "2^n possibilities", "Bell pair", "Teleportation", "Functions and loops"],
  topics_ar: ["أينشتاين وبيل", "اختبار CHSH", "2^n احتمالاً", "زوج بيل", "الانتقال الكمومي", "الدوال والحلقات"],
  difficulty: "Intermediate",
  dayIndex: 3,
  practice: [
    {
      id: "entanglement-1",
      kind: "circuit",
      prompt: "Build a Bell pair: the two qubits must always give 00 or 11, 50/50.",
      prompt_ar: "ابنِ زوج بيل: يجب أن يعطي الكيوبتان 00 أو 11 دائماً بنسبة 50/50.",
      hint: "H on q[0] first, then a CNOT with q[0] as the control and q[1] as the target.",
      hint_ar: "أولاً H على q[0] ثم CNOT يكون q[0] فيها المتحكِّم وq[1] الهدف.",
      numSteps: 6,
      palette: ["H", "X", "CNOT"],
      spec: { numQubits: 2, expect: { "00": 0.5, "11": 0.5 }, requireGates: ["H", "CNOT"] },
    },
    {
      id: "entanglement-2",
      kind: "circuit",
      prompt: "Now make the pair give 01 or 10 instead (still 50/50).",
      prompt_ar: "الآن اجعل الزوج يعطي 01 أو 10 بدلاً من ذلك (وما زالت النسبة 50/50).",
      hint: "Build the Bell pair, then flip one of the two qubits with an X gate.",
      hint_ar: "ابنِ زوج بيل ثم اقلب أحد الكيوبتين ببوابة X.",
      challenge: true,
      numSteps: 6,
      palette: ["H", "X", "CNOT"],
      spec: { numQubits: 2, expect: { "01": 0.5, "10": 0.5 }, requireGates: ["H", "CNOT"] },
    },
    {
      id: "entanglement-3",
      kind: "code",
      prompt: "Code: fill in the function bell(a, b) so that it makes a Bell pair between qubits a and b, then use it.",
      prompt_ar: "برمجة: أكمل الدالة bell(a, b) بحيث تصنع زوج بيل بين الكيوبتين a وb، ثم استخدمها.",
      hint: "A function is a recipe with its own name. Replace the word pass with the two gates, indented: qc.h(a) and qc.cx(a, b).",
      hint_ar: "الدالة وصفة لها اسمها. استبدل كلمة pass بالبوابتين مع إزاحة: qc.h(a) وqc.cx(a, b).",
      starter: "def bell(a, b):\n    pass\n\nqc = Circuit(2)\nbell(0, 1)\n",
      requireText: ["def"],
      spec: { numQubits: 2, expect: { "00": 0.5, "11": 0.5 } },
    },
    {
      id: "entanglement-4",
      kind: "code",
      prompt: "Code: entangle 4 qubits so they always give 0000 or 1111. Use a loop to link each qubit to the next.",
      prompt_ar: "برمجة: شابِك 4 كيوبتات بحيث تعطي دائماً 0000 أو 1111. استخدم حلقة لربط كل كيوبت بالذي يليه.",
      hint: "Inside the loop write qc.cx(i, i + 1). Use range(n - 1) so the last qubit has a next one.",
      hint_ar: "داخل الحلقة اكتب qc.cx(i, i + 1). واستخدم range(n - 1) ليكون للكيوبت الأخير تالٍ.",
      starter: "n = 4\nqc = Circuit(n)\nqc.h(0)\n\n# link the qubits in a chain with a loop\n",
      requireText: ["for"],
      spec: { numQubits: 4, expect: { "0000": 0.5, "1111": 0.5 } },
    },
    {
      id: "entanglement-5",
      kind: "code",
      prompt: "Challenge: teleport the message qubit q0 (which holds |1⟩) onto Bob's qubit q2. At the end q2 must always measure 1, while q0 and q1 come out random.",
      prompt_ar: "تحدٍّ: انقل حالة كيوبت الرسالة q0 (وفيه |1⟩) إلى كيوبت بوب q2. في النهاية يجب أن يعطي q2 القيمة 1 دائماً، بينما تخرج q0 وq1 عشوائيتين.",
      hint: "After the Bell pair: (2) qc.cx(0, 1) then qc.h(0). (3) Fix Bob's qubit with qc.cx(1, 2) for the X correction, and for the Z correction use H, CNOT, H on q2 controlled by q0: qc.h(2), qc.cx(0, 2), qc.h(2).",
      hint_ar: "بعد زوج بيل: (2) qc.cx(0, 1) ثم qc.h(0). (3) أصلح كيوبت بوب بـ qc.cx(1, 2) لتصحيح X، ولتصحيح Z استخدم H ثم CNOT ثم H على q2 بتحكم من q0: qc.h(2) ثم qc.cx(0, 2) ثم qc.h(2).",
      challenge: true,
      starter:
        "# q0 = the message, q1 = Alice's half, q2 = Bob's half\nqc = Circuit(3)\nqc.x(0)          # the message is |1>\n\n# 1. Bell pair shared by Alice (q1) and Bob (q2)\nqc.h(1)\nqc.cx(1, 2)\n\n# 2. Alice links her message to her half, then mixes the message\n\n# 3. Bob fixes his qubit using what Alice found out\n",
      requireText: ["cx", "h"],
      spec: { numQubits: 3, expect: { "001": 0.25, "011": 0.25, "101": 0.25, "111": 0.25 } },
    },
  ],
  content: [
    {
      id: "q3-1",
      title: "Einstein's worry",
      title_ar: "قلق أينشتاين",
      body: `In 1935 Albert Einstein, with Boris Podolsky and Nathan Rosen, pointed at a prediction of quantum theory that he found absurd. Prepare two particles together, then separate them far apart. The theory says measuring one seems to decide what the other will show. Einstein called it "spooky action at a distance" and concluded the theory must be incomplete.

His alternative was beautifully simple: the answers were fixed all along. Think of a pair of gloves, one left and one right, sealed in two boxes and sent to opposite ends of the Earth. Open your box and find a left glove, and you instantly know the other is a right glove. Nothing spooky happened; the answer was settled when the boxes were packed.

For 30 years this looked like a matter of taste. Then in 1964 John Bell proved that it is not: if the answers are fixed in advance, the statistics of certain measurements cannot go above a limit. Quantum theory predicts they can. So you can test it.

Two particles whose measurement results are linked in this way are called entangled.`,
      body_ar: `في عام 1935 أشار ألبرت أينشتاين، مع بوريس بودولسكي وناثان روزن، إلى توقع في النظرية الكمومية رآه سخيفاً. حضّر جسيمين معاً ثم باعد بينهما كثيراً. تقول النظرية إن قياس أحدهما يبدو كأنه يحدد ما سيظهره الآخر. سمّى أينشتاين ذلك «الفعل الشبحي عن بُعد» واستنتج أن النظرية ناقصة.

وكان بديله بسيطاً وجميلاً: الإجابات كانت محددة منذ البداية. تخيّل قفازين، أحدهما أيسر والآخر أيمن، مغلقين في صندوقين ومرسلين إلى طرفي الأرض. تفتح صندوقك فتجد قفازاً أيسر، فتعرف فوراً أن الآخر أيمن. لم يحدث شيء شبحي؛ فالإجابة حُسمت لحظة تعبئة الصندوقين.

لمدة 30 عاماً بدا هذا مسألة ذوق. ثم أثبت جون بيل في عام 1964 أنه ليس كذلك: إذا كانت الإجابات محددة مسبقاً، فإن إحصاءات بعض القياسات لا يمكن أن تتجاوز حداً معيناً. أما النظرية الكمومية فتتوقع أنها تستطيع. وهكذا يمكن اختبار الأمر.

الجسيمان اللذان ترتبط نتائج قياسهما بهذه الطريقة يسميان متشابكين (entangled).`,
      visualHint: "none",
    },
    {
      id: "q3-exp",
      title: "Experiment: put Einstein to the test",
      title_ar: "تجربة: اختبر أينشتاين",
      body: `Alice and Bob each get one particle of an entangled pair. Each measures along a chosen angle and gets +1 or −1. E is the average of the product of their answers: −1 means always opposite, 0 means unrelated.

The pair used here always disagrees when both use the same angle. (It is a cousin of the Bell pair you will build, which always agrees.)

Predict: if the answers were packed in advance, like gloves, how strong can the link be across different angles?

Run it:
1. Move the angle to 0°, 45° and 90° and read E.
2. Press "Run the CHSH test". It combines four angle settings into one score, S.
3. Run it several times.

The rule of the game: any theory where the answers are fixed in advance, and neither side can influence the other, gives S of at most 2. Quantum theory predicts 2√2 ≈ 2.83.

Which side do your runs support? This is a simulation that samples from the quantum prediction, so it shows what the theory says. The evidence about nature comes from real experiments.`,
      body_ar: `تحصل أليس وبوب كلٌّ على جسيم من زوج متشابك. يقيس كل منهما بزاوية يختارها فيحصل على +1 أو −1. وE هو متوسط حاصل ضرب إجابتيهما: −1 تعني التعاكس دائماً، و0 تعني لا علاقة.

الزوج المستخدم هنا يختلف دائماً عندما يستخدمان الزاوية نفسها. (وهو قريب من زوج بيل الذي ستبنيه، والذي يتفق دائماً.)

توقّع: لو كانت الإجابات معبّأة مسبقاً كالقفازات، فما أقوى ارتباط ممكن عبر زوايا مختلفة؟

شغّلها:
1. حرّك الزاوية إلى 0° و45° و90° واقرأ E.
2. اضغط «شغّل اختبار CHSH». إنه يجمع أربعة إعدادات للزوايا في نتيجة واحدة S.
3. كرّره عدة مرات.

قاعدة اللعبة: أي نظرية تكون فيها الإجابات محددة مسبقاً، ولا يؤثر طرف في الآخر، تعطي S لا تتجاوز 2. وتتنبأ نظرية الكم بالقيمة 2√2 ≈ 2.83.

أي جانب تدعمه محاولاتك؟ هذه محاكاة تسحب العينات من تنبؤ الكم، فهي تُظهر ما تقوله النظرية. أما الدليل عن الطبيعة فيأتي من تجارب حقيقية.`,
      reveal: `Experiments, starting in the 1970s and refined for decades, including loophole-free versions in 2015, found the limit is broken. Nature is not packing gloves. The 2022 Nobel Prize in Physics went to Alain Aspect, John Clauser and Anton Zeilinger for these experiments.`,
      reveal_ar: `وقد وجدت التجارب، التي بدأت في السبعينيات وتحسنت عبر عقود، ومنها تجارب بلا ثغرات عام 2015، أن الحد قد كُسر. فالطبيعة لا تعبّئ قفازات. ومُنحت جائزة نوبل في الفيزياء لعام 2022 لألان أسبيه وجون كلوزر وأنطون زايلينغر عن هذه التجارب.`,
      visualHint: "none",
      experiment: "bell",
    },
    {
      id: "q3-3",
      title: "Making a Bell pair",
      title_ar: "صنع زوج بيل",
      body: `The simplest entangled pair is called a Bell pair, and two gates make it.

Start with both qubits at |00⟩.

1. H on qubit 0. It becomes a superposition, so the pair is (|00⟩ + |10⟩)/√2. (Here the first digit is qubit 0.)
2. CNOT with qubit 0 as the control and qubit 1 as the target. CNOT flips the target only if the control is 1. So |10⟩ becomes |11⟩ while |00⟩ is untouched:

(|00⟩ + |11⟩) / √2

Now measure both. You see 00 half the time and 11 half the time, and never 01 or 10. Each qubit on its own is a perfectly random coin. But the two coins always agree.

The state does not list "qubit 0 is X, qubit 1 is Y". It says only: "they will match". That is why it cannot be split into two separate descriptions, and why Einstein's gloves do not work: there was no answer packed in either box.

Build it in the Circuit Lab (or in code) and press Run. The histogram will show only two bars, 00 and 11, each near 50%.`,
      body_ar: `أبسط زوج متشابك يسمى زوج بيل، وتصنعه بوابتان.

ابدأ والكيوبتان عند |00⟩.

1. طبّق H على الكيوبت 0. فيصبح في تراكب، ويكون الزوج (|00⟩ + |10⟩)/√2. (الرقم الأول هنا هو الكيوبت 0.)
2. طبّق CNOT بحيث يكون الكيوبت 0 هو المتحكِّم والكيوبت 1 هو الهدف. تقلب CNOT الهدف فقط إذا كان المتحكِّم 1. فيصبح |10⟩ هو |11⟩ بينما يبقى |00⟩ كما هو:

(|00⟩ + |11⟩) / √2

قِس الآن الاثنين. سترى 00 نصف الوقت و11 نصف الوقت، ولا ترى 01 أو 10 أبداً. كل كيوبت وحده عملة عشوائية تماماً. لكن العملتين تتفقان دائماً.

لا تنص الحالة على أن «الكيوبت 0 هو X والكيوبت 1 هو Y». إنها تقول فقط: «سيتطابقان». ولهذا لا يمكن تجزئتها إلى وصفين منفصلين، ولهذا لا تنفع قفازات أينشتاين: لم تكن هناك إجابة معبّأة في أي من الصندوقين.

ابنِها في مختبر الدوائر (أو بالشيفرة) واضغط تشغيل. سيُظهر المخطط عمودين فقط، 00 و11، كل منهما قرب 50%.`,
      visualHint: "circuit",
      circuit: {
        numQubits: 2,
        numSteps: 4,
        gates: [previewGate("l3-h", "H", 0, 0), previewGate("l3-cx", "CNOT", 0, 1, 1)],
      },
    },
    {
      id: "q3-4",
      title: "What entanglement cannot do",
      title_ar: "ما لا يستطيعه التشابك",
      body: `If measuring one qubit "affects" the other instantly, can we send messages faster than light? No, and the reason is worth understanding.

Alice holds one half of a Bell pair and Bob holds the other, light-years apart. Alice measures: she gets a random 0 or 1. Bob measures: he also gets a random 0 or 1. Looking at his own results alone, Bob sees pure noise, whatever Alice does. Only when they get together afterwards and compare notes do they find the results match every time.

Alice cannot choose her result, so she cannot encode a message in it. The correlation is real but it cannot carry information. Relativity is safe.

So entanglement is not a telephone. It is a shared resource that lets two parties do things that are impossible with ordinary correlations. The next page shows the most famous one.`,
      body_ar: `إذا كان قياس كيوبت «يؤثر» في الآخر فوراً، فهل يمكننا إرسال رسائل أسرع من الضوء؟ لا، وسبب ذلك يستحق الفهم.

تحمل أليس نصف زوج بيل ويحمل بوب النصف الآخر، على بُعد سنوات ضوئية. تقيس أليس فتحصل على 0 أو 1 عشوائياً. ويقيس بوب فيحصل هو أيضاً على 0 أو 1 عشوائياً. وإذا نظر بوب إلى نتائجه وحدها فلن يرى سوى ضجيج محض، مهما فعلت أليس. وفقط عندما يلتقيان بعد ذلك ويقارنان الملاحظات يجدان أن النتائج تتطابق في كل مرة.

لا تستطيع أليس اختيار نتيجتها، فلا تستطيع ترميز رسالة فيها. الارتباط حقيقي لكنه لا يحمل معلومات. وهكذا تبقى النسبية سليمة.

إذن التشابك ليس هاتفاً. إنه مورد مشترك يتيح لطرفين فعل أشياء مستحيلة بالارتباطات العادية. وتُظهر الصفحة التالية أشهرها.`,
      visualHint: "none",
    },
    {
      id: "q3-5",
      title: "Teleportation: Alice sends a state to Bob",
      title_ar: "الانتقال الكمومي: أليس ترسل حالة إلى بوب",
      body: `Alice has a qubit in a state |ψ⟩ that even she does not know, and she wants Bob, far away, to have it. She cannot copy it (no-cloning), and measuring it would destroy it. What can she do?

The plan uses a Bell pair shared in advance: Alice has one half, Bob has the other.

1. Alice links her message qubit to her half of the pair with a CNOT, then applies H to the message qubit.
2. Alice measures both of her qubits and gets two ordinary bits, for example 1 0. (The first bit comes from the message qubit, the second from her half of the pair.)
3. She sends those two bits to Bob by phone, text, anything. This is a normal message, limited by the speed of light.
4. Bob uses the two bits to fix his qubit: if the second bit is 1 he applies X, if the first bit is 1 he applies Z.

Bob's qubit is now exactly |ψ⟩. Alice's original has been destroyed by her measurements, which is why this does not break no-cloning. And it cannot be faster than light, because Bob needs the two bits.

Nothing here is science fiction: it was first done with photons in 1997, and in 2017 a Chinese satellite received teleported photon states from the ground over about 1,400 km. Quantum networks use it to move quantum data around.

You can build the whole thing yourself. In the lab we avoid the in-between measurement: instead of sending bits, Bob's fixes are controlled gates, and the result is the same. That is Practice task 5.`,
      body_ar: `تملك أليس كيوبتاً في حالة |ψ⟩ لا تعرفها هي نفسها، وتريد أن يحصل عليها بوب البعيد. لا تستطيع نسخها (عدم الاستنساخ)، وقياسها سيدمّرها. فماذا تفعل؟

تعتمد الخطة على زوج بيل مشترك مسبقاً: أليس تملك نصفاً وبوب يملك النصف الآخر.

1. تربط أليس كيوبت الرسالة بنصفها من الزوج ببوابة CNOT، ثم تطبّق H على كيوبت الرسالة.
2. تقيس أليس كيوبتيها وتحصل على بتّين عاديين، مثلاً 1 0. (البت الأول من كيوبت الرسالة والثاني من نصفها من الزوج.)
3. ترسل البتّين إلى بوب بالهاتف أو الرسائل أو أي وسيلة. هذه رسالة عادية، سرعتها محدودة بسرعة الضوء.
4. يستخدم بوب البتّين لتصحيح كيوبته: إذا كان البت الثاني 1 يطبّق X، وإذا كان الأول 1 يطبّق Z.

تصبح كيوبت بوب الآن |ψ⟩ تماماً. أما الأصل عند أليس فقد دُمّر بقياساتها، ولهذا لا ينتهك ذلك عدم الاستنساخ. ولا يمكن أن يكون أسرع من الضوء، لأن بوب يحتاج إلى البتّين.

وليس في ذلك خيال علمي: فقد نُفّذ أول مرة بالفوتونات عام 1997، وفي عام 2017 تلقّى قمر صناعي صيني حالات فوتونات منقولة من الأرض عبر نحو 1,400 كيلومتر. وتستخدمه الشبكات الكمومية لنقل البيانات الكمومية.

ويمكنك بناء كل شيء بنفسك. في المختبر نتجنب القياس الوسيط: فبدلاً من إرسال بتات، تكون تصحيحات بوب بوابات متحكَّماً بها، والنتيجة واحدة. وهذه هي مهمة التدريب رقم 5.`,
      visualHint: "none",
    },
    {
      id: "q3-2",
      title: "Why more qubits is a very big deal",
      title_ar: "لماذا زيادة الكيوبتات أمر كبير جداً",
      body: `One qubit is described by 2 amplitudes. Two qubits need 4 (one for each of 00, 01, 10, 11). Three need 8. In general n qubits need 2ⁿ amplitudes, and that number explodes:

• 10 qubits → 1,024 amplitudes
• 30 qubits → about a billion
• 50 qubits → about 10¹⁵. A normal computer storing them all would need around 18 petabytes, far more memory than any ordinary computer has.
• 300 qubits → more amplitudes than there are atoms in the observable universe.

This explosion is why simulating quantum systems on ordinary computers is so hard, and why quantum computers are interesting: they carry that huge state naturally.

A popular myth says a quantum computer "tries every answer at once". Don't believe it. When you measure you get only ONE result. The craft of quantum algorithms is to use interference, as you did in Lesson 2, so the wrong answers cancel and the right one is left.

And entanglement is what lets qubits share this big state. A pair of entangled qubits cannot be described one at a time at all: only the pair has a state. Our own Circuit Lab holds 5 qubits, the 32 amplitudes it keeps are the same kind of object, and every extra qubit would double its work.`,
      body_ar: `يُوصَف كيوبت واحد بسعتين. ويحتاج كيوبتان إلى 4 سعات (واحدة لكل من 00 و01 و10 و11). وثلاثة كيوبتات تحتاج إلى 8. وعموماً تحتاج n كيوبتات إلى 2ⁿ سعة، وهذا العدد ينفجر:

• 10 كيوبتات ← 1,024 سعة
• 30 كيوبتاً ← نحو مليار
• 50 كيوبتاً ← نحو 10¹⁵. وسيحتاج حاسوب عادي يخزّنها كلها إلى نحو 18 بيتابايت، أي ذاكرة تفوق بكثير ما يملكه أي حاسوب عادي.
• 300 كيوبت ← سعات أكثر من عدد الذرات في الكون المرصود.

هذا الانفجار هو سبب صعوبة محاكاة الأنظمة الكمومية على الحواسيب العادية، وسبب أهمية الحواسيب الكمومية: فهي تحمل هذه الحالة الضخمة بصورة طبيعية.

وتقول أسطورة شائعة إن الحاسوب الكمومي «يجرّب كل الإجابات دفعة واحدة». لا تصدّقها. فعندما تقيس تحصل على نتيجة واحدة فقط. وفن الخوارزميات الكمومية هو استخدام التداخل، كما فعلت في الدرس الثاني، بحيث تُلغى الإجابات الخاطئة وتبقى الصحيحة.

والتشابك هو ما يتيح للكيوبتات أن تتشارك هذه الحالة الكبيرة. فزوج الكيوبتات المتشابكين لا يمكن وصفهما كلاً على حدة إطلاقاً: الزوج وحده له حالة. ومختبر الدوائر عندنا يحمل 5 كيوبتات، والسعات الـ 32 التي يحتفظ بها من النوع نفسه، وكل كيوبت إضافي سيضاعف عمله.`,
      visualHint: "none",
    },
    {
      id: "q3-6",
      title: "Code it: recipes and chains",
      title_ar: "برمجها: وصفات وسلاسل",
      body: `Programmers package steps they reuse into a function. Define the recipe once, and call it by name:

[code]
def bell(a, b):
    qc.h(a)
    qc.cx(a, b)

qc = Circuit(3)
bell(0, 1)
bell(1, 2)
[/code]

def starts the recipe, a and b are placeholders for the qubits you give it, and the indented lines are what it does. Every time you write bell(0, 1) the lab runs those two gates on qubits 0 and 1.

Now scale up. A chain of CNOTs spreads one H across any number of qubits:

[code]
n = 4
qc = Circuit(n)
qc.h(0)
for i in range(n - 1):
    qc.cx(i, i + 1)
[/code]

The loop writes cx(0,1), cx(1,2), cx(2,3). The result, (|0000⟩ + |1111⟩)/√2, is called a GHZ state, a Bell pair stretched across four qubits: measure them and you see all 0s or all 1s. Change n to 5 and the same few lines entangle five.

That is the power of code: the idea (copy "yes" down the chain) stays the same and the size is a single number.

Practice tab: write bell() yourself, build the GHZ chain with a loop, and attempt the teleportation challenge.`,
      body_ar: `يجمع المبرمجون الخطوات التي يعيدون استخدامها في دالة. عرّف الوصفة مرة واحدة، واستدعِها باسمها:

[code]
def bell(a, b):
    qc.h(a)
    qc.cx(a, b)

qc = Circuit(3)
bell(0, 1)
bell(1, 2)
[/code]

تبدأ def الوصفة، وتحجز a وb مكانين للكيوبتين اللذين تعطيهما إياها، والأسطر المُزاحة هي ما تفعله. في كل مرة تكتب bell(0, 1) يشغّل المختبر هاتين البوابتين على الكيوبتين 0 و1.

والآن كبّر الحجم. سلسلة من بوابات CNOT تنشر H واحدة على أي عدد من الكيوبتات:

[code]
n = 4
qc = Circuit(n)
qc.h(0)
for i in range(n - 1):
    qc.cx(i, i + 1)
[/code]

تكتب الحلقة cx(0,1) ثم cx(1,2) ثم cx(2,3). والنتيجة (|0000⟩ + |1111⟩)/√2 تسمى حالة GHZ، وهي زوج بيل ممتد عبر أربعة كيوبتات: قِسها فترى أصفاراً كلها أو واحدات كلها. غيّر n إلى 5 فتشابك الأسطر القليلة نفسها خمسة كيوبتات.

هذه قوة الشيفرة: الفكرة (انسخ «نعم» على طول السلسلة) تبقى نفسها ويصير الحجم رقماً واحداً.

تبويب التدريب: اكتب bell() بنفسك، وابنِ سلسلة GHZ بحلقة، وجرّب تحدي الانتقال الكمومي.`,
      visualHint: "none",
    },
  ],
  faqs: [
    {
      question: "Does measuring one qubit instantly change the other?",
      question_ar: "هل قياس أحد الكيوبتين يغيّر الآخر فوراً؟",
      answer: "The results are correlated instantly, but no signal passes. Physicists still argue about the best way to describe what is 'really' happening, and the maths and experiments agree whichever description you pick. What is certain: you cannot use it to send a message.",
      answer_ar: "النتائج مترابطة فوراً، لكن لا إشارة تمر. ولا يزال الفيزيائيون يتجادلون في أفضل وصف لما يحدث «حقاً»، والرياضيات والتجارب تتفق أياً كان الوصف الذي تختاره. والمؤكد أنه لا يمكنك استخدامه لإرسال رسالة.",
    },
    {
      question: "Does a quantum computer try every answer at once?",
      question_ar: "هل يجرّب الحاسوب الكمومي كل الإجابات دفعة واحدة؟",
      answer: "No, that is a myth. It holds a huge state, but a measurement returns only one answer. Useful algorithms use interference to make the right answer likely. For most problems no such trick is known.",
      answer_ar: "لا، هذه أسطورة. هو يحمل حالة ضخمة، لكن القياس يعيد إجابة واحدة فقط. وتستخدم الخوارزميات المفيدة التداخل لتجعل الإجابة الصحيحة هي المرجّحة. ولا تُعرف مثل هذه الحيلة لمعظم المسائل.",
    },
    {
      question: "Is teleportation like Star Trek?",
      question_ar: "هل الانتقال الكمومي مثل «ستار تريك»؟",
      answer: "No. No matter or energy moves. Only the state of one qubit is recreated on another, and the original is destroyed in the process. It needs a normal message too, so it is not faster than light.",
      answer_ar: "لا. لا تنتقل مادة ولا طاقة. بل تُعاد صناعة حالة كيوبت واحد على كيوبت آخر، ويُدمَّر الأصل في أثناء ذلك. وهو يحتاج أيضاً إلى رسالة عادية، فلا يتجاوز سرعة الضوء.",
    },
    {
      question: "Why does the Circuit Lab stop at 5 qubits?",
      question_ar: "لماذا يتوقف مختبر الدوائر عند 5 كيوبتات؟",
      answer: "The lab simulates the qubits on an ordinary computer, and simulating n qubits means tracking 2ⁿ amplitudes. 5 qubits (32 numbers) is instant; 50 would not fit in any computer. That is exactly why real quantum hardware is interesting.",
      answer_ar: "يحاكي المختبر الكيوبتات على حاسوب عادي، ومحاكاة n كيوبتاً تعني تتبّع 2ⁿ سعة. و5 كيوبتات (32 عدداً) فورية؛ أما 50 فلن تتسع في أي حاسوب. وهذا بالضبط سبب أهمية العتاد الكمومي الحقيقي.",
    },
  ],
  quiz: [
    {
      question: "You build a Bell pair and measure both qubits many times. Which results appear?",
      question_ar: "بنيت زوج بيل وقست الكيوبتين مرات كثيرة. أي النتائج تظهر؟",
      options: ["Only 00", "00 and 11, about half each", "All four results equally", "01 and 10 only"],
      options_ar: ["00 فقط", "00 و11، نصف كل منهما تقريباً", "النتائج الأربع بالتساوي", "01 و10 فقط"],
      correctIndex: 1,
      explanation: "The qubits always agree. Each is random on its own, but the pair never shows 01 or 10.",
      explanation_ar: "الكيوبتان تتفقان دائماً. كل منهما عشوائي وحده لكن الزوج لا يُظهر 01 أو 10 أبداً.",
    },
    {
      question: "What did Bell's theorem and the experiments rule out?",
      question_ar: "ماذا استبعدت مبرهنة بيل والتجارب؟",
      options: [
        "Quantum mechanics itself",
        "Answers fixed in advance, like gloves packed in boxes",
        "Superposition",
        "Qubits",
      ],
      options_ar: [
        "ميكانيكا الكم نفسها",
        "إجابات محددة مسبقاً، كالقفازات المعبّأة في الصناديق",
        "التراكب",
        "الكيوبتات",
      ],
      correctIndex: 1,
      explanation: "If answers were fixed in advance, certain statistics would stay under a limit. Experiments exceed it.",
      explanation_ar: "لو كانت الإجابات محددة مسبقاً لبقيت بعض الإحصاءات دون حد معين. والتجارب تتجاوزه.",
    },
    {
      question: "How many amplitudes are needed to describe 10 qubits?",
      question_ar: "كم سعة تلزم لوصف 10 كيوبتات؟",
      options: ["10", "20", "100", "1,024"],
      options_ar: ["10", "20", "100", "1,024"],
      correctIndex: 3,
      explanation: "n qubits need 2ⁿ amplitudes, and 2¹⁰ = 1,024.",
      explanation_ar: "تحتاج n كيوبتات إلى 2ⁿ سعة، و2¹⁰ = 1,024.",
    },
    {
      question: "Can Alice use a Bell pair to send Bob a message faster than light?",
      question_ar: "هل تستطيع أليس استخدام زوج بيل لإرسال رسالة إلى بوب أسرع من الضوء؟",
      options: [
        "Yes, by choosing her measurement result",
        "No: she cannot choose her result, and Bob sees only random bits until they compare",
        "Yes, but only over short distances",
        "No, because entanglement is not real",
      ],
      options_ar: [
        "نعم، باختيار نتيجة قياسها",
        "لا: فهي لا تستطيع اختيار نتيجتها، ولا يرى بوب سوى بتات عشوائية حتى يقارنا",
        "نعم، لكن على مسافات قصيرة فقط",
        "لا، لأن التشابك غير حقيقي",
      ],
      correctIndex: 1,
      explanation: "The correlation exists but carries no usable information by itself.",
      explanation_ar: "الارتباط موجود لكنه لا يحمل بنفسه أي معلومات قابلة للاستخدام.",
    },
    {
      question: "In teleportation, what does Alice send to Bob over a normal channel?",
      question_ar: "في الانتقال الكمومي، ماذا ترسل أليس إلى بوب عبر قناة عادية؟",
      options: ["The qubit itself", "Two ordinary bits", "A copy of the state", "Nothing at all"],
      options_ar: ["الكيوبت نفسه", "بتّين عاديين", "نسخة من الحالة", "لا شيء إطلاقاً"],
      correctIndex: 1,
      explanation: "The two bits tell Bob which fix to apply. Without them his qubit is just random, so nothing travels faster than light.",
      explanation_ar: "يخبر البتّان بوب أي تصحيح يطبّق. وبدونهما تكون كيوبته عشوائية فقط، فلا شيء يسري أسرع من الضوء.",
    },
    {
      question: "In the CHSH test, what would a score S of about 2.8 rule out?",
      question_ar: "في اختبار CHSH، ماذا تستبعد نتيجة S تقارب 2.8؟",
      options: ["Quantum theory", "Answers fixed in advance with no influence between the two sides", "The speed of light", "Measurement"],
      options_ar: ["نظرية الكم", "إجابات محددة مسبقاً دون تأثير بين الطرفين", "سرعة الضوء", "القياس"],
      correctIndex: 1,
      explanation: "Such local hidden-answer theories cannot exceed 2.",
      explanation_ar: "لا يمكن لنظريات الإجابات الخفية المحلية هذه أن تتجاوز 2.",
    },
  ],
};
