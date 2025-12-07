import { ChevronLeft } from 'lucide-react';

type NavigationBarProps = {
  title?: string;
  onBack: () => void;
};

export default function NavigationBar({ title, onBack }: NavigationBarProps) {
  return (
    <div className="h-14 flex items-center justify-center relative px-4 border-b bg-background/80 backdrop-blur-sm sticky top-0 z-10">
      <div className="absolute left-2">
        <button onClick={onBack} className="p-2">
          <ChevronLeft className="w-8 h-8 text-gray-600" />
        </button>
      </div>
      <h2 className="font-semibold text-lg">{title}</h2>
    </div>
  );
}
