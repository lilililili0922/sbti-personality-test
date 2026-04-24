import { useState } from "react";
import { AnimatePresence } from "motion/react";
// trigger-hmr
import { LandingScreen } from "./components/LandingScreen";
import { RulesScreen } from "./components/RulesScreen";
import { QuizScreen } from "./components/QuizScreen";
import { LoadingScreen } from "./components/LoadingScreen";
import { ResultScreen } from "./components/ResultScreen";
import { ShareCard } from "./components/ShareCard";
import { computeResult, type ResultTag } from "./data/results";

type Stage = "landing" | "rules" | "quiz" | "loading" | "result" | "share";

export default function App() {
  const [stage, setStage] = useState<Stage>("landing");
  const [result, setResult] = useState<ResultTag | null>(null);

  return (
    <div
      className="size-full flex items-center justify-center"
      style={{ background: "#EDEEF1" }}
    >
      <div
        className="relative overflow-hidden shadow-2xl"
        style={{
          width: "min(420px, 100vw)",
          height: "min(860px, 100vh)",
          background: "#FFFFFF",
          borderRadius: "min(28px, 0px)",
        }}
      >
        <AnimatePresence mode="wait">
          {stage === "landing" && (
            <LandingScreen onStart={() => setStage("rules")} />
          )}
          {stage === "rules" && (
            <RulesScreen onEnter={() => setStage("quiz")} />
          )}
          {stage === "quiz" && (
            <QuizScreen
              onComplete={(ans) => {
                setResult(computeResult(ans));
                setStage("loading");
              }}
            />
          )}
          {stage === "loading" && (
            <LoadingScreen onDone={() => setStage("result")} />
          )}
          {stage === "result" && result && (
            <ResultScreen
              result={result}
              onShare={() => setStage("share")}
              onRetake={() => {
                setResult(null);
                setStage("quiz");
              }}
            />
          )}
          {stage === "share" && result && (
            <ShareCard result={result} onBack={() => setStage("result")} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
