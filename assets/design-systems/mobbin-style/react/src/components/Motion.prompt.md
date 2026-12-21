# Motion
先读 ../../MOTION.md 和 ../motion/core.d.ts。首屏、滚动入场和展示层参数有官网来源；整页转场与资源门控为独立补充。按需启用，保持业务状态与动画分离。MotionDeck 是受控值，PageTransition 只接受外部路由状态，不接管导航；LoadGate 不强制等待。必须尊重减少动态效果，离场层不可操作，卸载清理观察器、计时器与动画。
