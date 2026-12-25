import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter, Routes, Route, NavLink, Link, useLocation} from 'react-router-dom';
import {Helmet, HelmetProvider} from 'react-helmet-async';
import {motion, AnimatePresence, useReducedMotion, useScroll, useSpring} from 'framer-motion';
import Lenis from 'lenis';
import './styles.css';

const COMPANY={name:'GSM Corporation',phone:'+91 98225 01844',phone2:'+91 93253 43735',email:'gsmc.pune@gmail.com',city:'Pune, Maharashtra',address:'Pune, Maharashtra, India',gst:'27BTGPR9149K1ZV'};
const products=[['Aluminium Windows','WINDOWS','Window solutions designed for light, ventilation and everyday use.','https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85'],['Aluminium Doors','DOORS','Practical and refined door options for residential and commercial spaces.','https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85'],['Glass Work','GLASS','Glass applications that complement modern interiors and architecture.','https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85'],['Aluminium Sections','SECTIONS','Aluminium section options for fabrication and project requirements.','https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1000&q=85']];
const services=[['Aluminium section work','Product and section requirements'],['Window solutions','Window requirements for your space'],['Door solutions','Aluminium door requirements'],['Glass work','Glass-related project enquiries']];
const seo={home:['GSM Corporation | Aluminium & Glass Solutions in Pune','Explore aluminium sections, windows, doors and glass work by GSM Corporation in Pune. Request a project quote.'],about:['About GSM Corporation | Aluminium & Glass Specialists','Learn about GSM Corporation, our approach to aluminium sections, windows, doors and glass solutions in Pune.'],products:['Aluminium Windows, Doors & Sections | GSM Corporation','Explore aluminium windows, doors, sections and glass products from GSM Corporation, Pune.'],services:['Aluminium & Glass Services in Pune | GSM Corporation','Discover aluminium section, window, door and glass work services for residential and commercial projects.'],gallery:['Project Gallery | Aluminium & Glass Inspiration | GSM Corporation','Browse architectural inspiration for aluminium windows, doors and glass applications from GSM Corporation in Pune.'],faq:['FAQs | Aluminium Windows, Doors & Glass Work | GSM Corporation','Answers to common questions about aluminium windows, doors, glass work, project enquiries and quotations in Pune.'],contact:['Contact GSM Corporation | Request a Quote','Contact GSM Corporation in Pune for aluminium windows, doors, sections and glass work enquiries.']};
function SmoothScroll() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(
        1,
        1.001 - Math.pow(2, -10 * t)
      ),
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.1,
      anchors: true,
    });

    let rafId;

    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reduce]);

  return null;
}
function GateIntro(){
  const [show,setShow]=useState(true);
  const reduce=useReducedMotion();
  useEffect(()=>{
    if(reduce){setShow(false);return;}
    const timer=setTimeout(()=>setShow(false),1900);
    return()=>clearTimeout(timer);
  },[reduce]);
  if(reduce)return null;
  return <AnimatePresence>
    {show&&<motion.div className="gate-intro" initial={{opacity:1}} exit={{opacity:0}} transition={{duration:.25,delay:.85}} aria-label="GSM Corporation">
      <motion.div className="gate-panel gate-panel-left" initial={{x:0}} animate={{x:'-101%'}} transition={{duration:1.05,delay:.72,ease:[.76,0,.24,1]}} />
      <motion.div className="gate-panel gate-panel-right" initial={{x:0}} animate={{x:'101%'}} transition={{duration:1.05,delay:.72,ease:[.76,0,.24,1]}} />
      <motion.div className="gate-brand" initial={{opacity:0,y:18,scale:.96}} animate={{opacity:[0,1,1,0],y:[18,0,0,-10],scale:[.96,1,1,1]}} transition={{duration:1.65,times:[0,.2,.72,1],ease:'easeInOut'}}>
        <span className="gate-logo">GSM</span><strong>GSM CORPORATION</strong><small>ALUMINIUM &amp; GLASS SOLUTIONS</small>
      </motion.div>
      <div className="gate-center-line" />
    </motion.div>}
  </AnimatePresence>;
}
function Meta({page}){const [title,desc]=seo[page];const canonical=`${(import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/$/,'')}/${page==='home'?'':page}`;return <Helmet><title>{title}</title><meta name="description" content={desc}/><meta name="robots" content="index,follow,max-image-preview:large"/><link rel="canonical" href={canonical}/><meta property="og:type" content="website"/><meta property="og:site_name" content="GSM Corporation"/><meta property="og:title" content={title}/><meta property="og:description" content={desc}/><meta property="og:url" content={canonical}/><meta name="twitter:card" content="summary_large_image"/><script type="application/ld+json">{JSON.stringify({'@context':'https://schema.org','@type':'HomeAndConstructionBusiness',name:COMPANY.name,email:COMPANY.email,telephone:COMPANY.phone,address:{'@type':'PostalAddress',addressLocality:'Pune',addressRegion:'Maharashtra',addressCountry:'IN'},areaServed:'Pune, Maharashtra',description:desc})}</script></Helmet>}
function ScrollTop(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo(0,0)},[pathname]);return null}
function Header(){const [open,setOpen]=useState(false);const [scrolled,setScrolled]=useState(false);useEffect(()=>{const onScroll=()=>setScrolled(window.scrollY>12);onScroll();window.addEventListener('scroll',onScroll,{passive:true});return()=>window.removeEventListener('scroll',onScroll)},[]);return <><div className="topbar"><div className="container topbar-inner"><span>Aluminium Sections • Windows • Doors • Glass Work</span><span><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a><i> | </i><a href={`tel:${COMPANY.phone.replaceAll(' ','')}`}>{COMPANY.phone}</a></span></div></div><header className={`header ${scrolled?'is-scrolled':''}`}><div className="container nav-wrap"><Link className="brand" to="/"><span className="brand-mark">GSM</span><span className="brand-copy"><b>GSM CORPORATION</b><small>ALUMINIUM & GLASS SOLUTIONS</small></span></Link><button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>☰</button><nav className={`nav ${open?'open':''}`}>{[['Home','/'],['About Us','/about'],['Products','/products'],['Services','/services'],['Gallery','/gallery'],['FAQs','/faq'],['Contact','/contact']].map(([label,url])=><NavLink key={url} to={url} onClick={()=>setOpen(false)}>{label}</NavLink>)}<Link className="nav-cta" to="/contact" onClick={()=>setOpen(false)}>Get a Quote <span>↗</span></Link><a className="nav-admin" href="/admin" onClick={()=>setOpen(false)}>Admin Panel <span>↗</span></a></nav></div></header></>}
function Footer(){return <><section className="contact-section"><div className="container contact-grid"><div><div className="eyebrow light"><span/> CONTACT GSM CORPORATION</div><h2>Let's make<br/>your project <em>happen.</em></h2></div><div className="contact-details"><div><small>CALL US</small><a href="tel:+919822501844">{COMPANY.phone}</a><a href="tel:+919325343735">{COMPANY.phone2}</a></div><div><small>EMAIL</small><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></div><div><small>BUSINESS</small><span>Aluminium Section & Glass Work</span><span>{COMPANY.address}</span><span>GSTIN: {COMPANY.gst}</span></div><div><small>QUICK LINKS</small><Link to="/about">About us</Link><Link to="/products">Products</Link><Link to="/services">Services</Link><Link to="/gallery">Gallery</Link><Link to="/faq">FAQs</Link></div></div></div></section><footer className="footer"><div className="container footer-inner"><Link className="brand footer-brand" to="/"><span className="brand-mark">GSM</span><span className="brand-copy"><b>GSM CORPORATION</b><small>ALUMINIUM & GLASS SOLUTIONS</small></span></Link><span>© {new Date().getFullYear()} GSM Corporation. All rights reserved.</span><Link to="/contact">Request an enquiry ↗</Link></div></footer></>}
const rise={hidden:{opacity:0,y:28},show:(delay=0)=>({opacity:1,y:0,transition:{duration:.65,delay,ease:[.22,1,.36,1]}})};
function Reveal({children,className='',delay=0}){const reduce=useReducedMotion();const [seen,setSeen]=useState(false);return <motion.div className={`${className} ${seen?'in-view':''}`} custom={delay} onViewportEnter={()=>setSeen(true)} variants={reduce?{hidden:{opacity:1,y:0},show:{opacity:1,y:0}}:rise} initial="hidden" whileInView="show" viewport={{once:true,amount:.14,margin:'0px 0px -45px 0px'}}>{children}</motion.div>}
function Hero({eyebrow,title,sub,photo}){return <section className="inner-hero" style={{'--hero-image':`url(${photo||products[0][3]})`}}><div className="hero-shade"/><div className="container inner-hero-content"><motion.div initial="hidden" animate="show" variants={{show:{transition:{staggerChildren:.14,delayChildren:.15}}}}><motion.div variants={rise}><div className="eyebrow light"><span/>{eyebrow}</div></motion.div><motion.h1 variants={rise}>{title}</motion.h1><motion.p variants={rise}>{sub}</motion.p></motion.div></div></section>}
function ProductGrid(){const [dynamic,setDynamic]=useState([]);useEffect(()=>{fetch('/api/products').then(r=>r.ok?r.json():[]).then(rows=>{if(rows.length)setDynamic(rows)}).catch(()=>{})},[]);const items=dynamic.length?dynamic.map(p=>[p.name,(p.category||'PRODUCT').toUpperCase(),p.description,p.image||products[0][3]]):products;return <div className="product-grid">{items.map(([name,category,desc,img],i)=><Reveal className="product-card" key={name} delay={(i%4)*.1}><div className="product-photo" style={{backgroundImage:`url('${img}')`}}><span>{String(i+1).padStart(2,'0')} / {category}</span></div><div className="product-info"><h3>{name}</h3><p>{desc}</p><Link to="/contact" state={{product:name}} className="text-link">Enquire about this ↗</Link></div></Reveal>)}</div>}
function Trust(){return <div className="trust-strip"><div className="container trust-grid">{[['✦','Quality-focused work','Attention to detail'],['⌂','Residential & commercial','Solutions for your space'],['◈','Product guidance','Support for your project'],['✓','Enquiry assistance','Talk to our team']].map(x=><div key={x[1]}><span className="trust-icon">{x[0]}</span><b>{x[1]}</b><small>{x[2]}</small></div>)}</div></div>}
function CTA(){return <section className="cta-band"><div className="container cta-inner"><div><div className="eyebrow light"><span/> LET'S DISCUSS YOUR PROJECT</div><h2>Have a requirement in mind?</h2></div><Link className="btn btn-white" to="/contact">Send an Enquiry ↗</Link></div></section>}
function Home(){return <><Meta page="home"/><section className="hero"><div className="hero-shade"/><div className="container hero-content"><motion.div initial="hidden" animate="show" variants={rise}><div className="eyebrow light"><span/> GSM CORPORATION · PUNE</div><h1>Built with precision.<br/>Finished with <em>excellence.</em></h1><p>Aluminium sections, windows, doors and glass work for spaces that deserve lasting quality.</p><div className="hero-actions"><Link className="btn btn-red" to="/contact">Request a Quote ↗</Link><a className="btn btn-outline" href="tel:+919822501844">Call {COMPANY.phone}</a></div><div className="hero-proof"><div><strong>Since 2000</strong><small>Business experience*</small></div><div><strong>Aluminium + Glass</strong><small>Specialist solutions</small></div><div><strong>Pune</strong><small>Get in touch</small></div></div></motion.div></div></section><Trust/><section className="section"><div className="container about-grid"><Reveal className="about-visual"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85" alt="Contemporary interior with large glass windows"/><div className="experience-card"><b>26+</b><span>Years of business<br/>experience*</span></div></Reveal><Reveal className="about-copy"><div className="eyebrow"><span/> FORM MEETS FUNCTION</div><h2>Spaces shaped by<br/><em>light, lines & detail.</em></h2><p className="lead">GSM Corporation works in aluminium sections and glass solutions, helping customers bring practical and elegant ideas to life.</p><p>From window and door requirements to glass work, our focus is on understanding the project, recommending suitable options and delivering work with care.</p><div className="about-points">{[['01','Understand the need','We listen to your project requirements.'],['02','Recommend a solution','Product guidance for your space and budget.'],['03','Stay connected','Clear communication from enquiry onwards.']].map(x=><div key={x[0]}><b>{x[0]}</b><span><strong>{x[1]}</strong><small>{x[2]}</small></span></div>)}</div><Link className="text-link" to="/about">Know more about us ↗</Link></Reveal></div></section><section className="section products-section"><div className="container"><div className="section-heading"><div><div className="eyebrow"><span/> WHAT WE OFFER</div><h2>Products made for<br/><em>the way you live.</em></h2></div><p>Explore our core aluminium and glass offerings. Share your requirements and our team can help you identify the right solution.</p></div><ProductGrid/><div className="center-link"><Link className="text-link" to="/products">Explore all products ↗</Link></div></div></section><section className="section gsm-seo-content">
  <div className="container">
    <div className="eyebrow"><span/> GSM CORPORATION · PUNE</div>
    <h2>Aluminium Windows, Doors & Glass Solutions <em>for Modern Spaces.</em></h2>
    <p className="lead">GSM Corporation provides aluminium windows, aluminium doors, aluminium sections and glass work solutions for residential and commercial spaces in Pune, Maharashtra. We focus on practical designs, quality-conscious materials, customization and clear project communication.</p>
    <p>Every building has different requirements for ventilation, natural lighting, privacy, appearance and functionality. Our team helps customers explore suitable aluminium and glass solutions according to project requirements, preferences and budget.</p>
    <p>From individual residential requirements to larger commercial projects, GSM Corporation aims to make product selection and project enquiries straightforward through responsive communication and product guidance.</p>

    <h2>What Are Aluminium Windows and Why Are They Used?</h2>
    <p>Aluminium windows are window systems made using aluminium frames, glazing, hardware and suitable seals. They are used in homes, apartments, offices and commercial buildings for their clean appearance, practical operation and flexible design options. The right configuration depends on the opening size, location, ventilation needs and selected glazing.</p>

    <h2>Types of Aluminium Windows</h2>
    <p>Different opening styles can be considered to suit the layout and functional needs of a project.</p>
    <ul>
      <li><strong>Sliding Windows:</strong> Panels move horizontally along tracks. They can be useful where an outward or inward opening would take up space.</li>
      <li><strong>Casement Windows:</strong> Hinged panels open inward or outward to provide ventilation and convenient access.</li>
      <li><strong>Fixed Windows:</strong> Non-opening designs are suitable where daylight and views are priorities and ventilation is not required through that opening.</li>
      <li><strong>Combination Windows:</strong> Fixed and opening panels can be combined to meet different ventilation and design requirements.</li>
      <li><strong>Top-Hung Windows:</strong> Hinged at the top, these windows can provide controlled ventilation depending on the selected design.</li>
    </ul>

    <h2>Aluminium Doors for Homes and Commercial Buildings</h2>
    <p>Aluminium doors offer a contemporary frame style and can be configured for different entrances, balconies, partitions and interior spaces. Selection depends on opening dimensions, frequency of use, access needs, hardware and glazing requirements.</p>
    <ul>
      <li><strong>Sliding Doors:</strong> Move along tracks and can suit balconies, patios and spaces where swing clearance is limited.</li>
      <li><strong>Hinged Doors:</strong> Use side hinges and can be considered for regular entrances and room access.</li>
      <li><strong>Aluminium and Glass Doors:</strong> Combine framed panels with glazing for suitable interior and exterior applications.</li>
      <li><strong>Custom Configurations:</strong> Dimensions, panel arrangement, finish and hardware can be discussed for the project.</li>
    </ul>

    <h2>Glass Work and Glazing Solutions</h2>
    <p>Glass can help bring daylight into interiors and create open visual connections between spaces. The appropriate glass type and thickness depend on the application, dimensions, safety requirements, privacy needs and installation conditions. Discuss the intended use with the GSM Corporation team before finalizing specifications.</p>
    <ul>
      <li>Glass applications for doors and windows.</li>
      <li>Interior glass partitions and dividers.</li>
      <li>Glazing for residential and commercial spaces.</li>
      <li>Project-specific glass selection and configuration.</li>
    </ul>

    <h2>Aluminium Sections and Profiles</h2>
    <p>Aluminium sections are used in window, door and fabrication systems. Profile selection can depend on the span, dimensions, design, application and compatible hardware or glazing. GSM Corporation can discuss section requirements and available options based on the project information supplied by the customer.</p>

    <h2>Important Project Considerations</h2>
    <ul>
      <li><strong>Measurements:</strong> Accurate opening measurements help determine suitable product dimensions.</li>
      <li><strong>Opening Style:</strong> Sliding, hinged, fixed or combined arrangements should suit the available space and intended use.</li>
      <li><strong>Glazing:</strong> Glass selection should be based on the application and relevant safety requirements.</li>
      <li><strong>Hardware:</strong> Handles, hinges, rollers and locking arrangements should be compatible with the selected system.</li>
      <li><strong>Finish:</strong> Frame colour and finish can be selected to complement the building design.</li>
      <li><strong>Installation:</strong> Site conditions, alignment, sealing and finishing should be considered during project planning.</li>
    </ul>

    <h2>Benefits of Aluminium Window and Door Systems</h2>
    <ul>
      <li><strong>Contemporary Appearance:</strong> Aluminium frames offer clean lines that work with many architectural styles.</li>
      <li><strong>Design Flexibility:</strong> Different sizes, opening styles and finishes can be considered.</li>
      <li><strong>Practical Maintenance:</strong> Aluminium surfaces are generally straightforward to clean; care depends on the finish and environment.</li>
      <li><strong>Everyday Functionality:</strong> Suitable hardware and correct installation support convenient operation.</li>
      <li><strong>Daylight and Views:</strong> Appropriate frame and glazing configurations can help meet daylight and visibility goals.</li>
    </ul>

    <h2>Applications of Aluminium and Glass Solutions</h2>
    <p>Aluminium windows, doors, sections and glass work can be considered for a wide range of building types and project stages.</p>
    <ul>
      <li>Independent houses and residential apartments.</li>
      <li>Villas and contemporary homes.</li>
      <li>Offices and commercial workplaces.</li>
      <li>Retail shops, showrooms and business premises.</li>
      <li>Hotels and hospitality spaces.</li>
      <li>Interior partitions and renovation projects.</li>
      <li>New construction and property improvement projects.</li>
    </ul>

    <h2>Why Choose GSM Corporation?</h2>
    <p>Choosing windows, doors and glass products involves more than appearance. Dimensions, intended use, opening style, glazing, hardware, finish and installation all contribute to the final result. GSM Corporation focuses on understanding these requirements and helping customers discuss suitable options.</p>
    <ul>
      <li>Product guidance for aluminium and glass requirements.</li>
      <li>Solutions for residential and commercial spaces.</li>
      <li>Discussion of project-specific sizes and configurations.</li>
      <li>Attention to product selection and finishing details.</li>
      <li>Direct communication for project enquiries and quotations.</li>
    </ul>

    <h2>Contact GSM Corporation in Pune</h2>
    <p>Planning a new home, office or renovation project? Contact GSM Corporation to discuss aluminium windows, aluminium doors, aluminium sections and glass work requirements in Pune, Maharashtra. Share your location, approximate dimensions and preferred product so the team can understand your enquiry.</p>
    <p><strong>Phone:</strong> <a href="tel:+919822501844">+91 98225 01844</a> · <a href="tel:+919325343735">+91 93253 43735</a></p>
    <p><strong>Email:</strong> <a href="mailto:gsmc.pune@gmail.com">gsmc.pune@gmail.com</a></p>
    <Link className="btn btn-red" to="/contact">Request a Project Quote ↗</Link>
  </div>
</section>
<CTA/></>}
function About(){return <><Meta page="about"/><Hero eyebrow="WHO WE ARE" title={<>A thoughtful approach to<br/><em>aluminium & glass.</em></>} sub="Learn about GSM Corporation and our commitment to practical, detail-focused solutions for your space."/><section className="section"><div className="container about-grid"><Reveal className="about-visual"><img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85" alt="Modern home architecture with glass and aluminium"/></Reveal><Reveal className="about-copy"><div className="eyebrow"><span/> ABOUT GSM CORPORATION</div><h2>Spaces shaped by<br/><em>light, lines & detail.</em></h2><p className="lead">GSM Corporation works in aluminium sections and glass solutions, helping customers bring practical and elegant ideas to life.</p><p>From window and door requirements to glass work, our focus is on understanding the project, recommending suitable options and delivering work with care. We work with residential and commercial requirements in and around Pune.</p><div className="about-points">{[['01','Understand','We listen to your project requirements.'],['02','Recommend','We discuss suitable products and options.'],['03','Support','We stay connected from enquiry onwards.']].map(x=><div key={x[0]}><b>{x[0]}</b><span><strong>{x[1]}</strong><small>{x[2]}</small></span></div>)}</div></Reveal></div></section><CTA/></>}
function Products(){return <><Meta page="products"/><Hero eyebrow="OUR PRODUCT RANGE" title={<>Products made for<br/><em>everyday performance.</em></>} sub="Explore aluminium windows, doors, sections and glass work for residential and commercial spaces."/><section className="section products-section"><div className="container"><div className="section-heading"><div><div className="eyebrow"><span/> WHAT WE OFFER</div><h2>Explore our <em>products.</em></h2></div><p>Product range, specifications and photographs can be updated after the company shares its approved catalogue.</p></div><ProductGrid/></div></section><CTA/></>}
function Services(){return <><Meta page="services"/><Hero eyebrow="WHAT WE DO" title={<>One partner for your<br/><em>aluminium & glass needs.</em></>} sub="Tell us what you are planning. We will connect with you to understand the scope and discuss the next steps."/><section className="section services-section"><div className="container"><div className="eyebrow light"><span/> OUR SERVICES</div><h2>Solutions for your <em>space.</em></h2><div className="service-list">{services.map((s,i)=><motion.div key={s[0]} initial={{opacity:0,x:-18}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*.08}}><span>{String(i+1).padStart(2,'0')}</span><b>{s[0]}</b><small>{s[1]}</small><Link to="/contact" aria-label={`Enquire about ${s[0]}`}>↗</Link></motion.div>)}</div></div></section><CTA/></>}
function Gallery(){
  const images=[
    ['Contemporary living spaces','Large glazing ideas for bright, open interiors','https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85'],
    ['Modern entryways','Door and frame inspiration for residential architecture','https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85'],
    ['Glass-led architecture','Ideas for bringing daylight into a space','https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85'],
    ['Clean architectural lines','Exterior forms and material combinations','https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=85'],
    ['Warm modern interiors','Interior glazing and partition inspiration','https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85'],
    ['Minimal residential design','Window and façade concepts for modern homes','https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85']
  ];
  return <><Meta page="gallery"/><Hero eyebrow="DESIGN INSPIRATION" title={<>Ideas in glass<br/><em>and aluminium.</em></>} sub="Explore architectural inspiration for windows, doors and glass applications. These are illustrative reference images, not a claim of completed GSM projects."/><section className="section"><div className="container"><div className="section-heading"><div><div className="eyebrow"><span/> THE INSPIRATION GALLERY</div><h2>Spaces, light<br/>and <em>detail.</em></h2></div><p>Use these references to start a conversation about the look, function and requirements of your own project.</p></div><div className="gallery-grid">{images.map(([title,desc,img],i)=><Reveal className="gallery-card" key={title} delay={(i%3)*.12}><img src={img} alt={title}/><div className="gallery-caption"><span>{String(i+1).padStart(2,'0')} / INSPIRATION</span><h3>{title}</h3><p>{desc}</p></div></Reveal>)}</div><p className="gallery-disclaimer"></p></div></section><CTA/></>;
}
function FAQ(){
 const questions=[
  ['What products and solutions does GSM Corporation discuss?','The website lists aluminium windows, aluminium doors, aluminium sections and glass work. Share your project details so the team can understand the requirement.'],
  ['Do you handle residential and commercial requirements?','GSM Corporation presents solutions for both residential and commercial spaces. The exact scope can be discussed after you share the project details.'],
  ['How can I request a quotation?','Use the enquiry form on the Contact page. Include your city, the product or service required and any useful project details. You can also contact the team by phone or email.'],
  ['What information should I include in my enquiry?','If available, include the type of space, approximate dimensions, preferred design, location and expected timeline. You can submit an enquiry even if some details are not yet final.'],
  ['Can I ask about product specifications and options?','Yes. Product specifications and suitable options depend on the project. Contact the team to discuss the requirements and available choices.'],
  ['Where is GSM Corporation located?','The business contact information provided for this website lists Pune, Maharashtra, India. Contact the team to confirm service availability for your location.'],
  ['How will I know if my enquiry was submitted?','After a successful form submission, the website displays a confirmation message. The team can then follow up using the contact details you provide.']
 ];
 return <><Meta page="faq"/><Hero eyebrow="HELP & INFORMATION" title={<>Questions, clearly<br/><em>answered.</em></>} sub="Find useful information about products, project enquiries and how to contact GSM Corporation."/><section className="section"><div className="container faq-layout"><div className="faq-intro"><div className="eyebrow"><span/> FREQUENTLY ASKED QUESTIONS</div><h2>Need a little<br/><em>more clarity?</em></h2><p>Here are answers to common questions. If you need details about a specific project, send the team an enquiry.</p><Link className="btn btn-red" to="/contact">Ask about your project ↗</Link></div><div className="faq-list">{questions.map(([q,a],i)=><Reveal className="faq-item" key={q}><details><summary><span>{String(i+1).padStart(2,'0')}</span>{q}<b>+</b></summary><p>{a}</p></details></Reveal>)}</div></div></section><CTA/></>;
}
function Contact(){const loc=useLocation();const [status,setStatus]=useState('');const [busy,setBusy]=useState(false);const [initial,setInitial]=useState('');useEffect(()=>{setInitial(loc.state?.product||'')},[loc.state]);async function submit(e){e.preventDefault();setBusy(true);setStatus('');const form=e.currentTarget;const payload=Object.fromEntries(new FormData(form));try{const r=await fetch('/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const data=await r.json().catch(()=>({}));if(!r.ok||!data.message)throw new Error(data.message||`Your enquiry could not be sent (error ${r.status}). Please call us instead.`);setStatus(data.message);form.reset();}catch(err){setStatus(err.message)}finally{setBusy(false)}}return <><Meta page="contact"/><Hero eyebrow="START A CONVERSATION" title={<>Tell us what<br/><em>you need.</em></>} sub="Share a few details about your requirement. Our team can contact you to discuss the product and project details."/><section className="section"><div className="container enquiry-grid"><div className="enquiry-copy"><div className="eyebrow"><span/> PREFER TO CALL?</div><h2>Let's discuss<br/><em>your project.</em></h2><p>Contact GSM Corporation directly or send an enquiry using the form. We will get back to you to understand your requirement.</p><div className="direct-contact"><span>PHONE</span><a href="tel:+919822501844">{COMPANY.phone}</a><a href="tel:+919325343735">{COMPANY.phone2}</a><span>EMAIL</span><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a><span>LOCATION</span><b>{COMPANY.address}</b></div></div><form className="enquiry-form" onSubmit={submit}><div className="form-title"><h3>Request a callback</h3><span>* Required fields</span></div><div className="form-row"><label>Full name *<input name="name" required maxLength="100" placeholder="Your name"/></label><label>Mobile number *<input name="mobile" required inputMode="tel" pattern="[+()0-9\\s-]{8,20}" maxLength="20" placeholder="Your contact number"/></label></div><div className="form-row"><label>Email address<input name="email" type="email" maxLength="150" placeholder="you@example.com"/></label><label>City *<input name="city" required maxLength="100" placeholder="Your city"/></label></div><label>Product required *<select name="product" required value={initial} onChange={e=>setInitial(e.target.value)}><option value="" disabled>Select a product or service</option>{[...products.map(p=>p[0]),'Other / Not sure'].map(p=><option key={p}>{p}</option>)}</select></label><label>Tell us about your requirement<textarea name="message" rows="5" maxLength="2000" placeholder="Project type, approximate dimensions, preferred timeline, or any other details..."/></label><button className="btn btn-red submit-btn" disabled={busy}>{busy?'Submitting…':'Submit Enquiry ↗'}</button><p className={`form-message ${status&&!status.startsWith('Thank')?'error':'success'}`} role="status">{status}</p><small className="privacy-note">By submitting, you agree that GSM Corporation may contact you about this enquiry.</small></form></div></section></>}
function ScrollProgress(){const {scrollYProgress}=useScroll();const scaleX=useSpring(scrollYProgress,{stiffness:120,damping:26});return <motion.div className="scroll-progress" style={{scaleX}} aria-hidden="true"/>}
function App(){const location=useLocation();const reduce=useReducedMotion();return <><SmoothScroll/><ScrollTop/><GateIntro/><ScrollProgress/><Header/><AnimatePresence mode="wait"><motion.main key={location.pathname} initial={reduce?false:{opacity:0,y:12,filter:'blur(3px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} exit={reduce?{opacity:1}:{opacity:0,y:-8,filter:'blur(2px)'}} transition={{duration:reduce?0:.32,ease:[.22,1,.36,1]}}><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/products" element={<Products/>}/><Route path="/services" element={<Services/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/faq" element={<FAQ/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes></motion.main></AnimatePresence><Footer/><a className="whatsapp-float" href="https://wa.me/919822501844" target="_blank" rel="noreferrer" aria-label="Chat with GSM Corporation on WhatsApp">◔</a></>}
createRoot(document.getElementById('root')).render(<HelmetProvider><BrowserRouter><App/></BrowserRouter></HelmetProvider>);
