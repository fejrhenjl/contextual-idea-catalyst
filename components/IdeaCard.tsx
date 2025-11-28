import React from 'react';
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar,
  Tooltip
} from 'recharts';
import { Clock, Hammer, DollarSign, Lightbulb } from 'lucide-react';
import { Idea } from '../types';

interface IdeaCardProps {
  idea: Idea;
  delayIndex: number;
}

const IdeaCard: React.FC<IdeaCardProps> = ({ idea, delayIndex }) => {
  return (
    <div 
      className="bg-gray-800/40 backdrop-blur-md border border-gray-700/50 rounded-2xl overflow-hidden flex flex-col hover:border-gray-600 transition-all duration-500 animate-fadeIn"
      style={{ animationDelay: `${delayIndex * 150}ms` }}
    >
      <div 
        className="h-2 w-full"
        style={{ backgroundColor: idea.color }}
      />
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl md:text-2xl font-bold text-white leading-tight">
            {idea.title}
          </h3>
          <div className="p-2 bg-gray-700/50 rounded-lg">
             <Lightbulb className="w-5 h-5" style={{ color: idea.color }} />
          </div>
        </div>

        <p className="text-gray-300 mb-6 text-sm md:text-base leading-relaxed">
          {idea.description}
        </p>

        {/* Logistics Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-gray-900/50 p-3 rounded-lg border border-gray-700/50">
            <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
              <Clock className="w-3 h-3" /> Time
            </div>
            <div className="font-semibold text-gray-200 text-sm">{idea.timeEstimate}</div>
          </div>
          <div className="bg-gray-900/50 p-3 rounded-lg border border-gray-700/50">
            <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
              <DollarSign className="w-3 h-3" /> Cost
            </div>
            <div className="font-semibold text-gray-200 text-sm">{idea.costEstimate}</div>
          </div>
          <div className="col-span-2 bg-gray-900/50 p-3 rounded-lg border border-gray-700/50">
            <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
              <Hammer className="w-3 h-3" /> Materials
            </div>
            <div className="flex flex-wrap gap-2 mt-1">
              {idea.materials.map((mat, i) => (
                <span key={i} className="text-xs px-2 py-1 rounded bg-gray-800 text-indigo-200 border border-indigo-500/20">
                  {mat}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Rationale & Stats */}
        <div className="mt-auto space-y-4">
          <div className="border-t border-gray-700/50 pt-4">
             <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Aesthetic Rationale</h4>
             <p className="text-sm text-gray-400 italic">"{idea.rationale}"</p>
          </div>

          <div className="h-48 w-full -ml-4">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={idea.metrics}>
                <PolarGrid stroke="#374151" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name={idea.title}
                  dataKey="A"
                  stroke={idea.color}
                  strokeWidth={2}
                  fill={idea.color}
                  fillOpacity={0.3}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#f3f4f6' }}
                  itemStyle={{ color: idea.color }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdeaCard;