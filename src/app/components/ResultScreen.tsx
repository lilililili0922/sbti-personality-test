import { motion } from "motion/react";
import type { ResultTag } from "../data/results";

type Props = {
  result: ResultTag;
  onShare: () => void;
  onRetake: () => void;
};

export function ResultScreen({ result, onShare, onRetake }: Props) {
  return (
    <motion.div
      key="result"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex flex-col h-full w-full px-7 py-12 overflow-auto"
      style={{ background: "#FFFFFF" }}
    >
      <div className="text-center mb-6 flex items-center justify-center gap-2">
        <span>✨</span>
        <span style={{ color: "#8A9FB8", fontSize: 14, letterSpacing: "0.1em" }}>
          你的学习人格是
        </span>
        <span>✨</span>
      </div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.15, type: "spring" }}
        className="flex flex-col items-center mb-8"
      >
        <div
          className="rounded-2xl px-8 py-6 flex flex-col items-center gap-3"
          style={{ background: "#F5F2E9" }}
        >
          <span style={{ fontSize: 64, lineHeight: 1 }}>{result.icon}</span>
          <div className="flex flex-col items-center">
            <span style={{ color: "#8A9FB8", fontSize: 11, letterSpacing: "0.15em" }}>
              【{result.code}】
            </span>
            <span
              style={{
                color: "#E88A6F",
                fontWeight: 800,
                fontSize: 30,
                lineHeight: 1.1,
                textAlign: "center",
              }}
            >
              {result.name}
            </span>
          </div>
        </div>
        <p
          className="mt-4 text-center px-6"
          style={{ color: "#555555", fontSize: 14, fontWeight: 500 }}
        >
          {result.persona}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="rounded-xl p-5 mb-8"
        style={{ background: "#F8F8F8", border: "1px solid #EEEEEE" }}
      >
        <div
          className="mb-3 flex items-center gap-2"
          style={{ color: "#8A9FB8", fontSize: 13, fontWeight: 600 }}
        >
          <span>🎯</span> 人格解读
        </div>
        {result.description.split("\n\n").map((p, i) => (
          <p
            key={i}
            className="mb-3 last:mb-0"
            style={{ color: "#555555", fontSize: 14, lineHeight: 1.9 }}
          >
            {p}
          </p>
        ))}
      </motion.div>

      <div className="flex gap-3 mt-auto">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onRetake}
          className="flex-1 rounded-[10px] py-4"
          style={{
            border: "1.5px solid #8A9FB8",
            color: "#8A9FB8",
            background: "#FFFFFF",
            fontWeight: 600,
            fontSize: 15,
          }}
        >
          重新测试
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02, backgroundColor: "#DB7A5F" }}
          whileTap={{ scale: 0.97 }}
          onClick={onShare}
          className="flex-1 rounded-[10px] py-4"
          style={{
            background: "#E88A6F",
            color: "#FFFFFF",
            fontWeight: 700,
            fontSize: 15,
          }}
        >
          生成分享图
        </motion.button>
      </div>
    </motion.div>
  );
}
