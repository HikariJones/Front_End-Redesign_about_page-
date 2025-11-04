import { useState } from 'react';

interface ProfileCardProps {
  name: string;
  studentId: string;
  major: string;
  quote: string;
  photoUrl: string;
}

const ProfileCard = ({ name, studentId, major, quote, photoUrl }: ProfileCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const toggleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="mb-8 [perspective:1000px]">
      <div 
        className={`relative w-full h-[400px] cursor-pointer duration-700 preserve-3d ${
          isFlipped ? '[transform:rotateY(180deg)]' : ''
        }`}
        onClick={toggleFlip}
      >
        {/* Front of card */}
        <div className="absolute w-full h-full backface-hidden">
          <div className="bg-white rounded-xl shadow-lg p-6 h-full flex flex-col items-center justify-center transform-gpu transition-transform hover:scale-[1.02]">
            <img
              src={photoUrl}
              alt="Profile"
              className="w-48 h-48 rounded-full object-cover mb-4 border-4 border-blue-500 hover:border-blue-600 transition-all shadow-lg hover:shadow-xl"
            />
            <h1 className="text-3xl font-bold text-blue-700 mb-2">{name}</h1>
            <p className="text-xl text-gray-600">Student ID: {studentId}</p>
            <p className="text-lg text-blue-500 mt-2 animate-pulse">Click to see more!</p>
          </div>
        </div>

        {/* Back of card */}
        <div className="absolute w-full h-full [transform:rotateY(180deg)] [backface-visibility:hidden]">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-xl shadow-lg p-6 h-full flex flex-col items-center justify-center transform-gpu transition-transform hover:scale-[1.02]">
            <h2 className="text-2xl font-bold mb-4">Major</h2>
            <p className="text-lg mb-4">{major}</p>
            <div className="text-center p-4 bg-white/10 rounded-lg backdrop-blur-sm">
              <p className="italic">{quote}</p>
            </div>
            <p className="mt-4 text-sm animate-pulse">Click to flip back</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;