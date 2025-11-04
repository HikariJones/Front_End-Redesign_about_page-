interface SkillBadgeProps {
  skill: string;
}

const SkillBadge = ({ skill }: SkillBadgeProps) => {
  return (
    <div className="p-3 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg text-center transform transition-transform hover:scale-105 hover:shadow-md">
      <span className="text-blue-700 font-medium">{skill}</span>
    </div>
  );
};

export default SkillBadge;