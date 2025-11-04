import { useState, useEffect } from 'react';

interface HeroCardProps {
  name: string;
  studentId: string;
  image: string;
}

const HeroCard = ({ name, studentId, image }: HeroCardProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="relative min-h-[400px] w-full overflow-hidden rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-8 text-white shadow-xl">
      <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0)_50%)]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-8 overflow-hidden rounded-full border-4 border-white/20 shadow-lg">
            <img 
              src={image} 
              alt={name}
              className="h-48 w-48 object-cover transition-transform duration-500 hover:scale-110"
            />
          </div>
          
          <h1 className="mb-2 text-4xl font-bold tracking-tight">{name}</h1>
          <p className="mb-2 text-xl text-white/90">Computer Science Student</p>
          <p className="mb-2 text-xl text-white/90">Informatics Major</p>
          <p className="mb-6 text-xl text-white/90">Student ID: {studentId}</p>
          
          <div className="relative inline-block z-50">
            <button 
              onClick={() => setShowContact(!showContact)}
              className="relative z-50 rounded-lg bg-white/10 px-6 py-2 backdrop-blur-sm transition-all hover:bg-white/20"
            >
              Contact Me
            </button>

            {/* Contact Modal */}
            {showContact && (
              <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-72 rounded-lg bg-black/70 p-4 shadow-2xl backdrop-blur-sm text-white">
                <div className="relative space-y-3">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 w-3 h-3 bg-black/70 transform rotate-45"></div>
                  <a 
                    href="https://instagram.com/_karii.j" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block p-2 rounded-lg hover:bg-white/5 flex items-center gap-2 text-white transition-colors"
                  >
                    <span className="text-xl">📸</span>
                    <span>@_karii.j</span>
                  </a>
                  <a 
                    href="mailto:s22310644@unklab.student.ac.id"
                    className="block p-2 rounded-lg hover:bg-white/5 flex items-center gap-2 text-white transition-colors"
                  >
                    <span className="text-xl">📧</span>
                    <span className="text-sm">s22310644@unklab.student.ac.id</span>
                  </a>
                </div>
              </div>
            )}
            
            {/* Backdrop for closing the modal */}
            {showContact && (
              <div 
                className="fixed inset-0 z-40 bg-black/5"
                onClick={() => setShowContact(false)}
              ></div>
            )}
          </div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-4 top-1/4 h-16 w-32 rotate-12 rounded-full bg-white/10 blur-xl"></div>
          <div className="absolute -right-4 bottom-1/4 h-16 w-32 -rotate-12 rounded-full bg-white/10 blur-xl"></div>
        </div>
      </div>
    </div>
  );
};

export default HeroCard;