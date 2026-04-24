import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { questions, type Dim } from "../data/questions";

type Props = {
  onComplete: (answers: Dim[]) => void;
};

export function QuizScreen({ onComplete }: Props) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Dim[]>([]);
  const [selected, setSelected] = useState<number | null>(null);

  const q = questions[index];
  const progress = ((index + (selected !== null ? 1 : 0)) / questions.length) * 100;

  function choose(optionIdx: number) {
    if (selected !== null) return;
    setSelected(optionIdx);
    const tag = q.options[optionIdx].tag;
    const next = [...answers, tag];
    setTimeout(() => {
      if (index === questions.length - 1) {
        onComplete(next);
      } else {
        setAnswers(next);
        setIndex(index + 1);
        setSelected(null);
      }
    }, 350);
  }

  return (
    <motion.div
      key="quiz"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col h-full w-full px-7 pt-12 pb-10"
      style={{ background: "#F8F8F8" }}
    >
      <div className="flex items-center gap-3 mb-10">
        <div
          className="flex-1 h-[3px] rounded-full overflow-hidden"
          style={{ background: "#E8E8E8" }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ background: "#E88A6F" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <span style={{ color: "#888888", fontSize: 12, fontWeight: 300 }}>
          {index + 1}/{questions.length}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={q.id}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.25 }}
          className="flex flex-col flex-1"
        >
          <div className="mb-8">
            <span
              style={{
                color: "#E88A6F",
                fontWeight: 700,
                fontSize: 14,
                letterSpacing: "0.1em",
              }}
            >
              Q{String(q.id).padStart(2, "0")}
            </span>
            <h3
              className="mt-3"
              style={{
                color: "#333333",
                fontWeight: 600,
                fontSize: 20,
                lineHeight: 1.5,
              }}
            >
              {q.text}
            </h3>
          </div>

          <div className="flex flex-col gap-3 flex-1">
            {q.options.map((opt, i) => {
              const isSelected = selected === i;
              return (
                <motion.button
                  key={i}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => choose(i)}
                  className="rounded-[8px] px-5 py-4 text-left transition-colors"
                  style={{
                    border: `1.5px solid ${isSelected ? "#A8C3A1" : "#8A9FB8"}40`,
                    background: isSelected ? "#A8C3A1" : "#FFFFFF",
                    color: isSelected ? "#FFFFFF" : "#555555",
                    fontSize: 15,
                    lineHeight: 1.5,
                    fontWeight: isSelected ? 500 : 400,
                  }}
                >
                  <span
                    style={{
                      color: isSelected ? "#FFFFFF" : "#8A9FB8",
                      marginRight: 10,
                      fontWeight: 600,
                    }}
                  >
                    {String.fromCharCode(65 + i)}.
                  </span>
                  {opt.text}
                </motion.button>
              );
            })}
          </div>

          <p
            className="text-center mt-8"
            style={{ color: "#888888", fontSize: 11, fontWeight: 300 }}
          >
            凭直觉选，别纠结～
          </p>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
