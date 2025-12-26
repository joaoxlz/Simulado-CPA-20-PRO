
import React from 'react';

interface OptionButtonProps {
  text: string;
  index: number;
  isSelected: boolean;
  isCorrect: boolean;
  showFeedback: boolean;
  disabled: boolean;
  onClick: (index: number) => void;
}

export const OptionButton: React.FC<OptionButtonProps> = ({
  text,
  index,
  isSelected,
  isCorrect,
  showFeedback,
  disabled,
  onClick
}) => {
  const letters = ['A', 'B', 'C', 'D'];
  
  let bgClass = "bg-white hover:bg-slate-50 border-slate-200";
  let textClass = "text-slate-700";
  let icon = null;

  if (showFeedback) {
    if (isCorrect) {
      bgClass = "bg-green-100 border-green-500 ring-2 ring-green-500/20";
      textClass = "text-green-800 font-semibold";
      icon = (
        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
        </svg>
      );
    } else if (isSelected && !isCorrect) {
      bgClass = "bg-red-100 border-red-500";
      textClass = "text-red-800";
      icon = (
        <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      );
    }
  }

  return (
    <button
      disabled={disabled}
      onClick={() => onClick(index)}
      className={`w-full flex items-center text-left p-4 md:p-6 border-2 rounded-xl transition-all duration-200 group ${bgClass} ${disabled ? 'cursor-default' : 'cursor-pointer active:scale-[0.98]'}`}
    >
      <div className={`flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full border-2 mr-4 transition-colors ${showFeedback && isCorrect ? 'bg-green-500 border-green-500 text-white' : 'border-slate-300 text-slate-500 group-hover:border-blue-400 group-hover:text-blue-500'}`}>
        <span className="text-lg font-bold">{letters[index]}</span>
      </div>
      <span className={`flex-grow text-lg md:text-xl leading-relaxed ${textClass}`}>
        {text}
      </span>
      {icon && <div className="ml-4">{icon}</div>}
    </button>
  );
};
