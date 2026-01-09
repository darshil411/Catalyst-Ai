import { MoleculeCard } from "./MoleculeCard";
import { Button } from "./ui/button";
import { ArrowLeft, XCircle, AlertCircle, Beaker } from "lucide-react";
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

interface MoleculeDashboardProps {
  onBack: () => void;
  onMoleculeClick: (molecule: Molecule) => void;
  onFailureGenomeClick: () => void;
  onCompositionBuilderClick: () => void;
}

export function MoleculeDashboard({ onBack, onMoleculeClick, onFailureGenomeClick, onCompositionBuilderClick }: MoleculeDashboardProps) {
  const molecules = [
    {
      id: "A001",
      name: "Molecule A001",
      deRiskingScore: 8.7,
      bindingAffinity: -9.2,
      toxicity: { ld50: 350, unit: "mg/kg" },
      bioavailability: 78,
      novelty: 92,
      imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400",
    },
    {
      id: "C027",
      name: "Molecule C027",
      deRiskingScore: 7.9,
      bindingAffinity: -8.5,
      toxicity: { ld50: 420, unit: "mg/kg" },
      bioavailability: 65,
      novelty: 88,
      riskAlert: "Cardiac toxicity risk detected",
      imageUrl: "https://images.unsplash.com/photo-1582560475093-ba66accbc424?w=400",
    },
    {
      id: "D114",
      name: "Molecule D114",
      deRiskingScore: 9.1,
      bindingAffinity: -10.3,
      toxicity: { ld50: 480, unit: "mg/kg" },
      bioavailability: 82,
      novelty: 95,
      imageUrl: "https://images.unsplash.com/photo-1614935151651-0bea6508db6b?w=400",
    },
    {
      id: "E203",
      name: "Molecule E203",
      deRiskingScore: 8.3,
      bindingAffinity: -8.9,
      toxicity: { ld50: 390, unit: "mg/kg" },
      bioavailability: 71,
      novelty: 90,
      imageUrl: "https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=400",
    },
    {
      id: "F089",
      name: "Molecule F089",
      deRiskingScore: 7.5,
      bindingAffinity: -7.8,
      toxicity: { ld50: 310, unit: "mg/kg" },
      bioavailability: 68,
      novelty: 85,
      riskAlert: "Hepatotoxicity risk detected",
      imageUrl: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=400",
    },
  ];

  const failedMolecules = [
    {
      id: "B003",
      name: "Molecule B003",
      reason: "Low solubility",
    },
    {
      id: "G145",
      name: "Molecule G145",
      reason: "Poor metabolic stability",
    },
    {
      id: "H092",
      name: "Molecule H092",
      reason: "High plasma protein binding",
    },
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
                Back
              </Button>
              <div>
                <h1 className="text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Molecule Dashboard
                </h1>
                <p className="text-sm text-gray-600">5 candidates discovered • 3 filtered out</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                onClick={onCompositionBuilderClick}
                className="gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
              >
                <Beaker size={16} />
                Drug Composition Builder
              </Button>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Analysis Complete
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-hidden">
          <div className="h-full flex gap-6 p-8">
            {/* Molecule Cards Section */}
            <div className="flex-1">
              <ScrollArea className="h-full pr-4">
                <div className="space-y-4">
                  {molecules.map((molecule) => (
                    <MoleculeCard 
                      key={molecule.id} 
                      {...molecule} 
                      onClick={() => onMoleculeClick(molecule)}
                    />
                  ))}
                </div>
              </ScrollArea>
            </div>

            {/* Failure Genome Panel */}
            <div className="w-80 flex-shrink-0">
              <div 
                className="bg-white/80 backdrop-blur-sm border-2 border-red-200 rounded-2xl p-6 h-full cursor-pointer hover:border-red-300 hover:shadow-lg transition-all"
                onClick={onFailureGenomeClick}
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                    <XCircle size={20} className="text-red-600" />
                  </div>
                  <div>
                    <h2 className="text-lg text-gray-900">Failure Genome</h2>
                    <p className="text-xs text-gray-500">Click to view all failures</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {failedMolecules.map((failed) => (
                    <div
                      key={failed.id}
                      className="bg-red-50 border border-red-200 rounded-lg p-4 space-y-2"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm text-gray-900">{failed.name}</p>
                          <p className="text-xs text-gray-500">{failed.id}</p>
                        </div>
                        <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-px flex-1 bg-red-200"></div>
                      </div>
                      <p className="text-xs text-red-700">{failed.reason}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-xs text-blue-800">
                    <strong>Insight:</strong> Failed molecules share common structural features that can inform future iterations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
