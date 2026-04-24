import { motion } from "motion/react";
import { useEffect, useState } from "react";

const tips = [
  "正在分析你的摆烂指数 🤪",
  "正在计算你的划水水位 😜",
  "正在匹配你的学习人格 😌",
  "马上揭晓真实的你… 🫣",
];

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [tipIdx, setTipIdx] = useState(0);

  useEffect(() => {
    const a = setInterval(() => setTipIdx((i) => (i + 1) % tips.length), 900);
    const t = setTimeout(onDone, 3600);
    return () => {
      clearInterval(a);
      clearTimeout(t);
    };
  }, [onDone]);

  return (
    <motion.div
      key="loading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center h-full w-full gap-10"
      style={{ background: "#FFFFFF" }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
        className="w-16 h-16 rounded-full"
        style={{
          border: "2px solid #E8E8E8",
          borderTopColor: "#8A9FB8",
          borderRightColor: "#8A9FB8",
        }}
      />
      <div className="flex flex-col items-center gap-3">
        <p style={{ color: "#8A9FB8", fontSize: 17, fontWeight: 500 }}>
          结果生成中，再等一下下
        </p>
        <motion.p
          key={tipIdx}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ color: "#888888", fontSize: 13, fontWeight: 300 }}
        >
          {tips[tipIdx]}
        </motion.p>
      </div>
    </motion.div>
  );
}
