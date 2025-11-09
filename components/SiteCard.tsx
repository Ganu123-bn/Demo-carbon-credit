
import React from 'react';
import { SparklesIcon } from './icons';

interface DataPoint {
  label: string;
  value: string;
  unit: string;
}

interface SiteCardProps {
  title: string;
  icon: React.ReactNode;
  credits: number;
  creditType: string;
  dataPoints: DataPoint[];
  onGetInsight: () => void;
  insight: string;
  isInsightLoading: boolean;
}

const SiteCard: React.FC<SiteCardProps> = ({
  title,
  icon,
  credits,
  creditType,
  dataPoints,
  onGetInsight,
  insight,
  isInsightLoading,
}) => {
  return (
    <div className="bg-card rounded-xl shadow-sm p-6 flex flex-col h-full">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-text-primary">{title}</h2>
        {icon}
      </div>
      <div className="mt-4">
        <p className="text-sm text-text-secondary">{creditType}</p>
        <p className="text-3xl font-bold text-primary">{credits.toFixed(5)}</p>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 flex-grow">
        {dataPoints.map((point) => (
          <div key={point.label}>
            <p className="text-sm text-text-secondary">{point.label}</p>
            <p className="text-lg font-semibold text-text-primary">{point.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-gray-200">
        <h3 className="text-md font-semibold text-text-primary flex items-center">
          <SparklesIcon className="w-5 h-5 mr-2 text-primary" />
          AI Insight
        </h3>
        <div className="mt-2 text-sm text-text-secondary bg-gray-50 p-3 rounded-lg min-h-[60px]">
          {isInsightLoading ? (
            <div className="flex items-center justify-center h-full">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary"></div>
            </div>
          ) : (
            insight || 'Click below to get an AI-powered tip.'
          )}
        </div>
        <button
          onClick={onGetInsight}
          disabled={isInsightLoading}
          className="mt-3 w-full bg-primary text-white font-semibold py-2 px-4 rounded-lg hover:bg-primary-dark transition-colors disabled:bg-gray-300 flex items-center justify-center"
        >
          {isInsightLoading ? 'Generating...' : 'Get New Insight'}
        </button>
      </div>
    </div>
  );
};

export default SiteCard;
