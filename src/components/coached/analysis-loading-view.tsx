"use client";

import { useEffect, useState } from 'react';
import type { View } from '@/components/coached/types';
import { generateNewResult, mockResults as initialMockResults } from '@/lib/coached-data';
import { useToast } from '@/hooks/use-toast';
import { explainRunningRisks } from '@/ai/flows/explain-running-risks';

type AnalysisLoadingViewProps = {
  setView: (view: View) => void;
  from?: 'camera' | 'upload';
};

export default function AnalysisLoadingView({ setView, from }: AnalysisLoadingViewProps) {
  const { toast } = useToast();
  const [newResult, setNewResult] = useState(() => generateNewResult(initialMockResults));

  useEffect(() => {
    const processResult = async () => {
      try {
        // AI call is temporarily disabled to avoid API key errors.
        // const explanation = await explainRunningRisks({
        //   kneeAngle: newResult.kneeAngle,
        //   cadence: newResult.cadence,
        //   leanAngle: newResult.leanAngle,
        //   riskLevel: newResult.riskLevel,
        // });

        const resultWithExplanation = { ...newResult, explanation: "AI 코칭 기능이 일시적으로 비활성화되었습니다." };
        
        // Add new result to mock data (in a real app, this would be a DB call)
        initialMockResults.unshift(resultWithExplanation);

        setTimeout(() => {
          setView({ name: 'result', data: resultWithExplanation, from });
        }, 1500);

      } catch (error) {
        console.error("AI explanation failed:", error);
        toast({
          variant: "destructive",
          title: "분석 실패",
          description: "AI 분석 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
        });
        setTimeout(() => {
          setView({ name: 'selectSource' });
        }, 2000);
      }
    };
    
    processResult();

  }, [setView, from, newResult, toast]);

  return (
    <div className="flex flex-col items-center justify-center h-full bg-background gap-6 p-8">
      <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
      <p className="text-lg text-gray-700 font-semibold text-center">AI가 자세를 분석 중입니다...</p>
    </div>
  );
}
