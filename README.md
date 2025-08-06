# RNA Structure Simulator

A modern web application for predicting 3D RNA structures from nucleotide sequences using advanced machine learning models.

## Features

- **Sequence Input**: Enter RNA sequences manually or upload files (TXT, FASTA)
- **Model Selection**: Choose from multiple prediction models with different accuracy and speed profiles
- **3D Visualization**: Interactive 3D structure viewer with rotation, zoom, and pan controls
- **Real-time Processing**: Live simulation status and progress tracking
- **Results Analysis**: Comprehensive analysis of predicted structures with quality metrics
- **Export & Share**: Download results and share simulations

## Technology Stack

- **Frontend**: React 19, TypeScript, Next.js 15
- **Styling**: Tailwind CSS 4
- **3D Graphics**: Three.js, React Three Fiber
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Package Manager**: pnpm

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd RNA-sim
```

2. Install dependencies:

```bash
pnpm install
```

3. Start the development server:

```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### 1. Input RNA Sequence

- Enter a nucleotide sequence (A, C, G, U) in the text area
- Or upload a file containing the sequence
- The app validates the sequence format in real-time

### 2. Select Prediction Model

Choose from available models:

- **AlphaFold2-RNA**: Highest accuracy (92%), slower processing
- **RoseTTAFold-RNA**: Balanced accuracy (89%) and speed
- **E2Efold-3D**: End-to-end prediction with 3D modeling
- **RNAfold-3D**: Classical approach, fastest processing

### 3. Start Simulation

Click "Start Simulation" to begin the prediction process. The app will:

- Show processing status
- Display a 3D structure viewer
- Provide detailed analysis results

### 4. Analyze Results

View comprehensive results including:

- Confidence scores
- Processing time
- Structural features
- Quality metrics
- 3D visualization

## Project Structure

```
src/
├── app/                 # Next.js app directory
│   ├── page.tsx        # Main application page
│   ├── layout.tsx      # Root layout
│   └── globals.css     # Global styles
├── components/         # React components
│   ├── SequenceInput.tsx      # RNA sequence input
│   ├── ModelSelector.tsx      # Model selection
│   ├── StructureViewer.tsx    # 3D visualization
│   └── ResultsPanel.tsx       # Results display
└── types.ts           # TypeScript type definitions
```

## Available Scripts

- `pnpm dev` - Start development server with Turbopack
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## Backend Integration

This is currently a frontend-only application with mock data. To integrate with a real backend:

1. Replace mock simulation logic in `src/app/page.tsx`
2. Implement API calls to your prediction service
3. Update the `SimulationResult` interface to match your API response
4. Add error handling for failed predictions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Built with Next.js and React
- 3D visualization powered by Three.js
- UI components styled with Tailwind CSS
- Icons from Lucide React
