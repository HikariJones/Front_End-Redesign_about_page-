interface ExpandableSectionProps {
  title: string;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

const ExpandableSection = ({ title, isExpanded, onToggle, children }: ExpandableSectionProps) => {
  return (
    <div 
      className="group bg-white rounded-xl shadow-md overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-lg"
      onClick={onToggle}
    >
      <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 group-hover:from-blue-100 group-hover:to-blue-200 transition-all duration-300">
        <h3 className="text-xl font-semibold text-blue-700 flex items-center">
          <span>{title}</span>
          <svg 
            className={`ml-2 w-5 h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </h3>
      </div>
      <div className={`transform transition-all duration-300 origin-top ${
        isExpanded ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 h-0'
      }`}>
        <div className="p-4 bg-white">
          {children}
        </div>
      </div>
    </div>
  );
};

export default ExpandableSection;