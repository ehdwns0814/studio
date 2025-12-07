import { ShieldCheck } from 'lucide-react';
import type { View } from '@/components/coached/types';

type HomeViewProps = {
  setView: (view: View) => void;
};

export default function HomeView({ setView }: HomeViewProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-background">
        <div className="flex-grow flex flex-col items-center justify-center gap-4">
            <ShieldCheck className="w-24 h-24 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-800">Coached</h1>
            <p className="text-gray-500">AI-powered running form analysis</p>
        </div>
        <button
            onClick={() => setView({ name: 'selectSource' })}
            className="w-full h-14 bg-blue-600 text-white rounded-xl text-lg font-semibold shadow-lg hover:bg-blue-700 active:bg-blue-800 transition-all"
        >
            부상 위험 진단 시작하기
        </button>
    </div>
  );
}
