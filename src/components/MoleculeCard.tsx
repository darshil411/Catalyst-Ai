import { Activity, Droplet, Sparkles, AlertTriangle, Link2 } from "lucide-react";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./ui/ImageWithFallback";

interface MoleculeCardProps {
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
  onClick?: () => void;
}

export function MoleculeCard({
  id,
  name,
  deRiskingScore,
  bindingAffinity,
  toxicity,
  bioavailability,
  novelty,
  riskAlert,
  imageUrl,
  onClick,
}: MoleculeCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 8) return "text-green-600";
    if (score >= 6) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div 
      onClick={onClick}
      className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all hover:border-purple-300 cursor-pointer"
    >
      <div className="flex gap-6">
        {/* 3D Molecule Visual */}
        <div className="flex-shrink-0">
          <div className="w-32 h-32 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl flex items-center justify-center overflow-hidden border border-gray-200">
            <ImageWithFallback
              src={imageUrl}
              alt={`${name} structure`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Molecule Details */}
        <div className="flex-1 space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg text-gray-900">{name}</h3>
              <p className="text-sm text-gray-500">{id}</p>
            </div>
            <div className="text-right">
              <div className={`text-2xl ${getScoreColor(deRiskingScore)}`}>
                {deRiskingScore}
              </div>
              <p className="text-xs text-gray-500">De-Risk Score</p>
            </div>
          </div>

          {/* Risk Alert */}
          {riskAlert && (
            <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2 flex items-center gap-2">
              <AlertTriangle size={16} className="text-red-600 flex-shrink-0" />
              <p className="text-sm text-red-700">{riskAlert}</p>
            </div>
          )}

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Binding Affinity */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                <Link2 size={16} className="text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Binding Affinity</p>
                <p className="text-sm text-gray-900">{bindingAffinity} kcal/mol</p>
              </div>
            </div>

            {/* Toxicity */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                <Activity size={16} className="text-red-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Predicted Toxicity</p>
                <p className="text-sm text-gray-900">LD50 {toxicity.ld50} {toxicity.unit}</p>
              </div>
            </div>

            {/* Bioavailability */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                <Droplet size={16} className="text-green-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Bioavailability</p>
                <p className="text-sm text-gray-900">{bioavailability}%</p>
              </div>
            </div>

            {/* Novelty */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
                <Sparkles size={16} className="text-purple-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Novelty</p>
                <p className="text-sm text-gray-900">{novelty}%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
