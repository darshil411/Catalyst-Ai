import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import {
  ArrowLeft,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Activity,
  Droplet,
  Zap,
  Brain,
  Atom,
  BarChart3,
  Shield,
  Clock,
} from "lucide-react";
import { motion } from "motion/react";

interface Molecule {
  id: string;
  name: string;
  deRiskingScore: number;
  bindingAffinity: number;
  toxicity: {
    ld50: number;
    unit: string;
  };
  bioavailability: number;
  novelty: number;
}

interface DrugViabilityReportProps {
  molecules: Molecule[];
  onBack: () => void;
  onViewInsights: () => void;
}

export function DrugViabilityReport({ molecules, onBack, onViewInsights }: DrugViabilityReportProps) {
  const [isSimulating, setIsSimulating] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate analysis with progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsSimulating(false), 500);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    return () => clearInterval(interval);
  }, []);

  // Calculate metrics based on combined molecules
  const calculateMetrics = () => {
    const avgBindingAffinity = molecules.reduce((sum, m) => sum + Math.abs(m.bindingAffinity), 0) / molecules.length;
    const avgBioavailability = molecules.reduce((sum, m) => sum + m.bioavailability, 0) / molecules.length;
    const avgToxicity = molecules.reduce((sum, m) => sum + m.toxicity.ld50, 0) / molecules.length;
    
    const synergyBonus = molecules.length > 1 ? 1.15 : 1.0;
    
    return {
      efficacy: Math.min(95, Math.round((avgBindingAffinity * 8 + avgBioavailability * 0.5) * synergyBonus)),
      toxicityIndex: avgToxicity >= 350 ? "Low" : avgToxicity >= 250 ? "Moderate" : "High",
      synergy: Math.min(1.0, (0.65 + (molecules.length * 0.1) + Math.random() * 0.15)),
      bioavailability: Math.min(95, Math.round(avgBioavailability * synergyBonus * 0.95)),
      synthesisDifficulty: molecules.length > 2 ? "Moderate" : "Low",
      viable: avgBindingAffinity >= 8.5 && avgToxicity >= 300 && avgBioavailability >= 65,
    };
  };

  const metrics = calculateMetrics();

  if (isSimulating) {
    return (
      <div className="size-full bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white/80 backdrop-blur-sm border-2 border-blue-200 rounded-2xl p-12 max-w-md w-full space-y-6"
        >
          <div className="text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center mx-auto mb-4"
            >
              <Brain size={40} className="text-white" />
            </motion.div>
            <h2 className="text-xl text-gray-900 mb-2">Simulating Drug Viability</h2>
            <p className="text-sm text-gray-600">AI analyzing molecular interactions...</p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <div className="space-y-2 text-xs text-gray-600">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: progress >= 20 ? 1 : 0.3 }}
              className="flex items-center gap-2"
            >
              <CheckCircle size={14} className={progress >= 20 ? "text-green-600" : "text-gray-400"} />
              <span>Analyzing binding interactions</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: progress >= 40 ? 1 : 0.3 }}
              className="flex items-center gap-2"
            >
              <CheckCircle size={14} className={progress >= 40 ? "text-green-600" : "text-gray-400"} />
              <span>Evaluating toxicity profile</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: progress >= 60 ? 1 : 0.3 }}
              className="flex items-center gap-2"
            >
              <CheckCircle size={14} className={progress >= 60 ? "text-green-600" : "text-gray-400"} />
              <span>Calculating synergy effects</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: progress >= 80 ? 1 : 0.3 }}
              className="flex items-center gap-2"
            >
              <CheckCircle size={14} className={progress >= 80 ? "text-green-600" : "text-gray-400"} />
              <span>Assessing synthesis feasibility</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    );
  }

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
                  Drug Viability Report
                </h1>
                <p className="text-sm text-gray-600">
                  AI-generated analysis for {molecules.length} molecule combination
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">Analysis Complete</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-6xl mx-auto p-8 space-y-6">
            {/* Verdict */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className={`border-2 rounded-2xl p-8 ${
                metrics.viable
                  ? "bg-gradient-to-br from-green-50 to-emerald-50 border-green-300"
                  : "bg-gradient-to-br from-orange-50 to-yellow-50 border-orange-300"
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-16 h-16 rounded-xl flex items-center justify-center ${
                    metrics.viable
                      ? "bg-gradient-to-br from-green-600 to-emerald-600"
                      : "bg-gradient-to-br from-orange-600 to-yellow-600"
                  }`}
                >
                  {metrics.viable ? (
                    <CheckCircle size={32} className="text-white" />
                  ) : (
                    <AlertTriangle size={32} className="text-white" />
                  )}
                </div>
                <div className="flex-1">
                  <h2
                    className={`text-2xl mb-2 ${
                      metrics.viable ? "text-green-900" : "text-orange-900"
                    }`}
                  >
                    {metrics.viable ? "Viable Candidate" : "Reformulation Recommended"}
                  </h2>
                  <p className={metrics.viable ? "text-green-700" : "text-orange-700"}>
                    {metrics.viable
                      ? "This combination shows strong potential for further development. All key metrics meet the viability threshold."
                      : "While promising, this combination requires optimization. Consider adjusting molecule ratios or exploring alternative combinations."}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Combined Molecules */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white/80 backdrop-blur-sm border-2 border-purple-200 rounded-2xl p-6"
            >
              <h3 className="text-lg text-gray-900 mb-4">Combined Molecules</h3>
              <div className="flex gap-4">
                {molecules.map((molecule, index) => (
                  <div
                    key={molecule.id}
                    className="flex-1 bg-gradient-to-br from-blue-50 to-purple-50 border border-purple-200 rounded-xl p-4"
                  >
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mb-3">
                      <Atom size={24} className="text-white" />
                    </div>
                    <p className="text-sm text-gray-900">{molecule.name}</p>
                    <p className="text-xs text-gray-500 mb-2">{molecule.id}</p>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Score:</span>
                        <span className="text-gray-900">{molecule.deRiskingScore}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Binding:</span>
                        <span className="text-gray-900">{molecule.bindingAffinity}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-3 gap-6">
              {/* Predicted Efficacy */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="bg-white/80 backdrop-blur-sm border-2 border-blue-200 rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                    <TrendingUp size={24} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Predicted Efficacy</p>
                    <p className="text-2xl text-blue-600">{metrics.efficacy}%</p>
                  </div>
                </div>
                <Progress value={metrics.efficacy} className="h-2" />
                <p className="text-xs text-gray-600">
                  {metrics.efficacy >= 80 ? "Excellent therapeutic potential" : "Good therapeutic potential"}
                </p>
              </motion.div>

              {/* Toxicity Index */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-white/80 backdrop-blur-sm border-2 border-red-200 rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
                    <Activity size={24} className="text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Toxicity Index</p>
                    <p
                      className={`text-2xl ${
                        metrics.toxicityIndex === "Low"
                          ? "text-green-600"
                          : metrics.toxicityIndex === "Moderate"
                          ? "text-yellow-600"
                          : "text-red-600"
                      }`}
                    >
                      {metrics.toxicityIndex}
                    </p>
                  </div>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${
                      metrics.toxicityIndex === "Low"
                        ? "bg-green-500 w-[20%]"
                        : metrics.toxicityIndex === "Moderate"
                        ? "bg-yellow-500 w-[50%]"
                        : "bg-red-500 w-[80%]"
                    }`}
                  />
                </div>
                <p className="text-xs text-gray-600">
                  {metrics.toxicityIndex === "Low" ? "Favorable safety profile" : "Requires monitoring"}
                </p>
              </motion.div>

              {/* Molecular Synergy */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="bg-white/80 backdrop-blur-sm border-2 border-purple-200 rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                    <Zap size={24} className="text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Molecular Synergy</p>
                    <p className="text-2xl text-purple-600">{metrics.synergy.toFixed(2)}</p>
                  </div>
                </div>
                <Progress value={metrics.synergy * 100} className="h-2" />
                <p className="text-xs text-gray-600">
                  {metrics.synergy >= 0.8 ? "Strong synergistic effect" : "Moderate synergy detected"}
                </p>
              </motion.div>

              {/* Bioavailability */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="bg-white/80 backdrop-blur-sm border-2 border-green-200 rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                    <Droplet size={24} className="text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Bioavailability</p>
                    <p className="text-2xl text-green-600">{metrics.bioavailability}%</p>
                  </div>
                </div>
                <Progress value={metrics.bioavailability} className="h-2" />
                <p className="text-xs text-gray-600">Oral absorption potential</p>
              </motion.div>

              {/* Synthesis Difficulty */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="bg-white/80 backdrop-blur-sm border-2 border-orange-200 rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                    <BarChart3 size={24} className="text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Synthesis Difficulty</p>
                    <p
                      className={`text-2xl ${
                        metrics.synthesisDifficulty === "Low"
                          ? "text-green-600"
                          : "text-orange-600"
                      }`}
                    >
                      {metrics.synthesisDifficulty}
                    </p>
                  </div>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${
                      metrics.synthesisDifficulty === "Low"
                        ? "bg-green-500 w-[30%]"
                        : "bg-orange-500 w-[60%]"
                    }`}
                  />
                </div>
                <p className="text-xs text-gray-600">
                  {metrics.synthesisDifficulty === "Low"
                    ? "Straightforward synthesis"
                    : "May require specialized techniques"}
                </p>
              </motion.div>

              {/* Estimated Timeline */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="bg-white/80 backdrop-blur-sm border-2 border-indigo-200 rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
                    <Clock size={24} className="text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Est. Development</p>
                    <p className="text-2xl text-indigo-600">18-24 mo</p>
                  </div>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 w-[40%]" />
                </div>
                <p className="text-xs text-gray-600">To preclinical validation</p>
              </motion.div>
            </div>

            {/* AI Insights */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-2xl p-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center flex-shrink-0">
                  <Brain size={24} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg text-gray-900 mb-2">AI-Generated Insights</h3>
                  <p className="text-sm text-gray-700 mb-4">
                    Insights generated from <strong>Negative Data Vault</strong> and{" "}
                    <strong>Federated AI Models</strong>
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/60 border border-indigo-200 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield size={16} className="text-green-600" />
                        <p className="text-sm text-gray-900">Safety Profile</p>
                      </div>
                      <p className="text-xs text-gray-600">
                        No structural alerts found in failure genome database
                      </p>
                    </div>
                    <div className="bg-white/60 border border-indigo-200 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Zap size={16} className="text-purple-600" />
                        <p className="text-sm text-gray-900">Synergy Prediction</p>
                      </div>
                      <p className="text-xs text-gray-600">
                        Molecules show complementary binding mechanisms
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.0 }}
              className="flex gap-4"
            >
              <Button
                onClick={onViewInsights}
                className="flex-1 h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
              >
                View Detailed Insights & Next Steps
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
