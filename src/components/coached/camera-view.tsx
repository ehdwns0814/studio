"use client";
import { useState, useEffect } from 'react';
import { ChevronLeft, Square } from 'lucide-react';
import type { View } from '@/components/coached/types';

type CameraViewProps = {
  setView: (view: View) => void;
};

type RecordingState = 'idle' | 'recording' | 'stopped';

export default function CameraView({ setView }: CameraViewProps) {
  const [recordingState, setRecordingState] = useState<RecordingState>('idle');
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (recordingState === 'recording') {
      setTimer(0); // Reset timer on new recording
      interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
    return () => {
      if(interval) clearInterval(interval);
    }
  }, [recordingState]);

  const handleRecordClick = () => {
    if (recordingState === 'idle') {
      setRecordingState('recording');
    } else if (recordingState === 'recording') {
      setRecordingState('stopped');
    }
  };
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="bg-black text-white h-full flex flex-col justify-between">
      <div className="flex justify-between items-center p-4">
        <button onClick={() => setView({ name: 'selectSource' })} className="z-10 p-2 -ml-2">
            <ChevronLeft className="w-8 h-8" />
        </button>
        {recordingState === 'recording' && (
          <div className="absolute top-5 left-1/2 -translate-x-1/2 bg-black/30 rounded-lg px-3 py-1 text-base font-mono flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            {formatTime(timer)}
          </div>
        )}
      </div>

      <div className="flex-grow flex items-center justify-center p-4">
        <p className="text-center text-gray-300">측면 2~3m 거리에서 전신이 나오게 촬영하세요.</p>
      </div>

      <div className="h-40 flex items-center justify-around">
        {recordingState !== 'stopped' && <div className="w-24"></div>}
        
        {recordingState === 'idle' && (
          <button onClick={handleRecordClick} className="w-20 h-20 bg-red-500 rounded-full border-4 border-black ring-4 ring-white/50 active:scale-95 transition-transform" aria-label="Start recording"></button>
        )}
        {recordingState === 'recording' && (
          <button onClick={handleRecordClick} className="w-16 h-16 bg-red-500 rounded-xl flex items-center justify-center active:scale-95 transition-transform" aria-label="Stop recording">
             <Square className="w-6 h-6 text-white" fill="white" />
          </button>
        )}
        {recordingState === 'stopped' && (
            <div className='flex items-center justify-center w-full gap-4 px-4'>
                <button 
                    onClick={() => setRecordingState('idle')}
                    className="bg-gray-700 text-white font-semibold px-10 py-3 rounded-xl h-14 flex-1"
                >
                    다시찍기
                </button>
                <button 
                    onClick={() => setView({ name: 'loading', from: 'camera' })}
                    className="bg-blue-600 text-white font-semibold px-10 py-3 rounded-xl h-14 flex-1"
                >
                    저장
                </button>
            </div>
        )}

        {recordingState !== 'stopped' && <div className="w-24"></div>}
      </div>
    </div>
  );
}
