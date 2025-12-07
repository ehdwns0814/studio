import type { View } from '@/components/coached/types';
import type { MockResult } from '@/lib/coached-data';
import { cn } from '@/lib/utils';
import NavigationBar from './navigation-bar';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Sparkles } from 'lucide-react';

type ResultViewProps = {
  setView: (view: View) => void;
  result: MockResult & { explanation?: string };
  from?: 'history' | 'camera' | 'upload';
};

const riskColorMap = {
  safe: 'bg-green-500',
  caution: 'bg-yellow-500',
  danger: 'bg-red-500',
};

export default function ResultView({ setView, result, from }: ResultViewProps) {
  const handleBack = () => {
    setView({ name: from === 'history' ? 'history' : 'home' });
  };
  
  return (
    <div className="bg-background flex flex-col h-full">
      <NavigationBar title="분석 결과" onBack={handleBack} />

      <div className="p-6 flex-grow overflow-y-auto space-y-6">
        <div className="flex flex-col items-center">
            <div className={cn("w-32 h-32 rounded-full flex items-center justify-center shadow-lg", riskColorMap[result.riskLevel])}>
                <span className="text-white text-3xl font-bold capitalize">{result.riskLevel}</span>
            </div>
            <p className="text-gray-500 mt-2">{result.date}</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
            <MetricCard title="무릎 각도" value={`${result.kneeAngle}°`} description="정상 범위: 140-150°" />
            <MetricCard title="케이던스" value={`${result.cadence} spm`} description="목표: 170-180 spm" />
            <MetricCard title="상체 기울기" value={`${result.leanAngle.toFixed(1)}°`} description="이상적: 3-5°" />
        </div>
        
        {result.explanation && (
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-t border-b-0">
              <AccordionTrigger className="text-lg font-semibold text-blue-600 hover:no-underline">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  AI 코칭 보기
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 whitespace-pre-wrap text-sm leading-relaxed pt-2">
                {result.explanation}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )}
      </div>
      
      <div className="p-4 grid grid-cols-2 gap-4 border-t bg-background sticky bottom-0">
        <button
            onClick={() => setView({ name: 'selectSource' })}
            className="h-14 bg-gray-200 text-gray-800 rounded-xl text-lg font-semibold active:bg-gray-300 transition-colors"
        >
            재촬영
        </button>
        <button
            onClick={() => setView({ name: 'home' })}
            className="h-14 bg-blue-600 text-white rounded-xl text-lg font-semibold active:bg-blue-700 transition-colors"
        >
            메인으로
        </button>
      </div>
    </div>
  );
}

function MetricCard({ title, value, description }: { title: string, value: string, description: string }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border">
        <p className="text-gray-500 text-sm">{title}</p>
        <p className="text-4xl font-bold text-gray-800 my-1">{value}</p>
        <p className="text-gray-400 text-xs">{description}</p>
    </div>
  );
}
