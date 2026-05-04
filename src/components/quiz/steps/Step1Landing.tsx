import QuizLayout from "@/components/quiz/QuizLayout";
import { useQuiz } from "@/contexts/QuizContext";

const Step1Landing = () => {
  const { goNext } = useQuiz();
  return (
    <QuizLayout hideProgress>
      <div className="text-center space-y-5">

        <img
          src="https://i.imgur.com/vDdZdG9.jpeg"
          alt="Mounjaro Gelatin"
          className="w-full rounded-[22px] shadow-[var(--shadow-card)] animate-float"
        />

        <p className="text-sm text-foreground leading-relaxed px-2">
          Discover how to activate your metabolism and lose up to{" "}
          <strong>26 lbs in 30 days</strong> with the{" "}
          <strong>Mounjaro Gelatin!</strong>
        </p>

        <button
          onClick={goNext}
          className="w-full py-4 rounded-full bg-green-500 hover:bg-green-600 text-white font-bold text-base transition-all shadow-lg shadow-green-500/30 active:scale-[0.97] animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite]"
        >
          I want to know if it works for me! 🔥
        </button>

        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <span>✓ 127,000+ women</span>
          <span>•</span>
          <span>✓ 100% Natural</span>
        </div>
      </div>
    </QuizLayout>
  );
};

export default Step1Landing;
