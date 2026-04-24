import { motion } from "motion/react";

export function LandingScreen({ onStart }: { onStart: () => void }) {
  return (
    <motion.div
      key="landing"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-between h-full w-full px-8 py-16 text-center"
      style={{ background: "#FFFFFF" }}
    >
      <div className="flex flex-col items-center gap-3 opacity-60">
        <span className="tracking-[0.4em]" style={{ color: "#888888", fontSize: 12 }}>
          STUDENT · BTI
        </span>
        <div className="w-8 h-[1px]" style={{ background: "#A8C3A1" }} />
      </div>

      <div className="flex flex-col items-center gap-6">
        <motion.h1
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1 }}
          style={{
            color: "#8A9FB8",
            fontWeight: 800,
            fontSize: 44,
            lineHeight: 1.2,
            letterSpacing: "0.02em",
          }}
        >
          学习版
          <br />
          SBTI人格测试
        </motion.h1>
        <p style={{ color: "#555555", fontSize: 16, lineHeight: 1.8 }}>
          学牲自嘲版 · 16种学习人格
          <br />
          20题，测出最适合你的躺平姿势
        </p>

        <div className="flex items-center gap-3 mt-2 opacity-70">
          <span style={{ fontSize: 20 }}>✏️</span>
          <span style={{ fontSize: 20 }}>📖</span>
          <span style={{ fontSize: 20 }}>🛌</span>
        </div>
      </div>

      <div className="flex flex-col items-center gap-5 w-full">
        <motion.button
          whileHover={{ scale: 1.02, backgroundColor: "#96B48F" }}
          whileTap={{ scale: 0.97 }}
          onClick={onStart}
          className="rounded-[10px] px-12 py-4 w-full max-w-[280px]"
          style={{
            background: "#A8C3A1",
            color: "#FFFFFF",
            fontWeight: 700,
            fontSize: 17,
            boxShadow: "0 2px 0 rgba(0,0,0,0.03)",
          }}
        >开始测试</motion.button>
        <p style={{ color: "#888888", fontSize: 12 }}>
          仅供娱乐 · 无科学依据 · 测出来不准概不负责
        </p>
      </div>
    </motion.div>
  );
}
