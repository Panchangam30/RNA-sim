import { HfInference } from '@huggingface/inference';

// Initialize Hugging Face inference
const hf = new HfInference(process.env.NEXT_PUBLIC_HUGGINGFACE_API_KEY);

export interface RNAPredictionResult {
  sequence: string;
  structure: {
    secondary: string; // Dot-bracket notation
    coordinates?: Array<{
      x: number;
      y: number;
      z: number;
      atom: string;
      residue: string;
    }>;
  };
  confidence: number;
  model: string;
  processingTime: number;
}

export class RNAPredictionService {
  private static models = {
    'aido-rna': 'multimolecule/aido.rna-1.6b-cds',
    'rna-ernie': 'multimolecule/rnaernie',
    'aido-structure': 'genbio-ai/AIDO.RNA-1.6B-bpRNA_secondary_structure_prediction'
  };

  /**
   * Predict RNA secondary structure using Hugging Face models
   */
  static async predictSecondaryStructure(
    sequence: string, 
    modelType: keyof typeof RNAPredictionService.models = 'aido-rna'
  ): Promise<RNAPredictionResult> {
    const startTime = Date.now();
    
    try {
      const modelId = this.models[modelType];
      
      // Call Hugging Face model
      const result = await hf.textGeneration({
        model: modelId,
        inputs: `RNA sequence: ${sequence}\nPredict secondary structure:`,
        parameters: {
          max_new_tokens: 100,
          temperature: 0.1,
          do_sample: false
        }
      });

      const processingTime = (Date.now() - startTime) / 1000;

      // Parse the result to extract structure
      const structure = this.parseStructureOutput(result.generated_text, sequence);
      
      return {
        sequence,
        structure,
        confidence: 0.85, // Mock confidence score
        model: modelId,
        processingTime
      };

    } catch (error) {
      console.error('RNA prediction error:', error);
      throw new Error('Failed to predict RNA structure');
    }
  }

  /**
   * Generate 3D coordinates from secondary structure
   */
  static async generate3DStructure(
    sequence: string, 
    secondaryStructure: string
  ): Promise<Array<{x: number, y: number, z: number, atom: string, residue: string}>> {
    // This would integrate with a 3D structure generation tool
    // For now, return mock 3D coordinates based on the secondary structure
    
    const coordinates = [];
    let x = 0, y = 0, z = 0;
    
    for (let i = 0; i < sequence.length; i++) {
      const base = sequence[i];
      const structure = secondaryStructure[i];
      
      // Generate helical coordinates
      if (structure === '(' || structure === ')') {
        // Helical region
        const angle = (i * Math.PI) / 10;
        x = Math.cos(angle) * 3;
        y = Math.sin(angle) * 3;
        z = i * 0.5;
      } else {
        // Loop region
        x = i * 0.8;
        y = Math.sin(i * 0.5) * 2;
        z = i * 0.3;
      }
      
      // Add backbone atoms
      coordinates.push({
        x, y, z,
        atom: 'P',
        residue: base
      });
      
      coordinates.push({
        x: x + 0.5, y: y + 0.5, z: z + 0.3,
        atom: 'O',
        residue: base
      });
    }
    
    return coordinates;
  }

  /**
   * Parse model output to extract secondary structure
   */
  private static parseStructureOutput(output: string, sequence: string): { secondary: string } {
    // Extract dot-bracket notation from model output
    const dotBracketMatch = output.match(/[.()]+/);
    const secondary = dotBracketMatch ? dotBracketMatch[0] : '.'.repeat(sequence.length);
    
    return { secondary };
  }

  /**
   * Get available models
   */
  static getAvailableModels() {
    return Object.keys(this.models).map(key => ({
      id: key,
      name: this.getModelDisplayName(key),
      description: this.getModelDescription(key),
      modelId: this.models[key as keyof typeof this.models]
    }));
  }

  private static getModelDisplayName(key: string): string {
    const names = {
      'aido-rna': 'AIDO.RNA-1.6B',
      'rna-ernie': 'RNA-ERNIE',
      'aido-structure': 'AIDO.RNA Structure Predictor'
    };
    return names[key as keyof typeof names] || key;
  }

  private static getModelDescription(key: string): string {
    const descriptions = {
      'aido-rna': 'Large language model for RNA sequence understanding and structure prediction',
      'rna-ernie': 'BERT-based model specifically designed for RNA sequence modeling',
      'aido-structure': 'Specialized model for RNA secondary structure prediction'
    };
    return descriptions[key as keyof typeof descriptions] || 'RNA structure prediction model';
  }
} 