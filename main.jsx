import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {motion,MotionConfig} from 'framer-motion'
import {Cloud,Menu,X,ArrowUpRight,ArrowDown,Download,Github,Linkedin,Mail,Terminal,GraduationCap,MapPin,Layers,Boxes,Workflow,CodeXml,Activity,GitBranch,ShieldCheck} from 'lucide-react'
import {skills,projects} from './data'
import './style.css'

const github='https://github.com/Mp82003'
const email='muskanpatel08082003@gmail.com'
const links=[[Github,'GitHub',github],[Linkedin,'LinkedIn','https://www.linkedin.com/in/muskan-patel-1308842a6/'],[Mail,'Email','mailto:'+email]]
function Socials(){return <div className="flex gap-5">{links.map(([Icon,label,url])=><a href={url} aria-label={label} key={label}><Icon size={21}/></a>)}</div>}
function Resume(){return <a className="button" download href="./Muskan-Patel.pdf"><Download size={17}/>Download Resume</a>}
function Header(){
 const [open,set]=useState(false)
 return <header onKeyDown={e=>e.key==='Escape'&&set(false)}><div className="wrap flex justify-between items-center">
 <a className="brand" href="#home" onClick={()=>set(false)}><Terminal/> muskan<span>.dev</span></a>
 <nav className={open?'shown':''}>{['About','Skills','Projects','Experience','GitHub'].map(x=><a key={x} href={'#'+x.toLowerCase()} onClick={()=>set(false)}>{x}</a>)}</nav>
 <a className="button compact" href="#contact" onClick={()=>set(false)}>Get in touch <ArrowUpRight size={16}/></a>
 <button className="md:hidden" aria-label="Navigation" aria-expanded={open} onClick={()=>set(!open)}>{open?<X/>:<Menu/>}</button></div></header>
}
function Stack(){return <motion.svg initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.6}} viewBox="0 0 500 460" aria-label="Cloud infrastructure with three connected deployment layers" role="img">
<defs>
<linearGradient id="top" x2="1" y2="1"><stop stopColor="#416dff"/><stop offset=".55" stopColor="#232a81"/><stop offset="1" stopColor="#863ff2"/></linearGradient>
<linearGradient id="edge"><stop stopColor="#277aff"/><stop offset=".5" stopColor="#97caff"/><stop offset="1" stopColor="#aa65ff"/></linearGradient>
<pattern id="grid" width="64" height="32" patternUnits="userSpaceOnUse"><path d="M0 16L32 0 64 16 32 32Z" fill="none" stroke="#6588ff" opacity=".17"/></pattern>
<g id="plate" stroke="url(#edge)" strokeWidth="1.6" strokeLinejoin="round">
<path d="M97 164L250 87 403 164V187L250 264 97 187Z" fill="#111948"/>
<path d="M97 164L250 87 403 164 250 241Z" fill="url(#top)"/>
<path d="M97 177L250 254 403 177" fill="none" strokeWidth="3" className="glow"/>
<path d="M118 181l18 9m6 3 5 2" stroke="#a7efff" strokeWidth="3"/></g></defs>
<rect y="70" width="500" height="360" fill="url(#grid)"/>
<g stroke="url(#edge)" fill="none" strokeDasharray="5 5"><path d="M250 410L18 294V166L250 49 482 166V294Z"/><path d="M97 231L22 193M403 231L480 193M250 392V440"/></g>
<use href="#plate" y="124"/><use href="#plate" y="62"/><use href="#plate"/>
<g className="glow" stroke="#baecff" fill="#2949ba" strokeWidth="3"><path d="M207 179C170 179 170 137 201 132C204 77 283 73 293 128C333 129 337 179 300 179Z"/><path d="M250 164V124M233 141L250 124 267 141" fill="none"/></g>
{[[22,193],[480,193],[250,410],[97,231],[403,231]].map(([x,y])=><circle key={x} cx={x} cy={y} r="4" className="glow" fill="#a8dfff"/>)}
{[[45,88,'AWS'],[360,79,'Kubernetes'],[47,347,'Terraform'],[370,350,'Docker']].map(([x,y,t])=><g key={t} transform={'translate('+x+' '+y+')'}><rect width={t.length*8+32} height="31" rx="7" fill="#101932" stroke="#425480"/><text x="16" y="20" fill="#dce5ff" fontSize="13" fontFamily="monospace">{t}</text></g>)}</motion.svg>}
function Tags({items}){return <div className="flex flex-wrap gap-2">{items.split(', ').map(t=><span className="tag" key={t}>{t}</span>)}</div>}
function Card({data}){
 const [title,category,body,tags,flow,repo]=data
 return <motion.article initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="panel project">
 <div className="diagram">{flow.split('|').map(t=><span key={t}>{t}</span>)}</div>
 <small>{category}</small><h3>{title}</h3><p>{body}</p><Tags items={tags}/>
 {repo?<a className="repo" href={github+'/'+repo}><Github size={16}/>View on GitHub ↗</a>:<span className="repo text-slate-400">Repository link pending</span>}</motion.article>
}
function Projects(){
 const [filter,set]=useState('All')
 return <section id="projects"><small>Selected work</small><h2>Featured projects</h2>
 <div className="flex gap-2 flex-wrap mb-7">{['All','Cloud','Containers','Automation','AI'].map(t=><button className="filter" key={t} aria-pressed={filter===t} onClick={()=>set(t)}>{t}</button>)}</div>
 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{projects.filter(p=>filter==='All'||p[1]===filter).map(p=><Card key={p[0]} data={p}/>)}</div></section>
}
function ActivityFeed(){
 const [repos,set]=useState([])
 useEffect(()=>{fetch('https://api.github.com/users/Mp82003/repos?sort=pushed&per_page=3',{signal:AbortSignal.timeout(6000)}).then(r=>r.json()).then(rows=>{if(Array.isArray(rows))set(rows)}).catch(()=>{})},[])
 return <section id="github"><small>@Mp82003</small><h2>GitHub activity</h2>
 {repos.map(r=><a className="row" key={r.id} href={r.html_url}><GitBranch size={18}/>{r.name}<time className="ml-auto text-sm text-slate-400">Pushed {new Date(r.pushed_at).toLocaleDateString('en-GB')}</time></a>)}
 <a className="repo" href={github+'?tab=repositories'}>Browse public repositories <ArrowUpRight size={17}/></a></section>
}
function App(){return <MotionConfig reducedMotion="user"><Header/><main id="home" className="wrap">
<section className="hero grid md:grid-cols-[55%_45%] items-center">
<div><small className="status"><i/> Open to Cloud &amp; DevOps roles</small>
<h1>Muskan <span>Patel</span></h1><h2>Cloud &amp; DevOps Engineer</h2>
<div className="flex items-center gap-2 text-sm text-blue-300"><ShieldCheck size={17}/>AWS Certified · Kubernetes Enthusiast</div>
<p>I build cloud infrastructure on AWS, automate releases and use monitoring to catch problems before they disrupt deployments.</p>
<div className="flex flex-wrap gap-3 mb-8"><a href="#projects" className="button primary">View My Projects <ArrowDown size={17}/></a><Resume/></div><Socials/></div>
<Stack/></section>
<section id="about"><small>Background</small><h2>About me</h2>
<div className="grid md:grid-cols-2 gap-6"><div><p>I'm a Computer Science Engineering graduate based in India. Across 30+ hands-on projects, I've worked with AWS, Docker, Kubernetes, Jenkins, Terraform and GitOps to make infrastructure reliable, secure and easier to scale.</p><p>I enjoy tracing deployment failures, automating repetitive work and exploring how AI agents can help engineers interact with DevOps tools.</p>
<h3 className="flex items-center gap-2"><GraduationCap/>Education</h3><p>B.E. in Computer Science Engineering<br/>Chandigarh University · June 2026</p></div>
<article className="panel" id="certification"><div className="badge">AWS<br/><span>ASSOCIATE</span></div><small>Certified · SAA-C03</small><h3>AWS Certified Solutions Architect – Associate</h3><p>Designing secure, resilient and cost-effective AWS architectures across compute, networking and storage.</p><span className="text-sm text-slate-400">Credential verification link pending</span></article></div></section>
<section id="skills"><small>Toolbox</small><h2>Technical skills</h2>
{Object.entries(skills).map(([title,items],i)=>{const Icon=[Cloud,Boxes,Workflow,Layers,GitBranch,Activity,CodeXml][i];return <div key={title} className="skill"><h3><Icon size={20}/>{title}</h3><Tags items={items}/></div>})}</section>
<Projects/>
<section id="experience"><small>30+ cloud &amp; DevOps projects</small><h2>Hands-on Engineering Experience</h2>
{[['Infrastructure automation','Provisioned AWS resources with Terraform and automated application releases with Jenkins and GitHub Actions.'],['Containers & orchestration','Packaged services in Docker, deployed Kubernetes workloads and completed 25+ labs covering configuration, resource limits and troubleshooting.'],['Observability & AI','Built Prometheus and Grafana dashboards and experimented with MCP to connect AI agents to DevOps tools.']].map(([t,p],i)=><div className="skill" key={t}><h3><small>0{i+1}</small>{t}</h3><p>{p}</p></div>)}</section>
<ActivityFeed/>
<section id="contact"><small>Contact me</small><h2>Let’s talk infrastructure.</h2><p className="flex items-center gap-2"><MapPin size={17}/>India · Open to relocation</p><a className="text-blue-300 break-all" href={'mailto:'+email}>{email} ↗</a><div className="mt-6"><Resume/></div></section>
<footer className="flex flex-wrap justify-between gap-5 py-8"><a href="#home">© Muskan Patel ↑</a><Socials/></footer></main></MotionConfig>}
createRoot(document.getElementById('root')).render(<App/>)
