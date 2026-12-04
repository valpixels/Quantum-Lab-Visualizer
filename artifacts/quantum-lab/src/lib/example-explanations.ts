/** "How it works" text shown under the QASM panel when an example circuit is loaded. */
export interface ExampleExplanation {
  en: string;
  ar: string;
  hint_en: string;
  hint_ar: string;
}

export const EXAMPLE_EXPLANATIONS: Record<string, ExampleExplanation> = {
  bell: {
    en: "H puts q0 into an equal superposition, then CNOT copies that choice onto q1 without deciding it. The two qubits become one entangled pair (a Bell state): each one alone is random, but they always agree.",
    ar: "تضع H الكيوبت q0 في تراكب متساوٍ، ثم تنقل CNOT هذا الاختيار إلى q1 دون حسمه. يصبح الكيوبتان زوجاً متشابكاً (حالة بيل): كل واحد وحده عشوائي، لكنهما يتفقان دائماً.",
    hint_en: "You should only see 00 and 11, about half each. You will never see 01 or 10.",
    hint_ar: "يجب أن ترى 00 و11 فقط، بنسبة النصف تقريباً لكل منهما. لن ترى 01 أو 10 أبداً.",
  },
  ghz: {
    en: "The Bell trick, extended: H on q0, then a CNOT chain passes the choice along to q1 and q2. All three qubits end up locked together in a GHZ state.",
    ar: "حيلة بيل نفسها لكن ممتدة: H على q0، ثم تنقل سلسلة CNOT الاختيار إلى q1 ثم q2. تنتهي الكيوبتات الثلاثة مقيّدة معاً في حالة GHZ.",
    hint_en: "You should only see 000 and 111, about half each. Never a mix.",
    hint_ar: "يجب أن ترى 000 و111 فقط، بنسبة النصف تقريباً لكل منهما. لا خليط أبداً.",
  },
  superposition: {
    en: "H on each of three qubits makes every one of the 2³ = 8 outcomes equally likely, all prepared in a single step.",
    ar: "H على كل من ثلاثة كيوبتات تجعل كل نتيجة من النتائج الثماني (2³) متساوية الاحتمال، وكلها محضّرة في خطوة واحدة.",
    hint_en: "Expect all 8 results (000 to 111) to show up, each around 12% of the time.",
    hint_ar: "توقع ظهور النتائج الثماني كلها (000 إلى 111)، كل منها بنحو 12% من المرات.",
  },
  interference: {
    en: "One H makes a 50/50 superposition. A second H sends the two paths back together, and they interfere: the paths to 1 cancel and the paths to 0 add up.",
    ar: "تصنع H الأولى تراكباً 50/50. وترجع H الثانية المسارين معاً فيتداخلان: تتلاشى المسارات المؤدية إلى 1 وتتجمع المؤدية إلى 0.",
    hint_en: "You should see 0 every single time. Two random-looking steps gave a certain result, and that is interference at work.",
    hint_ar: "يجب أن ترى 0 في كل مرة. خطوتان تبدوان عشوائيتين أعطتا نتيجة مؤكدة، وهذا هو التداخل.",
  },
  hzh: {
    en: "Z only changes the phase, which you cannot see directly. Wrapping it in two H gates turns that hidden phase change into a visible bit flip, so H · Z · H does the same job as X.",
    ar: "تغيّر Z الطور فقط، وهو شيء لا يُرى مباشرة. وعندما نحيطها ببوابتي H يتحول تغيّر الطور الخفي إلى قلب مرئي للبت، فتؤدي H · Z · H عمل X.",
    hint_en: "You should see 1 every time, exactly as if you had applied X to a qubit that started at 0.",
    hint_ar: "يجب أن ترى 1 في كل مرة، تماماً كأنك طبّقت X على كيوبت بدأ من 0.",
  },
  grover: {
    en: "Grover's search on 4 possible answers. H makes all of them equally likely, the oracle flips the phase of the answer 11, and the diffusion step turns that hidden phase into a higher probability for 11.",
    ar: "بحث غروفر بين 4 إجابات ممكنة. تجعلها H كلها متساوية الاحتمال، ثم تقلب الأوراكل طور الإجابة 11، وتحوّل خطوة الانتشار هذا الطور الخفي إلى احتمال أعلى للإجابة 11.",
    hint_en: "With only 4 candidates, one round is enough: you should see 11 every time.",
    hint_ar: "مع 4 مرشحين فقط تكفي جولة واحدة: يجب أن ترى 11 في كل مرة.",
  },
};
