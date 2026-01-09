import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Progress } from "./ui/progress";
import {
  ArrowLeft,
  Atom,
  Plus,
  X,
  TrendingUp,
  Activity,
  Droplet,
  AlertTriangle,
  Sparkles,
  Link2,
  Beaker,
  Zap,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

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

interface DrugCompositionBuilderProps {
  onBack: () => void;
  onSimulate: (molecules: Molecule[]) => void;
}

export function DrugCompositionBuilder({ onBack, onSimulate }: DrugCompositionBuilderProps) {
  const [selectedMolecules, setSelectedMolecules] = useState<Molecule[]>([]);

  const availableMolecules: Molecule[] = [
    {
      id: "A001",
      name: "Molecule A001",
      deRiskingScore: 8.7,
      bindingAffinity: -9.2,
      toxicity: { ld50: 350, unit: "mg/kg" },
      bioavailability: 78,
      novelty: 92,
    },
    {
      id: "C027",
      name: "Molecule C027",
      deRiskingScore: 7.9,
      bindingAffinity: -8.5,
      toxicity: { ld50: 420, unit: "mg/kg" },
      bioavailability: 65,
      novelty: 88,
    },
    {
      id: "D114",
      name: "Molecule D114",
      deRiskingScore: 9.1,
      bindingAffinity: -10.3,
      toxicity: { ld50: 280, unit: "mg/kg" },
      bioavailability: 82,
      novelty: 95,
    },
    {
      id: "E056",
      name: "Molecule E056",
      deRiskingScore: 8.3,
      bindingAffinity: -8.9,
      toxicity: { ld50: 390, unit: "mg/kg" },
      bioavailability: 71,
      novelty: 85,
    },
    {
      id: "F182",
      name: "Molecule F182",
      deRiskingScore: 7.5,
      bindingAffinity: -8.1,
      toxicity: { ld50: 450, unit: "mg/kg" },
      bioavailability: 68,
      novelty: 79,
    },
  ];

  const handleAddMolecule = (molecule: Molecule) => {
    if (selectedMolecules.length < 3 && !selectedMolecules.find(m => m.id === molecule.id)) {
      setSelectedMolecules([...selectedMolecules, molecule]);
    }
  };

  const handleRemoveMolecule = (moleculeId: string) => {
    setSelectedMolecules(selectedMolecules.filter(m => m.id !== moleculeId));
  };

  // Calculate combined metrics
  const calculateCombinedMetrics = () => {
    if (selectedMolecules.length === 0) {
      return {
        efficacy: 0,
        toxicity: 0,
        feasibility: 0,
      };
    }

    const avgBindingAffinity = selectedMolecules.reduce((sum, m) => sum + Math.abs(m.bindingAffinity), 0) / selectedMolecules.length;
    const avgBioavailability = selectedMolecules.reduce((sum, m) => sum + m.bioavailability, 0) / selectedMolecules.length;
    const avgToxicity = selectedMolecules.reduce((sum, m) => sum + m.toxicity.ld50, 0) / selectedMolecules.length;
    
    // Simulate synergy bonus for multiple molecules
    const synergyBonus = selectedMolecules.length > 1 ? 1.15 : 1.0;
    
    const efficacy = Math.min(95, Math.round((avgBindingAffinity * 8 + avgBioavailability * 0.5) * synergyBonus));
    const toxicity = Math.min(100, Math.round((avgToxicity / 5) * 0.95));
    const feasibility = Math.min(100, Math.round((avgBioavailability + (avgToxicity / 10)) * synergyBonus * 0.8));

    return { efficacy, toxicity, feasibility };
  };

  const metrics = calculateCombinedMetrics();

  const getToxicityLevel = (score: number) => {
    if (score >= 80) return { level: "Low", color: "text-green-600", bgColor: "bg-green-50", borderColor: "border-green-200" };
    if (score >= 60) return { level: "Moderate", color: "text-yellow-600", bgColor: "bg-yellow-50", borderColor: "border-yellow-200" };
    return { level: "High", color: "text-red-600", bgColor: "bg-red-50", borderColor: "border-red-200" };
  };

  const toxicityInfo = getToxicityLevel(metrics.toxicity);

  return (
    <div className="size-full bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onBack} className="gap-2">
                <ArrowLeft size={16} />
                Back to Dashboard
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  <Beaker size={24} className="text-white" />
                </div>
                <div>
                  <h1 className="text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Drug Composition Builder
                  </h1>
                  <p className="text-sm text-gray-600">Combine AI-discovered molecules to create novel formulations</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg">
              <Sparkles size={16} className="text-blue-600" />
              <span className="text-sm text-blue-700">{selectedMolecules.length}/3 Molecules Selected</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-hidden">
          <div className="h-full flex gap-6 p-8 overflow-x-auto">
            {/* Left Panel - Available Molecules */}
            <div className="w-80 flex-shrink-0 h-full min-w-[320px]">
              <div className="bg-white/80 backdrop-blur-sm border-2 border-blue-200 rounded-2xl p-6 h-full flex flex-col">
                <div className="mb-4 flex-shrink-0">
                  <h2 className="text-lg text-gray-900 mb-1">AI-Discovered Molecules</h2>
                  <p className="text-sm text-gray-600">Select up to 3 molecules to combine</p>
                </div>

                <div className="flex-1 overflow-hidden">
                  <ScrollArea className="h-full">
                    <div className="space-y-3 pr-4">
                      {availableMolecules.map((molecule) => {
                        const isSelected = selectedMolecules.find(m => m.id === molecule.id);
                        const isDisabled = selectedMolecules.length >= 3 && !isSelected;

                        return (
                          <motion.div
                            key={molecule.id}
                            whileHover={!isDisabled ? { scale: 1.02 } : {}}
                            className={`border-2 rounded-xl p-4 space-y-3 transition-all ${
                              isSelected
                                ? "bg-blue-50 border-blue-400"
                                : isDisabled
                                ? "bg-gray-50 border-gray-200 opacity-50"
                                : "bg-white border-gray-200 hover:border-blue-300 cursor-pointer"
                            }`}
                            onClick={() => !isSelected && !isDisabled && handleAddMolecule(molecule)}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-2 min-w-0">
                                <div className="w-10 h-10 flex-shrink-0 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                                  <Atom size={20} className="text-white" />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-sm text-gray-900 truncate">{molecule.name}</p>
                                  <p className="text-xs text-gray-500">{molecule.id}</p>
                                </div>
                              </div>
                              {isSelected && (
                                <Badge className="bg-blue-600 text-white flex-shrink-0">Selected</Badge>
                              )}
                            </div>

                            <div className="grid grid-cols-2 gap-x-3 gap-y-2">
                              <div>
                                <p className="text-xs text-gray-500">De-Risk Score</p>
                                <p className="text-sm text-gray-900">{molecule.deRiskingScore}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Binding</p>
                                <p className="text-sm text-gray-900">{molecule.bindingAffinity}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Toxicity</p>
                                <p className="text-sm text-gray-900 truncate">{molecule.toxicity.ld50} {molecule.toxicity.unit}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500">Novelty</p>
                                <p className="text-sm text-gray-900">{molecule.novelty}%</p>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </ScrollArea>
                </div>
              </div>
            </div>

            {/* Center Panel - Combination Canvas */}
            <div className="flex-1 flex flex-col h-full min-w-[500px]">
              <div className="bg-white/80 backdrop-blur-sm border-2 border-purple-200 rounded-2xl p-8 flex-1 flex flex-col">
                <div className="mb-6 flex-shrink-0">
                  <h2 className="text-lg text-gray-900 mb-1">Formulation Canvas</h2>
                  <p className="text-sm text-gray-600">Drag molecules here to create your drug composition</p>
                </div>

                {/* Combination Area */}
                <div className="flex-1 bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-dashed border-purple-300 rounded-xl p-8 overflow-y-auto">
                  <div className="h-full flex flex-col items-center justify-center">
                    {selectedMolecules.length === 0 ? (
                      <div className="text-center space-y-3">
                        <div className="w-20 h-20 rounded-full bg-purple-100 flex items-center justify-center mx-auto">
                          <Plus size={40} className="text-purple-400" />
                        </div>
                        <p className="text-gray-500">Click molecules from the left panel to start building</p>
                        <p className="text-sm text-gray-400">Select 2-3 molecules for optimal results</p>
                      </div>
                    ) : (
                      <div className="w-full space-y-6">
                        {/* Connected molecules visualization */}
                        <div className="relative flex items-center justify-center gap-8">
                          <AnimatePresence>
                            {selectedMolecules.map((molecule, index) => (
                              <motion.div
                                key={molecule.id}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                className="relative"
                              >
                                <div className="bg-white border-2 border-purple-300 rounded-2xl p-6 shadow-lg w-48">
                                  <button
                                    onClick={() => handleRemoveMolecule(molecule.id)}
                                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
                                  >
                                    <X size={14} />
                                  </button>

                                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mx-auto mb-3">
                                    <Atom size={32} className="text-white" />
                                  </div>
                                  <p className="text-sm text-center text-gray-900">{molecule.name}</p>
                                  <p className="text-xs text-center text-gray-500 mb-3">{molecule.id}</p>
                                  <div className="space-y-1">
                                    <div className="flex justify-between text-xs">
                                      <span className="text-gray-500">Score:</span>
                                      <span className="text-gray-900">{molecule.deRiskingScore}</span>
                                    </div>
                                    <div className="flex justify-between text-xs">
                                      <span className="text-gray-500">Binding:</span>
                                      <span className="text-gray-900">{molecule.bindingAffinity}</span>
                                    </div>
                                  </div>
                                </div>

                                {/* Connection line to next molecule */}
                                {index < selectedMolecules.length - 1 && (
                                  <motion.div
                                    initial={{ scaleX: 0 }}
                                    animate={{ scaleX: 1 }}
                                    className="absolute top-1/2 left-full w-8 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400"
                                    style={{ transformOrigin: "left" }}
                                  />
                                )}
                              </motion.div>
                            ))}
                          </AnimatePresence>
                        </div>

                        {/* Synergy indicator */}
                        {selectedMolecules.length > 1 && (
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-gradient-to-r from-purple-100 to-blue-100 border-2 border-purple-300 rounded-xl p-4"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                                <Zap size={20} className="text-white" />
                              </div>
                              <div className="flex-1">
                                <p className="text-sm text-gray-900">Molecular Synergy Detected</p>
                                <p className="text-xs text-gray-600">
                                  Combined formulation may show enhanced efficacy
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Button */}
                <div className="mt-6 flex-shrink-0">
                  <Button
                    onClick={() => onSimulate(selectedMolecules)}
                    disabled={selectedMolecules.length < 2}
                    className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Beaker size={20} className="mr-2" />
                    Simulate Drug Viability
                  </Button>
                  {selectedMolecules.length < 2 && (
                    <p className="text-xs text-center text-gray-500 mt-2">
                      Select at least 2 molecules to run simulation
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Right Panel - Real-time Analytics */}
            <div className="w-80 flex-shrink-0 h-full min-w-[320px]">
              <div className="bg-white/80 backdrop-blur-sm border-2 border-green-200 rounded-2xl p-6 h-full flex flex-col">
                <div className="mb-4 flex-shrink-0">
                  <h2 className="text-lg text-gray-900 mb-1">Real-Time Analytics</h2>
                  <p className="text-sm text-gray-600">Predicted combined metrics</p>
                </div>

                <div className="space-y-6 flex-1 overflow-y-auto">
                  {/* Combined Efficacy */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingUp size={16} className="text-blue-600" />
                        <span className="text-sm text-gray-700">Combined Efficacy</span>
                      </div>
                      <span className="text-lg text-blue-600">{metrics.efficacy}%</span>
                    </div>
                    <Progress value={metrics.efficacy} className="h-2" />
                    <p className="text-xs text-gray-500">
                      {metrics.efficacy >= 80 ? "Excellent potential" : metrics.efficacy >= 60 ? "Good potential" : "Needs optimization"}
                    </p>
                  </div>

                  {/* Cumulative Toxicity */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Activity size={16} className={toxicityInfo.color} />
                        <span className="text-sm text-gray-700">Cumulative Toxicity</span>
                      </div>
                      <span className={`text-lg ${toxicityInfo.color}`}>{toxicityInfo.level}</span>
                    </div>
                    <Progress value={metrics.toxicity} className="h-2" />
                    <p className="text-xs text-gray-500">
                      Safety index: {metrics.toxicity}/100
                    </p>
                  </div>

                  {/* Feasibility Index */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Droplet size={16} className="text-purple-600" />
                        <span className="text-sm text-gray-700">Feasibility Index</span>
                      </div>
                      <span className="text-lg text-purple-600">{metrics.feasibility}%</span>
                    </div>
                    <Progress value={metrics.feasibility} className="h-2" />
                    <p className="text-xs text-gray-500">
                      Synthesis & delivery potential
                    </p>
                  </div>

                  {/* Insights */}
                  {selectedMolecules.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-4 space-y-3"
                    >
                      <div className="flex items-center gap-2">
                        <Sparkles size={16} className="text-purple-600" />
                        <p className="text-sm text-gray-900">AI Insights</p>
                      </div>
                      <ul className="space-y-2 text-xs text-gray-700">
                        {metrics.efficacy >= 80 && (
                          <li className="flex items-start gap-2">
                            <span className="text-green-600">✓</span>
                            <span>High efficacy potential detected</span>
                          </li>
                        )}
                        {toxicityInfo.level === "Low" && (
                          <li className="flex items-start gap-2">
                            <span className="text-green-600">✓</span>
                            <span>Favorable safety profile</span>
                          </li>
                        )}
                        {selectedMolecules.length >= 2 && (
                          <li className="flex items-start gap-2">
                            <span className="text-blue-600">→</span>
                            <span>Synergistic interaction predicted</span>
                          </li>
                        )}
                        {metrics.feasibility >= 70 && (
                          <li className="flex items-start gap-2">
                            <span className="text-green-600">✓</span>
                            <span>Good synthesis feasibility</span>
                          </li>
                        )}
                      </ul>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
