import { motion } from "motion/react";

const rules = [
  "题目无对错，凭直觉作答就好，别过度思考（你也没那个耐心）",
  "全程 20 道题，大约 3 分钟，中途退出成绩不保留",
  "测出的人格仅供自嘲与社交传播，请勿当真、更勿代入人生",
];

export function RulesScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <motion.div
      key="rules"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      className="flex flex-col h-full w-full px-8 py-14"
      style={{ background: "#FFFFFF" }}
    >
      <div className="flex flex-col gap-2 mb-10">
        <h2
          style={{
            color: "#8A9FB8",
            fontWeight: 700,
            fontSize: 26,
          }}
        >
          开始前，先说三件事
        </h2>
        <div className="h-[1px] w-16" style={{ background: "#A8C3A1" }} />
      </div>

      <div className="flex flex-col gap-7 flex-1">
        {rules.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            className="flex gap-4 items-start"
          >
            <span
              className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center"
              style={{
                background: "#F5F2E9",
                color: "#E88A6F",
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              {i + 1}
            </span>
            <p
              style={{
                color: "#555555",
                fontSize: 15,
                lineHeight: 1.8,
                flex: 1,
              }}
            >
              {r}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.02, backgroundColor: "#96B48F" }}
          whileTap={{ scale: 0.97 }}
          onClick={onEnter}
          className="rounded-[10px] px-12 py-4 w-full max-w-[280px]"
          style={{
            background: "#A8C3A1",
            color: "#FFFFFF",
            fontWeight: 700,
            fontSize: 17,
          }}
        >
          进入答题
        </motion.button>
        <p style={{ color: "#888888", fontSize: 12 }}>
          深呼吸，准备好接受真实的自己～
        </p>
      </div>
    </motion.div>
  );
}
