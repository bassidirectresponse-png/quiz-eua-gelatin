import QuizLayout from "@/components/quiz/QuizLayout";
import StepperInput from "@/components/quiz/StepperInput";
import QuizButton from "@/components/quiz/QuizButton";
import { useQuiz } from "@/contexts/QuizContext";

const Step14Weight = () => {
  const { state, set, goNext } = useQuiz();
  return (
    <QuizLayout>
      <div className="space-y-8">
        <h2 className="text-2xl font-bold text-center text-foreground">What's your current weight?</h2>
        <StepperInput value={state.currentWeight} onChange={v => set("currentWeight", v)} min={100} max={400} unit="lbs" />
        <QuizButton onClick={goNext}>Continue</QuizButton>
      </div>
    </QuizLayout>
  );
};

export default Step14Weight;
