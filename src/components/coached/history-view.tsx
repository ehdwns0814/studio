import type { View } from '@/components/coached/types';
import { mockResults, MockResult } from '@/lib/coached-data';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type HistoryViewProps = {
  setView: (view: View) => void;
};

const riskColorMap = {
  safe: 'bg-green-500',
  caution: 'bg-yellow-500',
  danger: 'bg-red-500',
};

export default function HistoryView({ setView }: HistoryViewProps) {
  return (
    <div className="bg-background min-h-full">
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b">
        <h1 className="text-3xl font-bold p-4">기록</h1>
      </div>
      <div className="p-4 space-y-3">
        {mockResults.length > 0 ? (
          mockResults.map(result => (
            <HistoryItem key={result.id} result={result} setView={setView} />
          ))
        ) : (
          <div className="text-center py-20 text-gray-500">
            <p>아직 분석 기록이 없습니다.</p>
            <p className="mt-2">첫 부상 위험 진단을 시작해보세요!</p>
          </div>
        )}
      </div>
    </div>
  );
}

function HistoryItem({ result, setView }: { result: MockResult, setView: (view: View) => void }) {
  return (
    <button 
      onClick={() => setView({ name: 'result', data: result, from: 'history' })}
      className="w-full bg-white p-4 rounded-xl shadow-sm border flex items-center justify-between text-left active:bg-gray-50 transition-colors"
    >
      <div>
        <p className="text-gray-500 text-sm">{result.date}</p>
        <div className="flex items-center gap-2 mt-1">
          <div className={cn("w-3 h-3 rounded-full", riskColorMap[result.riskLevel])}></div>
          <p className="font-semibold capitalize text-gray-800">{result.riskLevel}</p>
        </div>
      </div>
      <ChevronRight className="w-6 h-6 text-gray-400" />
    </button>
  );
}
