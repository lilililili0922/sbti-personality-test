import { motion } from "motion/react";
import type { ResultTag } from "../data/results";

type Props = {
  result: ResultTag;
  onBack: () => void;
};

export function ShareCard({ result, onBack }: Props) {
  return (
    <motion.div
      key="share"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col h-full w-full px-6 py-10"
      style={{ background: "#F8F8F8" }}
    >
      <div className="flex items-center mb-6">
        <button
          onClick={onBack}
          style={{ color: "#8A9FB8", fontSize: 14 }}
          className="flex items-center gap-1"
        >
          ← 返回
        </button>
      </div>

      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 16 }}
        className="rounded-[16px] mx-auto w-full max-w-[340px] flex flex-col items-center py-10 px-6"
        style={{
          background: "#FFFFFF",
          border: "1px solid #8A9FB8",
          boxShadow: "0 4px 24px rgba(138,159,184,0.12)",
        }}
      >
        <p
          className="tracking-[0.3em]"
          style={{ color: "#888888", fontSize: 11 }}
        >
          学习版 SBTI · 学牲自嘲版
        </p>

        <div className="my-8 flex flex-col items-center gap-4">
          <div style={{ fontSize: 52 }}>{result.icon}</div>
          <p style={{ color: "#8A9FB8", fontSize: 12, letterSpacing: "0.2em" }}>
            【{result.code}】
          </p>
          <h2
            style={{
              color: "#E88A6F",
              fontWeight: 800,
              fontSize: 34,
              textAlign: "center",
              lineHeight: 1.15,
            }}
          >
            {result.name}
          </h2>
          <div
            className="mt-1 px-4 py-1 rounded-full"
            style={{ background: "#F5F2E9" }}
          >
            <span style={{ color: "#555555", fontSize: 13 }}>
              {result.persona}
            </span>
          </div>
        </div>

        <div className="w-16 h-[1px] my-4" style={{ background: "#A8C3A1" }} />

        <p
          className="text-center"
          style={{ color: "#8A9FB8", fontSize: 13, lineHeight: 1.8 }}
        >
          扫码测测你是哪种学牲
          <br />
          <span style={{ color: "#888888", fontSize: 11 }}>
            16 种人格 · 3 分钟出结果
          </span>
        </p>

        <div
          className="mt-6 w-20 h-20 rounded-[8px] flex items-center justify-center"
          style={{ background: "#F5F2E9" }}
        >
          <span style={{ fontSize: 11, color: "#888888" }}>二维码</span>
        </div>

        <div className="flex items-center gap-3 mt-6 opacity-50">
          <span>📖</span>
          <span>✏️</span>
          <span>🛌</span>
        </div>
      </motion.div>

      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={onBack}
        className="rounded-[10px] mt-8 mx-auto w-full max-w-[280px] py-4"
        style={{
          background: "#A8C3A1",
          color: "#FFFFFF",
          fontWeight: 700,
          fontSize: 15,
        }}
      >
        保存图片
      </motion.button>
      <p
        className="text-center mt-3"
        style={{ color: "#888888", fontSize: 11 }}
      >
        长按卡片也可以保存到相册～
      </p>
    </motion.div>
  );
}
