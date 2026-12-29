import chart from "@/assets/chart.webp";
import chartLarge from "@/assets/chartlarge.webp";
import { Github, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Job Market Analyzer",
    cover: "market",
    description: "Compared salaries, skills and remote work across 60,000+ Google Jobs postings.",
    impact: "SQL, Python, Excel, Tableau and Power BI ranked among the most requested skills.",
    tools: ["Python", "Pandas", "Power BI", "Matplotlib"],
    repo: "https://github.com/Deepaksharma0011/Job-Market-Analyzer",
    dashboard: "https://drive.google.com/file/d/1eBMlE2RQsP7x1yE3zWzmn3Xj_D3ffN-e/view?usp=sharing",
  },
  {
    title: "RecruitLens AI",
    cover: "match",
    description: "Matched résumés to job descriptions using sentence embeddings and cosine similarity.",
    impact: "Supports PDF, DOCX and TXT resumes and generates match explanations and interview questions for human review.",
    tools: ["Python", "NLP", "Sentence Transformers", "scikit-learn"],
    repo: "https://github.com/Deepaksharma0011/RECRUITLENS-AI",
  },
  {
    title: "Hand Gesture Controller",
    cover: "gesture",
    description: "Mapped live hand movements to touch-free computer controls.",
    impact: "Enables touch-free, accessible device control",
    tools: ["Python", "OpenCV", "MediaPipe", "Computer Vision"],
    repo: "https://github.com/Deepaksharma0011/hand-gesture-controller",
  },
  {
    title: "Face Emotion Detection",
    cover: "face",
    description: "Trained a CNN to classify facial expressions in live video.",
    impact: "Classifies facial expressions from live video frames.",
    tools: ["Python", "TensorFlow", "Keras", "CNN", "OpenCV"],
    repo: "https://github.com/Deepaksharma0011/Face-Emotion-Detection",
  },
  {
    title: "Airline Delay Analysis",
    cover: "air",
    description: "Explored flight data to find where delays cluster and what causes them.",
    impact: "Compares delay patterns to identify where delays concentrate.",
    tools: ["Python", "Pandas", "Matplotlib", "Seaborn", "EDA"],
    repo: "https://github.com/Deepaksharma0011/Airline-Delay-Analysis",
  },
  {
    title: "Covid-19 Analysis",
    cover: "health",
    description: "Tracked infections and recoveries across regions using global COVID-19 data.",
    impact: "Turns pandemic data into clear public-health insights",
    tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "EDA"],
    repo: "https://github.com/Deepaksharma0011/COVID-19-Analysis",
  },
  {
    title: "TCS Stock Price Prediction using LSTM",
    cover: "stocks",
    description: "Used five years of TCS prices to forecast the next 30 days with an LSTM.",
    impact: "Evaluates forecasts with RMSE, MAE and R².",
    tools: ["Python", "TensorFlow", "Keras", "LSTM", "yfinance", "Pandas", "Matplotlib"],
    repo: "https://github.com/Deepaksharma0011/CODING-SAMURAI-INTERNSHIP-TASK",
  },
  {
    title: "Twitter Sentiment Analysis using NLP",
    cover: "sentiment",
    description: "Classified 74,000+ tweets as positive, neutral or negative using logistic regression.",
    impact: "Compares positive, neutral and negative sentiment across tweets.",
    tools: ["Python", "NLTK", "TextBlob", "TF-IDF", "Scikit-learn", "WordCloud", "Seaborn"],
    repo: "https://github.com/Deepaksharma0011/CODING-SAMURAI-INTERNSHIP-TASK",
  },
];


const ProjectsSection = () => {
  return (
    <section id="projects" className="py-12 md:py-20 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div
            data-reveal=""
            className="text-center mb-6"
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((project, index) => (
              <div
                key={project.title}
                data-reveal=""
                data-lift=""
                style={{ transformPerspective: 1000 }}
                className="group flex flex-col relative bg-card rounded-2xl border border-border overflow-hidden card-lift shimmer-border focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 focus-within:ring-offset-background"
              >
                <div
                  className={`project-cover h-24 md:h-32 flex items-center justify-center relative overflow-hidden`}
                >
                  {project.dashboard ? (
                    <a href="/job-market.png" target="_blank" rel="noopener noreferrer" className="absolute inset-0 bg-white">
                      <img width="860" height="484" decoding="async" loading="lazy" className="w-full h-full object-contain" src={chartLarge} fetchPriority="low" srcSet={`${chart} 516w, ${chartLarge} 860w`} sizes="(max-width: 767px) 171px, 228px" alt="Enlarge filtered Power BI dashboard showing 192 jobs" />
                    </a>
                  ) : <img src={`/projects/${project.cover}.svg`} width="600" height="180"
                    loading="lazy" decoding="async" alt=""
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  }
                  <div className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>

                <div className="p-4 flex flex-col flex-1">
                  {project.dashboard && <p className="text-xs text-muted-foreground mb-2">192 jobs in filtered view · Tap to enlarge</p>}
                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-snug">
                    {project.description}
                  </p>

                  <details className="project-details">
                    <summary>Project details</summary>
                    <p className="text-sm text-muted-foreground mb-2">{project.impact}</p>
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

                  </details>
                  <div className="project-actions">
                    {index < 2 && <a href={index === 0 ? "/job-market/" : "/recruitlens/"}>Case study<ArrowUpRight size={14} aria-hidden="true" /></a>}
                    {project.dashboard && <a href={project.dashboard} target="_blank" rel="noopener noreferrer">Dashboard<ArrowUpRight size={14} aria-hidden="true" /></a>}
                    <Button variant="outline" size="sm" asChild>
                      <a href={project.repo} target="_blank" rel="noopener noreferrer" aria-label={`View on GitHub – ${project.title}`}>
                        <Github size={16} /> GitHub
                      </a>
                    </Button>
                  </div>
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
