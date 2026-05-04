import QuizLayout from "@/components/quiz/QuizLayout";
import OptionCard from "@/components/quiz/OptionCard";
import { useQuiz } from "@/contexts/QuizContext";

const options = [
  { label: "10-20 lbs", icon: "🎯" },
  { label: "20-35 lbs", icon: "🔥" },
  { label: "35-45 lbs", icon: "💪" },
  { label: "45 lbs+", icon: "🚀" },
];

const Step8Objective = () => {
  const { state, set, goNext } = useQuiz();
  return (
    <QuizLayout>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-center text-foreground">
          <span className="quiz-gradient-text">{state.userName}</span>, what's your goal?
        </h2>
        <div className="space-y-3">
          {options.map(o => (
            <OptionCard key={o.label} label={o.label} icon={o.icon} onClick={() => { set("objective", o.label); goNext(); }} />
          ))}
        </div>
      </div>
    </QuizLayout>
  );
};

export default Step8Objective;
