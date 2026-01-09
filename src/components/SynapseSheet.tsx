import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  ArrowLeft, 
  Activity, 
  Droplet, 
  Sparkles, 
  Link2, 
  FlaskConical,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  FileText
} from "lucide-react";
import { ImageWithFallback } from "./ui/ImageWithFallback";
import { ScrollArea } from "./ui/scroll-area";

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
  riskAlert?: string;
  imageUrl: string;
}

interface SynapseSheetProps {
  molecule: Molecule;
  onBack: () => void;
  onLabValidation: () => void;
}

export function SynapseSheet({ molecule, onBack, onLabValidation }: SynapseSheetProps) {
  const getScoreColor = (score: number) => {
    if (score >= 8) return "from-green-500 to-emerald-600";
    if (score >= 6) return "from-yellow-500 to-orange-600";
    return "from-red-500 to-rose-600";
  };

  const getScoreTextColor = (score: number) => {
    if (score >= 8) return "text-green-600";
    if (score >= 6) return "text-yellow-600";
    return "text-red-600";
  };

  // Mock synthesis route steps
  const synthesisSteps = [
    { step: 1, name: "Starting Material", compound: "Benzene derivative", yield: "—" },
    { step: 2, name: "Functionalization", compound: "Halogenated intermediate", yield: "85%" },
    { step: 3, name: "Coupling Reaction", compound: "Biaryl compound", yield: "72%" },
    { step: 4, name: "Cyclization", compound: "Heterocyclic core", yield: "68%" },
    { step: 5, name: "Final Modification", compound: molecule.name, yield: "91%" },
  ];

  return (
    <div className="size-full bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="h-full flex">
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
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
                <div>
                  <h1 className="text-2xl text-gray-900">{molecule.name}</h1>
                  <p className="text-sm text-gray-600">Compound ID: {molecule.id}</p>
                </div>
              </div>
              
              {/* De-Risking Score Badge */}
              <div className={`bg-gradient-to-r ${getScoreColor(molecule.deRiskingScore)} rounded-2xl px-8 py-4 text-white shadow-lg`}>
                <p className="text-sm opacity-90">De-Risking Score</p>
                <p className="text-4xl">{molecule.deRiskingScore}</p>
                <p className="text-xs opacity-75">out of 10</p>
              </div>
            </div>
          </div>

          {/* Scrollable Content */}
          <ScrollArea className="flex-1">
            <div className="p-8 space-y-6">
              {/* Risk Alert */}
              {molecule.riskAlert && (
                <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 flex items-center gap-3">
                  <AlertTriangle size={24} className="text-red-600 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-red-900">Risk Alert</p>
                    <p className="text-sm text-red-700">{molecule.riskAlert}</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-6">
                {/* 3D Molecule Visualization */}
                <div className="bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl p-6">
                  <h3 className="mb-4 text-gray-900">3D Structure Visualization</h3>
                  <div className="aspect-square bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl flex items-center justify-center overflow-hidden border border-gray-200 relative">
                    <ImageWithFallback
                      src={molecule.imageUrl}
                      alt={`${molecule.name} 3D structure`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-4 right-4">
                      <Badge className="bg-blue-600 text-white">
                        Rotate to View
                      </Badge>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-center gap-2">
                    <Button variant="outline" size="sm">Front</Button>
                    <Button variant="outline" size="sm">Side</Button>
                    <Button variant="outline" size="sm">Top</Button>
                  </div>
                </div>

                {/* Key Metrics Panel */}
                <div className="bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl p-6">
                  <h3 className="mb-4 text-gray-900">Key Metrics</h3>
                  <div className="space-y-4">
                    {/* Binding Affinity */}
                    <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
                      <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <Link2 size={24} className="text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-600">Binding Affinity</p>
                        <p className="text-2xl text-gray-900">{molecule.bindingAffinity} kcal/mol</p>
                        <p className="text-xs text-gray-500 mt-1">Strong binding to target protein</p>
                      </div>
                    </div>

                    {/* Predicted Toxicity */}
                    <div className="flex items-start gap-4 p-4 bg-red-50 rounded-xl border border-red-200">
                      <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                        <Activity size={24} className="text-red-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-600">Predicted Toxicity</p>
                        <p className="text-2xl text-gray-900">LD50 {molecule.toxicity.ld50} {molecule.toxicity.unit}</p>
                        <p className="text-xs text-gray-500 mt-1">Acceptable safety profile</p>
                      </div>
                    </div>

                    {/* Bioavailability */}
                    <div className="flex items-start gap-4 p-4 bg-green-50 rounded-xl border border-green-200">
                      <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                        <Droplet size={24} className="text-green-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-600">Bioavailability</p>
                        <p className="text-2xl text-gray-900">{molecule.bioavailability}%</p>
                        <p className="text-xs text-gray-500 mt-1">Good oral absorption expected</p>
                      </div>
                    </div>

                    {/* Novelty */}
                    <div className="flex items-start gap-4 p-4 bg-purple-50 rounded-xl border border-purple-200">
                      <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                        <Sparkles size={24} className="text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-600">Novelty Score</p>
                        <p className="text-2xl text-gray-900">{molecule.novelty}%</p>
                        <p className="text-xs text-gray-500 mt-1">Highly novel structure</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Synthesis Route */}
              <div className="bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                    <FlaskConical size={20} className="text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-gray-900">Proposed Synthesis Route</h3>
                    <p className="text-sm text-gray-600">5-step synthesis with 40% overall yield</p>
                  </div>
                </div>

                <div className="relative">
                  {synthesisSteps.map((step, index) => (
                    <div key={step.step} className="flex items-center gap-4 mb-4 last:mb-0">
                      {/* Step Number */}
                      <div className="flex-shrink-0">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          index === synthesisSteps.length - 1 
                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                            : 'bg-gray-200 text-gray-700'
                        }`}>
                          {step.step}
                        </div>
                      </div>

                      {/* Step Details */}
                      <div className="flex-1 bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-gray-900">{step.name}</p>
                            <p className="text-xs text-gray-500">{step.compound}</p>
                          </div>
                          {step.yield !== "—" && (
                            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                              {step.yield} yield
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Arrow */}
                      {index < synthesisSteps.length - 1 && (
                        <div className="absolute left-5 ml-px" style={{ top: `${(index + 1) * 80 - 16}px` }}>
                          <ArrowRight size={16} className="text-gray-400" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-xs text-blue-800">
                    <strong>Feasibility:</strong> High - All reagents are commercially available. Estimated synthesis time: 2-3 weeks.
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="bg-white/80 backdrop-blur-sm border-2 border-purple-200 rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-gray-900">Ready for Next Steps</h3>
                    <p className="text-sm text-gray-600">This molecule meets all criteria for laboratory validation</p>
                  </div>
                  <Button 
                    onClick={onLabValidation}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-6 gap-2"
                  >
                    <FlaskConical size={20} />
                    Send for Lab Validation
                  </Button>
                </div>
              </div>
            </div>
          </ScrollArea>
        </div>

        {/* Researcher Notes Panel */}
        <div className="w-96 bg-white border-l-2 border-gray-200 flex flex-col">
          <div className="px-6 py-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                <FileText size={20} className="text-purple-600" />
              </div>
              <div>
                <h3 className="text-gray-900">Researcher Notes</h3>
                <p className="text-xs text-gray-500">Collaborative workspace</p>
              </div>
            </div>
          </div>

          <Tabs defaultValue="notes" className="flex-1 flex flex-col">
            <TabsList className="mx-6 mt-4">
              <TabsTrigger value="notes" className="flex-1">Notes</TabsTrigger>
              <TabsTrigger value="history" className="flex-1">History</TabsTrigger>
            </TabsList>

            <TabsContent value="notes" className="flex-1 px-6 pb-6 mt-4">
              <div className="space-y-4">
                <Textarea 
                  placeholder="Add your observations, hypotheses, or questions about this molecule..."
                  className="min-h-[200px] resize-none"
                />
                <Button className="w-full">Save Note</Button>

                {/* Existing Notes */}
                <div className="space-y-3 mt-6">
                  <p className="text-sm text-gray-600">Recent Notes</p>
                  
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 space-y-2">
                    <div className="flex items-start justify-between">
                      <p className="text-xs text-gray-600">Dr. Sarah Chen</p>
                      <p className="text-xs text-gray-400">2 hours ago</p>
                    </div>
                    <p className="text-sm text-gray-800">
                      High novelty score is promising. Recommend priority synthesis for in vitro testing.
                    </p>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 space-y-2">
                    <div className="flex items-start justify-between">
                      <p className="text-xs text-gray-600">Dr. Marcus Rodriguez</p>
                      <p className="text-xs text-gray-400">5 hours ago</p>
                    </div>
                    <p className="text-sm text-gray-800">
                      Binding affinity looks excellent. Worth investigating for selectivity against off-targets.
                    </p>
                  </div>

                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 space-y-2">
                    <div className="flex items-start justify-between">
                      <p className="text-xs text-gray-600">AI System</p>
                      <p className="text-xs text-gray-400">1 day ago</p>
                    </div>
                    <p className="text-sm text-gray-800">
                      Generated based on target protein structure analysis. Similar compounds show good activity profile.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="history" className="flex-1 px-6 pb-6 mt-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 pb-3 border-b border-gray-200">
                  <CheckCircle2 size={16} className="text-green-600" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">Molecule discovered</p>
                    <p className="text-xs text-gray-500">Today, 9:42 AM</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pb-3 border-b border-gray-200">
                  <CheckCircle2 size={16} className="text-green-600" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">De-risking analysis completed</p>
                    <p className="text-xs text-gray-500">Today, 9:43 AM</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pb-3 border-b border-gray-200">
                  <CheckCircle2 size={16} className="text-green-600" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">Synthesis route generated</p>
                    <p className="text-xs text-gray-500">Today, 9:45 AM</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pb-3">
                  <div className="w-4 h-4 rounded-full border-2 border-gray-300"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-500">Awaiting lab validation</p>
                    <p className="text-xs text-gray-400">Pending</p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
