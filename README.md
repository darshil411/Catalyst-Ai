# 🧪 CATALYST AI: Molecule Navigator

**Where Molecules Think Before They're Made**

A revolutionary AI-powered drug discovery platform that transforms pharmaceutical R&D from traditional trial-and-error into **simulation-and-prediction**, dramatically accelerating the path to viable drug candidates.

---

## 🚀 Overview

CATALYST AI addresses the critical challenges in traditional drug discovery: high failure rates, long timelines, and billions in wasted R&D. Our platform acts as an **intelligent co-pilot**, de-risking molecular discovery through predictive analytics and leveraging lessons learned from historical molecular failures.

---

## ✨ Key Features

| Feature | Component | Benefit & Logic |
| :--- | :--- | :--- |
| **Intelligent Molecule Evaluation** | `MoleculeCard`, `SynapseSheet` | Instant **De-Risking Scores** and comprehensive metrics (**Binding affinity, Toxicity, Bioavailability**) prioritize the most promising candidates. |
| **Advanced Composition Builder** | `DrugCompositionBuilder` | Allows researchers to simulate **synergistic molecule combinations** and view real-time proprietary metric predictions. |
| **Failure Genome Analysis** | `FailureGenome` | Provides a centralized vault and statistical analysis of **historical failed compounds** to inform current design decisions and improve AI models. |
| **Validation Feedback Loop** | `FeedbackLoop` | Animated visualization of the **Continuous Learning Cycle**, showing how lab data feeds back into the AI model for optimization.  |
| **Viability Reporting** | `DrugViabilityReport`, `InsightsNextSteps` | Simulates preclinical trials and generates a final report, including performance charts and clear recommendations for the next phase. |

---

## 🛠 Tech Stack & Libraries

This project is built using a modern component-based JavaScript ecosystem, prioritizing performance and developer experience.

| Layer | Technology | Library/Module | Purpose in Project |
| :--- | :--- | :--- | :--- |
| **Frontend Core** | React | `react`, `react-dom` | UI Composition and State Management. |
| **Language** | TypeScript | | Provides strong typing and enhanced developer tooling. |
| **Styling** | Tailwind CSS | `class-variance-authority`, `tailwind-merge` | Utility-first styling with accessible, reusable component variations. |
| **UI Components** | Design System | Radix UI primitives, shadcn/ui patterns | Accessible, unstyled foundation for complex UI components (Dialog, Tabs, Slider, etc.). |
| **Animations** | Motion | `motion/react` (from `motion`) | Used for fluid, complex visual effects (e.g., circular flow in `FeedbackLoop`). |
| **Data Visualization** | Recharts | `recharts` | Rendering interactive charts (Line, Bar, Pie) in the analytics screens. |
| **Build Tool** | Vite | `@vitejs/plugin-react-swc` | Fast development server and production bundler. |
| **Icons** | Lucide | `lucide-react` | Vector icon library. |

---

## 📁 Project Structure
```bash

src/
├── components/
│   ├── DrugCompositionBuilder.tsx  # Interactive combination simulator
│   ├── DrugViabilityReport.tsx     # AI simulation/loading screen & final report
│   ├── FailureGenome.tsx           # Historical failure analysis (Recharts)
│   ├── FeedbackLoop.tsx            # Animated AI learning cycle
│   ├── InsightsNextSteps.tsx       # Final insights & performance charts
│   ├── MoleculeCard.tsx            # Reusable molecule preview card
│   ├── MoleculeDashboard.tsx       # Candidate list screen
│   ├── MoleculeNavigator.tsx       # Landing/Search screen
│   ├── SynapseSheet.tsx            # Detailed molecule view & metrics
│   └── ui/                         # Reusable Radix/shadcn UI components
├── App.tsx                         # Main application router and state manager
├── main.tsx                        # Entry point to React DOM
├── index.css                       # Tailwind main import
└── styles/
    └── globals.css                 # CSS variables and base styles
```

---

## 🧩 Key Components

### MoleculeNavigator
* Landing page with core search functionality.
* Entry point to the drug discovery workflow.

### MoleculeDashboard
* Grid view of all AI-generated candidates.
* **De-Risking Score** prioritization and navigation to detailed views.

### SynapseSheet
* Comprehensive profile for an individual molecule.
* Includes a **3D molecular visualization**, synthesis pathway, and metric breakdown.

### DrugCompositionBuilder
* Interactive tool for simulating synergistic drug cocktails.
* Provides real-time predictive metrics (**Efficacy, Safety, Feasibility**) for combined molecules.
* *Logic Abstraction: Uses a proprietary AI model to calculate combinatorial metrics.*

### FailureGenome
* Historical failure analysis vault.
* Data categorized by toxicity, feasibility, and affinity issues.
* Statistical insights visualized using **Recharts**.

### FeedbackLoop
* Animated visualization showcasing the continuous closed-loop learning cycle: **Generation → Validation → Model Update**.

---

## 🚀 Getting Started

### Prerequisites
* Node.js (**18+** recommended)
* npm or yarn

### Installation
```bash
# Clone the repository
git clone [repository-url]
```
# Install dependencies
```bash
npm install
```
# Running the Project
```bash
npm run dev
```
# Building for Production
```bash
npm run build
```
## Credits
This project uses:
- [shadcn/ui](https://ui.shadcn.com/) components under MIT license
- Photos from [Unsplash](https://unsplash.com) under their license


