import { 
  BarChart3, 
  Brain, ScanFace, Languages,
  Cloud, 
  MessageSquare, 
  Database, 
  LineChart 
} from "lucide-react";

const skillCategories = [
  {
    title: "Data Analysis",
    icon: BarChart3,
    skills: ["Python", "SQL", "Excel", "Statistics"],
  },
  {
    title: "Data Visualization",
    icon: LineChart,
    skills: ["Power BI", "Tableau"],
  },
  {
    title: "Machine Learning",
    icon: Brain,
    skills: ["Scikit-learn", "TensorFlow", "Keras", "LSTM"],
  },
  {
    title: "NLP",
    icon: Languages,
    skills: ["Sentence Transformers", "TF-IDF", "NLTK"],
  },
  {
    title: "Computer Vision",
    icon: ScanFace,
    skills: ["OpenCV", "MediaPipe", "CNNs"],
  },
  {
    title: "Cloud Platforms",
    icon: Cloud,
    skills: ["AWS", "Azure"],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Soft Skills",
    icon: MessageSquare,
    skills: ["Communication", "Critical Thinking", "Presentation"],
  },
];


const SkillsSection = () => {
  return (
    <section id="skills" className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div
            data-reveal=""
            className="text-center mb-6"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">
              My Expertise
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">
              Skills & Technologies
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Data analysis, machine learning and AI engineering
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                data-reveal=""
                data-lift=""
                className="group p-3 md:p-4 bg-card rounded-2xl border border-border hover:border-primary/50 card-lift shimmer-border"
              >
                <div
                  className={`w-9 h-9 rounded-xl bg-gradient-to-br flex items-center justify-center mb-2 group-hover:scale-125 group-hover:rotate-6 transition-transform duration-500 shadow-sm`}
                >
                  <category.icon className="text-white" size={20} />
                </div>
                <h3 className="text-sm md:text-base font-semibold text-foreground mb-2">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-1">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-lg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
