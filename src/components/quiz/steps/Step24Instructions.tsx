import QuizLayout from "@/components/quiz/QuizLayout";
import QuizButton from "@/components/quiz/QuizButton";
import { useQuiz } from "@/contexts/QuizContext";

const timelineSteps = [
  { time: "☀️ Morning", desc: "Prepare the gelatin with warm water." },
  { time: "🌤️ Day", desc: "Maintain a balanced diet." },
  { time: "🌙 Night", desc: "The body burns fat while you sleep." },
];

const Step24Instructions = () => {
  const { goNext } = useQuiz();
  return (
    <QuizLayout>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-center text-foreground">How to Use</h2>

        <div className="space-y-3">
          {["Buy the ingredients", "Follow the exclusive recipe", "Consume daily"].map((s, i) => (
            <div key={i} className="flex items-center gap-3 bg-card rounded-[22px] p-4 shadow-[var(--shadow-card)] border border-border">
              <span className="w-8 h-8 rounded-full quiz-gradient-bg flex items-center justify-center text-primary-foreground font-bold text-sm">{i + 1}</span>
              <span className="font-medium text-foreground">{s}</span>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          {timelineSteps.map((t, i) => (
            <div key={i} className="bg-card rounded-[22px] p-4 shadow-[var(--shadow-card)] border border-border">
              <span className="font-bold text-foreground">{t.time}</span>
              <p className="text-muted-foreground text-sm mt-1">{t.desc}</p>
            </div>
          ))}
        </div>

        <img src="https://i.imgur.com/Rt9suKW.png" alt="Instructions" className="w-full rounded-[22px] shadow-[var(--shadow-card)]" loading="lazy" />

        <QuizButton onClick={goNext}>Continue</QuizButton>
      </div>
    </QuizLayout>
  );
};

export default Step24Instructions;
