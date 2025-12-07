import { Camera, Upload } from 'lucide-react';
import type { View } from '@/components/coached/types';
import NavigationBar from './navigation-bar';

type VideoSourceSelectionViewProps = {
  setView: (view: View) => void;
};

export default function VideoSourceSelectionView({ setView }: VideoSourceSelectionViewProps) {
  return (
    <div className="flex flex-col h-full bg-background">
      <NavigationBar onBack={() => setView({ name: 'home' })} />
      <div className="flex-grow flex flex-col justify-center items-center gap-6 px-6">
        <p className="text-center text-gray-600 mb-4 text-base">
          측면 2~3m 거리에서 전신이 나오게 촬영된 영상을 준비해주세요.
        </p>
        <button
          onClick={() => setView({ name: 'camera' })}
          className="w-full h-24 bg-white rounded-xl flex items-center justify-center gap-4 text-lg font-semibold text-gray-800 border shadow-sm hover:shadow-md active:bg-gray-50 transition-all"
        >
          <Camera className="w-8 h-8 text-blue-600" />
          동영상 촬영하기
        </button>
        <button
          onClick={() => setView({ name: 'loading', from: 'upload' })}
          className="w-full h-24 bg-white rounded-xl flex items-center justify-center gap-4 text-lg font-semibold text-gray-800 border shadow-sm hover:shadow-md active:bg-gray-50 transition-all"
        >
          <Upload className="w-8 h-8 text-blue-600" />
          동영상 업로드하기
        </button>
      </div>
    </div>
  );
}
