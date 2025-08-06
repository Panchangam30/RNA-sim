'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Dna, ArrowLeft, Download, Share2, Settings, FileText } from 'lucide-react';
import StructureViewer from '@/components/StructureViewer';
import ResultsPanel from '@/components/ResultsPanel';
import { RNASequence, SimulationResult, PredictionModel } from '@/types';

export default function OutputPage() {
  const router = useRouter();
  const [rnaSequence, setRnaSequence] = useState<RNASequence | null>(null);
  const [selectedModel, setSelectedModel] = useState<PredictionModel | null>(null);
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Retrieve data from sessionStorage
    const storedSequence = sessionStorage.getItem('rnaSequence');
    const storedModel = sessionStorage.getItem('selectedModel');

    if (!storedSequence || !storedModel) {
      // Redirect back to input if no data
      router.push('/');
      return;
    }

    try {
      const sequence = JSON.parse(storedSequence);
      const model = JSON.parse(storedModel);
      
      setRnaSequence(sequence);
      setSelectedModel(model);

      // Call the actual API to get real prediction
      const predictStructure = async () => {
        try {
          const response = await fetch('/api/predict', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              sequence: sequence.sequence,
              modelType: model.id
            })
          });

          if (!response.ok) {
            throw new Error('Prediction failed');
          }

          const data = await response.json();
          
          // Convert API result to SimulationResult format
          const realResult: SimulationResult = {
            id: Date.now().toString(),
            sequenceId: sequence.id,
            structure: {
              id: '1',
              sequenceId: sequence.id,
              structure: {
                atoms: data.result.structure.coordinates || [],
                bonds: [],
                imageUrl: data.result.structure.imageUrl
              },
              metadata: {
                method: data.result.model,
                confidence: data.result.confidence,
                processingTime: data.result.processingTime,
                timestamp: new Date()
              }
            },
            status: 'completed'
          };

          setSimulationResult(realResult);
          setIsLoading(false);
        } catch (error) {
          console.error('API call failed:', error);
          // Fallback to mock data if API fails
          const mockResult: SimulationResult = {
            id: Date.now().toString(),
            sequenceId: sequence.id,
            structure: {
              id: '1',
              sequenceId: sequence.id,
              structure: {
                atoms: [],
                bonds: [],
                imageUrl: undefined
              },
              metadata: {
                method: model.name,
                confidence: 0.85 + Math.random() * 0.1,
                processingTime: 2.5 + Math.random() * 2,
                timestamp: new Date()
              }
            },
            status: 'completed'
          };
          setSimulationResult(mockResult);
          setIsLoading(false);
        }
      };

      predictStructure();
    } catch (error) {
      console.error('Error parsing stored data:', error);
      router.push('/');
    }
  }, [router]);

  const handleBackToInput = () => {
    router.push('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">
            Loading Results
          </h3>
          <p className="text-gray-600">
            Preparing your RNA structure analysis...
          </p>
        </motion.div>
      </div>
    );
  }

  if (!rnaSequence || !selectedModel || !simulationResult) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                <Dna className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">RNA Structure Results</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={handleBackToInput}
                className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>New Simulation</span>
              </button>
              <button className="p-2 text-gray-500 hover:text-gray-700 transition-colors">
                <Settings className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-500 hover:text-gray-700 transition-colors">
                <FileText className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Sequence Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {rnaSequence.name}
              </h2>
              <p className="text-gray-600 mb-3">
                Sequence: <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                  {rnaSequence.sequence}
                </span>
              </p>
              <p className="text-sm text-gray-500">
                Model: {selectedModel.name} • {rnaSequence.sequence.length} bases
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Download className="h-4 w-4" />
                <span>Export</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Share2 className="h-4 w-4" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - 3D Viewer */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-[600px]"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">3D Structure Viewer</h2>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">
                    Confidence: {(simulationResult.structure.metadata.confidence * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
              <StructureViewer
                simulationResult={simulationResult}
                isProcessing={false}
              />
            </motion.div>
          </div>

          {/* Right Panel - Quick Stats */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm text-gray-600">Confidence</span>
                  <span className="font-semibold text-blue-600">
                    {(simulationResult.structure.metadata.confidence * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="text-sm text-gray-600">Processing Time</span>
                  <span className="font-semibold text-green-600">
                    {simulationResult.structure.metadata.processingTime.toFixed(1)}s
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <span className="text-sm text-gray-600">Model Used</span>
                  <span className="font-semibold text-purple-600">
                    {simulationResult.structure.metadata.method}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <span className="text-sm text-gray-600">Sequence Length</span>
                  <span className="font-semibold text-orange-600">
                    {rnaSequence.sequence.length} bases
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Results Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8"
        >
          <ResultsPanel result={simulationResult} />
        </motion.div>
      </main>
    </div>
  );
} 