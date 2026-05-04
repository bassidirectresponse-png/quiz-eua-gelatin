import QuizLayout from "@/components/quiz/QuizLayout";
import OptionCard from "@/components/quiz/OptionCard";
import QuizButton from "@/components/quiz/QuizButton";
import { useQuiz } from "@/contexts/QuizContext";

const items = [
  { label: "Energy", icon: "⚡" },
  { label: "Clothing", icon: "👗" },
  { label: "Confidence", icon: "💪" },
  { label: "Health", icon: "❤️" },
  { label: "Lightness", icon: "🪶" },
  { label: "Compliments", icon: "🌟" },
];

const Step12Aspirations = () => {
  const { state, set, goNext } = useQuiz();
  const toggle = (a: string) => {
    const c = state.aspirations;
    set("aspirations", c.includes(a) ? c.filter(x => x !== a) : [...c, a]);
  };
  return (
    <QuizLayout>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-center text-foreground">What do you want to achieve?</h2>
        <div className="grid grid-cols-2 gap-3">
          {items.map(a => (
            <OptionCard key={a.label} label={a.label} icon={a.icon} selected={state.aspirations.includes(a.label)} onClick={() => toggle(a.label)} />
          ))}
        </div>
        {state.aspirations.length > 0 && <QuizButton onClick={goNext}>Continue</QuizButton>}
      </div>
    </QuizLayout>
  );
};

export default Step12Aspirations;
