import QuizLayout from "@/components/quiz/QuizLayout";
import OptionCard from "@/components/quiz/OptionCard";
import QuizButton from "@/components/quiz/QuizButton";
import { useQuiz } from "@/contexts/QuizContext";
import zonesWoman from "@/assets/zones-woman.png";

const zones = [
  { label: "Double chin", emoji: "😊" },
  { label: "Arms", emoji: "💪" },
  { label: "Belly", emoji: "🍊" },
  { label: "Waist", emoji: "👗" },
  { label: "Glutes", emoji: "🍑" },
  { label: "Thighs", emoji: "🦵" },
  { label: "Whole body", emoji: "✨" },
];

const Step5Zones = () => {
  const { state, set, goNext } = useQuiz();
  const toggle = (z: string) => {
    const current = state.targetZones;
    set("targetZones", current.includes(z) ? current.filter(x => x !== z) : [...current, z]);
  };
  return (
    <QuizLayout>
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-center text-foreground">
          Which areas do you want to <span className="text-primary">lose weight?</span>
        </h2>
        <p className="text-center text-muted-foreground text-sm">Tap the areas you want.</p>
        <div className="flex gap-4">
          <div className="w-[120px] sm:w-[180px] flex-shrink-0 relative">
            <img src={zonesWoman} alt="Body zones" className="absolute inset-0 w-full h-full object-cover object-top rounded-2xl" loading="lazy" />
          </div>
          <div className="flex-1 space-y-2">
            {zones.map(z => (
              <OptionCard
                key={z.label}
                label={`${z.emoji}  ${z.label}`}
                selected={state.targetZones.includes(z.label)}
                onClick={() => toggle(z.label)}
              />
            ))}
          </div>
        </div>
        {state.targetZones.length > 0 && <QuizButton onClick={goNext}>Continue</QuizButton>}
      </div>
    </QuizLayout>
  );
};

export default Step5Zones;
