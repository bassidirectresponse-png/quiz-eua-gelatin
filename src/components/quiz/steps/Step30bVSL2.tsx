import QuizLayout from "@/components/quiz/QuizLayout";
import QuizButton from "@/components/quiz/QuizButton";
import { useQuiz } from "@/contexts/QuizContext";
import { useEffect, useState } from "react";
import { CheckCircle } from "lucide-react";

const PLAYER_ID = "69f79a06ac9b67e415cf9569";
const DELAY = 112; // seconds (134s / 1.2x)

const Step30bVSL2 = () => {
  const { state, goNext } = useQuiz();
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const s = document.createElement("script");
    s.src = `https://scripts.converteai.net/b3a8e032-a485-4422-ae3b-d3823b0a8869/players/${PLAYER_ID}/v4/player.js`;
    s.async = true;
    document.head.appendChild(s);
    return () => { s.remove(); };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowButton(true), DELAY * 1000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <QuizLayout>
      <div className="space-y-5 text-center">
        <div className="flex justify-center">
          <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
        </div>

        <h2 className="text-xl font-bold text-primary">
          {state.userName || "You"}, your protocol has been successfully created!
        </h2>

        <div className="bg-purple-50 border border-purple-200 rounded-xl px-4 py-3">
          <p className="text-sm text-foreground">
            ✅ Watch the 2-minute video to receive your Personalized Protocol
          </p>
        </div>

        <div className="flex justify-center">
          <span className="bg-foreground text-background text-sm font-semibold px-4 py-2 rounded-lg inline-flex items-center gap-2">
            Click the video to Watch 🔊
          </span>
        </div>

        <div
          className="w-full max-w-[400px] mx-auto"
          dangerouslySetInnerHTML={{
            __html: `<vturb-smartplayer id="vid-${PLAYER_ID}" style="display: block; margin: 0 auto; width: 100%; max-width: 400px;"></vturb-smartplayer>`,
          }}
        />

        {showButton && (
          <QuizButton onClick={goNext}>Get my plan</QuizButton>
        )}
      </div>
    </QuizLayout>
  );
};

export default Step30bVSL2;
