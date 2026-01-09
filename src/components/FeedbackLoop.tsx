import { Button } from "./ui/button";
import { ArrowLeft, Atom, FlaskConical, Brain, LayoutDashboard, RefreshCw, TrendingUp, Zap } from "lucide-react";
import { motion } from "motion/react";

interface FeedbackLoopProps {
  onBack: () => void;
}

export function FeedbackLoop({ onBack }: FeedbackLoopProps) {
  // Animation variants for the pulsing circles
  const pulseVariant = {
    initial: { scale: 1, opacity: 0.3 },
    animate: {
      scale: [1, 1.2, 1],
      opacity: [0.3, 0.6, 0.3],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  // Animation for the flowing particles around the circle
  const particleVariants = (delay: number) => ({
    animate: {
      offsetDistance: ["0%", "100%"],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "linear",
        delay: delay,
      },
    },
  });

  // Animation for the rotating arrows
  const arrowRotateVariant = {
    animate: {
      rotate: 360,
      transition: {
        duration: 20,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  return (
    <div className="size-full bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onBack} className="gap-2">
                <ArrowLeft size={16} />
                Back
              </Button>
              <div>
                <h1 className="text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  AI Feedback Loop
                </h1>
                <p className="text-sm text-gray-600">Continuous learning and optimization cycle</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-700">System Active</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto p-12">
            {/* Title and Description */}
            <div className="text-center mb-12 space-y-4">
              <h2 className="text-3xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Continuous Learning Cycle
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Test results from the lab automatically feed back into our AI models, improving prediction accuracy and accelerating drug discovery with each iteration.
              </p>
            </div>

            {/* Circular Flow Visualization */}
            <div className="relative w-full max-w-4xl mx-auto aspect-square mb-12">
              {/* Background Glow Effects */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-3xl"
                variants={pulseVariant}
                initial="initial"
                animate="animate"
              />

              {/* Circular Path */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
                <defs>
                  {/* Gradient for the circle */}
                  <linearGradient id="circleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
                    <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.3" />
                  </linearGradient>

                  {/* Animated gradient for flowing effect */}
                  <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0">
                      <animate
                        attributeName="offset"
                        values="0;1;0"
                        dur="3s"
                        repeatCount="indefinite"
                      />
                    </stop>
                    <stop offset="50%" stopColor="#8B5CF6" stopOpacity="1">
                      <animate
                        attributeName="offset"
                        values="0.25;1.25;0.25"
                        dur="3s"
                        repeatCount="indefinite"
                      />
                    </stop>
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0">
                      <animate
                        attributeName="offset"
                        values="0.5;1.5;0.5"
                        dur="3s"
                        repeatCount="indefinite"
                      />
                    </stop>
                  </linearGradient>

                  {/* Path for circular motion */}
                  <path
                    id="circlePath"
                    d="M 200,200 m -120,0 a 120,120 0 1,1 240,0 a 120,120 0 1,1 -240,0"
                    fill="none"
                  />
                </defs>

                {/* Main circle path */}
                <circle
                  cx="200"
                  cy="200"
                  r="120"
                  fill="none"
                  stroke="url(#circleGradient)"
                  strokeWidth="3"
                  strokeDasharray="5 5"
                />

                {/* Flowing circle on the path */}
                <circle
                  cx="200"
                  cy="200"
                  r="120"
                  fill="none"
                  stroke="url(#flowGradient)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />

                {/* Animated particles following the path */}
                {[0, 2, 4, 6].map((delay) => (
                  <circle key={delay} r="4" fill="#8B5CF6">
                    <animateMotion dur="8s" repeatCount="indefinite" begin={`${delay}s`}>
                      <mpath href="#circlePath" />
                    </animateMotion>
                    <animate
                      attributeName="opacity"
                      values="0.3;1;0.3"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </circle>
                ))}
              </svg>

              {/* Rotating Arrow Indicators */}
              <motion.div
                className="absolute inset-0"
                variants={arrowRotateVariant}
                animate="animate"
              >
                {/* Top Arrow */}
                <div className="absolute top-[10%] left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shadow-lg">
                    <RefreshCw size={16} className="text-white" />
                  </div>
                </div>
              </motion.div>

              {/* Node 1: Molecule (Top) */}
              <motion.div
                className="absolute top-0 left-1/2 -translate-x-1/2"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <div className="relative">
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-blue-500/20 blur-xl"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <div className="relative bg-white border-2 border-blue-300 rounded-2xl p-6 shadow-xl">
                    <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-3">
                      <Atom size={40} className="text-white" />
                    </div>
                    <p className="text-sm text-gray-900 text-center">Molecule</p>
                    <p className="text-xs text-gray-500 text-center">AI Generated</p>
                  </div>
                </div>
              </motion.div>

              {/* Node 2: Lab (Right) */}
              <motion.div
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-[20px]"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <div className="relative">
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-purple-500/20 blur-xl"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1,
                    }}
                  />
                  <div className="relative bg-white border-2 border-purple-300 rounded-2xl p-6 shadow-xl">
                    <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mb-3">
                      <FlaskConical size={40} className="text-white" />
                    </div>
                    <p className="text-sm text-gray-900 text-center">Laboratory</p>
                    <p className="text-xs text-gray-500 text-center">Testing</p>
                  </div>
                </div>
              </motion.div>

              {/* Node 3: AI (Bottom) */}
              <motion.div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[20px]"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                <div className="relative">
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-indigo-500/20 blur-xl"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 2,
                    }}
                  />
                  <div className="relative bg-white border-2 border-indigo-300 rounded-2xl p-6 shadow-xl">
                    <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center mb-3">
                      <Brain size={40} className="text-white" />
                    </div>
                    <p className="text-sm text-gray-900 text-center">AI Model</p>
                    <p className="text-xs text-gray-500 text-center">Learning</p>
                  </div>
                </div>
              </motion.div>

              {/* Node 4: Dashboard (Left) */}
              <motion.div
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-[20px]"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                <div className="relative">
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-cyan-500/20 blur-xl"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 3,
                    }}
                  />
                  <div className="relative bg-white border-2 border-cyan-300 rounded-2xl p-6 shadow-xl">
                    <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center mb-3">
                      <LayoutDashboard size={40} className="text-white" />
                    </div>
                    <p className="text-sm text-gray-900 text-center">Dashboard</p>
                    <p className="text-xs text-gray-500 text-center">Analysis</p>
                  </div>
                </div>
              </motion.div>

              {/* Center Info */}
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
              >
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center shadow-2xl">
                  <RefreshCw size={32} className="mx-auto mb-2" />
                  <p className="text-sm opacity-90">Continuous</p>
                  <p className="">Feedback</p>
                </div>
              </motion.div>
            </div>

            {/* Process Steps */}
            <div className="grid grid-cols-4 gap-6 max-w-6xl mx-auto">
              <motion.div
                className="bg-white/80 backdrop-blur-sm border-2 border-blue-200 rounded-xl p-6 space-y-3"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Atom size={24} className="text-blue-600" />
                </div>
                <h3 className="text-gray-900">1. Generate</h3>
                <p className="text-sm text-gray-600">
                  AI creates novel molecule candidates optimized for target properties
                </p>
              </motion.div>

              <motion.div
                className="bg-white/80 backdrop-blur-sm border-2 border-purple-200 rounded-xl p-6 space-y-3"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.4 }}
              >
                <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                  <FlaskConical size={24} className="text-purple-600" />
                </div>
                <h3 className="text-gray-900">2. Validate</h3>
                <p className="text-sm text-gray-600">
                  Laboratory tests measure actual binding, toxicity, and efficacy
                </p>
              </motion.div>

              <motion.div
                className="bg-white/80 backdrop-blur-sm border-2 border-indigo-200 rounded-xl p-6 space-y-3"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.6 }}
              >
                <div className="w-12 h-12 rounded-lg bg-indigo-100 flex items-center justify-center">
                  <Brain size={24} className="text-indigo-600" />
                </div>
                <h3 className="text-gray-900">3. Learn</h3>
                <p className="text-sm text-gray-600">
                  Test results update AI predictions automatically for better accuracy
                </p>
              </motion.div>

              <motion.div
                className="bg-white/80 backdrop-blur-sm border-2 border-cyan-200 rounded-xl p-6 space-y-3"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.8 }}
              >
                <div className="w-12 h-12 rounded-lg bg-cyan-100 flex items-center justify-center">
                  <TrendingUp size={24} className="text-cyan-600" />
                </div>
                <h3 className="text-gray-900">4. Improve</h3>
                <p className="text-sm text-gray-600">
                  Enhanced models generate better candidates in the next iteration
                </p>
              </motion.div>
            </div>

            {/* Key Benefits */}
            <div className="mt-12 max-w-4xl mx-auto">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-2xl p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center flex-shrink-0">
                    <Zap size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl text-gray-900 mb-2">Accelerated Drug Discovery</h3>
                    <p className="text-gray-700 mb-4">
                      Our closed-loop system reduces the time from candidate generation to validated lead compounds by continuously learning from real-world lab results.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div className="bg-white rounded-xl p-4 text-center border border-blue-200">
                    <p className="text-3xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      10x
                    </p>
                    <p className="text-sm text-gray-600 mt-1">Faster Iteration</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 text-center border border-purple-200">
                    <p className="text-3xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      85%
                    </p>
                    <p className="text-sm text-gray-600 mt-1">Prediction Accuracy</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 text-center border border-indigo-200">
                    <p className="text-3xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      3.5x
                    </p>
                    <p className="text-sm text-gray-600 mt-1">More Candidates</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}