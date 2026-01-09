import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  ArrowLeft,
  FlaskConical,
  FolderOpen,
  Share2,
  Download,
  Atom,
  TrendingUp,
  CheckCircle,
  BarChart3,
  Users,
  Calendar,
  FileText,
} from "lucide-react";
import { motion } from "motion/react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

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

interface InsightsNextStepsProps {
  molecules: Molecule[];
  onBack: () => void;
  onBackToDashboard: () => void;
}

export function InsightsNextSteps({ molecules, onBack, onBackToDashboard }: InsightsNextStepsProps) {
  // Chart data showing improvement from individual to combined
  const chartData = [
    {
      stage: "Molecule 1",
      efficacy: molecules[0]?.deRiskingScore * 9 || 70,
      toxicity: 65,
    },
    {
      stage: "Molecule 2",
      efficacy: molecules[1]?.deRiskingScore * 9 || 75,
      toxicity: 70,
    },
    ...(molecules[2]
      ? [
          {
            stage: "Molecule 3",
            efficacy: molecules[2].deRiskingScore * 9 || 68,
            toxicity: 72,
          },
        ]
      : []),
    {
      stage: "Combined",
      efficacy: 87,
      toxicity: 85,
    },
  ];

  return (
    <div className="size-full bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onBack} className="gap-2">
                <ArrowLeft size={16} />
                Back to Report
              </Button>
              <div>
                <h1 className="text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Insights & Next Steps
                </h1>
                <p className="text-sm text-gray-600">Candidate summary and recommended actions</p>
              </div>
            </div>
            <Badge className="bg-green-500 text-white border-0">
              <CheckCircle size={14} className="mr-1" />
              Ready for Next Phase
            </Badge>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-6xl mx-auto p-8 space-y-6">
            {/* Candidate Summary */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-white/80 backdrop-blur-sm border-2 border-blue-200 rounded-2xl p-8"
            >
              <div className="flex gap-8">
                {/* Structure Thumbnail */}
                <div className="flex-shrink-0">
                  <div className="w-64 h-64 bg-gradient-to-br from-blue-100 to-purple-100 border-2 border-blue-300 rounded-2xl flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-1/4 left-1/4 w-16 h-16 rounded-full bg-blue-500" />
                      <div className="absolute top-1/3 right-1/3 w-12 h-12 rounded-full bg-purple-500" />
                      <div className="absolute bottom-1/3 left-1/2 w-14 h-14 rounded-full bg-indigo-500" />
                      <div className="absolute top-1/2 left-1/3 w-1 h-20 bg-gray-400 rotate-45" />
                      <div className="absolute top-1/2 right-1/3 w-1 h-20 bg-gray-400 -rotate-45" />
                    </div>
                    <div className="relative z-10 text-center">
                      <Atom size={80} className="text-blue-600 mx-auto mb-4" />
                      <p className="text-sm text-gray-700">Combined Structure</p>
                      <p className="text-xs text-gray-500">{molecules.length} Molecules</p>
                    </div>
                  </div>
                </div>

                {/* Metrics Summary */}
                <div className="flex-1 space-y-6">
                  <div>
                    <h2 className="text-2xl text-gray-900 mb-2">Drug Candidate DC-{molecules.map(m => m.id.slice(1)).join("-")}</h2>
                    <p className="text-gray-600">
                      Novel multi-molecule formulation combining {molecules.map((m, i) => (
                        <span key={m.id}>
                          {m.name}
                          {i < molecules.length - 1 ? ", " : ""}
                        </span>
                      ))}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-4">
                      <p className="text-sm text-blue-700 mb-1">Predicted Efficacy</p>
                      <p className="text-3xl text-blue-900">87%</p>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-4">
                      <p className="text-sm text-green-700 mb-1">Safety Index</p>
                      <p className="text-3xl text-green-900">85/100</p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-xl p-4">
                      <p className="text-sm text-purple-700 mb-1">Synergy Score</p>
                      <p className="text-3xl text-purple-900">0.82</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-sm text-gray-700">Key Advantages</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle size={16} className="text-green-600" />
                        <span>High binding affinity</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle size={16} className="text-green-600" />
                        <span>Good oral bioavailability</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle size={16} className="text-green-600" />
                        <span>Low toxicity risk</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle size={16} className="text-green-600" />
                        <span>Synergistic effects</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Performance Improvement Chart */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white/80 backdrop-blur-sm border-2 border-purple-200 rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 size={20} className="text-purple-600" />
                <h3 className="text-lg text-gray-900">Performance Improvement Analysis</h3>
              </div>
              <p className="text-sm text-gray-600 mb-6">
                Comparison showing enhanced metrics when molecules are combined
              </p>

              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorEfficacy" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorToxicity" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="stage" stroke="#6B7280" style={{ fontSize: "12px" }} />
                  <YAxis stroke="#6B7280" style={{ fontSize: "12px" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.95)",
                      border: "1px solid #E5E7EB",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="efficacy"
                    stroke="#3B82F6"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorEfficacy)"
                    name="Efficacy"
                  />
                  <Area
                    type="monotone"
                    dataKey="toxicity"
                    stroke="#8B5CF6"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorToxicity)"
                    name="Safety"
                  />
                </AreaChart>
              </ResponsiveContainer>

              <div className="flex items-center justify-center gap-8 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500" />
                  <span className="text-sm text-gray-600">Efficacy Score</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-purple-500" />
                  <span className="text-sm text-gray-600">Safety Score</span>
                </div>
              </div>
            </motion.div>

            {/* Next Actions */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-white/80 backdrop-blur-sm border-2 border-green-200 rounded-2xl p-6"
            >
              <h3 className="text-lg text-gray-900 mb-4">Recommended Next Actions</h3>

              <div className="grid grid-cols-3 gap-4">
                {/* Send for Preclinical Simulation */}
                <button className="bg-gradient-to-br from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 border-2 border-blue-300 rounded-xl p-6 text-left transition-all group">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <FlaskConical size={24} className="text-white" />
                  </div>
                  <h4 className="text-gray-900 mb-2">Send for Preclinical Simulation</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Run in-silico trials and ADME predictions
                  </p>
                  <div className="flex items-center gap-2 text-sm text-blue-600">
                    <Calendar size={14} />
                    <span>Est. 2-3 weeks</span>
                  </div>
                </button>

                {/* Save to Project Folder */}
                <button className="bg-gradient-to-br from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200 border-2 border-purple-300 rounded-xl p-6 text-left transition-all group">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-purple-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <FolderOpen size={24} className="text-white" />
                  </div>
                  <h4 className="text-gray-900 mb-2">Save to Project Folder</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Archive candidate for future reference
                  </p>
                  <div className="flex items-center gap-2 text-sm text-purple-600">
                    <FileText size={14} />
                    <span>Export full report</span>
                  </div>
                </button>

                {/* Share with Collaborators */}
                <button className="bg-gradient-to-br from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 border-2 border-green-300 rounded-xl p-6 text-left transition-all group">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Share2 size={24} className="text-white" />
                  </div>
                  <h4 className="text-gray-900 mb-2">Share with Collaborators</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Invite team members to review findings
                  </p>
                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <Users size={14} />
                    <span>Add reviewers</span>
                  </div>
                </button>
              </div>
            </motion.div>

            {/* Additional Options */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-2 gap-4"
            >
              <Button
                variant="outline"
                className="h-12 border-2 border-blue-300 hover:bg-blue-50"
                onClick={onBackToDashboard}
              >
                <TrendingUp size={16} className="mr-2" />
                Explore More Combinations
              </Button>
              <Button className="h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                <Download size={16} className="mr-2" />
                Download Complete Report
              </Button>
            </motion.div>

            {/* Info Banner */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-xl p-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center flex-shrink-0">
                  <TrendingUp size={20} className="text-indigo-600" />
                </div>
                <div>
                  <h4 className="text-gray-900 mb-1">Next Milestone: Preclinical Validation</h4>
                  <p className="text-sm text-gray-700">
                    This candidate is ready for the next phase. Our AI models predict a{" "}
                    <strong>75% probability</strong> of successful preclinical results based on
                    similar compounds in our database. The estimated timeline to clinical trials is{" "}
                    <strong>12-18 months</strong> if preclinical validation succeeds.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
