import type { Dim } from "./questions";

export type ResultTag = {
  code: string;
  name: string;
  persona: string;
  description: string;
  icon: string;
};

export const results: Record<string, ResultTag> = {
  JPIH: {
    code: "JPIH",
    name: "图书馆战神",
    persona: "规划严密的独狼硬核卷王",
    description:
      "你把自律刻进骨子里，计划表密到令人窒息，图书馆的座位仿佛你名下的资产。\n\n你从不声张，却总能在期末悄悄拿下最高分。偶尔也要记得给自己放个假，别再 emo 了。",
    icon: "📚",
  },
  JPIW: {
    code: "JPIW",
    name: "自律装杯侠",
    persona: "看起来很忙的仪式派选手",
    description:
      "你把『在学习』这件事演得无懈可击：计划、笔记、文具一样不差。\n\n只是真正落到产出上时，经常发现自己其实只完成了目录。形式主义大师，你敬业。",
    icon: "🎭",
  },
  JPEH: {
    code: "JPEH",
    name: "六边形学神",
    persona: "规划严密 + 团魂拉满的六边形卷王",
    description:
      "你组织能力、学习能力、社交能力三开花，是老师口中『别人家的孩子』。\n\n小组作业有你就稳，简直是行走的绩点救世主。注意保护嗓子和肝。",
    icon: "🏆",
  },
  JPEW: {
    code: "JPEW",
    name: "朋友圈学霸",
    persona: "晒笔记比写笔记还勤快的那一位",
    description:
      "你做任何学习动作前，都要先拍照、修图、发朋友圈。\n\n图书馆、咖啡馆、自习室……场景一个不落，只是实质产出嘛，咱不深究。",
    icon: "📸",
  },
  JSIH: {
    code: "JSIH",
    name: "灵光一现派",
    persona: "不靠规划靠天赋的硬核学神",
    description:
      "你不列计划、不做笔记，但总能在关键时刻灵感爆发，考试一骑绝尘。\n\n朋友恨得牙痒痒，你却只说一句：我也不知道为什么。",
    icon: "⚡",
  },
  JSIW: {
    code: "JSIW",
    name: "间歇爆发王",
    persona: "间歇性亢奋+硬着头皮交差的王者",
    description:
      "你平时佛得不行，临近 DDL 突然化身学习机器，产出密度惊人。\n\n只是这种爆发往往质量参差，属于『交了比不交强』的典型代表。",
    icon: "🔥",
  },
  JSEH: {
    code: "JSEH",
    name: "氛围学神",
    persona: "即兴型团队灵魂人物",
    description:
      "你不爱规划，却能在小组讨论中一语点醒梦中人，带着大家一起卷出新高度。\n\n是老师最喜欢、同学最依赖的那种人。累吗？当然累。",
    icon: "🎤",
  },
  JSEW: {
    code: "JSEW",
    name: "群里卷神",
    persona: "群里嚷嚷学习最积极的卷神",
    description:
      "你在学习群里最活跃，口号最响、表情包最全、分享最多。\n\n至于真正打开书的次数嘛……咱不提这个，不伤感情。",
    icon: "💬",
  },
  TPIH: {
    code: "TPIH",
    name: "佛系学霸",
    persona: "低调规划、默默硬核输出",
    description:
      "你不焦虑、不炫耀、不熬夜，却总能稳稳拿到靠前的成绩。\n\n别人卷生卷死，你淡定泡茶。你就是大家口中『最讨厌的那种人』（褒义）。",
    icon: "🍵",
  },
  TPIW: {
    code: "TPIW",
    name: "计划本画家",
    persona: "计划做得美、执行不太有",
    description:
      "你的手帐、清单、todo list 能卷出一场艺术展。\n\n只是列完计划本身就让你很累了，剩下的就……留给明天的自己吧。",
    icon: "📓",
  },
  TPEH: {
    code: "TPEH",
    name: "摆烂军师",
    persona: "躺着也能指挥全组的战略家",
    description:
      "你不爱动手，但脑子比谁都转得快。小组分工、复习策略、考前押题，你张嘴就有。\n\n队友叫你军师，你只回一句：别吵，我在躺着想。",
    icon: "🗺️",
  },
  TPEW: {
    code: "TPEW",
    name: "话痨躺平党",
    persona: "群里能聊一整晚，就是不学习",
    description:
      "你善于组织饭局、拼单、八卦、分享周边，唯独不善于打开课本。\n\n朋友们都爱你，但老师只想问：作业呢？",
    icon: "🗣️",
  },
  TSIH: {
    code: "TSIH",
    name: "裸考锦鲤",
    persona: "啥都不准备但总能过的幸运儿",
    description:
      "你奉行『考前一小时最能学』的信念，裸考、瞎猜、抄也能过。\n\n你的智商税永远留给勤奋的人，你只留锦鲤本鲤的微笑。",
    icon: "🎣",
  },
  TSIW: {
    code: "TSIW",
    name: "一心佛学子",
    persona: "万事随缘、不悲不喜的修行者",
    description:
      "你看淡一切，绩点、作业、考试都只是浮云，躺就是你的生活方式。\n\n你不是不努力，你是在等宇宙的安排。",
    icon: "🧘",
  },
  TSEH: {
    code: "TSEH",
    name: "朋友搭子王",
    persona: "和兄弟一起水也能通关的奇才",
    description:
      "你的学习秘诀就是『搭子』：一起去图书馆摸鱼，一起通宵复习，一起分工抄……抱歉，是讨论。\n\n人脉即生产力，你把这句话诠释到了极致。",
    icon: "🫂",
  },
  TSEW: {
    code: "TSEW",
    name: "永恒躺平王",
    persona: "持续性混吃等死的终极形态",
    description:
      "你是躺平界的旗帜，摆烂界的图腾。计划？没有。复习？随缘。焦虑？懒得。\n\n但神奇的是，你快乐得就像没挂过科一样。敬你一杯。",
    icon: "🛌",
  },
};

export function computeResult(answers: Dim[]): ResultTag {
  const counts: Record<Dim, number> = {
    J: 0, T: 0, P: 0, S: 0, I: 0, E: 0, H: 0, W: 0,
  };
  answers.forEach((a) => (counts[a] += 1));
  const code =
    (counts.J >= counts.T ? "J" : "T") +
    (counts.P >= counts.S ? "P" : "S") +
    (counts.I >= counts.E ? "I" : "E") +
    (counts.H >= counts.W ? "H" : "W");
  return results[code];
}
