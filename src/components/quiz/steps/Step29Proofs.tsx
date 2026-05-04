import QuizLayout from "@/components/quiz/QuizLayout";
import QuizButton from "@/components/quiz/QuizButton";
import { useQuiz } from "@/contexts/QuizContext";
import { Star } from "lucide-react";

const proofs = [
  {
    name: "Emily",
    age: "34 - New York",
    text: "Crazy… Lost 20 lbs in 3 weeks!",
    img: "https://www.shutterstock.com/image-photo/50-year-old-woman-weight-600nw-2519627017.jpg",
  },
  {
    name: "Jessica",
    age: "31 - Los Angeles",
    text: "My belly melted away! I can't believe it!",
    img: "https://media-cldnry.s-nbcnews.com/image/upload/t_social_share_1200x630_center,f_auto,q_auto:best/newscms/2019_16/1426632/woman-loses-117-pounds-today-main-190417-004.jpg",
  },
  {
    name: "Amanda",
    age: "45 - Chicago",
    text: "I'm wearing my old dresses again!",
    img: "https://avatars.mds.yandex.net/i?id=53e01d5cb59ec77e33434f933cfe2f30_l-5220947-images-thumbs&ref=rim&n=13&w=1080&h=1080",
  },
  {
    name: "Rachel",
    age: "39 - Miami",
    text: "Such great results 😍🔥",
    img: "https://avatars.mds.yandex.net/i?id=39154eb17bb66d4f15d74b5527afe071_l-5869499-images-thumbs&ref=rim&n=13&w=1080&h=1080",
  },
];

const Step29Proofs = () => {
  const { goNext } = useQuiz();
  return (
    <QuizLayout>
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-center text-foreground">What our customers are saying</h2>
        <p className="text-center text-xs text-muted-foreground">
          See who's already transformed their body with Mounjaro Gelatin
        </p>

        <div className="space-y-4">
          {proofs.map(p => (
            <div key={p.name} className="bg-card rounded-[22px] overflow-hidden shadow-[var(--shadow-card)] border border-border">
              <img
                src={p.img}
                alt={p.name}
                className="w-full"
                loading="lazy"
              />
              <div className="px-4 py-3 text-center">
                <p className="text-sm font-bold text-foreground">"{p.text}"</p>
                <p className="text-xs text-muted-foreground mt-0.5">{p.name}, {p.age}</p>
                <div className="flex justify-center gap-0.5 mt-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <QuizButton onClick={goNext}>Continue</QuizButton>
      </div>
    </QuizLayout>
  );
};

export default Step29Proofs;
