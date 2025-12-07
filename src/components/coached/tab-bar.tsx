import { Home, List } from 'lucide-react';
import type { View } from '@/components/coached/types';
import { cn } from '@/lib/utils';

type TabBarProps = {
  currentViewName: View['name'];
  setView: (view: View) => void;
};

export default function TabBar({ currentViewName, setView }: TabBarProps) {
  const isHomeActive = currentViewName === 'home';
  const isHistoryActive = currentViewName === 'history';

  // Hide tab bar on non-root views for a focused experience
  if (!['home', 'history'].includes(currentViewName)) {
    return null;
  }

  return (
    <div className="h-[84px] bg-neutral-100/90 backdrop-blur-sm border-t border-gray-200 flex justify-around items-start pt-2 sticky bottom-0">
      <button onClick={() => setView({ name: 'home' })} className="flex flex-col items-center gap-1 text-xs w-20">
        <Home className={cn("w-6 h-6", isHomeActive ? 'text-blue-600' : 'text-gray-500')} />
        <span className={cn(isHomeActive ? 'text-blue-600 font-semibold' : 'text-gray-500')}>Home</span>
      </button>
      <button onClick={() => setView({ name: 'history' })} className="flex flex-col items-center gap-1 text-xs w-20">
        <List className={cn("w-6 h-6", isHistoryActive ? 'text-blue-600' : 'text-gray-500')} />
        <span className={cn(isHistoryActive ? 'text-blue-600 font-semibold' : 'text-gray-500')}>History</span>
      </button>
    </div>
  );
}
