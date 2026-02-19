interface ProgressBarProps {
  current: number;
  max: number;
  label?: string;
}

export const ProgressBar = ({ current, max, label }: ProgressBarProps) => {
  const percentage = Math.min((current / max) * 100, 100);
  
  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-zinc-400">{label}</span>
          <span className="text-sm font-semibold text-yellow-400">
            {current} / {max} XP
          </span>
        </div>
      )}
      <div className="w-full h-4 bg-zinc-900/80 rounded-full overflow-hidden border border-zinc-700/50">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${percentage}%`,
            background: 'linear-gradient(90deg, #7c3aed 0%, #a855f7 50%, #c084fc 100%)',
            boxShadow: '0 0 12px rgba(168, 85, 247, 0.5)',
          }}
        />
      </div>
    </div>
  );
};
