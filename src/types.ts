export interface RNASequence {
  id: string;
  sequence: string;
  name?: string;
  description?: string;
  createdAt: Date;
}

export interface RNAStructure {
  id: string;
  sequenceId: string;
  structure: {
    atoms: Array<{
      id: number;
      element: string;
      x: number;
      y: number;
      z: number;
      residue: string;
      chain: string;
    }>;
    bonds: Array<{
      atom1: number;
      atom2: number;
      type: string;
    }>;
    imageUrl?: string; // Generated 3D structure image URL
  };
  metadata: {
    method: string;
    confidence: number;
    processingTime: number;
    timestamp: Date;
  };
}

export interface SimulationResult {
  id: string;
  sequenceId: string;
  structure: RNAStructure;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  error?: string;
}

export interface PredictionModel {
  id: string;
  name: string;
  description: string;
  version: string;
  accuracy: number;
  processingTime: number;
} 