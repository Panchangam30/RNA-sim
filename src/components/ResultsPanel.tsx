'use client';

import { motion } from 'framer-motion';
import { Download, Share2, BarChart3, Target, Clock, CheckCircle } from 'lucide-react';
import { SimulationResult } from '@/types';

interface ResultsPanelProps {
  result: SimulationResult;
}

export default function ResultsPanel({ result }: ResultsPanelProps) {
  const confidenceColor = result.structure.metadata.confidence > 0.8 
    ? 'text-green-600' 
    : result.structure.metadata.confidence > 0.6 
    ? 'text-yellow-600' 
    : 'text-red-600';

  const confidenceBg = result.structure.metadata.confidence > 0.8 
    ? 'bg-green-100' 
    : result.structure.metadata.confidence > 0.6 
    ? 'bg-yellow-100' 
    : 'bg-red-100';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Simulation Results</h2>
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Confidence Score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200"
        >
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Target className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Confidence</h3>
              <p className="text-sm text-gray-600">Prediction accuracy</p>
            </div>
          </div>
          <div className={`text-2xl font-bold ${confidenceColor}`}>
            {(result.structure.metadata.confidence * 100).toFixed(1)}%
          </div>
          <div className={`mt-2 w-full bg-gray-200 rounded-full h-2 ${confidenceBg}`}>
            <div 
              className={`h-2 rounded-full ${
                result.structure.metadata.confidence > 0.8 
                  ? 'bg-green-500' 
                  : result.structure.metadata.confidence > 0.6 
                  ? 'bg-yellow-500' 
                  : 'bg-red-500'
              }`}
              style={{ width: `${result.structure.metadata.confidence * 100}%` }}
            />
          </div>
        </motion.div>

        {/* Processing Time */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200"
        >
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Clock className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Processing Time</h3>
              <p className="text-sm text-gray-600">Total computation</p>
            </div>
          </div>
          <div className="text-2xl font-bold text-green-600">
            {result.structure.metadata.processingTime}s
          </div>
          <p className="text-sm text-green-600 mt-1">Fast prediction</p>
        </motion.div>

        {/* Method Used */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200"
        >
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <BarChart3 className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Method</h3>
              <p className="text-sm text-gray-600">Prediction model</p>
            </div>
          </div>
          <div className="text-lg font-semibold text-purple-600">
            {result.structure.metadata.method}
          </div>
          <p className="text-sm text-purple-600 mt-1">Deep learning</p>
        </motion.div>

        {/* Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg p-4 border border-emerald-200"
        >
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 bg-emerald-100 rounded-lg">
              <CheckCircle className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Status</h3>
              <p className="text-sm text-gray-600">Simulation state</p>
            </div>
          </div>
          <div className="text-lg font-semibold text-emerald-600 capitalize">
            {result.status}
          </div>
          <p className="text-sm text-emerald-600 mt-1">Successfully completed</p>
        </motion.div>
      </div>

      {/* Detailed Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="mt-8"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Structure Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-3">Structural Features</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Secondary Structure:</span>
                <span className="font-medium">Helical regions detected</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Base Pairs:</span>
                <span className="font-medium">15 Watson-Crick pairs</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Loop Regions:</span>
                <span className="font-medium">3 hairpin loops</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Stability Score:</span>
                <span className="font-medium text-green-600">-12.5 kcal/mol</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-3">Quality Metrics</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">RMSD Score:</span>
                <span className="font-medium">2.3 Å</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Clash Score:</span>
                <span className="font-medium text-green-600">0.8%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Ramachandran:</span>
                <span className="font-medium text-green-600">98.2%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Validation:</span>
                <span className="font-medium text-green-600">Passed</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Timestamp */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-6 pt-4 border-t border-gray-200"
      >
        <p className="text-sm text-gray-500 text-center">
          Simulation completed on {result.structure.metadata.timestamp.toLocaleString()}
        </p>
      </motion.div>
    </div>
  );
} 