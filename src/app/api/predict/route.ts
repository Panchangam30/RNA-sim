import { NextRequest, NextResponse } from 'next/server';
import { RNAPredictionService } from '@/services/rnaPrediction';

export async function POST(request: NextRequest) {
  try {
    const { sequence, modelType } = await request.json();
    
    console.log('API Request:', { sequence, modelType });

    if (!sequence) {
      return NextResponse.json(
        { error: 'RNA sequence is required' },
        { status: 400 }
      );
    }

    // Validate sequence format (only A, C, G, U)
    const validSequence = /^[ACGUacgu\s]+$/.test(sequence);
    if (!validSequence) {
      return NextResponse.json(
        { error: 'Invalid RNA sequence. Only A, C, G, U are allowed.' },
        { status: 400 }
      );
    }

    // Clean the sequence
    const cleanSequence = sequence.toUpperCase().replace(/\s/g, '');

    // Predict secondary structure and generate image
    console.log('Calling RNAPredictionService with:', { cleanSequence, modelType: modelType || 'stable-diffusion' });
    
    const prediction = await RNAPredictionService.predictSecondaryStructure(
      cleanSequence,
      modelType || 'stable-diffusion'
    );
    
    console.log('Prediction result:', prediction);

    return NextResponse.json({
      success: true,
      result: prediction
    });

  } catch (error) {
    console.error('RNA prediction error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to predict RNA structure',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
} 