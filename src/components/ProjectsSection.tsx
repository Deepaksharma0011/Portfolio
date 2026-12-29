import { Github, FileSearch, BarChart3, Hand, Smile, Plane, Activity, TrendingUp, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Job Market Analyzer",
    icon: BarChart3,
    description: "Which skills do US employers look for in data analysts? I cleaned and analyzed 60,000+ Google Jobs postings and built a Power BI dashboard to compare roles, salaries and remote work.",
    impact: "SQL, Python, Excel, Tableau and Power BI ranked among the most requested skills.",
    tools: ["Python", "Pandas", "Power BI", "Matplotlib"],
    color: "from-blue-600 to-cyan-600",
    repo: "https://github.com/Deepaksharma0011/Job-Market-Analyzer",
    dashboard: "https://drive.google.com/file/d/1eBMlE2RQsP7x1yE3zWzmn3Xj_D3ffN-e/view?usp=sharing",
  },
  {
    title: "RecruitLens AI",
    icon: FileSearch,
    description: "To compare resumes with a job description, I built a screening assistant that removes selected personal details, encodes the text and calculates cosine similarity.",
    impact: "Supports PDF, DOCX and TXT resumes and generates match explanations and interview questions for human review.",
    tools: ["Python", "NLP", "Sentence Transformers", "scikit-learn"],
    color: "from-indigo-600 to-violet-500",
    repo: "https://github.com/Deepaksharma0011/RECRUITLENS-AI",
  },
  {
    title: "Hand Gesture Controller",
    icon: Hand,
    description:
      "Developed a real-time hand gesture recognition system using OpenCV and MediaPipe to control system actions through intuitive hand movements, enabling touch-free human-computer interaction.",
    impact: "Enables touch-free, accessible device control",
    tools: ["Python", "OpenCV", "MediaPipe", "Computer Vision"],
    color: "from-blue-500 to-indigo-600",
    repo: "https://github.com/Deepaksharma0011/hand-gesture-controller",
  },
  {
    title: "Face Emotion Detection",
    icon: Smile,
    description:
      "Built a deep learning model using CNNs and TensorFlow to detect human emotions from facial expressions in real time, supporting use cases in customer experience and mental wellness analytics.",
    impact: "Classifies facial expressions from live video frames.",
    tools: ["Python", "TensorFlow", "Keras", "CNN", "OpenCV"],
    color: "from-indigo-500 to-purple-600",
    repo: "https://github.com/Deepaksharma0011/Face-Emotion-Detection",
  },
  {
    title: "Airline Delay Analysis",
    icon: Plane,
    description:
      "Performed end-to-end data analysis on large-scale airline datasets to uncover delay patterns, root causes, and operational inefficiencies, delivering actionable insights through interactive visualizations.",
    impact: "Compares delay patterns to identify where delays concentrate.",
    tools: ["Python", "Pandas", "Matplotlib", "Seaborn", "EDA"],
    color: "from-purple-500 to-pink-600",
    repo: "https://github.com/Deepaksharma0011/Airline-Delay-Analysis",
  },
  {
    title: "Covid-19 Analysis",
    icon: Activity,
    description:
      "Analyzed global COVID-19 datasets to track infection trends, recovery rates, and regional impact, transforming raw pandemic data into clear, actionable visual insights.",
    impact: "Turns pandemic data into clear public-health insights",
    tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "EDA"],
    color: "from-pink-500 to-rose-600",
    repo: "https://github.com/Deepaksharma0011/COVID-19-Analysis",
  },
  {
    title: "TCS Stock Price Prediction using LSTM",
    icon: TrendingUp,
    description:
      "Built a deep learning LSTM model to predict TCS stock prices using 5 years of historical data. Forecasted next 30 days of stock prices with RMSE, MAE, R\u00b2 evaluation.",
    impact: "Evaluates forecasts with RMSE, MAE and R².",
    tools: ["Python", "TensorFlow", "Keras", "LSTM", "yfinance", "Pandas", "Matplotlib"],
    color: "from-emerald-500 to-green-600",
    repo: "https://github.com/Deepaksharma0011/CODING-SAMURAI-INTERNSHIP-TASK",
  },
  {
    title: "Twitter Sentiment Analysis using NLP",
    icon: MessageSquare,
    description:
      "Performed sentiment analysis on 74,000+ real tweets. Classified tweets as Positive, Negative, or Neutral using TF-IDF vectorization and Logistic Regression.",
    impact: "Compares positive, neutral and negative sentiment across tweets.",
    tools: ["Python", "NLTK", "TextBlob", "TF-IDF", "Scikit-learn", "WordCloud", "Seaborn"],
    color: "from-sky-500 to-blue-600",
    repo: "https://github.com/Deepaksharma0011/CODING-SAMURAI-INTERNSHIP-TASK",
  },
];


const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div
            data-reveal=""
            className="text-center mb-10"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">
              My Work
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">
              Featured Projects
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Eight projects in analytics, natural language processing and computer vision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <div
                key={project.title}
                data-reveal=""
                data-lift=""
                style={{ transformPerspective: 1000 }}
                className="group flex flex-col relative bg-card rounded-2xl border border-border overflow-hidden card-lift shimmer-border focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 focus-within:ring-offset-background"
              >
                <div
                  className={`project-cover h-32 md:h-36 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}
                >
                  {project.dashboard ? (
                    <a href="/job-market.png" target="_blank" rel="noopener noreferrer" className="absolute inset-0 bg-white">
                      <img width="860" height="484" decoding="async" loading="lazy" className="w-full h-full object-contain" src="/skills-preview.webp" alt="Enlarge filtered Power BI dashboard showing 192 jobs" />
                    </a>
                  ) : <project.icon
                    className="text-white/90 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500"
                    size={48} />}
                  <div className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>

                <div className="p-5 flex flex-col flex-1">
                  {project.dashboard && <p className="text-xs text-muted-foreground mb-2">Filtered view · 192 jobs · Select image to enlarge</p>}
                  <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-3 leading-snug">
                    {project.description}
                  </p>

                  <div className="bg-primary/5 rounded-lg p-2.5 mb-3">
                    <p className="text-sm text-primary font-medium">
                      💡 {project.impact}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 bg-secondary text-secondary-foreground text-xs rounded-md font-medium"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  {index < 2 && <a className="block text-primary font-semibold mb-3 underline underline-offset-4" href={index === 0 ? "/job-market/" : "/recruitlens/"}>Read case study ↗</a>}
                  {project.dashboard && (
                    <Button asChild className="w-full mb-2">
                      <a href={project.dashboard} target="_blank" rel="noopener noreferrer">View dashboard on Google Drive ↗</a>
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-auto w-full relative z-10 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors"
                    asChild
                  >
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View on GitHub – ${project.title}`}
                      className="before:absolute before:inset-0 before:content-[''] before:z-0 before:rounded-2xl"
                    >
                      <Github size={16} className="mr-2" />
                      View on GitHub
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
