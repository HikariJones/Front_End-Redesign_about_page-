import { useState } from 'react';

interface TimelineItemProps {
  year: string;
  title: string;
  description: string;
}

const TimelineItem = ({ year, title, description }: TimelineItemProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="relative pl-8 transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Timeline line */}
      <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-rose-400 to-orange-500">
          <div className={`absolute -left-1.5 top-0 h-4 w-4 rounded-full border-2 border-white bg-rose-500 transition-all duration-300 ${
            isHovered ? 'scale-125' : ''
          }`}></div>
        </div>

      {/* Content */}
      <div className={`rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-6 shadow-lg transition-all duration-300 text-white ${
        isHovered ? 'scale-[1.02] shadow-xl bg-white/20' : ''
      }`}>
        <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-white">
          {year}
        </span>
        <h3 className="mt-4 text-xl font-bold text-white">{title}</h3>
        <p className="mt-2 text-white/80">{description}</p>
      </div>
    </div>
  );
};

const Timeline = () => {
  const items = [
    {
      year: "2023",
      title: "Rank Valo: Bronze",
      description: ""
    },
    {
      year: "2024",
      title: "Rank Valo: Iron",
      description: ""
    },
    {
      year: "2025",
      title: "Drop Valo",
      description: ""
    }
  ];

  return (
    <div className="space-y-8 py-8">
      {items.map((item, index) => (
        <TimelineItem key={index} {...item} />
      ))}
    </div>
  );
};

export default Timeline;