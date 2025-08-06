'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { SimulationResult } from '@/types';
import { Dna, Loader2, Eye, EyeOff } from 'lucide-react';
import * as THREE from 'three';

interface StructureViewerProps {
  simulationResult: SimulationResult | null;
  isProcessing: boolean;
}

// Mock RNA structure data for demonstration
const generateMockStructure = () => {
  const atoms = [];
  const bonds = [];
  
  // Generate a simple helical structure
  for (let i = 0; i < 20; i++) {
    const angle = (i * Math.PI) / 10;
    const radius = 2;
    const height = i * 0.5;
    
    // Add atoms
    atoms.push({
      id: i * 4,
      element: 'P',
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      z: height,
      residue: 'A',
      chain: 'A'
    });
    
    atoms.push({
      id: i * 4 + 1,
      element: 'O',
      x: Math.cos(angle) * radius + 0.5,
      y: Math.sin(angle) * radius + 0.5,
      z: height + 0.3,
      residue: 'A',
      chain: 'A'
    });
    
    atoms.push({
      id: i * 4 + 2,
      element: 'N',
      x: Math.cos(angle) * radius - 0.3,
      y: Math.sin(angle) * radius - 0.3,
      z: height + 0.2,
      residue: 'A',
      chain: 'A'
    });
    
    atoms.push({
      id: i * 4 + 3,
      element: 'C',
      x: Math.cos(angle) * radius + 0.2,
      y: Math.sin(angle) * radius - 0.2,
      z: height + 0.4,
      residue: 'A',
      chain: 'A'
    });
    
    // Add bonds
    if (i > 0) {
      bonds.push({
        atom1: (i - 1) * 4,
        atom2: i * 4,
        type: 'covalent'
      });
    }
  }
  
  return { atoms, bonds };
};

interface Atom {
  id: number;
  element: string;
  x: number;
  y: number;
  z: number;
  residue: string;
  chain: string;
}

interface Bond {
  atom1: number;
  atom2: number;
  type: string;
}

interface Structure {
  atoms: Atom[];
  bonds: Bond[];
}

function RNAStructure({ structure }: { structure: Structure }) {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  const getAtomColor = (element: string) => {
    switch (element) {
      case 'P': return '#ff6b6b';
      case 'O': return '#ff8e8e';
      case 'N': return '#4ecdc4';
      case 'C': return '#45b7d1';
      default: return '#95a5a6';
    }
  };

  const getAtomSize = (element: string) => {
    switch (element) {
      case 'P': return 0.3;
      case 'O': return 0.25;
      case 'N': return 0.2;
      case 'C': return 0.15;
      default: return 0.1;
    }
  };

  return (
    <group ref={meshRef}>
      {/* Render atoms */}
      {structure.atoms.map((atom: Atom) => (
        <mesh key={atom.id} position={[atom.x, atom.y, atom.z]}>
          <sphereGeometry args={[getAtomSize(atom.element), 16, 16]} />
          <meshStandardMaterial color={getAtomColor(atom.element)} />
        </mesh>
      ))}
      
      {/* Render bonds */}
      {structure.bonds.map((bond: Bond, index: number) => {
        const atom1 = structure.atoms.find((a: Atom) => a.id === bond.atom1);
        const atom2 = structure.atoms.find((a: Atom) => a.id === bond.atom2);
        
        if (!atom1 || !atom2) return null;
        
        const midPoint: [number, number, number] = [
          (atom1.x + atom2.x) / 2,
          (atom1.y + atom2.y) / 2,
          (atom1.z + atom2.z) / 2
        ];
        
        const distance = Math.sqrt(
          Math.pow(atom2.x - atom1.x, 2) +
          Math.pow(atom2.y - atom1.y, 2) +
          Math.pow(atom2.z - atom1.z, 2)
        );
        
        return (
          <mesh key={index} position={midPoint}>
            <cylinderGeometry args={[0.05, 0.05, distance, 8]} />
            <meshStandardMaterial color="#34495e" />
          </mesh>
        );
      })}
    </group>
  );
}

export default function StructureViewer({ simulationResult, isProcessing }: StructureViewerProps) {
  const [showStructure, setShowStructure] = useState(true);
  const [viewMode, setViewMode] = useState<'atoms' | 'bonds' | 'both' | 'image'>('both');

  const mockStructure: Structure = generateMockStructure();

  if (isProcessing) {
    return (
      <div className="h-full flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <Loader2 className="h-12 w-12 text-blue-500 animate-spin mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Predicting RNA Structure
          </h3>
          <p className="text-gray-600">
            Analyzing sequence and generating 3D structure...
          </p>
        </motion.div>
      </div>
    );
  }

  if (!simulationResult) {
    return (
      <div className="h-full flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <Dna className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No Structure Available
          </h3>
          <p className="text-gray-600">
            Enter an RNA sequence and select a model to start prediction
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Controls */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setShowStructure(!showStructure)}
            className="flex items-center space-x-2 px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            {showStructure ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            <span>{showStructure ? 'Hide' : 'Show'} Structure</span>
          </button>
          
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value as 'atoms' | 'bonds' | 'both' | 'image')}
            className="px-3 py-1 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="both">Atoms & Bonds</option>
            <option value="atoms">Atoms Only</option>
            <option value="bonds">Bonds Only</option>
            <option value="image">Generated Image</option>
          </select>
        </div>
        
        <div className="text-sm text-gray-600">
          Confidence: {(simulationResult.structure.metadata.confidence * 100).toFixed(1)}%
        </div>
      </div>

      {/* 3D Viewer or Generated Image */}
      <div className="flex-1 bg-gray-900 rounded-lg overflow-hidden">
        {showStructure && (
          <>
            {viewMode === 'image' && simulationResult.structure.structure.imageUrl ? (
              // Show generated image
              <div className="w-full h-full flex items-center justify-center">
                <img 
                  src={simulationResult.structure.structure.imageUrl} 
                  alt="Generated RNA Structure"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            ) : (
              // Show 3D viewer
              <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 10]} />
                <ambientLight intensity={0.4} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <pointLight position={[-10, -10, -10]} intensity={0.5} />
                
                <RNAStructure structure={mockStructure} />
                
                <OrbitControls
                  enablePan={true}
                  enableZoom={true}
                  enableRotate={true}
                  autoRotate={false}
                  autoRotateSpeed={1}
                />
              </Canvas>
            )}
          </>
        )}
      </div>

      {/* Structure Info */}
      <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="text-gray-500">Atoms</div>
          <div className="font-medium">{mockStructure.atoms.length}</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="text-gray-500">Bonds</div>
          <div className="font-medium">{mockStructure.bonds.length}</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="text-gray-500">Processing Time</div>
          <div className="font-medium">{simulationResult.structure.metadata.processingTime}s</div>
        </div>
      </div>
    </div>
  );
} 