'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Info } from 'lucide-react';
import { PredictionModel } from '@/types';

interface ModelSelectorProps {
  selectedModel: PredictionModel | null;
  onModelSelect: (model: PredictionModel) => void;
}

import { RNAPredictionService } from '@/services/rnaPrediction';

const availableModels: PredictionModel[] = [
  {
    id: 'aido-rna',
    name: 'AIDO.RNA-1.6B',
    description: 'Large language model for RNA sequence understanding and structure prediction',
    version: '1.6.0',
    accuracy: 0.92,
    processingTime: 2.5
  },
  {
    id: 'rna-ernie',
    name: 'RNA-ERNIE',
    description: 'BERT-based model specifically designed for RNA sequence modeling',
    version: '1.0.0',
    accuracy: 0.89,
    processingTime: 1.8
  },
  {
    id: 'aido-structure',
    name: 'AIDO.RNA Structure Predictor',
    description: 'Specialized model for RNA secondary structure prediction',
    version: '1.0.0',
    accuracy: 0.87,
    processingTime: 2.0
  }
];

export default function ModelSelector({ selectedModel, onModelSelect }: ModelSelectorProps) {
  const [showInfo, setShowInfo] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      {availableModels.map((model) => (
        <motion.div
          key={model.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className={`relative border rounded-lg p-4 cursor-pointer transition-all duration-200 ${
            selectedModel?.id === model.id
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
          }`}
          onClick={() => onModelSelect(model)}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <h3 className="font-medium text-gray-900">{model.name}</h3>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                  v{model.version}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-3">{model.description}</p>
              
              <div className="flex items-center space-x-4 text-xs">
                <div className="flex items-center space-x-1">
                  <span className="text-gray-500">Accuracy:</span>
                  <span className="font-medium text-green-600">
                    {(model.accuracy * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="text-gray-500">Time:</span>
                  <span className="font-medium text-blue-600">
                    {model.processingTime}s
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowInfo(showInfo === model.id ? null : model.id);
                }}
                className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <Info className="h-4 w-4" />
              </button>
              {selectedModel?.id === model.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center"
                >
                  <Check className="h-3 w-3 text-white" />
                </motion.div>
              )}
            </div>
          </div>

          {/* Info Panel */}
          {showInfo === model.id && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 pt-3 border-t border-gray-200"
            >
              <div className="bg-blue-50 rounded-lg p-3">
                <h4 className="text-sm font-medium text-blue-900 mb-2">Model Details</h4>
                <div className="space-y-2 text-xs text-blue-800">
                  <div className="flex justify-between">
                    <span>Training Data:</span>
                    <span>PDB RNA structures</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Model Type:</span>
                    <span>Transformer-based</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Input Format:</span>
                    <span>RNA sequence</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Output Format:</span>
                    <span>3D coordinates</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      ))}

      {selectedModel && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-50 border border-green-200 rounded-lg p-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-green-800">
              Selected: {selectedModel.name}
            </span>
            <span className="text-xs text-green-600">
              {(selectedModel.accuracy * 100).toFixed(1)}% accuracy
            </span>
          </div>
        </motion.div>
      )}
    </div>
  );
} 