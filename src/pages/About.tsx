import HeroCard from '../components/HeroCard';
import Timeline from '../components/Timeline';
import SkillsGrid from '../components/SkillsGrid';
import FloatingBubbles from '../components/FloatingBubbles';
import Balatro from '../components/Balatro';

const About = () => {

  return (
    <div className="min-h-screen py-12 relative bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500">
      {/* Balatro WebGL background component */}
      <div className="absolute inset-0 z-0">
        <Balatro 
          color1="#DE443B" 
          color2="#006BB4" 
          color3="#162325" 
          spinRotation={-2}
          spinSpeed={7}
          pixelFilter={745}
          mouseInteraction={true}
        />
      </div>
      <div className="container mx-auto max-w-5xl px-4 relative z-10">
        {/* Hero Section */}
        <div className="mb-16">
          <HeroCard
            name="Hikari Jones"
            studentId="105022310142"
            image="/hikari.jpeg"
          />
        </div>

        {/* Valorant Journey */}
        <div className="mb-16">
          <h2 className="mb-8 text-center text-3xl font-bold text-white/80">Valorant Journey</h2>
          <Timeline />
        </div>

        {/* Skills Section */}
        <div className="mb-16">
          <h2 className="mb-8 text-center text-3xl font-bold text-white/80">Skills & Expertise</h2>
          <SkillsGrid />
        </div>

        {/* Interests Section */}
        <div className="mb-16">
          <h2 className="mb-8 text-center text-3xl font-bold text-white/80">Interests & Hobbies</h2>
          <FloatingBubbles />
        </div>
      </div>
    </div>
  );
};

export default About;
