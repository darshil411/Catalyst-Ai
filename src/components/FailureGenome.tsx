import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { ScrollArea } from "./ui/scroll-area";
import { Input } from "./ui/input";
import { 
  ArrowLeft, 
  Archive, 
  AlertTriangle, 
  Brain, 
  Activity,
  Droplet,
  Link2,
  XCircle,
  FileWarning,
  TrendingDown,
  Shield,
  Search,
  BarChart3,
  PieChart,
  Clock,
  Target,
  Zap
} from "lucide-react";
import { BarChart, Bar, PieChart as RechartsPie, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface FailedMolecule {
  id: string;
  name: string;
  failureReason: string;
  riskType: "Toxicity" | "Feasibility" | "Affinity";
  failureDate: string;
  detailedMetrics?: {
    value: string;
    threshold: string;
  };
}

interface FailureGenomeProps {
  onBack: () => void;
}

export function FailureGenome({ onBack }: FailureGenomeProps) {
  const [activeTab, setActiveTab] = useState<"all" | "toxicity" | "feasibility" | "affinity">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"table" | "analytics">("table");

  const failedMolecules: FailedMolecule[] = [
    {
      id: "B003",
      name: "Molecule B003",
      failureReason: "Low solubility",
      riskType: "Feasibility",
      failureDate: "Oct 5, 2025",
      detailedMetrics: {
        value: "0.8 mg/mL",
        threshold: "> 2.0 mg/mL required"
      }
    },
    {
      id: "B007",
      name: "Molecule B007",
      failureReason: "High toxicity",
      riskType: "Toxicity",
      failureDate: "Oct 4, 2025",
      detailedMetrics: {
        value: "LD50 85 mg/kg",
        threshold: "> 200 mg/kg required"
      }
    },
    {
      id: "B011",
      name: "Molecule B011",
      failureReason: "Poor binding affinity",
      riskType: "Affinity",
      failureDate: "Oct 3, 2025",
      detailedMetrics: {
        value: "-4.2 kcal/mol",
        threshold: "< -7.0 kcal/mol required"
      }
    },
    {
      id: "G145",
      name: "Molecule G145",
      failureReason: "Poor metabolic stability",
      riskType: "Feasibility",
      failureDate: "Oct 2, 2025",
      detailedMetrics: {
        value: "T1/2 = 12 min",
        threshold: "> 60 min required"
      }
    },
    {
      id: "H092",
      name: "Molecule H092",
      failureReason: "High plasma protein binding",
      riskType: "Feasibility",
      failureDate: "Oct 1, 2025",
      detailedMetrics: {
        value: "98% bound",
        threshold: "< 95% required"
      }
    },
    {
      id: "C156",
      name: "Molecule C156",
      failureReason: "Cardiotoxicity detected",
      riskType: "Toxicity",
      failureDate: "Sep 30, 2025",
      detailedMetrics: {
        value: "hERG IC50 1.2 μM",
        threshold: "> 10 μM required"
      }
    },
    {
      id: "D221",
      name: "Molecule D221",
      failureReason: "Hepatotoxicity risk",
      riskType: "Toxicity",
      failureDate: "Sep 29, 2025",
      detailedMetrics: {
        value: "ALT elevation 3.5x",
        threshold: "< 2x baseline"
      }
    },
    {
      id: "E334",
      name: "Molecule E334",
      failureReason: "Insufficient target selectivity",
      riskType: "Affinity",
      failureDate: "Sep 28, 2025",
      detailedMetrics: {
        value: "Selectivity 5x",
        threshold: "> 100x required"
      }
    },
    {
      id: "F445",
      name: "Molecule F445",
      failureReason: "Low oral bioavailability",
      riskType: "Feasibility",
      failureDate: "Sep 27, 2025",
      detailedMetrics: {
        value: "F = 18%",
        threshold: "> 40% required"
      }
    },
    {
      id: "A567",
      name: "Molecule A567",
      failureReason: "Weak binding to target",
      riskType: "Affinity",
      failureDate: "Sep 26, 2025",
      detailedMetrics: {
        value: "-5.1 kcal/mol",
        threshold: "< -7.0 kcal/mol required"
      }
    }
  ];

  const filteredMolecules = failedMolecules
    .filter(m => activeTab === "all" || m.riskType.toLowerCase() === activeTab)
    .filter(m => 
      searchQuery === "" || 
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.failureReason.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const getRiskIcon = (riskType: string) => {
    switch (riskType) {
      case "Toxicity":
        return <Activity size={16} className="text-red-600" />;
      case "Feasibility":
        return <Droplet size={16} className="text-yellow-600" />;
      case "Affinity":
        return <Link2 size={16} className="text-blue-600" />;
      default:
        return <AlertTriangle size={16} className="text-gray-600" />;
    }
  };

  const getRiskColor = (riskType: string) => {
    switch (riskType) {
      case "Toxicity":
        return "bg-red-100 text-red-700 border-red-300";
      case "Feasibility":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "Affinity":
        return "bg-blue-100 text-blue-700 border-blue-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const getStats = () => {
    const toxicityCount = failedMolecules.filter(m => m.riskType === "Toxicity").length;
    const feasibilityCount = failedMolecules.filter(m => m.riskType === "Feasibility").length;
    const affinityCount = failedMolecules.filter(m => m.riskType === "Affinity").length;
    
    return { toxicityCount, feasibilityCount, affinityCount, total: failedMolecules.length };
  };

  const stats = getStats();

  // Data for charts (must come after stats is defined)
  const failureTimelineData = [
    { date: "Sep 26", count: 1, toxicity: 0, feasibility: 0, affinity: 1 },
    { date: "Sep 27", count: 1, toxicity: 0, feasibility: 1, affinity: 0 },
    { date: "Sep 28", count: 1, toxicity: 0, feasibility: 0, affinity: 1 },
    { date: "Sep 29", count: 1, toxicity: 1, feasibility: 0, affinity: 0 },
    { date: "Sep 30", count: 1, toxicity: 1, feasibility: 0, affinity: 0 },
    { date: "Oct 1", count: 1, toxicity: 0, feasibility: 1, affinity: 0 },
    { date: "Oct 2", count: 1, toxicity: 0, feasibility: 1, affinity: 0 },
    { date: "Oct 3", count: 1, toxicity: 0, feasibility: 0, affinity: 1 },
    { date: "Oct 4", count: 1, toxicity: 1, feasibility: 0, affinity: 0 },
    { date: "Oct 5", count: 1, toxicity: 0, feasibility: 1, affinity: 0 },
  ];

  const pieChartData = [
    { name: "Toxicity", value: stats.toxicityCount, color: "#dc2626" },
    { name: "Feasibility", value: stats.feasibilityCount, color: "#ca8a04" },
    { name: "Affinity", value: stats.affinityCount, color: "#2563eb" }
  ];

  const failureReasonData = [
    { reason: "Low Solubility", count: 1 },
    { reason: "High Toxicity", count: 1 },
    { reason: "Poor Binding", count: 2 },
    { reason: "Metabolic Issues", count: 1 },
    { reason: "Protein Binding", count: 1 },
    { reason: "Cardiotoxicity", count: 1 },
    { reason: "Hepatotoxicity", count: 1 },
    { reason: "Selectivity Issues", count: 1 },
    { reason: "Low Bioavailability", count: 1 }
  ];

  return (
    <div className="size-full bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={onBack}
                className="gap-2"
              >
                <ArrowLeft size={16} />
                Back to Dashboard
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-600 to-orange-600 flex items-center justify-center">
                  <Archive size={24} className="text-white" />
                </div>
                <div>
                  <h1 className="text-2xl bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                    Failure Genome Vault
                  </h1>
                  <p className="text-sm text-gray-600">Learn from failures • Prevent future risks</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-700">{stats.total} Failed Candidates Archived</p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={viewMode === "table" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("table")}
                  className="gap-2"
                >
                  <FileWarning size={16} />
                  Table View
                </Button>
                <Button
                  variant={viewMode === "analytics" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("analytics")}
                  className="gap-2"
                >
                  <BarChart3 size={16} />
                  Analytics
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="px-8 py-6 border-b border-gray-200">
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white border-2 border-purple-200 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-purple-100 border border-purple-300 flex items-center justify-center">
                  <FileWarning size={20} className="text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl text-gray-900">{stats.total}</p>
                  <p className="text-xs text-gray-600">Total Failures</p>
                </div>
              </div>
            </div>

            <div className="bg-white border-2 border-red-200 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-red-100 border border-red-300 flex items-center justify-center">
                  <Activity size={20} className="text-red-600" />
                </div>
                <div>
                  <p className="text-2xl text-gray-900">{stats.toxicityCount}</p>
                  <p className="text-xs text-gray-600">Toxicity Issues</p>
                </div>
              </div>
            </div>

            <div className="bg-white border-2 border-yellow-200 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-yellow-100 border border-yellow-300 flex items-center justify-center">
                  <Droplet size={20} className="text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl text-gray-900">{stats.feasibilityCount}</p>
                  <p className="text-xs text-gray-600">Feasibility Issues</p>
                </div>
              </div>
            </div>

            <div className="bg-white border-2 border-blue-200 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-blue-100 border border-blue-300 flex items-center justify-center">
                  <Link2 size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl text-gray-900">{stats.affinityCount}</p>
                  <p className="text-xs text-gray-600">Affinity Issues</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters/Tabs */}
        <div className="px-8 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between gap-4">
            <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as typeof activeTab)}>
              <TabsList className="bg-gray-100 border border-gray-200">
                <TabsTrigger value="all">
                  All ({stats.total})
                </TabsTrigger>
                <TabsTrigger value="toxicity" className="data-[state=active]:bg-red-100">
                  <Activity size={14} className="mr-2" />
                  Toxicity ({stats.toxicityCount})
                </TabsTrigger>
                <TabsTrigger value="feasibility" className="data-[state=active]:bg-yellow-100">
                  <Droplet size={14} className="mr-2" />
                  Feasibility ({stats.feasibilityCount})
                </TabsTrigger>
                <TabsTrigger value="affinity" className="data-[state=active]:bg-blue-100">
                  <Link2 size={14} className="mr-2" />
                  Affinity ({stats.affinityCount})
                </TabsTrigger>
              </TabsList>
            </Tabs>
            
            {viewMode === "table" && (
              <div className="relative w-80">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search molecules..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            )}
          </div>
        </div>

        {/* Content - Table or Analytics */}
        <div className="flex-1 overflow-hidden px-8 py-6">
          <ScrollArea className="h-full">
            {viewMode === "table" ? (
              <div className="space-y-3">
                {/* Table Header */}
                <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-gray-100 border border-gray-200 rounded-lg text-sm text-gray-600">
                  <div className="col-span-2">Molecule ID</div>
                  <div className="col-span-3">Failure Reason</div>
                  <div className="col-span-2">Risk Type</div>
                  <div className="col-span-3">Metrics</div>
                  <div className="col-span-2">Date</div>
                </div>

                {/* Table Rows */}
                {filteredMolecules.length > 0 ? (
                  filteredMolecules.map((molecule) => (
                    <div
                      key={molecule.id}
                      className="grid grid-cols-12 gap-4 px-6 py-4 bg-white hover:bg-gray-50 border border-gray-200 rounded-lg transition-all group"
                    >
                      <div className="col-span-2 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center">
                          <XCircle size={20} className="text-red-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-900">{molecule.name}</p>
                          <p className="text-xs text-gray-500">{molecule.id}</p>
                        </div>
                      </div>

                      <div className="col-span-3 flex items-center">
                        <div className="flex items-center gap-2">
                          <AlertTriangle size={16} className="text-orange-600 flex-shrink-0" />
                          <p className="text-sm text-gray-700">{molecule.failureReason}</p>
                        </div>
                      </div>

                      <div className="col-span-2 flex items-center">
                        <Badge className={`${getRiskColor(molecule.riskType)} border flex items-center gap-1.5`}>
                          {getRiskIcon(molecule.riskType)}
                          {molecule.riskType}
                        </Badge>
                      </div>

                      <div className="col-span-3 flex items-center">
                        {molecule.detailedMetrics && (
                          <div className="space-y-1">
                            <p className="text-xs text-red-600">{molecule.detailedMetrics.value}</p>
                            <p className="text-xs text-gray-500">{molecule.detailedMetrics.threshold}</p>
                          </div>
                        )}
                      </div>

                      <div className="col-span-2 flex items-center">
                        <p className="text-sm text-gray-600">{molecule.failureDate}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-12 text-center">
                    <p className="text-gray-500">No molecules found matching your search</p>
                  </div>
                )}

                {/* Analysis Summary Section - Always visible in table view */}
                {filteredMolecules.length > 0 && (
                  <div className="mt-8 space-y-6">
                    {/* Summary Banner */}
                    <div className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-purple-100 border border-purple-300 flex items-center justify-center">
                          <TrendingDown size={20} className="text-purple-600" />
                        </div>
                        <h3 className="text-lg text-gray-900">Failure Analysis Summary</h3>
                      </div>
                      <div className="grid grid-cols-4 gap-4">
                        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-lg p-4">
                          <p className="text-xs text-gray-600 mb-1">Most Frequent Issue</p>
                          <p className="text-sm text-gray-900">Poor Binding Affinity</p>
                          <p className="text-xs text-purple-600 mt-1">30% of failures</p>
                        </div>
                        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-lg p-4">
                          <p className="text-xs text-gray-600 mb-1">Critical Risk Area</p>
                          <p className="text-sm text-gray-900">Toxicity Issues</p>
                          <p className="text-xs text-red-600 mt-1">{stats.toxicityCount} cases</p>
                        </div>
                        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-lg p-4">
                          <p className="text-xs text-gray-600 mb-1">Avg. Detection Time</p>
                          <p className="text-sm text-gray-900">4.2 days</p>
                          <p className="text-xs text-green-600 mt-1">Early detection</p>
                        </div>
                        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-lg p-4">
                          <p className="text-xs text-gray-600 mb-1">Learning Impact</p>
                          <p className="text-sm text-gray-900">87% Accuracy</p>
                          <p className="text-xs text-blue-600 mt-1">+12% improvement</p>
                        </div>
                      </div>
                    </div>

                    {/* Key Findings Grid */}
                    <div className="grid grid-cols-3 gap-6">
                      {/* Toxicity Patterns */}
                      <div className="bg-white border-2 border-red-200 rounded-xl p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 rounded-lg bg-red-100 border border-red-300 flex items-center justify-center">
                            <Activity size={20} className="text-red-600" />
                          </div>
                          <div>
                            <h4 className="text-gray-900">Toxicity Patterns</h4>
                            <p className="text-xs text-gray-600">{stats.toxicityCount} occurrences</p>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="pb-3 border-b border-gray-200">
                            <p className="text-sm text-gray-900 mb-1">Cardiotoxicity</p>
                            <p className="text-xs text-gray-600">hERG channel interaction detected</p>
                          </div>
                          <div className="pb-3 border-b border-gray-200">
                            <p className="text-sm text-gray-900 mb-1">Hepatotoxicity</p>
                            <p className="text-xs text-gray-600">Elevated liver enzyme markers</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-900 mb-1">General Toxicity</p>
                            <p className="text-xs text-gray-600">Low LD50 threshold breach</p>
                          </div>
                        </div>
                      </div>

                      {/* Feasibility Insights */}
                      <div className="bg-white border-2 border-yellow-200 rounded-xl p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 rounded-lg bg-yellow-100 border border-yellow-300 flex items-center justify-center">
                            <Droplet size={20} className="text-yellow-600" />
                          </div>
                          <div>
                            <h4 className="text-gray-900">Feasibility Issues</h4>
                            <p className="text-xs text-gray-600">{stats.feasibilityCount} occurrences</p>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="pb-3 border-b border-gray-200">
                            <p className="text-sm text-gray-900 mb-1">Solubility Problems</p>
                            <p className="text-xs text-gray-600">Below therapeutic threshold</p>
                          </div>
                          <div className="pb-3 border-b border-gray-200">
                            <p className="text-sm text-gray-900 mb-1">Metabolic Stability</p>
                            <p className="text-xs text-gray-600">Short half-life in plasma</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-900 mb-1">Bioavailability</p>
                            <p className="text-xs text-gray-600">Poor oral absorption rate</p>
                          </div>
                        </div>
                      </div>

                      {/* Affinity Analysis */}
                      <div className="bg-white border-2 border-blue-200 rounded-xl p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 rounded-lg bg-blue-100 border border-blue-300 flex items-center justify-center">
                            <Link2 size={20} className="text-blue-600" />
                          </div>
                          <div>
                            <h4 className="text-gray-900">Binding Issues</h4>
                            <p className="text-xs text-gray-600">{stats.affinityCount} occurrences</p>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="pb-3 border-b border-gray-200">
                            <p className="text-sm text-gray-900 mb-1">Weak Target Binding</p>
                            <p className="text-xs text-gray-600">Insufficient binding energy</p>
                          </div>
                          <div className="pb-3 border-b border-gray-200">
                            <p className="text-sm text-gray-900 mb-1">Poor Selectivity</p>
                            <p className="text-xs text-gray-600">Off-target interactions found</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-900 mb-1">Binding Stability</p>
                            <p className="text-xs text-gray-600">Unstable protein-ligand complex</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Recommendations Section */}
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-green-100 border border-green-300 flex items-center justify-center">
                          <Shield size={20} className="text-green-600" />
                        </div>
                        <h3 className="text-lg text-gray-900">Prevention Recommendations</h3>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-lg p-4">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                              <Target size={16} className="text-blue-600" />
                            </div>
                            <div>
                              <p className="text-sm text-gray-900 mb-1">Enhanced Screening</p>
                              <p className="text-xs text-gray-600">Implement early-stage toxicity prediction models for all new candidates</p>
                            </div>
                          </div>
                        </div>
                        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-lg p-4">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                              <Brain size={16} className="text-purple-600" />
                            </div>
                            <div>
                              <p className="text-sm text-gray-900 mb-1">AI Model Training</p>
                              <p className="text-xs text-gray-600">Continue feeding failure data to improve prediction accuracy</p>
                            </div>
                          </div>
                        </div>
                        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-lg p-4">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-lg bg-yellow-100 flex items-center justify-center flex-shrink-0">
                              <Zap size={16} className="text-yellow-600" />
                            </div>
                            <div>
                              <p className="text-sm text-gray-900 mb-1">Structural Optimization</p>
                              <p className="text-xs text-gray-600">Focus on molecular modifications that improve solubility and stability</p>
                            </div>
                          </div>
                        </div>
                        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-lg p-4">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                              <AlertTriangle size={16} className="text-red-600" />
                            </div>
                            <div>
                              <p className="text-sm text-gray-900 mb-1">Safety Thresholds</p>
                              <p className="text-xs text-gray-600">Raise minimum acceptable thresholds for critical safety parameters</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Analytics View */
              <div className="space-y-6">
                {/* Timeline Chart */}
                <div className="bg-white border-2 border-purple-200 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-purple-100 border border-purple-300 flex items-center justify-center">
                      <Clock size={20} className="text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-lg text-gray-900">Failure Timeline</h3>
                      <p className="text-sm text-gray-600">Distribution of failures over time</p>
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={failureTimelineData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="date" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'white', 
                          border: '1px solid #d1d5db',
                          borderRadius: '8px'
                        }}
                      />
                      <Legend />
                      <Line type="monotone" dataKey="toxicity" stroke="#dc2626" strokeWidth={2} name="Toxicity" />
                      <Line type="monotone" dataKey="feasibility" stroke="#ca8a04" strokeWidth={2} name="Feasibility" />
                      <Line type="monotone" dataKey="affinity" stroke="#2563eb" strokeWidth={2} name="Affinity" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  {/* Pie Chart */}
                  <div className="bg-white border-2 border-blue-200 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-blue-100 border border-blue-300 flex items-center justify-center">
                        <PieChart size={20} className="text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-lg text-gray-900">Failure Distribution</h3>
                        <p className="text-sm text-gray-600">By risk type</p>
                      </div>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                      <RechartsPie>
                        <Pie
                          data={pieChartData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={(entry) => `${entry.name}: ${entry.value}`}
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {pieChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </RechartsPie>
                    </ResponsiveContainer>
                  </div>

                  {/* Bar Chart */}
                  <div className="bg-white border-2 border-green-200 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-green-100 border border-green-300 flex items-center justify-center">
                        <BarChart3 size={20} className="text-green-600" />
                      </div>
                      <div>
                        <h3 className="text-lg text-gray-900">Top Failure Reasons</h3>
                        <p className="text-sm text-gray-600">Most common issues</p>
                      </div>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={failureReasonData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="reason" angle={-45} textAnchor="end" height={100} stroke="#6b7280" />
                        <YAxis stroke="#6b7280" />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #d1d5db',
                            borderRadius: '8px'
                          }}
                        />
                        <Bar dataKey="count" fill="#8b5cf6" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Additional Insights Cards */}
                <div className="grid grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-red-100 border border-red-300 flex items-center justify-center">
                        <Target size={20} className="text-red-600" />
                      </div>
                      <h4 className="text-gray-900">High-Risk Patterns</h4>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between py-2 border-b border-red-200">
                        <p className="text-sm text-gray-700">Cardiotoxicity</p>
                        <Badge className="bg-red-100 text-red-700">Critical</Badge>
                      </div>
                      <div className="flex items-center justify-between py-2 border-b border-red-200">
                        <p className="text-sm text-gray-700">Hepatotoxicity</p>
                        <Badge className="bg-red-100 text-red-700">Critical</Badge>
                      </div>
                      <div className="flex items-center justify-between py-2">
                        <p className="text-sm text-gray-700">High LD50</p>
                        <Badge className="bg-orange-100 text-orange-700">High</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-yellow-50 to-amber-50 border-2 border-yellow-200 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-yellow-100 border border-yellow-300 flex items-center justify-center">
                        <Zap size={20} className="text-yellow-600" />
                      </div>
                      <h4 className="text-gray-900">Quick Facts</h4>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-gray-600">Average Failure Time</p>
                        <p className="text-xl text-gray-900">4.2 days</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Most Common Issue</p>
                        <p className="text-sm text-gray-900">Poor Binding Affinity</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Success Rate</p>
                        <p className="text-xl text-gray-900">76%</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border-2 border-purple-200 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-purple-100 border border-purple-300 flex items-center justify-center">
                        <Brain size={20} className="text-purple-600" />
                      </div>
                      <h4 className="text-gray-900">AI Predictions</h4>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-gray-600">Model Accuracy</p>
                        <p className="text-xl text-gray-900">87%</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">False Positives</p>
                        <p className="text-sm text-gray-900">13% (improving)</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Training Data</p>
                        <p className="text-xl text-gray-900">10K+ samples</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}
