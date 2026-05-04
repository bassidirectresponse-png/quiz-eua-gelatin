import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Is gelatin the same thing as collagen?",
    a: "Not exactly. Gelatin is derived from collagen through a process called partial hydrolysis. They share the same amino acid profile, but gelatin forms a gel in liquid while collagen peptides do not.",
  },
  {
    q: "Can vegetarians or vegans use gelatin?",
    a: "Traditional gelatin comes from animal sources (usually bovine or porcine). Plant-based alternatives like agar-agar (from seaweed) can replicate the gelling effect in recipes, though the amino acid profile is completely different.",
  },
  {
    q: "How much gelatin is in a typical serving?",
    a: "Most recipes use one tablespoon (about 10 grams) per 2 cups of liquid. That one tablespoon provides approximately 9 grams of protein.",
  },
  {
    q: "Does the source of gelatin matter (grass-fed vs. conventional)?",
    a: "Grass-fed gelatin is marketed as coming from pasture-raised animals. From a protein and amino acid standpoint, the composition is similar. The choice often comes down to personal preference regarding sourcing practices.",
  },
  {
    q: "Can I add gelatin to hot coffee or tea?",
    a: "Unflavored gelatin dissolves in hot liquids, but it will gel as the drink cools. If you want to add gelatin to a hot beverage without gelling, use collagen peptides instead.",
  },
  {
    q: "How should I store gelatin powder?",
    a: "Sealed in a cool, dry place. Unflavored gelatin powder has a long shelf life — typically 2-3 years if kept dry. Once dissolved and set in a recipe, refrigerate and consume within one week.",
  },
  {
    q: "Is gelatin safe during pregnancy?",
    a: "Gelatin is a food product used widely in cooking. As with any dietary questions during pregnancy, consult your healthcare provider for personalized guidance.",
  },
  {
    q: "Does gelatin have any allergen concerns?",
    a: "Gelatin is derived from animal products, so it is not suitable for those avoiding animal-derived ingredients. It is naturally free of the eight major allergens (milk, eggs, peanuts, tree nuts, wheat, soy, fish, shellfish), though cross-contamination depends on the manufacturing facility.",
  },
];

const BlogGelatin = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    document.title =
      "Gelatin Recipes for Joint & Skin Health — What the Research Says";
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Top Nav Bar */}
      <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900 tracking-tight">
            Wellness Kitchen
          </span>
          <div className="flex gap-4 text-sm text-gray-500">
            <span className="hidden sm:inline">Nutrition</span>
            <span className="hidden sm:inline">Recipes</span>
            <span className="hidden sm:inline">Wellness</span>
          </div>
        </div>
      </nav>

      <article className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        {/* Category Label */}
        <div className="mb-4">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
            Nutrition & Wellness
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-4">
          Gelatin Recipes for Joint and Skin Health: What the Research Actually
          Says
        </h1>

        {/* Subheadline */}
        <p className="text-lg text-gray-600 mb-6 leading-relaxed">
          A dietitian-reviewed guide to understanding gelatin's nutritional
          profile — plus three simple recipes to incorporate it into your daily
          routine.
        </p>

        {/* Byline */}
        <div className="flex items-center gap-3 mb-8 pb-8 border-b border-gray-200">
          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 font-bold text-sm">
            SM
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">
              Sarah Mitchell, M.S. Nutritional Sciences
            </p>
            <p className="text-xs text-gray-500">
              Reviewed by Dr. Karen Liu, RDN, LD &middot; Published April 28,
              2025 &middot; 9 min read
            </p>
          </div>
        </div>

        {/* Article Body */}
        <div className="prose prose-gray prose-lg max-w-none">
          {/* Introduction */}
          <p>
            Gelatin has been a kitchen staple for generations — from your
            grandmother's molded salads to the bone broth trend that swept
            social media a few years ago. But beyond its familiar role as a
            thickening agent, gelatin has drawn attention from researchers
            studying its amino acid composition and how those amino acids
            interact with connective tissues in the body.
          </p>
          <p>
            This article breaks down what gelatin actually is, what nutrients it
            contains, what the peer-reviewed literature says about those
            nutrients, and how to prepare it in ways that taste good enough to
            make regularly.
          </p>
          <p>
            No hype. No miracle stories. Just the food science, the research,
            and a few recipes worth trying.
          </p>

          {/* What Is Gelatin */}
          <h2>What Is Gelatin, Exactly?</h2>
          <p>
            Gelatin is a protein derived from collagen — the structural protein
            found in the skin, bones, and connective tissue of animals. When
            collagen is partially hydrolyzed (broken down by heat and water),
            the result is gelatin: a translucent, flavorless substance that
            dissolves in warm liquid and forms a gel as it cools.
          </p>
          <p>
            You encounter gelatin more often than you might think. It gives
            gummy candies their chew, thickens yogurt, and creates the jiggle
            in panna cotta.
          </p>

          <h3>Gelatin vs. Collagen Peptides — What's the Difference?</h3>
          <p>Both come from the same source. The difference is processing:</p>
          <ul>
            <li>
              <strong>Gelatin</strong> is partially hydrolyzed collagen. It gels
              when cooled and dissolves only in warm liquid.
            </li>
            <li>
              <strong>Collagen peptides</strong> (also called hydrolyzed
              collagen) are broken down further. They dissolve in cold or hot
              liquid and do not gel.
            </li>
          </ul>
          <p>
            For cooking and recipes with texture, gelatin is the better fit. For
            stirring into a morning coffee without changing the consistency,
            collagen peptides are more practical.
          </p>

          {/* Nutritional Profile */}
          <h2>Nutritional Profile of Gelatin</h2>
          <p>
            A typical 10-gram serving (about one tablespoon) of unflavored
            gelatin powder contains:
          </p>
        </div>

        {/* Nutrition Table */}
        <div className="my-6 overflow-hidden rounded-xl border border-gray-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-4 py-3 font-semibold text-gray-700">
                  Nutrient
                </th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["Calories", "~35 kcal"],
                ["Protein", "~9 g"],
                ["Fat", "0 g"],
                ["Carbohydrates", "0 g"],
                ["Glycine", "~2.1 g"],
                ["Proline", "~1.3 g"],
                ["Hydroxyproline", "~1.2 g"],
              ].map(([nutrient, amount]) => (
                <tr key={nutrient}>
                  <td className="px-4 py-2.5 text-gray-700">{nutrient}</td>
                  <td className="px-4 py-2.5 text-gray-900 font-medium">
                    {amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="prose prose-gray prose-lg max-w-none">
          <p>
            Gelatin is notable for being almost entirely protein — and a
            specific kind of protein. It is rich in the amino acids{" "}
            <strong>glycine</strong>, <strong>proline</strong>, and{" "}
            <strong>hydroxyproline</strong>, which are less abundant in muscle
            meats like chicken breast or steak.
          </p>
          <p>
            These particular amino acids are structural components of collagen
            in the human body. Researchers have studied whether dietary intake of
            these amino acids influences the body's own collagen synthesis —
            more on that below.
          </p>
          <p>
            <strong>What gelatin does NOT contain:</strong> It lacks tryptophan
            entirely and is low in several essential amino acids, which means it
            is not a complete protein. It works as a <em>complement</em> to a
            balanced diet, not a replacement for varied protein sources.
          </p>

          {/* Research Section */}
          <h2>What Does the Research Say?</h2>
          <p>
            A few areas of published research are worth understanding. Note:
            study results describe observations in controlled settings and do
            not constitute personal health advice.
          </p>

          <h3>On Skin Elasticity and Hydration</h3>
          <p>
            A 2019 randomized, double-blind, placebo-controlled trial published
            in <em>Nutrients</em> found that participants who consumed collagen
            peptides daily for eight weeks showed measurable improvements in
            skin hydration and elasticity compared to the placebo group (Bolke
            et al., 2019). The researchers noted these changes were
            statistically significant but emphasized the need for larger-scale
            replication.
          </p>

          <h3>On Joint Comfort in Active Individuals</h3>
          <p>
            A study published in{" "}
            <em>Current Medical Research and Opinion</em> examined athletes
            experiencing activity-related joint discomfort. Participants who
            supplemented with collagen hydrolysate for 24 weeks reported
            improvements in joint comfort during activity compared to placebo
            (Clark et al., 2008). The study authors cautioned that results may
            not generalize beyond active populations.
          </p>

          <h3>On Amino Acid Absorption</h3>
          <p>
            Research published in the{" "}
            <em>Journal of Agricultural and Food Chemistry</em> confirmed that
            glycine and proline from ingested gelatin are absorbed into the
            bloodstream and that hydroxyproline-containing peptides can be
            detected in blood after consumption (Iwai et al., 2005). This
            suggests the body does absorb and circulate these specific amino
            acids — though absorption alone does not prove a specific
            physiological outcome.
          </p>

          <h3>On Bone Broth as a Gelatin Source</h3>
          <p>
            A 2017 analysis in the <em>Journal of Renal Nutrition</em> tested
            the collagen and mineral content of commercially available bone
            broths and found significant variation between brands. The
            researchers concluded that bone broth <em>can</em> be a source of
            gelatin and collagen-derived amino acids, but the amount varies
            widely depending on preparation method and cook time (Hsu et al.,
            2017).
          </p>

          {/* Types of Gelatin */}
          <h2>Three Types of Gelatin You'll Find at the Store</h2>
          <ol>
            <li>
              <strong>Unflavored powdered gelatin</strong> (e.g., Knox) — The
              most versatile for cooking. Comes in packets or bulk containers.
            </li>
            <li>
              <strong>Sheet gelatin (leaf gelatin)</strong> — Preferred by pastry
              chefs for its consistent bloom strength. Available in bronze,
              silver, gold, and platinum grades.
            </li>
            <li>
              <strong>Flavored gelatin mixes</strong> (e.g., Jell-O) — Contain
              added sugar, artificial flavors, and colorings. Convenient but
              nutritionally different from unflavored gelatin.
            </li>
          </ol>
          <p>
            For the recipes below, we use{" "}
            <strong>unflavored powdered gelatin</strong> unless noted otherwise.
          </p>

          {/* Recipe 1 */}
          <h2>Recipe 1: Berry Gelatin Gummies</h2>
          <p>
            A simple, no-added-sugar snack that takes about 15 minutes of
            active time.
          </p>
        </div>

        {/* Recipe Card 1 */}
        <div className="my-6 bg-purple-50 rounded-xl border border-purple-100 p-6">
          <h4 className="font-bold text-gray-900 mb-3 text-lg">Ingredients</h4>
          <ul className="space-y-1.5 text-gray-700 text-sm mb-5">
            <li>1 cup mixed berry juice (100% juice, no sugar added)</li>
            <li>3 tablespoons unflavored gelatin powder</li>
            <li>1 tablespoon honey or maple syrup (optional)</li>
            <li>Silicone mold or small baking dish</li>
          </ul>
          <h4 className="font-bold text-gray-900 mb-3 text-lg">
            Instructions
          </h4>
          <ol className="space-y-2 text-gray-700 text-sm list-decimal list-inside">
            <li>
              Pour the juice into a small saucepan over low heat. Do not boil.
            </li>
            <li>
              Sprinkle gelatin over the surface and let it sit for 2 minutes to
              bloom.
            </li>
            <li>
              Stir gently until the gelatin is fully dissolved (about 3-4
              minutes).
            </li>
            <li>Add honey if desired and stir to combine.</li>
            <li>Pour into silicone molds or a parchment-lined dish.</li>
            <li>Refrigerate for at least 2 hours until firm.</li>
            <li>
              Pop out of molds or cut into squares. Store in the refrigerator
              for up to one week.
            </li>
          </ol>
          <p className="text-xs text-gray-500 mt-4">
            Per serving (about 6 gummies): ~45 calories, 5g protein, 6g
            carbohydrates, 0g fat.
          </p>
        </div>

        <div className="prose prose-gray prose-lg max-w-none">
          <p>
            <strong>Why this works for daily use:</strong> The portion is small,
            the prep is simple, and the texture is satisfying. Many people find
            it easier to eat gelatin in gummy form than to drink it dissolved in
            liquid.
          </p>

          {/* Recipe 2 */}
          <h2>Recipe 2: Lemon-Ginger Gelatin Squares</h2>
          <p>
            A tangy, refreshing option that pairs well with afternoon tea.
          </p>
        </div>

        {/* Recipe Card 2 */}
        <div className="my-6 bg-yellow-50 rounded-xl border border-yellow-100 p-6">
          <h4 className="font-bold text-gray-900 mb-3 text-lg">Ingredients</h4>
          <ul className="space-y-1.5 text-gray-700 text-sm mb-5">
            <li>1.5 cups water</li>
            <li>3 tablespoons unflavored gelatin</li>
            <li>Juice of 2 lemons (about 1/4 cup)</li>
            <li>1 teaspoon freshly grated ginger</li>
            <li>2 tablespoons honey</li>
          </ul>
          <h4 className="font-bold text-gray-900 mb-3 text-lg">
            Instructions
          </h4>
          <ol className="space-y-2 text-gray-700 text-sm list-decimal list-inside">
            <li>
              Pour 1/2 cup of cold water into a bowl. Sprinkle gelatin over it
              and let bloom for 5 minutes.
            </li>
            <li>
              Heat the remaining 1 cup of water in a saucepan until just
              simmering.
            </li>
            <li>
              Add the bloomed gelatin to the warm water and stir until dissolved.
            </li>
            <li>
              Remove from heat. Stir in lemon juice, grated ginger, and honey.
            </li>
            <li>Pour into a shallow dish lined with parchment paper.</li>
            <li>Refrigerate for 3 hours or until set.</li>
            <li>Cut into squares and store refrigerated.</li>
          </ol>
          <p className="text-xs text-gray-500 mt-4">
            Cook's note: Grating the ginger finely is important — larger pieces
            create uneven texture in the set gelatin.
          </p>
        </div>

        <div className="prose prose-gray prose-lg max-w-none">
          {/* Recipe 3 */}
          <h2>Recipe 3: Vanilla Panna Cotta (Dairy or Dairy-Free)</h2>
          <p>
            The Italian classic, simplified for weeknight preparation.
          </p>
        </div>

        {/* Recipe Card 3 */}
        <div className="my-6 bg-orange-50 rounded-xl border border-orange-100 p-6">
          <h4 className="font-bold text-gray-900 mb-3 text-lg">Ingredients</h4>
          <ul className="space-y-1.5 text-gray-700 text-sm mb-5">
            <li>
              2 cups heavy cream (or full-fat coconut cream for dairy-free)
            </li>
            <li>2.5 teaspoons unflavored gelatin</li>
            <li>3 tablespoons cold water</li>
            <li>3 tablespoons maple syrup or sugar</li>
            <li>1 teaspoon vanilla extract</li>
            <li>Pinch of salt</li>
          </ul>
          <h4 className="font-bold text-gray-900 mb-3 text-lg">
            Instructions
          </h4>
          <ol className="space-y-2 text-gray-700 text-sm list-decimal list-inside">
            <li>
              Sprinkle gelatin over cold water in a small bowl. Let bloom for 5
              minutes.
            </li>
            <li>
              Warm the cream in a saucepan over medium-low heat. Add sweetener
              and stir until dissolved.
            </li>
            <li>
              Remove from heat. Add the bloomed gelatin and stir until
              completely melted.
            </li>
            <li>Stir in vanilla and salt.</li>
            <li>Pour into 4 ramekins or small glasses.</li>
            <li>
              Cover and refrigerate for at least 4 hours (overnight is ideal).
            </li>
            <li>
              Serve chilled. Optional: top with fresh berries or a drizzle of
              honey.
            </li>
          </ol>
          <p className="text-xs text-gray-500 mt-4">
            Serves 4. Per serving (with dairy cream): ~290 calories, 4g protein,
            10g carbs, 26g fat.
          </p>
        </div>

        <div className="prose prose-gray prose-lg max-w-none">
          {/* Tips */}
          <h2>Tips for Cooking with Gelatin</h2>
          <ul>
            <li>
              <strong>Always bloom first.</strong> Sprinkle gelatin over cold
              liquid and wait 5 minutes before heating. Skipping this step
              creates lumps.
            </li>
            <li>
              <strong>Never boil gelatin.</strong> High heat breaks down the
              protein bonds that create the gel. Keep liquids below a simmer.
            </li>
            <li>
              <strong>Acidic liquids need more gelatin.</strong> Lemon juice,
              pineapple juice (cooked), and vinegar weaken gelatin's setting
              power. Add an extra teaspoon per cup.
            </li>
            <li>
              <strong>
                Fresh pineapple, kiwi, and papaya prevent gelling.
              </strong>{" "}
              These fruits contain enzymes (bromelain, actinidin, papain) that
              break down gelatin. Use canned or cooked versions instead.
            </li>
            <li>
              <strong>Ratio rule of thumb:</strong> 1 tablespoon of gelatin sets
              about 2 cups of liquid for a soft set. Use 1.5 tablespoons for a
              firmer result.
            </li>
          </ul>
        </div>

        {/* Interactive FAQ */}
        <div className="my-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div
                key={i}
                className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-100 transition-colors"
                >
                  <span className="font-medium text-sm text-gray-900 pr-4">
                    {f.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-4 pb-4">
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {f.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* References */}
        <div className="my-10 pt-8 border-t border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">References</h2>
          <ol className="space-y-3 text-sm text-gray-600 list-decimal list-inside">
            <li>
              Bolke, L., Schlippe, G., Ger&szlig;, J., & Voss, W. (2019). A
              collagen supplement improves skin hydration, elasticity, roughness,
              and density: Results of a randomized, placebo-controlled, blind
              study. <em>Nutrients</em>, 11(10), 2494.
            </li>
            <li>
              Clark, K. L., Sebastianelli, W., Flechsenhar, K. R., et al.
              (2008). 24-Week study on the use of collagen hydrolysate as a
              dietary supplement in athletes with activity-related joint pain.{" "}
              <em>Current Medical Research and Opinion</em>, 24(5), 1485–1496.
            </li>
            <li>
              Iwai, K., Hasegawa, T., Taguchi, Y., et al. (2005).
              Identification of food-derived collagen peptides in human blood
              after oral ingestion of gelatin hydrolysates.{" "}
              <em>Journal of Agricultural and Food Chemistry</em>, 53(16),
              6531–6536.
            </li>
            <li>
              Hsu, D. J., Lee, C. W., Tsai, W. C., & Chien, Y. C. (2017).
              Essential and toxic metals in animal bone broths.{" "}
              <em>Food and Nutrition Research</em>, 61(1), 1347478.
            </li>
          </ol>
        </div>

        {/* Disclaimer */}
        <div className="my-10 bg-gray-50 rounded-xl border border-gray-200 p-6">
          <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">
            Disclaimer
          </h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            This article is for informational and educational purposes only. It
            is not intended as medical advice, diagnosis, or treatment. The
            recipes and nutritional information provided are general in nature
            and may not be suitable for all individuals. Consult a qualified
            healthcare professional before making changes to your diet,
            especially if you have existing health conditions, food allergies,
            or are pregnant or nursing.
          </p>
          <p className="text-xs text-gray-500 leading-relaxed mt-3">
            The research cited reflects published findings as of the date of
            this article and may be updated as new studies emerge. Individual
            results from dietary changes vary and are influenced by numerous
            factors beyond the scope of this article.
          </p>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-200 text-center">
          <p className="text-xs text-gray-400">
            &copy; 2025 Wellness Kitchen. All rights reserved.
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Content reviewed by registered dietitians. For informational
            purposes only.
          </p>
        </footer>
      </article>
    </div>
  );
};

export default BlogGelatin;
