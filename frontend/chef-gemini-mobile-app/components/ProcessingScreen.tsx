import React from 'react';
import { Sparkles, ScanLine } from 'lucide-react';

const ProcessingScreen: React.FC = () => {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-white p-8">
      <div className="relative">
        <div className="w-24 h-24 bg-brand-50 rounded-full flex items-center justify-center animate-pulse">
           <Sparkles className="w-10 h-10 text-brand-500 animate-spin-slow" />
        </div>
        <div className="absolute -bottom-2 -right-2 bg-white p-2 rounded-full shadow-md">
           <ScanLine className="w-6 h-6 text-gray-400" />
        </div>
      </div>
      
      <h2 className="mt-8 text-xl font-bold text-gray-800">Analyzing Fridge...</h2>
      <p className="mt-2 text-gray-500 text-center text-sm max-w-xs">
        Identifying ingredients and calculating the best recipes for you.
      </p>

      {/* Progress Bars */}
      <div className="w-full max-w-xs mt-8 space-y-3">
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-brand-500 w-2/3 animate-[shimmer_1.5s_infinite]" style={{ width: '60%' }}></div>
        </div>
        <div className="flex justify-between text-xs text-gray-400">
          <span>Vision</span>
          <span>Reasoning</span>
          <span>Shopping</span>
        </div>
      </div>
    </div>
  );
};

export default ProcessingScreen;