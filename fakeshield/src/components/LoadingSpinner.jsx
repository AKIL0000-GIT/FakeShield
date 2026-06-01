import React from 'react';

const LoadingSpinner = ({ size = 'md', message = 'Analyzing...' }) => {
  const sizes = { sm: 48, md: 80, lg: 120 };
  const s = sizes[size] || sizes.md;

  return (
    <div className="flex flex-col items-center justify-center gap-6 py-8">
      {/* Outer rings */}
      <div className="relative" style={{ width: s, height: s }}>
        {/* Ring 1 */}
        <div
          className="absolute inset-0 rounded-full border-2 border-brand-400/20 animate-spin"
          style={{ animationDuration: '3s' }}
        />
        {/* Ring 2 */}
        <div
          className="absolute inset-2 rounded-full border-2 border-t-brand-400 border-r-brand-400 border-b-transparent border-l-transparent animate-spin"
          style={{ animationDuration: '1.5s' }}
        />
        {/* Ring 3 */}
        <div
          className="absolute inset-4 rounded-full border-2 border-t-transparent border-r-purple-400 border-b-purple-400 border-l-transparent animate-spin"
          style={{ animationDuration: '2s', animationDirection: 'reverse' }}
        />
        {/* Center pulse */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-brand-400 animate-pulse shadow-lg shadow-brand-400/50" />
        </div>
      </div>

      {/* Text */}
      <div className="text-center space-y-1">
        <p className="text-brand-400 font-semibold text-sm animate-pulse">{message}</p>
        <p className="text-gray-500 text-xs">AI model is processing your article</p>
      </div>

      {/* Animated dots */}
      <div className="flex gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-brand-400/60 animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
};

export default LoadingSpinner;
