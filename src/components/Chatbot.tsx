import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";


type Msg = { role: "user" | "assistant"; content: string };

const STARTERS = [
  "What projects has Deepak built?",
  "Show his computer vision work",
  "Is Deepak available for freelance?",
  "What are his top data skills?",
];

const Chatbot = ({ initiallyOpen = false }) => {
  const [open, setOpen] = useState(initiallyOpen);
  const [input, setInput] = useState("");
  const loading = false;
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm DeepBot 🤖 — ask me about Deepak's projects, skills, or availability.",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    const userMsg: Msg = { role: "user", content: trimmed };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    const answers: [RegExp,string][] = [
      [/recruit|resume screen/i,"RecruitLens AI uses sentence embeddings and cosine similarity to compare a resume with a job description. See the case study under Projects."],
      [/job market|dashboard/i,"Job Market Analyzer covers 60,000+ postings. SQL leads with 31,003 mentions. Use Dashboard to compare the top 20 skills."],
      [/vision|gesture|face/i,"Deepak built a hand gesture controller with OpenCV and MediaPipe and a facial expression classifier with TensorFlow."],
      [/experience|intern|hire|why/i,"At Upflairs (July–August 2025), Deepak standardized 100,000+ records and built Power BI and Tableau dashboards."],
      [/skill|tool|stack/i,"Deepak works with Python, SQL, Excel, Power BI and Tableau, plus TensorFlow and OpenCV."],
      [/contact|freelance|available|email/i,"Deepak is open to opportunities. Email ds6739820@gmail.com to discuss scope and availability."],
      [/project|built|work/i,"The eight projects cover job market analysis, RecruitLens AI, gesture control, facial expressions, flight delays, COVID-19, stock forecasting and sentiment analysis."],
      [/education|degree|cgpa/i,"Deepak studies AI and Data Science and lists an 8.6/10 CGPA."],
    ];
    const answer = answers.find(([pattern])=>pattern.test(trimmed))?.[1];
    setMessages([...next,{role:"assistant",content:answer ?? "Try asking about skills, internship, projects or contact details."}]);
  };

  return (
    <>
      {/* Floating toggle button */}
      <button
        onClick={() => setOpen((o) => !o)}
        data-lift=""
        aria-label={open ? "Close chat" : "Open chat with DeepBot"}
        className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full gradient-bg shadow-glow flex items-center justify-center text-primary-foreground"
      >
          {open ? (
            <span key="x" data-sway="">
              <X size={24} />
            </span>
          ) : (
            <span key="m" data-sway="">
              <MessageCircle size={24} />
            </span>
          )}
      </button>

        {open && (
          <div
            className="fixed bottom-24 right-4 left-4 sm:left-auto sm:right-5 sm:w-[380px] z-50 max-h-[75vh] flex flex-col bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="px-4 py-3 gradient-bg flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <Bot size={18} className="text-primary-foreground" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-primary-foreground text-sm">DeepBot</p>
                <p className="text-xs text-primary-foreground">Local portfolio guide</p>
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-[280px]">
              {messages.map((m, i) => (
                <div key={i} className={`flex gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  {m.role === "assistant" && (
                    <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
                      <Bot size={14} className="text-primary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "bg-primary text-primary-foreground rounded-br-sm"
                        : "bg-secondary text-secondary-foreground rounded-bl-sm"
                    }`}
                  >
                    {m.content}
                  </div>
                  {m.role === "user" && (
                    <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
                      <User size={14} className="text-primary" />
                    </div>
                  )}
                </div>
              ))}
              {loading && messages[messages.length - 1]?.role === "user" && (
                <div className="flex gap-2 justify-start">
                  <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center">
                    <Bot size={14} className="text-primary" />
                  </div>
                  <div className="px-3 py-2 rounded-2xl bg-secondary">
                    <Loader2 size={14} className="animate-spin text-muted-foreground" />
                  </div>
                </div>
              )}

              {messages.length <= 1 && (
                <div className="pt-2 flex flex-wrap gap-2">
                  {STARTERS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="text-xs px-3 py-1.5 rounded-full border border-border bg-background hover:bg-primary/10 hover:border-primary/40 hover:text-primary transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="p-3 border-t border-border flex gap-2 bg-background"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Deepak..."
                disabled={loading}
                className="flex-1 px-3 py-2 text-sm rounded-lg bg-secondary border border-border focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
              />
              <Button type="submit" size="icon" disabled={loading || !input.trim()}>
                <Send size={16} />
              </Button>
            </form>
          </div>
        )}
    </>
  );
};

export default Chatbot;
