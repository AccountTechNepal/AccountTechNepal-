import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BarChart3, BookOpen, BriefcaseBusiness,
  CheckCircle2, ChevronDown, Download, Facebook, FileSpreadsheet, FileText, Filter,
  FolderKanban, GraduationCap, LayoutDashboard, LockKeyhole, LogOut, Mail,
  Menu, MessageCircle, Music2, Pencil, Plus, ShieldCheck, Sparkles, Trash2, Upload,
  Wallet, X, Zap,
} from 'lucide-react';
import { isSupabaseConfigured, supabase } from './lib/supabase';

const WHATSAPP_NUMBER = '9779767483824';
const categories = ['All', 'Accounting', 'Excel', 'Tally', 'QuickBooks', 'Dashboard'];
const demoProjects = [
  { id: 'demo-1', title: 'Monthly Sales Analysis', category: 'Excel', description: 'A practical sales report with cleaned data, pivot summaries and clear monthly insights.', status: 'published', demo: true },
  { id: 'demo-2', title: 'Trading Company Accounts', category: 'Accounting', description: 'A learning project covering journal entries, ledger posting and a trial balance.', status: 'published', demo: true },
  { id: 'demo-3', title: 'Inventory & Stock Tracker', category: 'Dashboard', description: 'An Excel dashboard concept for monitoring stock movement and reorder levels.', status: 'published', demo: true },
  { id: 'demo-4', title: 'Bookkeeping Practice', category: 'Tally', description: 'A guided example of recording routine business transactions in accounting software.', status: 'published', demo: true },
];

const services = [
  { icon: Wallet, title: 'Accounting with Tally & QuickBooks', text: 'Practical bookkeeping support, transaction recording and organised accounting records.' },
  { icon: FileSpreadsheet, title: 'Excel Reports & Data Organisation', text: 'Clean spreadsheets, useful formulas, data merging, summaries and structured reports.' },
  { icon: BarChart3, title: 'Dashboards & Insights', text: 'Simple, readable dashboards that help turn business data into useful information.' },
  { icon: BookOpen, title: 'Learning & Practice Support', text: 'Accounting and Excel practice resources for students and people building their skills.' },
];

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [['Projects', '#projects'], ['Services', '#services'], ['About', '#about'], ['Contact', '#contact'], ['Follow', '#social']];
  return <header className="site-header">
    <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="AccountTech Nepal home">
      <span className="brand-mark"><BarChart3 size={21} strokeWidth={2.5}/></span>
      <span><strong>AccountTech</strong><small>NEPAL</small></span>
    </a>
    <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav-links open' : 'nav-links'}>
      {links.map(([name, href]) => <a key={name} href={href} onClick={() => setOpen(false)}>{name}</a>)}
      <a className="nav-admin" href="/admin"><LockKeyhole size={15}/> Admin</a>
      <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={16}/></a>
    </nav>
  </header>;
}

function SectionHeading({ eyebrow, title, text, centered = false }) {
  return <div className={`section-heading ${centered ? 'centered' : ''}`}>
    <span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}
  </div>;
}

function ProjectCard({ project, onEdit, onDelete, admin = false }) {
  const Icon = project.category === 'Excel' || project.category === 'Dashboard' ? FileSpreadsheet : FileText;
  const downloadUrl = project.downloadUrl || project.project_url;
  return <article className="project-card">
    <div className={`project-art art-${(project.category || 'accounting').toLowerCase()}`}>
      <div className="art-top"><span>{project.category || 'Project'}</span><span className="art-icon"><Icon size={19}/></span></div>
      <div className="art-lines"><i/><i/><i/></div>
      <div className="art-bottom"><span>ACCOUNTTECH / PROJECT</span><strong>0{String(project.id).slice(-1) || '1'}</strong></div>
    </div>
    <div className="project-info">
      <div className="project-meta"><span>{project.category}</span>{project.demo && <span className="sample-tag">Sample</span>}{admin && <span className={`status-tag ${project.status}`}>{project.status}</span>}</div>
      <h3>{project.title}</h3><p>{project.description}</p>
      <div className="project-actions">
        {downloadUrl ? <a href={downloadUrl} target="_blank" rel="noreferrer">View project <ArrowUpRight size={15}/></a> : <span className="coming-soon">Learning example</span>}
        {admin && <div className="icon-actions"><button title="Edit project" onClick={() => onEdit(project)}><Pencil size={15}/></button><button title="Delete project" onClick={() => onDelete(project)}><Trash2 size={15}/></button></div>}
      </div>
    </div>
  </article>;
}

function PublicSite() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [projects, setProjects] = useState(demoProjects);
  const [loading, setLoading] = useState(true);
  const [liveProjects, setLiveProjects] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function loadProjects() {
      if (!isSupabaseConfigured) { setLoading(false); return; }
      const { data, error } = await supabase.from('projects').select('*').eq('status', 'published').order('created_at', { ascending: false });
      if (!mounted) return;
      if (!error && data) {
        const enriched = await Promise.all(data.map(async (item) => {
          if (!item.file_path) return item;
          const { data: signed } = await supabase.storage.from('project-files').createSignedUrl(item.file_path, 60 * 60);
          return { ...item, downloadUrl: signed?.signedUrl };
        }));
        setProjects(enriched);
        setLiveProjects(true);
      }
      setLoading(false);
    }
    loadProjects();
    return () => { mounted = false; };
  }, []);

  const visibleProjects = useMemo(() => activeCategory === 'All' ? projects : projects.filter(p => p.category === activeCategory), [activeCategory, projects]);

  return <>
    <Header/>
    <main>
      <section className="hero" id="home">
        <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="hero-pill"><span className="pulse-dot"/> ACCOUNTING · EXCEL · DIGITAL SKILLS</div>
            <h1>Make numbers<br/><em>make sense.</em></h1>
            <p className="hero-lead">A practical space to learn accounting, build Excel skills and explore real-world style projects — one step at a time.</p>
            <div className="hero-buttons"><a className="button button-primary" href="#projects">Explore projects <ArrowRight size={17}/></a><a className="button button-ghost" href="#services">Explore services</a></div>
            <div className="hero-note"><span className="note-icon"><Sparkles size={15}/></span> Learn · Practice · Grow <span className="note-divider"/> Built in Nepal, for curious learners and growing businesses.</div>
          </div>
          <div className="hero-visual" aria-label="Illustration of an accounting spreadsheet dashboard">
            <div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/>
            <div className="dashboard-window">
              <div className="window-head"><div className="window-dots"><i/><i/><i/></div><span>ACCOUNTING OVERVIEW</span><span className="window-live">● LIVE CONCEPT</span></div>
              <div className="window-body">
                <div className="dash-greeting"><div><small>YOUR WORKSPACE</small><strong>Business snapshot</strong></div><span className="dash-avatar">AT</span></div>
                <div className="metric-row"><div className="metric-box"><small>TOTAL SALES</small><strong>Rs. 2.4L</strong><span>↗ Monthly view</span></div><div className="metric-box"><small>EXPENSES</small><strong>Rs. 86K</strong><span>↘ Cost summary</span></div></div>
                <div className="chart-box"><div className="chart-title"><span>Monthly performance</span><small>JAN — JUN</small></div><div className="chart-bars">{[35,55,44,72,61,88,67,94,76,100,82,90].map((v,i)=><i key={i} style={{height:`${v}%`}}/>)}</div><div className="chart-labels"><span>JAN</span><span>MAR</span><span>MAY</span><span>JUN</span></div></div>
                <div className="dash-footer"><span><i/> Records organised</span><span>Excel-ready <ArrowUpRight size={12}/></span></div>
              </div>
            </div>
            <div className="float-card float-excel"><FileSpreadsheet size={19}/><span><b>Excel skills</b><small>Build with confidence</small></span><CheckCircle2 size={16}/></div>
            <div className="float-card float-books"><BookOpen size={19}/><span><b>Learn by doing</b><small>Practice projects</small></span></div>
            <div className="hero-stamp"><span>AT</span><small>LEARN<br/>BY DOING</small></div>
          </div>
        </div>
        <a className="scroll-cue" href="#projects"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
      </section>

      <section className="intro-strip"><div><span className="strip-number">01</span><strong>Understand the numbers.</strong></div><div><span className="strip-number">02</span><strong>Practice the process.</strong></div><div><span className="strip-number">03</span><strong>Grow your confidence.</strong></div></section>

      <section className="section projects-section" id="projects">
        <div className="section-top"><SectionHeading eyebrow="THE WORKSPACE" title="Learn through projects." text="Explore practical-style accounting and Excel work. Each project is designed to make a concept easier to understand."/><a href={whatsappUrl('Namaste, I would like to know more about AccountTech Nepal projects.')} target="_blank" rel="noreferrer" className="text-link">Discuss a project <ArrowUpRight size={16}/></a></div>
        <div className="filter-row"><div className="filter-label"><Filter size={15}/> FILTER BY</div><div className="filter-chips">{categories.map(c=><button key={c} className={activeCategory===c?'filter-chip active':'filter-chip'} onClick={()=>setActiveCategory(c)}>{c}</button>)}</div></div>
        {loading ? <div className="loading-line">Loading projects…</div> : <div className="projects-grid">{visibleProjects.map(p=><ProjectCard key={p.id} project={p}/>)}</div>}
        {!loading && visibleProjects.length===0 && <div className="empty-state">No projects in this category yet. Check back soon.</div>}
        <div className="project-footnote"><span className="footnote-dot"/>{liveProjects ? 'Showing published projects from the online project library.' : 'Sample learning projects shown. Live project publishing will appear when the online library is connected.'}</div>
      </section>

      <section className="section services-section" id="services">
        <div className="section-top"><SectionHeading eyebrow="HOW WE CAN HELP" title="Practical skills. Useful work." text="From day-to-day records to clear reports, build confidence with tools used in modern accounting and business."/><div className="section-index">02 <span>/ 04</span></div></div>
        <div className="services-grid">{services.map((s,i)=>{const Icon=s.icon;return <article className="service-card" key={s.title}><div className="service-card-top"><span className="service-icon"><Icon size={22}/></span><span className="service-index">0{i+1}</span></div><h3>{s.title}</h3><p>{s.text}</p><a href={whatsappUrl(`Namaste, I am interested in ${s.title}. Please share more details.`)} target="_blank" rel="noreferrer">Ask about this <ArrowUpRight size={15}/></a></article>})}</div>
      </section>

      <section className="about-section" id="about"><div className="about-pattern"/><div className="about-inner"><div className="about-mark"><span>AT</span><div className="about-mark-lines"><i/><i/><i/></div></div><div className="about-copy"><span className="eyebrow eyebrow-light">A LITTLE ABOUT US</span><h2>Accounting is more than numbers.<br/><em>It's understanding the story.</em></h2><p>AccountTech Nepal is a learning and service-focused platform built around practical accounting, Excel and digital bookkeeping skills. Our approach is simple: make concepts clear, practice consistently and keep growing.</p><div className="about-signature"><span className="signature-line"/> <strong>learn · practice · grow</strong></div></div></div></section>

      <section className="section contact-section" id="contact"><div className="contact-card"><div className="contact-copy"><span className="eyebrow">LET'S CONNECT</span><h2>Have a question<br/>or an idea?</h2><p>Tell us what you're learning, what you need help with, or what you'd like to build. Let's start a conversation.</p><a className="button button-primary" href={whatsappUrl('Namaste AccountTech Nepal, I would like to connect with you.')} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Chat on WhatsApp <ArrowUpRight size={16}/></a></div><div className="contact-details"><div className="contact-detail"><span className="contact-detail-icon"><MessageCircle size={19}/></span><div><small>WHATSAPP</small><strong>+977 9767483824</strong><a href={whatsappUrl('Namaste AccountTech Nepal.')} target="_blank" rel="noreferrer">Start a conversation <ArrowUpRight size={14}/></a></div></div><div className="contact-detail"><span className="contact-detail-icon"><Mail size={19}/></span><div><small>EMAIL</small><strong>Let's connect by email</strong><a href="mailto:katuwalbabu85@gmail.com">Send an email <ArrowUpRight size={14}/></a></div></div><div className="contact-location"><span className="location-dot"/> Kathmandu, Nepal <span>·</span> Learning without limits</div></div></div></section>
      <section className="social-section" id="social" aria-labelledby="social-title">
        <div className="social-inner">
          <div className="social-copy">
            <span className="eyebrow">FOLLOW &amp; CONNECT</span>
            <h2 id="social-title">Find us on social media.</h2>
            <p>Follow AccountTech Nepal for accounting and Excel learning updates, practical tips and new project announcements.</p>
          </div>
          <div className="social-links">
            <a className="social-link" href="https://www.facebook.com/katuwal.babu.3/" target="_blank" rel="noopener noreferrer" aria-label="Visit the AccountTech Nepal Facebook profile">
              <span className="social-icon social-facebook"><Facebook size={23}/></span>
              <span className="social-label"><strong>Facebook</strong><small>Visit our profile</small></span>
              <ArrowUpRight className="social-arrow" size={18}/>
            </a>
            <a className="social-link" href="https://www.tiktok.com/@accountteach123" target="_blank" rel="noopener noreferrer" aria-label="Visit the AccountTech Nepal TikTok profile">
              <span className="social-icon social-tiktok"><Music2 size={23}/></span>
              <span className="social-label"><strong>TikTok</strong><small>@accountteach123</small></span>
              <ArrowUpRight className="social-arrow" size={18}/>
            </a>
          </div>
        </div>
      </section>
    </main>
    <footer className="site-footer"><a className="brand footer-brand" href="#home"><span className="brand-mark"><BarChart3 size={20}/></span><span><strong>AccountTech</strong><small>NEPAL</small></span></a><p>Learn · Practice · Grow</p><span>© {new Date().getFullYear()} AccountTech Nepal. All rights reserved.</span></footer>
    <a className="whatsapp-float" href={whatsappUrl('Namaste AccountTech Nepal!')} target="_blank" rel="noreferrer" aria-label="Contact AccountTech Nepal on WhatsApp"><MessageCircle size={23}/></a>
  </>;
}

function AdminLogin({ onLogin }) {
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [busy,setBusy]=useState(false); const [error,setError]=useState('');
  async function submit(e){e.preventDefault();setBusy(true);setError('');const result=await onLogin(email,password);if(result)setError(result);setBusy(false);}
  return <div className="admin-login-wrap"><a className="back-home" href="/">← Back to website</a><div className="admin-login-card"><div className="admin-lock"><LockKeyhole size={25}/></div><span className="eyebrow">ACCOUNTTECH NEPAL</span><h1>Admin sign in</h1><p>Access is limited to invited team members. Public registration is disabled.</p>
    {!isSupabaseConfigured ? <div className="setup-notice"><ShieldCheck size={19}/><div><strong>Supabase connection is not configured yet.</strong><span>Complete the setup instructions in the README and add the project URL and publishable key in Netlify.</span></div></div> : <form onSubmit={submit} className="admin-form"><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="admin@example.com"/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Your password"/></label>{error&&<div className="form-error">{error}</div>}<button className="button button-primary full-button" disabled={busy}>{busy?'Signing in…':'Sign in securely'} <ArrowRight size={16}/></button></form>}
    <div className="login-foot"><LockKeyhole size={13}/> Protected by Supabase Authentication</div></div></div>;
}

function ProjectEditor({ initial, onCancel, onSave, busy }) {
  const [form,setForm]=useState({title:initial?.title||'',category:initial?.category||'Excel',description:initial?.description||'',project_url:initial?.project_url||'',status:initial?.status||'draft',file:null});
  function update(k,v){setForm(old=>({...old,[k]:v}));}
  function submit(e){e.preventDefault();onSave(form);}
  return <form className="editor-form" onSubmit={submit}>
    <label>Project title<input value={form.title} onChange={e=>update('title',e.target.value)} required maxLength={100}/></label>
    <div className="editor-two"><label>Category<select value={form.category} onChange={e=>update('category',e.target.value)}>{categories.slice(1).map(c=><option key={c}>{c}</option>)}</select></label><label>Visibility<select value={form.status} onChange={e=>update('status',e.target.value)}><option value="draft">Draft</option><option value="published">Published</option></select></label></div>
    <label>Description<textarea value={form.description} onChange={e=>update('description',e.target.value)} rows="4" required maxLength={500}/></label>
    <label>Project link (optional)<input type="url" value={form.project_url} onChange={e=>update('project_url',e.target.value)} placeholder="https://…"/></label>
    <label className="file-input-label"><span><Upload size={17}/> {form.file ? form.file.name : 'Upload project file (Excel, CSV, PDF or image)'}</span><input type="file" accept=".xlsx,.xls,.csv,.pdf,.png,.jpg,.jpeg,.webp" onChange={e=>update('file',e.target.files?.[0]||null)}/></label>
    <div className="editor-actions"><button type="button" className="button button-ghost-dark" onClick={onCancel}>Cancel</button><button className="button button-primary" disabled={busy}>{busy?'Saving…':initial?'Save changes':'Add project'} <ArrowRight size={15}/></button></div>
  </form>;
}

function AdminDashboard({ session, profile, onLogout }) {
  const [projects,setProjects]=useState([]); const [loading,setLoading]=useState(true); const [editor,setEditor]=useState(null); const [busy,setBusy]=useState(false); const [notice,setNotice]=useState(''); const role=profile?.role||'editor';
  const canDelete=['super_admin','admin'].includes(role);
  async function load(){setLoading(true);const {data,error}=await supabase.from('projects').select('*').order('created_at',{ascending:false});if(error)setNotice(error.message);else{const enriched=await Promise.all((data||[]).map(async p=>{if(!p.file_path)return p;const {data:signed}=await supabase.storage.from('project-files').createSignedUrl(p.file_path,3600);return {...p,downloadUrl:signed?.signedUrl};}));setProjects(enriched);}setLoading(false);}
  useEffect(()=>{load();},[]);
  async function saveProject(form){setBusy(true);setNotice('');try{let file_path=editor?.file_path||null;if(form.file){const safeName=form.file.name.replace(/[^a-zA-Z0-9._-]/g,'_');file_path=`${session.user.id}/${Date.now()}-${safeName}`;const {error:uploadError}=await supabase.storage.from('project-files').upload(file_path,form.file,{upsert:false});if(uploadError)throw uploadError;}
      const payload={title:form.title.trim(),category:form.category,description:form.description.trim(),project_url:form.project_url.trim()||null,status:form.status,file_path,created_by:editor?.created_by||session.user.id};
      let result;if(editor?.id)result=await supabase.from('projects').update(payload).eq('id',editor.id);else result=await supabase.from('projects').insert(payload);if(result.error)throw result.error;setEditor(null);setNotice('Project saved successfully.');await load();
    }catch(e){setNotice(e.message||'Unable to save project.');}finally{setBusy(false);}}
  async function deleteProject(project){if(!window.confirm(`Delete “${project.title}”? This cannot be undone.`))return;const {error}=await supabase.from('projects').delete().eq('id',project.id);if(error)setNotice(error.message);else{setNotice('Project deleted.');load();}}
  return <div className="admin-shell"><aside className="admin-sidebar"><a className="brand" href="/"><span className="brand-mark"><BarChart3 size={20}/></span><span><strong>AccountTech</strong><small>NEPAL</small></span></a><div className="sidebar-label">WORKSPACE</div><a className="sidebar-link active"><LayoutDashboard size={17}/> Dashboard</a><a className="sidebar-link" href="/#projects"><FolderKanban size={17}/> Public projects</a><div className="sidebar-bottom"><div className="admin-user"><span className="user-avatar">{(profile?.full_name||session.user.email||'A').slice(0,1).toUpperCase()}</span><div><strong>{profile?.full_name||session.user.email}</strong><small>{role.replace('_',' ')}</small></div></div><button className="logout-button" onClick={onLogout}><LogOut size={16}/> Sign out</button></div></aside>
    <main className="admin-main"><div className="admin-topbar"><div><span className="eyebrow">CONTENT MANAGEMENT</span><h1>Project dashboard</h1><p>Manage the work shown on your public website.</p></div><a href="/" className="view-site-link">View website <ArrowUpRight size={15}/></a></div>
      {!isSupabaseConfigured&&<div className="setup-notice">Supabase is not configured. Follow the setup guide to connect your database.</div>}
      {notice&&<div className="admin-notice">{notice}<button onClick={()=>setNotice('')}><X size={14}/></button></div>}
      <div className="admin-stats"><div><span>ALL PROJECTS</span><strong>{projects.length}</strong></div><div><span>PUBLISHED</span><strong>{projects.filter(p=>p.status==='published').length}</strong></div><div><span>DRAFTS</span><strong>{projects.filter(p=>p.status==='draft').length}</strong></div></div>
      {editor ? <section className="admin-panel"><div className="panel-heading"><div><h2>{editor.id?'Edit project':'Add a project'}</h2><p>Enter the project details below.</p></div></div><ProjectEditor initial={editor.id?editor:null} onCancel={()=>setEditor(null)} onSave={saveProject} busy={busy}/></section> : <section className="admin-panel"><div className="panel-heading"><div><h2>Your projects</h2><p>Only published projects appear on the public website.</p></div><button className="button button-primary" onClick={()=>setEditor({})}><Plus size={16}/> Add project</button></div>
        {loading?<div className="loading-line">Loading your projects…</div>:projects.length===0?<div className="empty-state"><FolderKanban size={28}/><strong>No projects yet</strong><span>Add your first project to start building your public portfolio.</span><button className="button button-primary" onClick={()=>setEditor({})}><Plus size={16}/> Add first project</button></div>:<div className="admin-project-list">{projects.map(p=><div className="admin-project-row" key={p.id}><div className="row-file-icon"><FileText size={20}/></div><div className="row-project-details"><strong>{p.title}</strong><span>{p.category} · {p.status}</span></div><span className={`status-tag ${p.status}`}>{p.status}</span><div className="row-actions"><button title="Edit" onClick={()=>setEditor(p)}><Pencil size={16}/></button>{canDelete&&<button title="Delete" onClick={()=>deleteProject(p)}><Trash2 size={16}/></button>}</div></div>)}</div>}
      </section>}
      <div className="admin-help"><ShieldCheck size={17}/><span><strong>Access level: {role.replace('_',' ')}</strong> — {canDelete?'You can add, edit and delete projects.':'You can add and edit projects. Deletion is reserved for administrators.'}</span></div>
    </main></div>;
}

function AdminApp(){
  const [session,setSession]=useState(null); const [profile,setProfile]=useState(null); const [checking,setChecking]=useState(true); const [authError,setAuthError]=useState('');
  useEffect(()=>{if(!isSupabaseConfigured){setChecking(false);return;}supabase.auth.getSession().then(async({data})=>{if(data.session)await acceptSession(data.session);else setChecking(false);});const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,next)=>{if(next){setSession(next);loadProfile(next);}else{setSession(null);setProfile(null);setChecking(false);}});return()=>subscription.unsubscribe();},[]);
  async function loadProfile(s){const {data,error}=await supabase.from('profiles').select('full_name,role').eq('user_id',s.user.id).single();if(error||!data){await supabase.auth.signOut();setAuthError('Your account is not yet authorised. Ask the project owner to add your user profile.');setSession(null);}else{setSession(s);setProfile(data);}setChecking(false);}
  async function acceptSession(s){setChecking(true);await loadProfile(s);}
  async function login(email,password){const {data,error}=await supabase.auth.signInWithPassword({email,password});if(error)return error.message;await acceptSession(data.session);return null;}
  async function logout(){await supabase.auth.signOut();setSession(null);setProfile(null);}
  if(checking)return <div className="admin-loading">Checking your secure session…</div>;
  if(!session)return <><AdminLogin onLogin={login}/>{authError&&<div className="auth-toast">{authError}<button onClick={()=>setAuthError('')}><X size={14}/></button></div>}</>;
  return <AdminDashboard session={session} profile={profile} onLogout={logout}/>;
}

export default function App(){const isAdmin=window.location.pathname.startsWith('/admin');return isAdmin?<AdminApp/>:<PublicSite/>;}
