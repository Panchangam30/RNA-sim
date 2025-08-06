'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Dna, ArrowRight, Upload, FileText, Settings } from 'lucide-react';
import SequenceInput from '@/components/SequenceInput';
import ModelSelector from '@/components/ModelSelector';
import { RNASequence, PredictionModel } from '@/types';

export default function InputPage() {
  const router = useRouter();
  const [currentSequence, setCurrentSequence] = useState<RNASequence | null>(null);
  const [selectedModel, setSelectedModel] = useState<PredictionModel | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleStartSimulation = async () => {
    setIsProcessing(true);
    
    // Create mock data for testing
    const mockSequence = {
      id: '1',
      sequence: 'AUGCCGUAUCG',
      name: 'Test Sequence',
      createdAt: new Date()
    };
    
    const mockModel = {
      id: 'stable-diffusion',
      name: 'Stable Diffusion RNA',
      description: 'Generates 3D RNA structure images using Stable Diffusion',
      version: '2.1.0',
      accuracy: 0.88,
      processingTime: 3.0
    };
    
    // Store data in sessionStorage for the output page
    sessionStorage.setItem('rnaSequence', JSON.stringify(mockSequence));
    sessionStorage.setItem('selectedModel', JSON.stringify(mockModel));
    
    // Simulate processing time
    setTimeout(() => {
      setIsProcessing(false);
      // Redirect to output page
      router.push('/output');
    }, 2000);
  };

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
              <h1 className="text-xl font-bold text-gray-900">RNA Structure Simulator</h1>
            </div>
            <div className="flex items-center space-x-4">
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
      <main className="h-[calc(100vh-4rem)] flex items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Left Side - Title, Animation, and Button */}
        <div className="w-1/3 pr-8 flex flex-col justify-center h-full">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-left"
          >
                        {/* Title Section */}
            <div className="mb-20">
              <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Predict RNA 3D Structure
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Enter your RNA sequence and select a prediction model to generate accurate 3D structures using advanced machine learning algorithms.
              </p>
            </div>
            
            
            
            {/* Button Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <button
                onClick={handleStartSimulation}
                disabled={isProcessing}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-5 px-8 rounded-xl font-semibold text-xl hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center space-x-3">
                    <div className="animate-spin rounded-full h-7 w-7 border-b-2 border-white"></div>
                    <span>Processing...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-3">
                    <span>Start Simulation</span>
                    <ArrowRight className="h-6 w-6" />
                  </div>
                )}
              </button>
              

            </motion.div>
          </motion.div>
        </div>

        {/* Right Side - Input Forms */}
        <div className="w-2/3 grid grid-cols-1 lg:grid-cols-2 gap-6 ml-12">
          {/* Sequence Input */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Upload className="h-5 w-5 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Input Sequence</h3>
            </div>
            <div className="flex-1">
              <SequenceInput
                onSequenceChange={setCurrentSequence}
                currentSequence={currentSequence}
              />
            </div>
          </motion.div>

          {/* Model Selection */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Dna className="h-5 w-5 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Select Model</h3>
            </div>
            <div className="flex-1">
              <ModelSelector
                selectedModel={selectedModel}
                onModelSelect={setSelectedModel}
              />
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
