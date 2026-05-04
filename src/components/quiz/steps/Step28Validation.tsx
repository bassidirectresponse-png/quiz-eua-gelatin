import QuizLayout from "@/components/quiz/QuizLayout";
import QuizButton from "@/components/quiz/QuizButton";
import { useQuiz } from "@/contexts/QuizContext";

const Step28Validation = () => {
  const { goNext } = useQuiz();
  return (
    <QuizLayout>
      <div className="text-center space-y-6">
        <div className="text-6xl">🎯</div>
        <h2 className="text-2xl font-bold text-foreground">Lose 18 to 24 lbs in a few weeks?</h2>
        <p className="text-muted-foreground">It's possible with our science-backed protocol.</p>
        <QuizButton variant="success" onClick={goNext}>Yes, I want to start!</QuizButton>
      </div>
    </QuizLayout>
  );
};

export default Step28Validation;
