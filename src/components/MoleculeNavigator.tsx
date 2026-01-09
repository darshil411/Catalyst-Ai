import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Brain, Microscope, Dna } from "lucide-react";

interface MoleculeNavigatorProps {
  onDiscoverClick: () => void;
}

export function MoleculeNavigator({ onDiscoverClick }: MoleculeNavigatorProps) {
  return (
    <div className="size-full relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Molecular/Neural Network Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="network" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="2" fill="currentColor" />
              <circle cx="50" cy="30" r="2" fill="currentColor" />
              <circle cx="80" cy="20" r="2" fill="currentColor" />
              <circle cx="30" cy="60" r="2" fill="currentColor" />
              <circle cx="70" cy="80" r="2" fill="currentColor" />
              <circle cx="20" cy="90" r="2" fill="currentColor" />
              <line x1="10" y1="10" x2="50" y2="30" stroke="currentColor" strokeWidth="0.5" />
              <line x1="50" y1="30" x2="80" y2="20" stroke="currentColor" strokeWidth="0.5" />
              <line x1="10" y1="10" x2="30" y2="60" stroke="currentColor" strokeWidth="0.5" />
              <line x1="30" y1="60" x2="70" y2="80" stroke="currentColor" strokeWidth="0.5" />
              <line x1="50" y1="30" x2="30" y2="60" stroke="currentColor" strokeWidth="0.5" />
              <line x1="80" y1="20" x2="70" y2="80" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#network)" />
        </svg>
      </div>

      {/* Decorative Icons in Corners */}
      <div className="absolute top-8 right-8 text-purple-200 opacity-20">
        <Brain size={80} />
      </div>
      <div className="absolute bottom-8 left-8 text-blue-200 opacity-20">
        <Dna size={64} />
      </div>
      <div className="absolute top-1/4 left-12 text-indigo-200 opacity-15">
        <Microscope size={48} />
      </div>

      {/* Main Content */}
      <div className="relative flex flex-col items-center justify-center min-h-full px-4 py-12">
        <div className="w-full max-w-2xl space-y-8">
          {/* Title */}
          <div className="text-center space-y-2">
            <h1 className="text-4xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Catalyst AI — Accelerating Drug Discovery, Redefining Possibility
            </h1>
          </div>

          {/* Search and Action Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-purple-100 p-8 space-y-6">
            {/* Search Box */}
            <div className="space-y-2">
              <Input
                type="text"
                placeholder="Enter disease or target protein"
                className="h-14 px-6 bg-white border-2 border-gray-200 focus:border-purple-400 rounded-xl transition-colors"
              />
            </div>

            {/* Discover Button */}
            <Button 
              onClick={onDiscoverClick}
              className="w-full h-14 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              Discover Candidates
            </Button>

            {/* Subtext */}
            <p className="text-center text-gray-600 text-sm leading-relaxed">
              Explore AI-generated molecules scored for safety, feasibility & novelty.
            </p>
          </div>

          {/* Additional Info Card */}
          <div className="flex items-center justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Brain size={16} className="text-purple-500" />
              <span>AI-Powered</span>
            </div>
            <div className="flex items-center gap-2">
              <Microscope size={16} className="text-blue-500" />
              <span>Lab-Ready</span>
            </div>
            <div className="flex items-center gap-2">
              <Dna size={16} className="text-indigo-500" />
              <span>Novel Structures</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
