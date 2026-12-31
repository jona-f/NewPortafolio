import { useState, useRef, createElement } from 'react';
import { ArrowDown, ArrowUpRight, ArrowRight, Github, Linkedin, Mail, Menu, X, MapPin, Smartphone, Code2, Layers3, Database, Maximize2, ChevronLeft, ChevronRight, Download, Globe2 } from 'lucide-react';

const linkedin = 'https://www.linkedin.com/in/jona-fajardo/';
const github = 'https://github.com/jona-f';
const email = 'jonafajardo32@gmail.com';
const links = [['proyectos','Proyectos'],['sobre-mi','Sobre mí'],['servicios','Servicios'],['contacto','Contacto']];
const skills = ['React Native','Expo','React','JavaScript','Firebase','Node.js','Tailwind CSS','Git / GitHub'];
const external = {target:'_blank', rel:'noopener noreferrer'};

const appShowcases = {
 petmatch: { name:'PetMatch', subtitle:'Todo para tu mascota.', icon:'/apps/petmatch-icon.webp', screens:[
  {title:'Inicio',src:'/apps/petmatch-inicio.webp'},
  {title:'Locales cercanos',src:'/apps/petmatch-locales.webp'},
  {title:'Agenda de cuidados',src:'/apps/petmatch-agenda.webp'},
 ]},
 vianda: { name:'Vianda App', subtitle:'Tu almuerzo, organizado.', icon:'/apps/vianda-icon.webp', screens:[
  {title:'Bienvenida',src:'/apps/vianda-bienvenida.webp'},
  {title:'Inicio',src:'/apps/vianda-inicio.webp'},
 ]},
};

function AppShowcase({ app }) {
 const data=appShowcases[app];
 const [active,setActive]=useState(0);
 const dialog=useRef(null);
 const count=data.screens.length;
 const move=(n)=>setActive(i=>(i+n+count)%count);
 const show=(i)=>{setActive(i);dialog.current?.showModal();};
 return (
  <>
   <div className={'app-showcase showcase-'+app}>
    <div className="showcase-heading">
     <div className="showcase-brand">
      <img className="app-logo" src={data.icon} alt="" width="52" height="52" loading="lazy"/>
      <div><strong>{data.name}</strong><p>{data.subtitle}</p></div>
     </div>
     <button className="showcase-expand" onClick={()=>show(0)} aria-label={'Ampliar capturas de '+data.name} title="Ampliar capturas"><Maximize2 size={17}/></button>
    </div>
    <div className={'showcase-screens screens-'+count}>
     {data.screens.map((screen,i)=><button key={screen.src} className="screen-preview" onClick={()=>show(i)} aria-label={'Ver '+screen.title+' de '+data.name}><img src={screen.src} alt={screen.title+' de '+data.name} loading="lazy"/><span className="screen-label">{screen.title}</span></button>)}
    </div>
   </div>
   <dialog ref={dialog} className="screen-dialog" aria-label={'Galería de '+data.name} onClick={e=>{if(e.target===e.currentTarget)dialog.current.close();}} onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1);}}>
    <div className="dialog-inner">
     <div className="dialog-heading"><div><strong>{data.name}</strong><span>{data.screens[active].title} · {active+1} de {count}</span></div><button className="dialog-control" autoFocus onClick={()=>dialog.current.close()} aria-label="Cerrar galería"><X size={23}/></button></div>
     <div className="dialog-image"><img src={data.screens[active].src} alt={data.screens[active].title+' de '+data.name}/></div>
     <div className="dialog-nav"><button className="dialog-control" onClick={()=>move(-1)} aria-label="Captura anterior"><ChevronLeft size={23}/></button><span aria-live="polite">{active+1} / {count}</span><button className="dialog-control" onClick={()=>move(1)} aria-label="Captura siguiente"><ChevronRight size={23}/></button></div>
    </div>
   </dialog>
  </>
 );
}

function App() {
 const [open,setOpen] = useState(false);
 return (
  <>
   <a className="skip" href="#inicio">Ir al contenido</a>
   <header className="header">
    <div className="shell nav">
     <a className="brand" href="#inicio" aria-label="Jonathan Fajardo — inicio"><span className="brandmark">JF<span>.</span></span><span>Jonathan<br/>Fajardo</span></a>
     <nav className={open?'navlinks open':'navlinks'} aria-label="Navegación principal">
      {links.map(([id,label])=><a key={id} href={'#'+id} onClick={()=>setOpen(false)}>{label}</a>)}
     </nav>
     <a className="nav-contact" href={'mailto:'+email}>Hablemos <ArrowUpRight size={17}/></a>
     <button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label={open?'Cerrar menú':'Abrir menú'} aria-expanded={open}>{open?<X/>:<Menu/>}</button>
    </div>
   </header>
   <main>
    <section id="inicio" className="shell hero">
     <div className="hero-copy">
      <div className="eyebrow"><span className="dot"/> Software Developer · Buenos Aires, AR</div>
      <h1>Construyo ideas<br className="desktop-break"/> que se vuelven <span>productos.</span></h1>
      <p>Soy Jonathan Fajardo, desarrollador de software y fundador de PetMatch. Creo aplicaciones móviles y soluciones digitales de principio a fin.</p>
      <div className="actions"><a className="button primary" href="#proyectos">Explorá mis proyectos <ArrowDown size={18}/></a><a className="button secondary" href="/cv-jfajardo.pdf" download>Descargar CV <Download size={17}/></a></div>
      <div className="socials"><a href={linkedin} {...external}><Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/></a><a href={github} {...external}><Github size={17}/> GitHub <ArrowUpRight size={13}/></a></div>
     </div>
     <div className="hero-visual" aria-label="Diseño, desarrollo y lanzamiento de productos digitales">
      <div className="visual-top"><span><span className="dot"/> JONATHAN FAJARDO</span><Code2 size={21}/></div>
      <div className="visual-grid"/>
      <div className="visual-circle circle-one"/><div className="visual-circle circle-two"/>
      <div className="hero-monogram">JF<span>.</span></div>
      <div className="visual-card vc1"><div className="mini-icon"><Smartphone size={22}/></div><div><b>Mobile</b><small>iOS & Android</small></div></div>
      <div className="visual-card vc2"><div className="mini-icon"><Layers3 size={22}/></div><div><b>Full product</b><small>De la idea al lanzamiento</small></div></div>
      <div className="visual-bottom"><span>DISEÑO. CÓDIGO. PRODUCTO.</span><ArrowUpRight size={20}/></div>
     </div>
    </section>
    <div className="shell stackbar"><span>Mi stack de trabajo</span><div>{skills.slice(0,6).map(s=><span key={s}>{s}</span>)}</div></div>
    <section className="section shell" id="proyectos">
     <div className="section-heading"><div><p className="overline">Trabajo seleccionado</p><h2>Ideas en acción<span>.</span></h2></div><p>Aplicaciones móviles que combinan tecnología, diseño y una necesidad concreta.</p></div>
     <div className="project-grid">
      <article className="project">
       <AppShowcase app="petmatch"/>
       <div className="project-body">
        <div className="project-type"><span>Producto propio</span><span className="status"><i/> Publicado</span></div>
        <h3>PetMatch</h3><p>Una plataforma argentina que conecta a dueños de mascotas, comercios y servicios. Comunidad, beneficios, agenda y reportes de mascotas perdidas y encontradas.</p>
        <div className="tags"><span>React Native</span><span>Expo</span><span>Firebase</span></div>
        <div className="project-links"><a href="https://somospetmatch.ar/" {...external}>Visitar web <ArrowUpRight size={17}/></a><a href="https://www.linkedin.com/company/somospetmatch/" {...external}>LinkedIn <ArrowUpRight size={17}/></a></div>
       </div>
      </article>
      <article className="project">
       <AppShowcase app="vianda"/>
       <div className="project-body">
        <div className="project-type"><span>Solución empresarial</span><span>Desarrollo móvil</span></div>
        <h3>Vianda App</h3><p>Digitalización de pedidos de viandas para empresas: registro por código, menús, horarios límite, notificaciones y herramientas de administración.</p>
        <div className="tags"><span>React Native</span><span>Firebase</span><span>Node.js</span></div>
        <div className="project-links"><a href={'mailto:'+email+'?subject=Consulta%20sobre%20Vianda%20App'}>Consultar sobre el proyecto <ArrowUpRight size={17}/></a></div>
       </div>
      </article>
     </div>
    </section>
    <section id="sobre-mi" className="about-section">
     <div className="shell about-grid">
      <div><p className="overline">Sobre mí</p><h2>Más que escribir código<span>.</span></h2><a className="text-link" href={linkedin} {...external}>Conocé mi trayectoria <ArrowUpRight size={18}/></a></div>
      <div><p className="about-lead">Me interesa crear tecnología que tenga un impacto real en las personas y los negocios.</p><p>Mi recorrido empezó en el desarrollo web y evolucionó hacia aplicaciones móviles y productos digitales. Hoy trabajo en todo el proceso: desde detectar una necesidad y diseñar la experiencia hasta desarrollar, publicar y mantener la solución.</p><p>Como fundador de PetMatch, también aprendo cada día sobre estrategia, crecimiento y las necesidades de los usuarios. Busco seguir construyendo productos propios y colaborar con empresas y emprendedores.</p><div className="about-meta"><span><MapPin size={18}/> Buenos Aires, Argentina</span><span><Globe2 size={18}/> Trabajo remoto</span></div></div>
     </div>
    </section>
    <section id="servicios" className="section shell">
     <div className="section-heading"><div><p className="overline">Servicios</p><h2>Lo que puedo crear<span>.</span></h2></div><p>Soluciones a medida para emprendimientos, comercios y empresas.</p></div>
     <div className="service-grid">
      {[[Smartphone,'Aplicaciones móviles','Apps multiplataforma para iOS y Android, desde el concepto hasta la publicación.'],[Code2,'Desarrollo web','Sitios profesionales, landing pages y e-commerce con una experiencia clara y adaptable.'],[Database,'Sistemas personalizados','Herramientas internas, paneles de administración y automatización de procesos.']].map(([Icon,title,desc])=><article key={title} className="service"><div className="service-icon">{createElement(Icon, { size: 27 })}</div><h3>{title}</h3><p>{desc}</p></article>)}
     </div>
     <div className="skills"><h3>Tecnologías</h3><div>{skills.map(s=><span key={s}>{s}</span>)}<span>REST APIs</span><span>HTML / CSS</span></div></div>
    </section>
    <section id="contacto" className="shell contact-section">
     <div><p className="overline">Contacto</p><h2>¿Construimos algo <span>juntos?</span></h2><p>Si tenés una idea, un proyecto o una oportunidad profesional, me encantaría conversar.</p><a className="button primary" href={'mailto:'+email}>Escribime <ArrowRight size={19}/></a></div>
     <div className="contact-links"><a href={'mailto:'+email}><Mail size={21}/><div><small>Correo</small><b>{email}</b></div><ArrowUpRight size={20}/></a><a href={linkedin} {...external}><Linkedin size={21}/><div><small>Red profesional</small><b>LinkedIn</b></div><ArrowUpRight size={20}/></a><a href={github} {...external}><Github size={21}/><div><small>Repositorios</small><b>GitHub</b></div><ArrowUpRight size={20}/></a></div>
    </section>
   </main>
   <footer className="shell footer"><a className="brand" href="#inicio"><span className="brandmark">JF<span>.</span></span><span>Jonathan Fajardo</span></a><span>© {new Date().getFullYear()} Jonathan Emanuel Fajardo</span><a href="#inicio">Volver arriba ↑</a></footer>
  </>
 );
}
export default App;
