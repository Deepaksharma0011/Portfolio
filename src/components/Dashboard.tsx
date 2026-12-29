import { useState } from "react";
const groups = ["All skills", "BI & reporting", "Programming", "Cloud & data"];
// Top 20 rows from Job market analyzer.html, grouped for this view.
export const skills: [string,number,number][] = [
 ["SQL",31003,2],["Excel",19777,1],["Python",18791,2],["Power BI",17420,1],
 ["Tableau",16822,1],["R",11340,2],["SAS",5316,2],["PowerPoint",4410,1],
 ["Word",4364,1],["Azure",3885,3],["Snowflake",3646,3],["AWS",3633,3],
 ["Spark",3153,3],["Looker",2670,1],["Go",2360,2],["Spreadsheet",2302,1],
 ["SAP",2238,3],["Scala",2109,2],["SPSS",1882,1],["Jira",1796,3]
];
export default function Dashboard(){
 const [group,setGroup]=useState(0);
 const [expanded,setExpanded]=useState(false);
 const rows=skills.filter(row=>!group||row[2]===group);
 return <section id="dashboard" className="container max-w-5xl py-20">
 <p className="text-primary uppercase text-xs font-bold tracking-widest">Job Market Analyzer · US</p>
 <h2 className="text-3xl md:text-5xl font-bold mt-4">Which skills show up most?</h2>
 <p className="my-5 text-muted-foreground">Skill mentions across 60,000+ analyst postings. A posting can mention several skills.</p>
 <div className="rounded-3xl border bg-card p-5 md:p-9">
 <div className="flex flex-wrap gap-2 mb-8">{groups.map((name,i)=><button key={name} aria-pressed={group===i} onClick={()=>{setGroup(i);setExpanded(false)}} className="px-4 py-2 rounded-full text-sm border aria-pressed:bg-primary aria-pressed:text-primary-foreground">{name}</button>)}</div>
 <div aria-live="polite">{rows.slice(0,expanded?20:5).map(([name,n])=>
 <div key={name} className="flex items-center gap-2 my-4 text-sm font-medium">
 <span className="w-24">{name}</span><div className="flex-1 rounded-full bg-secondary"><div className="skill-bar gradient-bg rounded-full h-3" style={{width:n/31003*100+'%'}}/></div><span className="w-16 text-right tabular-nums">{n.toLocaleString('en-US')}</span></div>)}</div>
 <div className="flex flex-wrap justify-between gap-3 pt-4 text-primary text-sm">
 {rows.length>5&&<button onClick={()=>setExpanded(!expanded)}>{expanded?'Show top 5':'Show all '+rows.length}</button>}
 <a href="/job-market/">Explore the analysis →</a>
 <a href="https://github.com/Deepaksharma0011/Job-Market-Analyzer">Source notebook ↗</a></div></div></section>
}
