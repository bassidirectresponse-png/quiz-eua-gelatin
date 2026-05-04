import { useQuiz } from "@/contexts/QuizContext";
import { useEffect, useState } from "react";
import { getInitialSearchParams } from "@/lib/initialParams";
import { trackStandardEvent } from "@/lib/metaPixel";
import { motion } from "framer-motion";
import { ChevronDown, CheckCircle } from "lucide-react";

const faqs = [
  { q: "Does Mounjaro Gelatin really work?", a: "Yes! It naturally activates GLP-1, reducing appetite and speeding up metabolism." },
  { q: "How long until I see results?", a: "Most users see results within the first week." },
  { q: "Is it safe? Any side effects?", a: "Yes, it's 100% natural with no side effects." },
  { q: "How will I receive the protocol?", a: "You'll get instant access to the app and the full protocol by email." },
  { q: "What if it doesn't work for me?", a: "You're covered by a 60-day guarantee. If you're not satisfied, we'll refund you." },
  { q: "Is the payment secure?", a: "Yes, we use a secure and encrypted payment platform." },
  { q: "Do I need to buy expensive ingredients?", a: "No! The ingredients are simple and affordable, available at any supermarket." },
];

const timeline = [
  { week: "WEEK 1", desc: "De-bloating and first results", icon: "🌱" },
  { week: "WEEK 2", desc: "Lose up to 7 lbs", icon: "📋" },
  { week: "WEEK 3", desc: "Lose 11 to 15 lbs", icon: "⚡" },
  { week: "WEEK 4", desc: "Lose 20 to 26 lbs", icon: "🔥", meta: true },
];

const includes = [
  "Complete Mounjaro Gelatin recipe",
  "Step-by-step 30-day protocol",
  "Access to the Exclusive App",
  "Full ingredient list",
  "Tips to speed up results",
  "Lifetime app access",
];

const bonuses = [
  "BONUS: Complete meal plans",
  "BONUS: Healthy dessert recipes",
  "BONUS: Wall pilates video course",
];

const Step32Sales = () => {
  const { state } = useQuiz();
  const [timeLeft, setTimeLeft] = useState(480);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const interval = setInterval(() => setTimeLeft(t => Math.max(0, t - 1)), 1000);
    return () => clearInterval(interval);
  }, []);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  const buildCtaUrl = () => {
    const base = "https://checkout.vendepay.com/83e5c6fe-cc76-47b2-87b4-79570ebebced";
    const currentParams = new URLSearchParams(getInitialSearchParams());
    currentParams.delete("country");
    const extra = currentParams.toString();
    return extra ? `${base}${base.includes("?") ? "&" : "?"}${extra}` : base;
  };

  const [ctaUrl, setCtaUrl] = useState(() => buildCtaUrl());

  const handleCheckoutClick = (e: React.MouseEvent) => {
    e.preventDefault();
    trackStandardEvent("InitiateCheckout", {
      content_name: "Mounjaro Gelatin",
      currency: "USD",
      value: 8,
    });
    window.open(ctaUrl, "_blank", "noopener,noreferrer");
  };

  // Atualiza a URL após o pixel ter tempo de injetar os params
  useEffect(() => {
    const timer = setTimeout(() => setCtaUrl(buildCtaUrl()), 5500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Timer */}
      <div className="sticky top-0 z-50 quiz-gradient-bg py-2.5 text-center">
        <span className="text-primary-foreground font-bold text-sm">
          ⏰ Your protocol expires in: {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
        </span>
      </div>

      <div className="max-w-lg mx-auto px-4 py-8 space-y-8">
        {/* Green check */}
        <div className="flex justify-center">
          <div className="w-14 h-14 rounded-full border-2 border-green-500 flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </div>

        {/* Title */}
        <div className="text-center space-y-2">
          <h1 className="text-xl font-bold text-primary">
            {state.userName || "You"}, your
          </h1>
          <div className="bg-purple-100 border border-purple-300 rounded-xl px-4 py-3 inline-block">
            <p className="text-lg font-bold text-primary">
              30-Day Gelatin Plan was<br />Successfully Generated!
            </p>
          </div>
          <p className="text-xs text-muted-foreground">
            It's exclusive and generated only once — don't leave this page or you'll lose it
          </p>
        </div>

        {/* Before/After Image */}
        <div className="relative w-full max-w-[300px] mx-auto">
          <img
            src="https://i.imgur.com/n6db8Ix.png"
            alt="Before and After"
            className="w-full rounded-xl"
            loading="lazy"
          />
          {/* Pulsing arrow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-[pulse_1.5s_ease-in-out_infinite]">
            <div className="bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center shadow-lg">
              <span className="text-xl">→</span>
            </div>
          </div>
          {/* Labels */}
          <div className="flex justify-between mt-2 px-4">
            <span className="text-sm font-bold text-red-500 uppercase">Before</span>
            <span className="text-sm font-bold text-green-500 uppercase">After</span>
          </div>
        </div>

        {/* Plan Timeline */}
        <div className="space-y-1">
          <div className="quiz-gradient-bg rounded-t-xl py-3 text-center">
            <p className="text-xs text-primary-foreground font-semibold uppercase tracking-wide">YOUR EXCLUSIVE PLAN</p>
            <p className="text-lg font-bold text-primary-foreground">1 Month of Treatment 🍬</p>
          </div>

          <div className="bg-card border border-border rounded-b-xl p-4 space-y-4">
            <p className="text-sm text-center text-muted-foreground">
              <span className="text-primary font-semibold">{state.userName || "You"}</span>, by following the protocol correctly, here's what will happen:
            </p>

            {timeline.map((t, i) => (
              <div key={i} className="flex items-center gap-3 border-b border-border pb-3 last:border-0 last:pb-0">
                <span className="text-2xl">{t.icon}</span>
                <div className="flex-1">
                  <p className="text-xs font-bold text-primary uppercase">{t.week}</p>
                  <p className="text-sm font-semibold text-foreground">{t.desc}</p>
                </div>
                {t.meta && (
                  <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">GOAL</span>
                )}
              </div>
            ))}

            {/* Expected result */}
            <div className="bg-purple-50 border border-purple-200 rounded-xl px-4 py-3 flex items-center gap-2">
              <span className="text-lg">🏃‍♀️</span>
              <p className="text-sm">
                <span className="font-semibold text-foreground">Expected result:</span>{" "}
                <span className="text-primary font-bold">-20 to 26 lbs</span>{" "}
                <span className="text-muted-foreground">in 30 days</span>
              </p>
            </div>
          </div>
        </div>

        {/* Value Stack */}
        <div className="space-y-1">
          <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-t-xl py-3 text-center">
            <p className="text-primary-foreground font-bold text-base">Mounjaro Gelatin + Full Protocol APP</p>
            <p className="text-primary-foreground/80 text-xs font-semibold uppercase tracking-wide">LIFETIME ACCESS</p>
          </div>

          <div className="bg-card border border-border rounded-b-xl p-5 space-y-4">
            {/* Gelatin image */}
            <div className="flex justify-center">
              <img src="https://i.imgur.com/b0RjXCC.jpeg" alt="Mounjaro Gelatin" className="w-[65%] object-contain rounded-xl animate-float" />
            </div>

            {/* Includes */}
            <div className="space-y-2">
              {includes.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span className="text-sm font-medium text-foreground">{item}</span>
                </div>
              ))}
            </div>

            {/* Bonuses */}
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-3 space-y-1">
              {bonuses.map((b, i) => (
                <p key={i} className="text-sm text-primary font-semibold">🎁 {b}</p>
              ))}
            </div>

            {/* Pricing */}
            <div className="text-center space-y-1 pt-2">
              <p className="text-sm text-muted-foreground line-through">ALL THIS FOR $97</p>
              <p className="text-xs text-green-600 font-semibold uppercase">ONLY</p>
              <p className="text-5xl font-extrabold text-green-600">$8</p>
              <p className="text-sm text-muted-foreground">One-time secure payment</p>
            </div>

            {/* CTA */}
            <motion.a
              href={ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCheckoutClick}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="block w-full py-4 px-6 rounded-xl font-extrabold text-lg text-white bg-green-500 hover:bg-green-600 transition-colors shadow-lg text-center"
            >
              I WANT TO START 🤩
            </motion.a>
          </div>
        </div>

        {/* Guarantee */}
        <div className="bg-card border border-border rounded-xl p-6 text-center space-y-3">
          <div className="flex justify-center">
          <img src="https://i.imgur.com/pZ4nkJ4.png" alt="Guarantee" className="w-36 h-36 object-contain" />
          </div>
          <h3 className="font-bold text-lg text-foreground">60-Day Money-Back Guarantee</h3>
          <p className="text-sm text-muted-foreground">
            Every product is required to offer at least a 7-day guarantee, but we're so confident in our formula that we offer a full 60 days.
          </p>
          <p className="text-sm text-muted-foreground italic">
            In other words, if you don't like it or it doesn't work for you, we'll refund every penny you paid — no questions asked.
          </p>
        </div>

        {/* CTA 2 */}
        <motion.a
          href={ctaUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleCheckoutClick}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="block w-full py-4 px-6 rounded-xl font-extrabold text-lg text-white bg-green-500 hover:bg-green-600 transition-colors shadow-lg text-center"
        >
          I WANT TO START 🤩
        </motion.a>

        {/* FAQ */}
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-center text-foreground">❓ Frequently Asked Questions</h3>
          {faqs.map((f, i) => (
            <div key={i} className="bg-card rounded-xl border border-border overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full p-4 flex items-center justify-between text-left"
              >
                <span className="font-medium text-sm text-foreground">{f.q}</span>
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform flex-shrink-0 ${openFaq === i ? "rotate-180" : ""}`} />
              </button>
              {openFaq === i && (
                <div className="px-4 pb-4">
                  <p className="text-muted-foreground text-sm">{f.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Final CTA */}
        <motion.a
          href={ctaUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleCheckoutClick}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="block w-full py-4 px-6 rounded-xl font-extrabold text-lg text-white bg-green-500 hover:bg-green-600 transition-colors shadow-lg text-center"
        >
          I WANT TO START 🤩
        </motion.a>

        <p className="text-center text-xs text-muted-foreground">
          🔒 100% secure purchase • 60-day guarantee
        </p>
      </div>
    </div>
  );
};

export default Step32Sales;
