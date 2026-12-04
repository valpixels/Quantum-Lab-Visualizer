import type { LessonModule } from "../lesson-types";

export const lesson4: LessonModule = {
  id: "cryptography",
  title: "Cryptography",
  title_ar: "التشفير",
  description: "A story of Alice, Bob and Eve: why quantum computers threaten today's secrets, and two ways to defend them.",
  description_ar: "قصة أليس وبوب وإيف: لماذا تهدد الحواسيب الكمومية أسرار اليوم، وطريقتان للدفاع عنها.",
  topics: ["Harvest now, decrypt later", "RSA and Shor", "BB84 key exchange", "Post-quantum cryptography"],
  topics_ar: ["اجمع الآن وفُكّ لاحقاً", "RSA وشور", "تبادل المفاتيح BB84", "التشفير ما بعد الكمّي"],
  difficulty: "Intermediate",
  dayIndex: 4,
  practice: [
    {
      id: "cryptography-1",
      kind: "bloch",
      prompt: "BB84: Alice wants to send the bit 1 using the X basis. Prepare the right qubit, which is |−⟩.",
      prompt_ar: "BB84: تريد أليس إرسال البت 1 باستخدام الأساس X. حضّر الكيوبت المناسب، وهو |−⟩.",
      hint: "In the X basis, bit 0 is |+⟩ and bit 1 is |−⟩. Both are on the equator, on opposite sides.",
      hint_ar: "في الأساس X يكون البت 0 هو |+⟩ والبت 1 هو |−⟩. كلاهما على خط الاستواء، على جانبين متقابلين.",
      spec: { target: { theta: Math.PI / 2, phi: Math.PI }, tolerance: 0.15 },
    },
    {
      id: "cryptography-2",
      kind: "bloch",
      prompt: "Bob measures in the wrong basis. Set a qubit that gives a perfect 50/50 when measured in the Z basis (0 or 1), but is NOT on the poles.",
      prompt_ar: "يقيس بوب بالأساس الخاطئ. اضبط كيوبتاً يعطي 50/50 تماماً عند قياسه في الأساس Z (0 أو 1)، وهو ليس على القطبين.",
      hint: "Anything on the equator works. Watch P(|0⟩) reach 50%.",
      hint_ar: "أي نقطة على خط الاستواء تصلح. راقب P(|0⟩) حتى يبلغ 50%.",
      spec: { p0: 0.5, tolerance: 0.03 },
    },
    {
      id: "cryptography-3",
      kind: "bloch",
      prompt: "Eve's mistake: Alice sent |0⟩ but Eve measured in the X basis and re-sent what she found. Set the state Bob receives if Eve saw '+', which is |+⟩.",
      prompt_ar: "خطأ إيف: أرسلت أليس |0⟩ لكن إيف قاست بالأساس X وأعادت إرسال ما وجدته. اضبط الحالة التي يستقبلها بوب إذا رأت إيف '+'، وهي |+⟩.",
      hint: "|+⟩ is on the equator at φ = 0. Notice Bob will now get a random bit, even though Alice sent a definite 0.",
      hint_ar: "|+⟩ على خط الاستواء عند φ = 0. لاحظ أن بوب سيحصل الآن على بت عشوائي مع أن أليس أرسلت 0 محدداً.",
      challenge: true,
      spec: { target: { theta: Math.PI / 2, phi: 0 }, tolerance: 0.15 },
    },
  ],
  content: [
    {
      id: "q4-1",
      title: "A secret with an expiry date",
      title_ar: "سرّ له تاريخ انتهاء",
      body: `Alice wants to send Bob a message that Eve, who can read every wire in between, must not understand. Every time you use a bank app or send a private message, your phone does exactly this.

Most of the lock on that wire is based on a one-way street in mathematics. Multiplying two enormous prime numbers is easy for a computer. Going backwards, finding the two primes from the product, is believed to be hopeless: with the best known methods on ordinary computers, breaking today's standard RSA keys (numbers with over 600 digits) would take longer than the age of the universe. Security rests on that gap.

Now the twist: Eve does not have to break the lock today. She can record your encrypted traffic now, store it, and wait. This is called "harvest now, decrypt later". If a large quantum computer arrives in 15 years, she opens everything she saved.

That matters for secrets that have to stay secret for decades: medical records, identity documents, government and company secrets. For those, the clock may already be running.`,
      body_ar: `تريد أليس إرسال رسالة إلى بوب لا يجوز لإيف، التي تستطيع قراءة كل سلك بينهما، أن تفهمها. وفي كل مرة تستخدم فيها تطبيق مصرف أو ترسل رسالة خاصة يفعل هاتفك ذلك بالضبط.

وقفل ذلك السلك مبني في معظمه على شارع باتجاه واحد في الرياضيات. ضرب عددين أوليين ضخمين سهل على الحاسوب. أما الرجوع إلى الخلف، أي إيجاد العددين من حاصل الضرب، فيُعتقد أنه ميؤوس منه: فبأفضل الطرق المعروفة على الحواسيب العادية، سيستغرق كسر مفاتيح RSA القياسية اليوم (أعداد من أكثر من 600 خانة) زمناً أطول من عمر الكون. والأمان قائم على هذه الفجوة.

والآن المفارقة: لا يحتاج إيف إلى كسر القفل اليوم. يمكنه تسجيل حركتك المشفرة الآن وتخزينها والانتظار. وهذا يسمى «اجمع الآن وفُكّ لاحقاً». فإذا ظهر حاسوب كمومي كبير بعد 15 عاماً فتح كل ما خزّنه.

وهذا مهم للأسرار التي يجب أن تبقى سرية لعقود: السجلات الطبية ووثائق الهوية وأسرار الحكومات والشركات. وبالنسبة لهذه قد يكون العدّاد التنازلي بدأ فعلاً.`,
      visualHint: "none",
    },
    {
      id: "q4-2",
      title: "The lock quantum computers can pick",
      title_ar: "القفل الذي تستطيع الحواسيب الكمومية فتحه",
      body: `In 1994 the mathematician Peter Shor found a quantum algorithm that factors huge numbers efficiently. A big enough quantum computer running Shor's algorithm would break RSA, and the elliptic-curve locks used in much of the internet as well. (You will see the idea behind it in Lesson 6.)

How worried should we be today? Honest answer: not about this morning, but about the planning.

• Today's best machines have hundreds of qubits, and they are noisy.
• Breaking real RSA keys needs a machine with thousands of reliable ("logical") qubits, which would take far more physical qubits to build. One 2025 estimate put it at under a million noisy physical qubits, a drastic drop from earlier estimates, but still far beyond today.
• Nobody knows when it will arrive, and that is the point. Replacing the locks of the whole internet takes many years, so work has to start long before the machine exists.

There are two families of defence. One uses quantum physics itself: the BB84 protocol on the next page. The other uses new mathematics, on ordinary computers: post-quantum cryptography, later in this lesson.`,
      body_ar: `في عام 1994 اكتشف عالم الرياضيات بيتر شور خوارزمية كمومية تحلّل الأعداد الضخمة إلى عواملها بكفاءة. وحاسوب كمومي كبير بما يكفي يشغّل خوارزمية شور سيكسر RSA، وكذلك أقفال المنحنيات الإهليلجية المستخدمة في جزء كبير من الإنترنت. (سترى الفكرة وراءها في الدرس السادس.)

ما مقدار القلق اليوم؟ الجواب الصادق: لا على صباح اليوم، بل على التخطيط.

• أفضل الآلات اليوم فيها مئات الكيوبتات، وهي مضطربة بالضجيج.
• وكسر مفاتيح RSA الحقيقية يحتاج إلى آلة بآلاف الكيوبتات المنطقية الموثوقة، ما يتطلب كيوبتات فيزيائية أكثر بكثير لبنائها. وقدّر أحد التقديرات في 2025 العدد بأقل من مليون كيوبت فيزيائي مضطرب، وهذا انخفاض كبير عن التقديرات السابقة، لكنه لا يزال أبعد بكثير مما نملكه اليوم.
• لا أحد يعرف متى سيصل ذلك، وهذا هو بيت القصيد. فاستبدال أقفال الإنترنت كله يستغرق سنوات طويلة، لذا يجب أن يبدأ العمل قبل وجود الآلة بزمن طويل.

وهناك عائلتان من الدفاعات. إحداهما تستخدم فيزياء الكم نفسها: بروتوكول BB84 في الصفحة التالية. والأخرى تستخدم رياضيات جديدة على حواسيب عادية: التشفير ما بعد الكمّي، لاحقاً في هذا الدرس.`,
      visualHint: "none",
    },
    {
      id: "q4-3",
      title: "Sharing a key with qubits (BB84)",
      title_ar: "مشاركة مفتاح بالكيوبتات (BB84)",
      body: `Remember Stern and Gerlach's two kinds of question: "up or down?" and the sideways one. In 1984 Charles Bennett and Gilles Brassard turned that into a way to share a secret key. Call the two questions "Z" (the poles of the Bloch sphere: |0⟩ or |1⟩) and "X" (the equator: |+⟩ or |−⟩).

1. For each qubit Alice picks a random bit and a random basis (Z or X), prepares the matching state, and sends it.
2. Bob measures each incoming qubit in a randomly chosen basis.
3. If Bob guesses Alice's basis he gets her bit. If not, his result is a 50/50 coin.
4. Afterwards they announce only their bases, in public, and keep the rounds where the bases matched.

Example, 8 rounds (bit/basis for Alice, then Bob's basis):
• 1: 0 Z, Bob Z → keep, bit 0
• 2: 1 X, Bob Z → drop
• 3: 1 Z, Bob Z → keep, bit 1
• 4: 0 X, Bob X → keep, bit 0
• 5: 1 X, Bob X → keep, bit 1
• 6: 0 Z, Bob X → drop
• 7: 1 Z, Bob X → drop
• 8: 0 X, Bob X → keep, bit 0

Their shared key: 0 1 0 1 0. Eve listening to the public announcement learns the bases but not the bits, because the bits never travelled in the open.

Use the Bloch sphere in the Practice tab to prepare these four states and see why a wrong basis gives a coin flip: Z-basis states sit on the poles, X-basis states on the equator.`,
      body_ar: `تذكّر نوعي السؤال عند شتيرن وغيرلاخ: «أعلى أم أسفل؟» والسؤال الجانبي. في عام 1984 حوّل تشارلز بينيت وجيل براسار ذلك إلى طريقة لمشاركة مفتاح سري. سمِّ السؤالين «Z» (قطبا كرة بلوخ: |0⟩ أو |1⟩) و«X» (خط الاستواء: |+⟩ أو |−⟩).

1. لكل كيوبت تختار أليس بتاً عشوائياً وأساساً عشوائياً (Z أو X)، وتحضّر الحالة المناسبة وترسلها.
2. يقيس بوب كل كيوبت واصل بأساس يختاره عشوائياً.
3. إذا خمّن بوب أساس أليس حصل على بتها. وإن لم يخمّنه فنتيجته عملة 50/50.
4. بعد ذلك يعلنان أساسيهما فقط، علناً، ويُبقيان الجولات التي تطابق فيها الأساسان.

مثال من 8 جولات (بت/أساس عند أليس، ثم أساس بوب):
• 1: ‏0 Z، بوب Z ← يُبقى، البت 0
• 2: ‏1 X، بوب Z ← يُسقط
• 3: ‏1 Z، بوب Z ← يُبقى، البت 1
• 4: ‏0 X، بوب X ← يُبقى، البت 0
• 5: ‏1 X، بوب X ← يُبقى، البت 1
• 6: ‏0 Z، بوب X ← يُسقط
• 7: ‏1 Z، بوب X ← يُسقط
• 8: ‏0 X، بوب X ← يُبقى، البت 0

مفتاحهما المشترك: 0 1 0 1 0. وإيف التي تسمع الإعلان العلني تعرف الأساسين لكن لا تعرف البتات، لأن البتات لم تسافر علناً قط.

استخدم كرة بلوخ في تبويب التدريب لتحضير هذه الحالات الأربع ولترى لماذا يعطي الأساس الخاطئ رمي عملة: حالات Z على القطبين وحالات X على خط الاستواء.`,
      visualHint: "bloch",
      blochState: { theta: Math.PI / 2, phi: 0 },
    },
    {
      id: "q4-exp",
      title: "Experiment: catch Eve",
      title_ar: "تجربة: اكشف إيف",
      body: `Predict: with no spy, how many of Alice's and Bob's kept bits will differ? With a spy, Eve, who measures every qubit and sends a fresh one on to Bob?

Run it:
1. Eve off, 16 qubits. Step through the protocol. Check which rounds are kept and why.
2. Eve on, 16 qubits. Run it five times and write down each error rate. Did Eve ever slip through?
3. Eve on, 1000 qubits. Run it a few times.

Explain:
• About what fraction of rounds survive sifting?
• Why do small runs jump around while large runs settle down? Near what value?`,
      body_ar: `توقّع: دون جاسوس، كم من البتات المحتفظ بها ستختلف بين أليس وبوب؟ وماذا مع جاسوسة، إيف، تقيس كل كيوبت وترسل كيوبتاً جديداً إلى بوب؟

شغّلها:
1. إيف معطّلة، 16 كيوبتاً. تابع خطوات البروتوكول وانظر أي الجولات تُبقى ولماذا.
2. إيف تعمل، 16 كيوبتاً. شغّلها خمس مرات ودوّن معدل الخطأ كل مرة. هل أفلتت إيف يوماً؟
3. إيف تعمل، 1000 كيوبت. شغّلها بضع مرات.

فسّر:
• ما نسبة الجولات التي تنجو من التصفية تقريباً؟
• لماذا تتقلب التجارب الصغيرة بينما تستقر الكبيرة؟ وقرب أي قيمة؟`,
      reveal: `• If each checked bit exposes Eve with chance ¼, the chance she escapes k checked bits is (¾)ᵏ. For k = 10 that is about 6%. For k = 50 it is less than one in a million.

Checked bits are announced in public, so Alice and Bob throw them away and keep only the rest as key.

This simulation has perfect equipment. Real links have some noise, so Alice and Bob set an error threshold and abort above it.`,
      reveal_ar: `• إذا كان كل بت مفحوص يكشف إيف باحتمال ¼، فاحتمال إفلاتها من k بتاً مفحوصاً هو (¾)ᵏ. عند k = 10 نحو 6%. وعند k = 50 أقل من واحد في المليون.

البتات المفحوصة تُعلن على الملأ، فيتخلص منها أليس وبوب ويُبقيان الباقي فقط مفتاحاً.

أجهزة هذه المحاكاة مثالية. أما الوصلات الحقيقية ففيها ضجيج، لذا يحدد أليس وبوب عتبة للخطأ ويلغيان العملية إذا تجاوزها.`,
      visualHint: "none",
      experiment: "bb84",
    },
    {
      id: "q4-4",
      title: "Why Eve gets caught",
      title_ar: "لماذا يُكشف أمر إيف",
      body: `Here is what Eve was doing: she intercepts every qubit, measures it, and sends a fresh one on to Bob.

She has a problem. She does not know which basis Alice used, so she must guess. Half of the time she guesses wrong. When she does, her measurement collapses the qubit into the wrong state, and what she re-sends is a coin flip as far as the original is concerned.

Result: for the rounds that Alice and Bob keep, Eve ruins about 1 in 4. (She guesses wrong half the time, and a wrong guess makes Bob's bit wrong half the time: ½ × ½ = ¼.)

Alice and Bob compare a random sample of their key out loud. With no spy the sample matches, apart from a little noise in the equipment. If about a quarter of it disagrees, someone has been listening, and they throw the whole key away and try again.

Why can't Eve just copy each qubit, measure the copy and forward the original? The no-cloning theorem from Lesson 1. This is security that comes from a law of physics, not from a hard sum.

BB84 is not just theory. Quantum key distribution links run over optical fibre in many cities, and in 2017 a Chinese satellite shared keys over thousands of kilometres. Products from companies such as ID Quantique are used in pilot projects, including quantum-safe security work for ports and shipping in Abu Dhabi.

The limits are real: it needs special hardware, the distance over fibre is limited, and Alice and Bob must still be sure they are talking to each other and not to Eve.`,
      body_ar: `إليك ما كانت تفعله إيف: تعترض كل كيوبت وتقيسه ثم ترسل كيوبتاً جديداً إلى بوب.

لديها مشكلة. فهي لا تعرف أي أساس استخدمته أليس، فعليها أن تخمّن. وفي نصف الحالات تخمّن خطأً. وعندما تفعل، يُنهي قياسها تراكب الكيوبت إلى الحالة الخطأ، وما تعيد إرساله يكون رمي عملة بالنسبة إلى الأصل.

النتيجة: في الجولات التي تُبقيها أليس وبوب، تفسد إيف نحو واحدة من كل أربع. (تخطئ في التخمين نصف المرات، والتخمين الخاطئ يجعل بت بوب خاطئاً نصف المرات: ½ × ½ = ¼.)

تقارن أليس وبوب عينة عشوائية من مفتاحهما بصوت مسموع. وإذا لم يكن هناك جاسوس تتطابق العينة، باستثناء قدر من الضجيج في الأجهزة. وإذا اختلف نحو ربعها فهناك من يتنصت، فيتخلصان من المفتاح كله ويحاولان من جديد.

ولماذا لا تنسخ إيف كل كيوبت وتقيس النسخة وتمرّر الأصل؟ بسبب مبرهنة عدم الاستنساخ من الدرس الأول. إنه أمان يأتي من قانون فيزيائي، لا من مسألة حسابية صعبة.

وBB84 ليس نظرية فقط. فوصلات توزيع المفاتيح الكمومية تعمل عبر الألياف الضوئية في مدن كثيرة، وفي عام 2017 تشارك قمر صناعي صيني المفاتيح عبر آلاف الكيلومترات. وتُستخدم منتجات شركات مثل ID Quantique في مشاريع تجريبية، منها عمل على أمان مقاوم للكم للموانئ والملاحة في أبوظبي.

والحدود حقيقية: فهو يحتاج إلى عتاد خاص، والمسافة عبر الألياف محدودة، ويجب أن تتأكد أليس وبوب أنهما يتحدثان معاً لا مع إيف.`,
      visualHint: "none",
    },
    {
      id: "q4-5",
      title: "The other defence: new locks",
      title_ar: "الدفاع الآخر: أقفال جديدة",
      body: `The second defence needs no quantum hardware at all. Cryptographers are building locks on mathematical problems that, as far as anyone knows, are hard for quantum computers too. They are called post-quantum algorithms, and the leading ones are based on a puzzle about lattices (patterns of points in many dimensions).

This is a race against time, and it is already being run. In August 2024 the US standards body NIST published its first post-quantum standards: ML-KEM for sharing keys and two signature schemes, ML-DSA and SLH-DSA. Major browsers and cloud companies have started using hybrid schemes that combine a classical lock with a post-quantum one, so that the connection stays safe if either one is broken.

So which is better, BB84 or post-quantum? They solve slightly different problems. Post-quantum cryptography is just software, so it can be rolled out everywhere cheaply. Quantum key distribution needs dedicated hardware but its security rests on physics. Many governments prefer the software route for most uses, and some will use both for the most sensitive links.

Either way the message for your generation is the same: a lot of the internet's locks will be replaced during your working life, and someone has to understand both the maths and the physics.`,
      body_ar: `لا يحتاج الدفاع الثاني إلى أي عتاد كمومي. فالمشفِّرون يبنون أقفالاً على مسائل رياضية يبدو، بحسب علم الجميع، أنها صعبة على الحواسيب الكمومية أيضاً. وتسمى خوارزميات ما بعد الكم، وأبرزها مبني على لغز عن الشبكات (lattices)، أي أنماط من النقاط في أبعاد كثيرة.

وهذا سباق مع الزمن يجري فعلاً. ففي أغسطس 2024 نشرت هيئة المعايير الأمريكية NIST أولى معاييرها ما بعد الكمّية: ML-KEM لتبادل المفاتيح، وخطتي توقيع هما ML-DSA وSLH-DSA. وبدأت متصفحات كبرى وشركات سحابية استخدام خطط هجينة تجمع بين قفل كلاسيكي وقفل ما بعد كمّي، بحيث يبقى الاتصال آمناً إذا كُسر أحدهما.

فأيهما أفضل، BB84 أم ما بعد الكم؟ إنهما يحلّان مشكلتين مختلفتين قليلاً. التشفير ما بعد الكمّي مجرد برمجيات، فيمكن نشره في كل مكان بتكلفة قليلة. أما توزيع المفاتيح الكمومي فيحتاج إلى عتاد مخصص لكن أمانه قائم على الفيزياء. وتفضّل حكومات كثيرة طريق البرمجيات لمعظم الاستخدامات، وستستخدم بعضها الاثنين للوصلات الأشد حساسية.

وفي الحالتين الرسالة لجيلك واحدة: ستُستبدل أقفال كثيرة من الإنترنت خلال حياتك المهنية، وعلى أحدهم أن يفهم الرياضيات والفيزياء معاً.`,
      visualHint: "none",
    },
  ],
  faqs: [
    {
      question: "Is my bank app or messenger unsafe today?",
      question_ar: "هل تطبيق مصرفي أو برنامج المراسلة غير آمن اليوم؟",
      answer: "No quantum computer today can break the encryption they use. The concern is data recorded now and opened later, which is why services are already moving to post-quantum locks.",
      answer_ar: "لا يستطيع أي حاسوب كمومي اليوم كسر التشفير الذي تستخدمه. القلق من البيانات المسجّلة الآن والمفتوحة لاحقاً، ولهذا تنتقل الخدمات فعلاً إلى أقفال ما بعد كمّية.",
    },
    {
      question: "Why can't Eve copy the qubits to avoid being caught?",
      question_ar: "لماذا لا تستطيع إيف نسخ الكيوبتات لتتجنب كشفها؟",
      answer: "Because of the no-cloning theorem: an unknown quantum state cannot be copied perfectly. Any attempt to learn the state by measuring in the wrong basis disturbs it.",
      answer_ar: "بسبب مبرهنة عدم الاستنساخ: لا يمكن نسخ حالة كمومية مجهولة نسخاً كاملاً. وأي محاولة لمعرفة الحالة بالقياس في الأساس الخاطئ تحدث اضطراباً فيها.",
    },
    {
      question: "How many qubits would break RSA?",
      question_ar: "كم كيوبتاً يلزم لكسر RSA؟",
      answer: "Thousands of error-corrected 'logical' qubits, which needs many more physical qubits. Recent estimates are in the hundreds of thousands to a million physical qubits. Today's machines have hundreds.",
      answer_ar: "آلاف الكيوبتات «المنطقية» المصححة الأخطاء، وهذا يحتاج كيوبتات فيزيائية أكثر بكثير. وتقع التقديرات الحديثة بين مئات الآلاف ومليون كيوبت فيزيائي. وتملك آلات اليوم مئات.",
    },
    {
      question: "Does BB84 make messages unbreakable?",
      question_ar: "هل يجعل BB84 الرسائل غير قابلة للكسر؟",
      answer: "It makes the key exchange secure against eavesdropping, in theory. Real systems add loopholes through imperfect hardware, and both sides still need a way to verify each other's identity. Security is always a whole system, not one clever step.",
      answer_ar: "إنه يجعل تبادل المفتاح آمناً ضد التنصت من حيث المبدأ. أما الأنظمة الحقيقية فتضيف ثغرات بسبب الأجهزة غير المثالية، ولا يزال الطرفان بحاجة إلى وسيلة للتحقق من هوية بعضهما. والأمان دائماً منظومة كاملة لا خطوة ذكية واحدة.",
    },
  ],
  quiz: [
    {
      question: "What does 'harvest now, decrypt later' mean?",
      question_ar: "ماذا يعني «اجمع الآن وفُكّ لاحقاً»؟",
      options: [
        "Collecting encrypted data today to open it once quantum computers exist",
        "Decrypting messages with an old computer",
        "Farming qubits",
        "Sending messages late on purpose",
      ],
      options_ar: [
        "جمع بيانات مشفرة اليوم لفتحها عندما توجد حواسيب كمومية",
        "فك رسائل بحاسوب قديم",
        "زراعة كيوبتات",
        "إرسال الرسائل متأخرة عمداً",
      ],
      correctIndex: 0,
      explanation: "Eve can record encrypted traffic today and wait. That is why long-lived secrets need protection now.",
      explanation_ar: "تستطيع إيف تسجيل الحركة المشفرة اليوم والانتظار. ولهذا تحتاج الأسرار طويلة العمر إلى الحماية الآن.",
    },
    {
      question: "Which algorithm threatens today's RSA locks?",
      question_ar: "أي خوارزمية تهدد أقفال RSA اليوم؟",
      options: ["Grover's algorithm", "Shor's algorithm", "BB84", "The Hadamard test"],
      options_ar: ["خوارزمية غروفر", "خوارزمية شور", "BB84", "اختبار هادامار"],
      correctIndex: 1,
      explanation: "Shor's algorithm factors big numbers efficiently on a large quantum computer.",
      explanation_ar: "تحلّل خوارزمية شور الأعداد الكبيرة بكفاءة على حاسوب كمومي كبير.",
    },
    {
      question: "In BB84, Bob measures in a different basis from Alice. What does he get?",
      question_ar: "في BB84 يقيس بوب بأساس مختلف عن أساس أليس. ماذا يحصل؟",
      options: ["Alice's bit for sure", "The opposite bit for sure", "A random bit, 50/50", "Nothing"],
      options_ar: ["بت أليس بيقين", "البت المعاكس بيقين", "بتاً عشوائياً 50/50", "لا شيء"],
      correctIndex: 2,
      explanation: "A Z-basis state on a pole is on the equator for the X question, so the odds are 50/50. That is why those rounds are dropped.",
      explanation_ar: "حالة الأساس Z عند القطب تقع على خط الاستواء بالنسبة إلى سؤال X، فالاحتمالات 50/50. ولهذا تُسقط هذه الجولات.",
    },
    {
      question: "Eve intercepts and re-sends every qubit. Roughly what share of Alice and Bob's kept bits will disagree?",
      question_ar: "تعترض إيف كل كيوبت وتعيد إرساله. تقريباً ما نسبة البتات المحتفظ بها التي ستختلف بين أليس وبوب؟",
      options: ["0%", "25%", "50%", "100%"],
      options_ar: ["0%", "25%", "50%", "100%"],
      correctIndex: 1,
      explanation: "Eve guesses the wrong basis half the time, and a wrong guess corrupts Bob's bit half the time: ½ × ½ = ¼.",
      explanation_ar: "تخطئ إيف في الأساس نصف المرات، والخطأ يفسد بت بوب نصف المرات: ½ × ½ = ¼.",
    },
    {
      question: "How is post-quantum cryptography different from BB84?",
      question_ar: "بمَ يختلف التشفير ما بعد الكمّي عن BB84؟",
      options: [
        "It needs a quantum computer to run",
        "It is ordinary software based on maths problems believed hard even for quantum computers",
        "It is the same thing",
        "It only works on satellites",
      ],
      options_ar: [
        "يحتاج إلى حاسوب كمومي ليعمل",
        "برمجيات عادية مبنية على مسائل رياضية يُعتقد أنها صعبة حتى على الحواسيب الكمومية",
        "هما الشيء نفسه",
        "يعمل على الأقمار الصناعية فقط",
      ],
      correctIndex: 1,
      explanation: "Post-quantum algorithms run on normal computers. BB84 needs quantum hardware and uses physics for security.",
      explanation_ar: "تعمل خوارزميات ما بعد الكم على حواسيب عادية. أما BB84 فيحتاج إلى عتاد كمومي ويستمد أمانه من الفيزياء.",
    },
    {
      question: "Eve intercepts everything and Alice and Bob check 10 kept bits. What is the chance all 10 still match?",
      question_ar: "تعترض إيف كل شيء ويفحص أليس وبوب 10 بتات محتفظاً بها. ما احتمال أن تتطابق كلها؟",
      options: ["0%", "About 6%", "25%", "75%"],
      options_ar: ["0%", "نحو 6%", "25%", "75%"],
      correctIndex: 1,
      explanation: "Each bit matches with chance ¾, and (¾)¹⁰ ≈ 0.056.",
      explanation_ar: "يتطابق كل بت باحتمال ¾، و(¾)¹⁰ ≈ 0.056.",
    },
  ],
};
