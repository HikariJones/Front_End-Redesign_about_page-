import { useState } from 'react';

interface SkillCardProps {
  icon: string;
  name: string;
  level: number;
  color: string;
}

const SkillCard = ({ icon, name, level, color }: SkillCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
        className={`group relative overflow-hidden rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-6 shadow-lg transition-all duration-300 ${
        isHovered ? 'shadow-xl bg-white/20' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br transition-opacity duration-300 ${color} opacity-0 group-hover:opacity-10`}></div>

      {/* Content */}
      <div className="relative z-10">
        <div className="mb-4 text-4xl">{icon}</div>
        <h3 className="mb-2 text-lg font-bold text-white">{name}</h3>
        
        {/* Progress bar */}
        <div className="h-2 w-full rounded-full bg-black/20">
          <div 
            className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-1000`}
            style={{ width: `${isHovered ? level : 0}%` }}
          ></div>
        </div>
        
        {/* Mood text */}
        <span className="mt-2 inline-block text-sm text-white/80">
          Tergantung Mood 😅
        </span>
      </div>
    </div>
  );
};

const SkillsGrid = () => {
  const skills = [
    { icon: "⚛️", name: "React", level: 90, color: "from-rose-400 to-rose-600" },
    { icon: "🎨", name: "UI/UX", level: 85, color: "from-orange-400 to-pink-500" },
    { icon: "📱", name: "Responsive Design", level: 95, color: "from-pink-500 to-rose-400" },
    { icon: "�", name: "Python", level: 80, color: "from-rose-500 to-orange-500" }
  ];

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      {skills.map((skill, index) => (
        <SkillCard key={index} {...skill} />
      ))}
    </div>
  );
};

export default SkillsGrid;