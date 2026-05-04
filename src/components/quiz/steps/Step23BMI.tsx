import QuizLayout from "@/components/quiz/QuizLayout";
import QuizButton from "@/components/quiz/QuizButton";
import { useQuiz } from "@/contexts/QuizContext";
import { CheckCircle, XCircle, Star } from "lucide-react";

const getBmiCategory = (bmi: number) => {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  if (bmi < 35) return "Obese";
  return "Severely Obese";
};

const benefits = [
  "100% Natural recipe",
  "Activates your body's GLP-1",
  "Targeted fat burning",
  "Regulates your metabolism",
  "Lightness and a de-bloated body",
  "Fewer sugar cravings",
  "Easy to follow",
];

const Step23BMI = () => {
  const { state, goNext } = useQuiz();
  const bmi = ((state.currentWeight / (state.height ** 2)) * 703).toFixed(1);
  const category = getBmiCategory(parseFloat(bmi));

  return (
    <QuizLayout>
      <div className="space-y-5">
        <h2 className="text-xl font-bold text-center text-foreground">
          Your <span className="text-primary">analysis</span> result, <span className="text-primary">{state.userName || "you"}</span>
        </h2>

        {/* BMI Card */}
        <div className="bg-card rounded-[22px] p-5 shadow-[var(--shadow-card)] border border-border text-center space-y-3">
          <div className="text-5xl font-extrabold text-primary">{bmi}</div>
          <p className="text-sm text-muted-foreground">
            Your BMI: <span className="text-primary font-semibold">{category}</span>
          </p>
          <div className="border-t border-border pt-3">
            <p className="text-xs font-semibold text-amber-500 mb-2">⚠️ Warning signs identified:</p>
            <div className="space-y-1.5 text-left">
              {[
                "Slowed metabolism",
                "Risk of visceral fat accumulation",
                "Disrupted satiety hormones",
              ].map((alert) => (
                <div key={alert} className="flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <span className="text-xs text-muted-foreground">{alert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Secret tip */}
        <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-center">
          <p className="text-xs text-foreground">
            🚀 The secret to slimming down: <strong>activate GLP-1. Mounjaro Gelatin</strong> is the natural hormonal "switch"!
          </p>
        </div>

        {/* Benefits */}
        <div className="space-y-2">
          <p className="text-center text-sm font-bold text-foreground">
            Benefits of <span className="text-primary">Mounjaro Gelatin</span> ✨
          </p>
          {benefits.map((b) => (
            <div key={b} className="flex items-center gap-3 bg-muted/50 rounded-xl px-4 py-2.5">
              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
              <span className="text-sm text-foreground">{b}</span>
            </div>
          ))}
        </div>

        {/* Before/After */}
        <div className="bg-card rounded-[22px] border border-border overflow-hidden shadow-[var(--shadow-card)]">
          <img
            src="https://s.yimg.com/ny/api/res/1.2/5Oi7EGFb3oK_zRSORt.CZA--/YXBwaWQ9aGlnaGxhbmRlcjt3PTk2MDtoPTk2MTtjZj13ZWJw/https://media.zenfs.com/en-US/homerun/people_218/8e0ba76a2825093b18969eca962e8e59"
            alt="Before and after"
            className="w-full"
            loading="lazy"
          />
          <div className="p-3 text-center">
            <p className="text-sm font-bold text-foreground">"I lost 26 lbs in 5 weeks!"</p>
            <p className="text-xs text-muted-foreground">Sarah, 32 - New York</p>
            <div className="flex justify-center gap-0.5 mt-1">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
          </div>
        </div>

        <QuizButton onClick={goNext}>Continue</QuizButton>
      </div>
    </QuizLayout>
  );
};

export default Step23BMI;
