# Keel — Landing Page & Interactive Telemetry Globe

A high-fidelity, premium interactive landing page for **Keel** — an autonomous supply chain disruption control agent.

🔗 **Live Deployment URL**: [https://keel-landing-page-omega.vercel.app/](https://keel-landing-page-omega.vercel.app/)

Inspired by modern, state-of-the-art developer dashboards and visual storytelling mechanics, this landing page features responsive light/dark modes, an interactive operations emulator, a step-by-step disruption playbook, and a real-time 3D global AIS shipping telemetry simulation.

## 🚀 Key Features

1. **Autonomous Operations Simulator**:
   - Walks through Keel's 5-step perception/action lifecycle: *Perceive*, *Rank the Risk*, *Decide & Challenge*, *Act & Allocate*, and *Escalate & Record*.
2. **Nokia vs. Ericsson Case Study (Visual Storyteller)**:
   - Interactive SVG canvas mapping the historical Albuquerque semiconductor fire case study of 2000, illustrating how Keel's adversarial validation logic prevents supply line stockouts.
3. **Disruption Playbook Explorer**:
   - Interactive dot-matrix vector graph illustrating the step-by-step resolution flow of real-world scenarios: S1 Baseline Delay, S2 Phantom Inventory, S3 Adversarial Claims, and S4 Quality Traps.
4. **3D Telemetry Globe**:
   - A fully interactive, responsive 3D WebGL globe utilizing Three.js and OrbitControls to render global port beacons, shipping lanes, active vessels, flight vectors, and severe weather indicators.
   - Includes an interactive threat simulation panel to trigger Suez Blockages, East China Sea Typhoons, and Shanghai Port Congestion alerts in real-time.
5. **Operational User Journey**:
   - Explains Keel's primary user journey roles (Planner, Approver, Supplier, Auditor, Ops Engineer) and workflow timeline.
6. **Fully Adaptive Theme Engine**:
   - Vanilla CSS styling supporting premium, harmonious dark mode and light mode palettes.

## 📦 Getting Started

### Prerequisites
- Python 3 installed on your system.

### Running Locally
1. Clone this repository to your local machine.
2. Launch a local HTTP server in the project root:
   ```bash
   python3 -m http.server 8000
   ```
3. Open your browser and navigate to:
   ```
   http://localhost:8000/
   ```

## 🛠️ Technology Stack
- **Core Structure**: HTML5 (Semantic elements)
- **Styling**: Vanilla CSS3 (Custom design tokens, radial dot grids, and smooth glassmorphism effects)
- **Engine Logic**: Vanilla JavaScript
- **3D Graphics**: Three.js & OrbitControls
