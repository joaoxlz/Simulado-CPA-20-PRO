
import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const percentage = Math.min(100, Math.round((current / total) * 100));

  return (
    <div className="fixed top-0 left-0 w-full z-50">
      <div className="bg-white shadow-sm border-b px-4 py-2 flex justify-between items-center">
        <span className="text-sm font-semibold text-slate-600">
          Progresso: {current} de {total}
        </span>
        <span className="text-sm font-bold text-blue-600">{percentage}%</span>
      </div>
      <div className="h-1.5 w-full bg-slate-200">
        <div 
          className="h-full bg-blue-500 transition-all duration-300 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
