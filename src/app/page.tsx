"use client";

import { useState } from "react";
import type { View } from "@/components/coached/types";

import HomeView from "@/components/coached/home-view";
import VideoSourceSelectionView from "@/components/coached/video-source-selection-view";
import CameraView from "@/components/coached/camera-view";
import AnalysisLoadingView from "@/components/coached/analysis-loading-view";
import ResultView from "@/components/coached/result-view";
import HistoryView from "@/components/coached/history-view";
import TabBar from "@/components/coached/tab-bar";
import { Toaster } from "@/components/ui/toaster";

export default function CoachedAppPage() {
  const [view, setView] = useState<View>({ name: 'home' });

  const renderView = () => {
    switch (view.name) {
      case 'home':
        return <HomeView setView={setView} />;
      case 'selectSource':
        return <VideoSourceSelectionView setView={setView} />;
      case 'camera':
        return <CameraView setView={setView} />;
      case 'loading':
        return <AnalysisLoadingView setView={setView} from={view.from} />;
      case 'result':
        return <ResultView setView={setView} result={view.data!} from={view.from} />;
      case 'history':
        return <HistoryView setView={setView} />;
      default:
        return <HomeView setView={setView} />;
    }
  };

  return (
    <main className="bg-gray-900 min-h-screen flex items-center justify-center p-4 font-body">
      <div className="w-[375px] h-[812px] bg-background rounded-[40px] shadow-2xl overflow-hidden relative flex flex-col">
        <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar">
          {renderView()}
        </div>
        <TabBar currentViewName={view.name} setView={setView} />
        <Toaster />
      </div>
    </main>
  );
}
