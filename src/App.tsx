import { useState } from "react";
import { MoleculeNavigator } from "./components/MoleculeNavigator";
import { MoleculeDashboard } from "./components/MoleculeDashboard";
import { SynapseSheet } from "./components/SynapseSheet";
import { FeedbackLoop } from "./components/FeedbackLoop";
import { FailureGenome } from "./components/FailureGenome";
import { DrugCompositionBuilder } from "./components/DrugCompositionBuilder";
import { DrugViabilityReport } from "./components/DrugViabilityReport";
import { InsightsNextSteps } from "./components/InsightsNextSteps";

export interface Molecule {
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

type ScreenType = 
  | "navigator" 
  | "dashboard" 
  | "sheet" 
  | "feedback" 
  | "failures"
  | "composition"
  | "viability"
  | "insights";

interface DrugCompositionBuilderProps {
  onBack: () => void;
  onSimulate: (molecules: Molecule[]) => void;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>("navigator");
  const [selectedMolecule, setSelectedMolecule] = useState<Molecule | null>(null);
  const [selectedMoleculesForDrug, setSelectedMoleculesForDrug] = useState<Molecule[]>([]);

  const handleMoleculeClick = (molecule: Molecule) => {
    setSelectedMolecule(molecule);
    setCurrentScreen("sheet");
  };

  const handleSimulateDrug = (molecules: any[]) => {
    setSelectedMoleculesForDrug(molecules as Molecule[]);
    setCurrentScreen("viability");
  };

  return (
    <div className="size-full">
      {currentScreen === "navigator" && (
        <MoleculeNavigator onDiscoverClick={() => setCurrentScreen("dashboard")} />
      )}
      
      {currentScreen === "dashboard" && (
        <MoleculeDashboard 
          onBack={() => setCurrentScreen("navigator")} 
          onMoleculeClick={handleMoleculeClick}
          onFailureGenomeClick={() => setCurrentScreen("failures")}
          onCompositionBuilderClick={() => setCurrentScreen("composition")}
        />
      )}
      
      {currentScreen === "sheet" && selectedMolecule && (
        <SynapseSheet 
          molecule={selectedMolecule}
          onBack={() => setCurrentScreen("dashboard")}
          onLabValidation={() => setCurrentScreen("feedback")}
        />
      )}

      {currentScreen === "feedback" && (
        <FeedbackLoop onBack={() => setCurrentScreen("sheet")} />
      )}

      {currentScreen === "failures" && (
        <FailureGenome onBack={() => setCurrentScreen("dashboard")} />
      )}

      {currentScreen === "composition" && (
        <DrugCompositionBuilder 
          onBack={() => setCurrentScreen("dashboard")}
          onSimulate={handleSimulateDrug}
        />
      )}

      {currentScreen === "viability" && selectedMoleculesForDrug.length > 0 && (
        <DrugViabilityReport 
          molecules={selectedMoleculesForDrug}
          onBack={() => setCurrentScreen("composition")}
          onViewInsights={() => setCurrentScreen("insights")}
        />
      )}

      {currentScreen === "insights" && selectedMoleculesForDrug.length > 0 && (
        <InsightsNextSteps 
          molecules={selectedMoleculesForDrug}
          onBack={() => setCurrentScreen("viability")}
          onBackToDashboard={() => setCurrentScreen("dashboard")}
        />
      )}
    </div>
  );
}
