import { useState } from 'react';

interface InterestBubbleProps {
  icon: string;
  name: string;
}

const InterestBubble = ({ icon, name }: InterestBubbleProps) => {
  return (
    <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 shadow-md transition-transform hover:scale-110">
      <span className="text-xl">{icon}</span>
      <span className="font-medium text-white">{name}</span>
    </div>
  );
};

const FloatingBubbles = () => {
  const interests = [
    { icon: "🎮", name: "Gaming" },
    { icon: "📚", name: "Reading" },
    { icon: "🎵", name: "Music" },
    { icon: "✈️", name: "Travel" },
    { icon: "🎨", name: "Art" },
    { icon: "🏃‍♂️", name: "Sports" }
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4">
      {interests.map((interest, index) => (
        <InterestBubble key={index} {...interest} />
      ))}
    </div>
  );
};

export default FloatingBubbles;