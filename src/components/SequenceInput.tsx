'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, X, CheckCircle } from 'lucide-react';
import { RNASequence } from '@/types';

interface SequenceInputProps {
  onSequenceChange: (sequence: RNASequence | null) => void;
  currentSequence: RNASequence | null;
}

export default function SequenceInput({ onSequenceChange, currentSequence }: SequenceInputProps) {
  const [inputValue, setInputValue] = useState('');
  const [sequenceName, setSequenceName] = useState('');
  const [isValid, setIsValid] = useState(false);

  const validateSequence = (sequence: string): boolean => {
    const validBases = /^[ACGUacgu\s]+$/;
    return validBases.test(sequence) && sequence.trim().length > 0;
  };

  const handleInputChange = (value: string) => {
    setInputValue(value);
    setIsValid(validateSequence(value));
  };

  const handleSubmit = () => {
    if (!isValid) return;

    const newSequence: RNASequence = {
      id: Date.now().toString(),
      sequence: inputValue.trim().toUpperCase(),
      name: sequenceName || `Sequence ${Date.now()}`,
      createdAt: new Date()
    };

    onSequenceChange(newSequence);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      const sequence = content.replace(/[^ACGUacgu\s]/g, '').trim();
      handleInputChange(sequence);
      setSequenceName(file.name.replace(/\.[^/.]+$/, ''));
    };
    reader.readAsText(file);
  };

  const clearSequence = () => {
    setInputValue('');
    setSequenceName('');
    setIsValid(false);
    onSequenceChange(null);
  };

  return (
    <div className="space-y-4">
      {/* Sequence Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Sequence Name (Optional)
        </label>
        <input
          type="text"
          value={sequenceName}
          onChange={(e) => setSequenceName(e.target.value)}
          placeholder="Enter sequence name..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Sequence Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          RNA Sequence
        </label>
        <textarea
          value={inputValue}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder="Enter RNA sequence (A, C, G, U)..."
          rows={6}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
        />
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-gray-500">
            {inputValue.length} characters
          </span>
          {isValid && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center text-green-600 text-xs"
            >
              <CheckCircle className="h-3 w-3 mr-1" />
              Valid sequence
            </motion.div>
          )}
        </div>
      </div>

      {/* File Upload */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Or upload a file
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-400 transition-colors">
          <input
            type="file"
            accept=".txt,.fasta,.fa"
            onChange={handleFileUpload}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="cursor-pointer">
            <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600">
              Click to upload or drag and drop
            </p>
            <p className="text-xs text-gray-500 mt-1">
              TXT, FASTA files supported
            </p>
          </label>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <button
          onClick={handleSubmit}
          disabled={!isValid}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Set Sequence
        </button>
        {currentSequence && (
          <button
            onClick={clearSequence}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Current Sequence Display */}
      {currentSequence && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-green-50 border border-green-200 rounded-lg p-3"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-green-800">
              {currentSequence.name}
            </span>
            <span className="text-xs text-green-600">
              {currentSequence.sequence.length} bases
            </span>
          </div>
          <p className="text-xs font-mono text-green-700 break-all">
            {currentSequence.sequence}
          </p>
        </motion.div>
      )}
    </div>
  );
} 