import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, NavLink, Route, Routes } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Network, Server, Cloud, ShieldCheck, Laptop, Headset, Code2, Settings, Menu, X, Mail, Phone, MapPin, CheckCircle2, Building2, Cpu, Workflow, LogIn, LogOut, RefreshCw, Search } from 'lucide-react';
import crm, { recoveryAuth } from './lib/neonClient.js';
import CompanyDocuments from './components/CompanyDocuments.jsx';
import CompanyEmployees from './components/CompanyEmployees.jsx';
import './styles.css';
import qynexaLogo from './assets/qynexa-logo.png';
import photoDataCenter from './assets/data-center.webp';
import photoNetwork from './assets/network-installation.webp';
import photoTeam from './assets/it-consulting-team.webp';
import photoSecurity from './assets/network-security.webp';
import photoSoftware from './assets/software-development.webp';
import photoSupport from './assets/workstation-support.webp';

const servicePhotos = [photoDataCenter, photoSupport, photoTeam, photoNetwork, photoSoftware, photoDataCenter, photoSoftware, photoSecurity];

const phone = '917907533840';
const waLink = `https://wa.me/${phone}?text=${encodeURIComponent('Hello Qynexa Technologies, I would like to enquire about your IT services.')}`;

const services = [
  { icon: Server, title: 'IT Infrastructure', desc: 'Plan, deploy and maintain dependable server, storage and workplace infrastructure.' },
  { icon: Headset, title: 'Managed IT Services', desc: 'Keep business technology running with proactive support, maintenance and IT operations.' },
  { icon: Cloud, title: 'Microsoft 365 & Cloud Solutions', desc: 'Support collaboration, identity, device management and cloud adoption.' },
  { icon: Laptop, title: 'IT Hardware Sales', desc: 'Source business laptops, desktops, servers, storage and essential peripherals.' },
  { icon: Settings, title: 'IT Consulting', desc: 'Make informed technology decisions through assessment, planning and implementation.' },
  { icon: Workflow, title: 'Server Virtualization & Proxmox', desc: 'Consolidate workloads and modernize infrastructure with virtualization solutions.' },
  { icon: Code2, title: 'Software Development', desc: 'Build business websites and tailored web applications around your workflows.' },
  { icon: Network, title: 'Networking & Firewall', desc: 'Design and implement secure wired, wireless and firewall infrastructure.' },
];

function Brand({ footer = false }) {
  return <Link to="/" className={`brand ${footer ? 'brand-footer' : ''}`} aria-label="Qynexa Technologies home">
    <img className="brand-logo" src={qynexaLogo} alt="Qynexa logo"/><span className="brand-copy"><strong>TECHNOLOGIES</strong><small>IT SOLUTIONS & SERVICES</small></span>
  </Link>;
}
function Header() {
  const [open, setOpen] = React.useState(false);
  const links = [['Home','/'],['About Us','/about'],['Services','/services'],['Brands We Support','/partners'],['Contact','/contact']];
  return <header className="header"><div className="container nav-wrap"><Brand/><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button><nav className={open ? 'nav nav-open' : 'nav'}>{links.map(([name,path])=><NavLink key={path} to={path} end={path==='/'} onClick={()=>setOpen(false)}>{name}</NavLink>)}<Link className="btn btn-small" to="/contact" onClick={()=>setOpen(false)}>Request a quote <ArrowUpRight size={16}/></Link></nav></div></header>;
}
function Footer() { return <footer className="footer"><div className="container footer-grid"><div><Brand footer/><p className="footer-note">Practical technology solutions for connected, secure and productive businesses.</p></div><div><h4>Explore</h4><Link to="/about">About us</Link><Link to="/services">Our services</Link><Link to="/partners">Technology ecosystem</Link><Link to="/contact">Contact</Link></div><div><h4>Get in touch</h4><a href="mailto:admin@qynexa.in"><Mail size={16}/> admin@qynexa.in</a><a href="tel:+917907533840"><Phone size={16}/> +91 79075 33840</a><a href={waLink} target="_blank" rel="noreferrer"><Headset size={16}/> WhatsApp us</a></div></div><div className="container copyright"><span>© {new Date().getFullYear()} Qynexa Technologies. All rights reserved.</span><span>IT infrastructure · Cloud · Managed services</span></div></footer> }
function PageIntro({eyebrow,title,desc}) { return <section className="page-intro"><div className="container"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{desc}</p></div></section> }
function ServiceCard({item,index=0}) { const Icon=item.icon; return <article className="service-card"><img className="service-photo" src={servicePhotos[index % servicePhotos.length]} alt={`${item.title} in a professional IT environment`} loading="lazy"/><span className="icon-box"><Icon size={23}/></span><h3>{item.title}</h3><p>{item.desc}</p><Link to="/contact" className="text-link">Discuss your requirement <ArrowUpRight size={16}/></Link></article> }
function Home() { return <><section className="hero"><div className="hero-banner-wrap"><img
  className="hero-banner"
  src={`${import.meta.env.BASE_URL}header-artwork.png`}
  alt="Qynexa Technologies IT solutions"
/></div><div className="hero-grid"></div><div className="container hero-inner"><div className="hero-copy"><span className="eyebrow eyebrow-light"><span className="eyebrow-dot"/> IT SOLUTIONS & SERVICES</span><h1>Technology that moves your <em>business forward.</em></h1><p>Reliable IT infrastructure, cloud, networking and managed technology services to help your business work smarter and grow confidently.</p><div className="hero-actions"><Link to="/contact" className="btn btn-white">Talk to our team <ArrowRight size={17}/></Link><Link to="/services" className="btn btn-outline-light">Explore services</Link></div><div className="hero-trust"><span><CheckCircle2 size={16}/> Business-focused solutions</span><span><CheckCircle2 size={16}/> End-to-end IT support</span></div></div><div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="hero-core"><Cpu size={58}/><span>IT<br/>SOLUTIONS</span></div><div className="float-card float-one"><Server/><span>Infrastructure</span></div><div className="float-card float-two"><Cloud/><span>Cloud services</span></div><div className="float-card float-three"><ShieldCheck/><span>Security</span></div></div></div><div className="hero-bottom"><div className="container hero-bottom-inner"><span>IT INFRASTRUCTURE</span><i></i><span>CLOUD SOLUTIONS</span><i></i><span>MANAGED SERVICES</span><i></i><span>SOFTWARE</span></div></div></section><section className="microsoft-highlight"><div className="container microsoft-highlight-inner"><div className="microsoft-mark" aria-hidden="true"><span></span><span></span><span></span><span></span></div><div><span className="eyebrow">Microsoft Cloud</span><h2>Authorised Microsoft Cloud Partner & Reseller</h2><p>Microsoft cloud licensing, deployment and support to help your organisation work securely and productively.</p></div><Link to="/contact" className="btn">Enquire about Microsoft solutions <ArrowUpRight size={16}/></Link></div></section><section className="section"><div className="container"><div className="section-heading"><div><span className="eyebrow">What we do</span><h2>Technology services built around <em>your business.</em></h2></div><p>From everyday IT support to infrastructure projects, we help organizations make technology work better.</p></div><div className="service-grid">{services.slice(0,4).map((s,i)=><ServiceCard key={s.title} item={s} index={i}/>)}</div><div className="center-action"><Link to="/services" className="btn btn-outline">View all services <ArrowRight size={17}/></Link></div></div></section><section className="section section-soft"><div className="container split"><div className="visual-panel"><div className="visual-ring"></div><div className="visual-center"><Network size={54}/><strong>CONNECTED<br/>BUSINESS</strong></div><div className="visual-label label-a">Infrastructure</div><div className="visual-label label-b">Cloud & security</div></div><div className="split-copy"><span className="eyebrow">Why Qynexa</span><h2>A dependable technology partner for every stage of growth.</h2><p>We bring together practical IT expertise and business-focused thinking to help simplify your technology environment.</p><ul className="check-list"><li><CheckCircle2/> Solutions aligned with business needs</li><li><CheckCircle2/> Clear communication and support</li><li><CheckCircle2/> Scalable technology foundations</li><li><CheckCircle2/> One partner across multiple IT needs</li></ul><Link to="/about" className="text-link">Get to know us <ArrowUpRight size={16}/></Link></div></div></section><section className="cta-band"><div className="container cta-inner"><div><span className="eyebrow eyebrow-light">Let's work together</span><h2>Have an IT project in mind?</h2><p>Tell us what your business needs. We'll help you explore the next step.</p></div><Link to="/contact" className="btn btn-white">Request a consultation <ArrowRight size={17}/></Link></div></section></> }
function About() { return <><PageIntro eyebrow="About Qynexa" title={<>Technology with a <em>business-first</em> mindset.</>} desc="Qynexa Technologies helps businesses build, manage and improve their technology environments with practical, business-focused IT solutions."/><section className="section"><div className="container split"><div className="split-copy"><span className="eyebrow">Who we are</span><h2>Making business technology simpler, stronger and more useful.</h2><p>We bring together IT infrastructure, cloud, networking, hardware and software capabilities to support organizations through their technology journey.</p><p>Our approach is practical: understand the requirement, recommend the right solution and support implementation with clear communication.</p></div><div className="about-highlight"><Building2 size={38}/><span className="eyebrow">Our commitment</span><h3>Technology that works for you</h3><p>Practical recommendations, dependable implementation and responsive support for your business.</p></div></div></section><section className="section section-soft"><div className="container"><div className="section-heading"><div><span className="eyebrow">Our approach</span><h2>Built on practical <em>principles.</em></h2></div></div><div className="value-grid"><article><span>01</span><h3>Understand</h3><p>Start with your business goals, existing environment and real requirements.</p></article><article><span>02</span><h3>Recommend</h3><p>Identify suitable technologies and clear implementation options.</p></article><article><span>03</span><h3>Deliver</h3><p>Focus on dependable deployment, communication and ongoing support.</p></article></div></div></section></> }
function Services() { return <><PageIntro eyebrow="Our capabilities" title={<>IT solutions for the way <em>business works.</em></>} desc="Explore our services across infrastructure, cloud, networking, hardware and software. Contact us to discuss a solution for your organization."/><section className="section"><div className="container"><div className="service-grid service-grid-all">{services.map((s,i)=><ServiceCard key={s.title} item={s} index={i}/>)}</div></div></section><section className="cta-band"><div className="container cta-inner"><div><h2>Not sure what you need?</h2><p>Share your requirement and we'll help identify a suitable approach.</p></div><Link to="/contact" className="btn btn-white">Talk to us <ArrowRight size={17}/></Link></div></section></> }
function Partners() { const brands=[
  ['Microsoft','microsoft','Software & cloud'],['Dell Technologies','dell','Computers & servers'],['Lenovo','lenovo','Computers & devices'],['HP','hp','Computers & printers'],['Intel','intel','Processors & platforms'],['AMD','amd','Processors & graphics'],['ASUS','asus','Computers & components'],['Acer','acer','Computers & displays'],
  ['Cisco','cisco','Networking'],['Fortinet','fortinet','Network security'],['TP-Link','tplink','Networking'],['Ubiquiti','ubiquiti','Wireless & networking'],['D-Link','dlink','Networking'],['Netgear','netgear','Networking'],['MikroTik','mikrotik','Routing & wireless'],['Logitech','logitech','Peripherals & collaboration'],
  ['Samsung','samsung','Displays & storage'],['Epson','epson','Printers & imaging'],['Canon','canon','Printers & imaging'],['Brother','brother','Printers & devices'],['Seagate','seagate','Storage'],['Western Digital','westerndigital','Storage'],['Synology','synology','NAS & backup'],['Proxmox','proxmox','Virtualization'],['VMware','vmware','Virtualization']
 ]; return <><PageIntro eyebrow="Brands & technologies we support" title={<>Support across the technology brands <em>you rely on.</em></>} desc="We provide IT support, deployment, troubleshooting and implementation assistance across a wide range of hardware, networking, security and software technologies."/><section className="section"><div className="container"><div className="partner-note"><ShieldCheck size={25}/><p>Qynexa Technologies is an authorised Microsoft Cloud Partner and reseller. For the other brands shown, we provide support, deployment, troubleshooting and implementation services; this does not imply authorised reseller or partner status with those manufacturers. All trademarks and logos belong to their respective owners.</p></div><div className="microsoft-partner-card"><div className="microsoft-mark" aria-hidden="true"><span></span><span></span><span></span><span></span></div><div><strong>Authorised Microsoft Cloud Partner & Reseller</strong><p>Ask us about Microsoft 365, cloud subscriptions, deployment and ongoing support.</p></div><Link to="/contact" className="text-link">Contact us <ArrowUpRight size={15}/></Link></div><div className="partner-grid">{brands.map(([name,slug,category])=><div className="partner-card" key={slug}><div className="partner-logo-stage"><img className="partner-logo-img" src={`https://cdn.simpleicons.org/${slug}`} alt={`${name} logo`} loading="lazy" onError={e=>{e.currentTarget.style.display='none';e.currentTarget.nextSibling.style.display='block';}}/><span className="partner-logo-fallback" style={{display:'none'}}>{name}</span></div><strong className="partner-brand-name">{name}</strong><small>{category}</small></div>)}</div><p className="muted center-text">Need help with another brand or product? <Link to="/contact" className="inline-link">Contact our team.</Link></p></div></section></> }
function Contact() { const [form,setForm]=React.useState({name:'',company:'',email:'',phone:'',service:'',message:''}); const [status,setStatus]=React.useState(''); const update=e=>setForm({...form,[e.target.name]:e.target.value}); async function submit(e){e.preventDefault();setStatus('');if(!crm){setStatus('The enquiry form is ready, but Neon is not configured yet. Please use the email or WhatsApp contact options below.');return;}const {error}=await crm.from('enquiries').insert([{...form,source:'website'}]);if(error){setStatus('We could not submit your enquiry. Please email admin@qynexa.in or contact us on WhatsApp.');}else{setStatus('Thank you. Your enquiry has been submitted successfully.');setForm({name:'',company:'',email:'',phone:'',service:'',message:''});}}
return <><PageIntro eyebrow="Contact us" title={<>Let's find the right solution <em>for your business.</em></>} desc="Tell us about your IT requirement, project or support needs. Our team will get back to you."/><section className="section"><div className="container contact-layout"><div className="contact-info"><span className="eyebrow">Get in touch</span><h2>Start a conversation.</h2><p>Reach out for service enquiries, IT procurement, project discussions or a quotation.</p><a className="contact-item" href="mailto:admin@qynexa.in"><span><Mail/></span><div><small>Email</small><strong>admin@qynexa.in</strong></div></a><a className="contact-item" href="tel:+917907533840"><span><Phone/></span><div><small>Phone / WhatsApp</small><strong>+91 79075 33840</strong></div></a><a className="contact-item" href={waLink} target="_blank" rel="noreferrer"><span><Headset/></span><div><small>WhatsApp</small><strong>Chat with our team <ArrowUpRight size={14}/></strong></div></a><div className="contact-parent"><Building2 size={18}/><span>Qynexa Technologies<br/><small>IT SOLUTIONS & SERVICES</small></span></div></div><form className="contact-form" onSubmit={submit}><h3>Send an enquiry</h3><p>Fields marked * are required.</p><div className="form-grid"><label>Full name *<input required name="name" value={form.name} onChange={update} placeholder="Your name"/></label><label>Company name<input name="company" value={form.company} onChange={update} placeholder="Your organization"/></label><label>Business email *<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@company.com"/></label><label>Phone number<input name="phone" value={form.phone} onChange={update} placeholder="Your contact number"/></label><label className="full-field">Service required<select name="service" value={form.service} onChange={update}><option value="">Select a service</option>{services.map(s=><option key={s.title}>{s.title}</option>)}<option>Other / Not sure</option></select></label><label className="full-field">How can we help? *<textarea required name="message" value={form.message} onChange={update} rows="5" placeholder="Describe your requirement..."/></label></div><button className="btn" type="submit">Submit enquiry <ArrowRight size={17}/></button>{status&&<div className="form-status" role="status">{status}</div>}<small className="privacy-note">Your information will be used to respond to this enquiry.</small></form></div></section></> }

function AdminPortal() {
  const [session,setSession]=React.useState(null);
  const [email,setEmail]=React.useState('admin@qynexa.in');
  const [password,setPassword]=React.useState('');
  const [loading,setLoading]=React.useState(true);
  const [busy,setBusy]=React.useState(false);
  const [resetBusy,setResetBusy]=React.useState(false);
  const [resetStatus,setResetStatus]=React.useState('');
  const [error,setError]=React.useState('');
  const [isAdmin,setIsAdmin]=React.useState(false);
  const [enquiries,setEnquiries]=React.useState([]);
  const [filter,setFilter]=React.useState('all');
  const [search,setSearch]=React.useState('');
  const [manualEntryOpen,setManualEntryOpen]=React.useState(false);
  const [manualEntryBusy,setManualEntryBusy]=React.useState(false);
  const [manualEntry,setManualEntry]=React.useState({name:'',company:'',email:'',phone:'',service:'',message:''});
  const [customerEditOpen,setCustomerEditOpen]=React.useState(false);
  const [customerEditBusy,setCustomerEditBusy]=React.useState(false);
  const [customerEdit,setCustomerEdit]=React.useState({name:'',company:'',email:'',phone:'',service:'',message:''});
  const [notice,setNotice]=React.useState('');
  const [detailsDraft,setDetailsDraft]=React.useState({});
  const [savingDetails,setSavingDetails]=React.useState({});
  const [quoteDraft,setQuoteDraft]=React.useState({});
  const [savingQuote,setSavingQuote]=React.useState({});
  const [quoteItems,setQuoteItems]=React.useState({});
  const [quoteGst,setQuoteGst]=React.useState({});
  const [quoteTerms,setQuoteTerms]=React.useState({});
  const [selectedEnquiryId,setSelectedEnquiryId]=React.useState(null);
  const [customerPOs,setCustomerPOs]=React.useState([]);
  const [salesOrders,setSalesOrders]=React.useState([]);
  const [poNumber,setPoNumber]=React.useState('');
  const [poDate,setPoDate]=React.useState(new Date().toISOString().slice(0,10));
  const [poFile,setPoFile]=React.useState(null);
  const [poNotes,setPoNotes]=React.useState('');
  const [poBusy,setPoBusy]=React.useState(false);
  const [invoices,setInvoices]=React.useState([]);
  const [invoiceBuyer,setInvoiceBuyer]=React.useState({});
  const [invoiceBusy,setInvoiceBusy]=React.useState(false);
  const [invoiceErrors,setInvoiceErrors]=React.useState({});
  const [invoiceEditOpen,setInvoiceEditOpen]=React.useState({});
  const [invoiceEditDraft,setInvoiceEditDraft]=React.useState({});
  const [invoiceSaveBusy,setInvoiceSaveBusy]=React.useState(false);
  const selectedEnquiry=enquiries.find(item=>item.id===selectedEnquiryId)||null;
  React.useEffect(()=>{if(!selectedEnquiryId||!session||!isAdmin)return;let active=true;(async()=>{const [p,s,iv]=await Promise.all([crm.from('customer_purchase_orders').select('*').eq('enquiry_id',selectedEnquiryId).order('created_at',{ascending:false}),crm.from('sales_orders').select('*').eq('enquiry_id',selectedEnquiryId).order('created_at',{ascending:false}),crm.from('invoices').select('*').eq('enquiry_id',selectedEnquiryId).order('created_at',{ascending:false})]);if(!active)return;if(p.error||s.error||iv.error){setError(p.error?.message||s.error?.message||iv.error?.message);return;}setCustomerPOs(p.data||[]);setSalesOrders(s.data||[]);setInvoices(iv.data||[]);})();return()=>{active=false;};},[selectedEnquiryId,session,isAdmin]);

  const verifyAndLoad=React.useCallback(async currentSession=>{
    setSession(currentSession);
    if(!currentSession){setIsAdmin(false);setEnquiries([]);setLoading(false);return;}
    const {data:member,error:memberError}=await crm.from('admin_users').select('user_id').eq('user_id',currentSession.user.id).maybeSingle();
    if(memberError||!member){setIsAdmin(false);setError('This account is not authorised to access the administrator portal.');setLoading(false);return;}
    setIsAdmin(true);
    const {data,error:loadError}=await crm.from('enquiries').select('*').order('created_at',{ascending:false});
    if(loadError)setError('Unable to load enquiries: '+loadError.message);
    else {setEnquiries(data||[]);setError('');}
    setLoading(false);
  },[]);

  React.useEffect(()=>{
    if(!crm){setError('Neon is not configured.');setLoading(false);return;}
    let active=true;
    crm.auth.getSession().then(({data})=>{if(active)verifyAndLoad(data.session);});
    const {data:{subscription}}=crm.auth.onAuthStateChange((_event,nextSession)=>{if(active)verifyAndLoad(nextSession);});
    return ()=>{active=false;subscription.unsubscribe();};
  },[verifyAndLoad]);

  async function signIn(e){
    e.preventDefault();setBusy(true);setError('');
    const {data,error:loginError}=await crm.auth.signInWithPassword({email:email.trim(),password});
    if(loginError){setError(loginError.message);setBusy(false);return;}
    await verifyAndLoad(data.session);setPassword('');setBusy(false);
  }

  async function sendPasswordReset(){
    const target=email.trim();
    if(!target){setError('Enter your administrator email address first.');return;}
    setResetBusy(true);setError('');setResetStatus('');
    try{
      const {error:resetError}=await recoveryAuth.requestPasswordReset({email:target,redirectTo:window.location.origin+'/admin/reset-password'});
      if(resetError)setError(resetError.message||'Could not request a password reset.');
      else setResetStatus('If this email is registered, a password reset link has been sent.');
    }catch(resetError){setError(resetError.message||'Could not request a password reset.');}
    finally{setResetBusy(false);}
  }
  async function signOut(){await crm.auth.signOut();setSession(null);setIsAdmin(false);setEnquiries([]);}
  async function addManualEnquiry(e){
    e.preventDefault();
    if(!manualEntry.name.trim()||(!manualEntry.email.trim()&&!manualEntry.phone.trim())){setError('Enter the customer name and at least an email address or phone number.');return;}
    setManualEntryBusy(true);setError('');setNotice('');
    const payload={name:manualEntry.name.trim(),company:manualEntry.company.trim(),email:manualEntry.email.trim()||null,phone:manualEntry.phone.trim()||null,service:manualEntry.service.trim(),message:manualEntry.message.trim()||'Customer added manually.',source:'manual',status:'new'};
    const {data,error:insertError}=await crm.from('enquiries').insert(payload).select().single();
    setManualEntryBusy(false);
    if(insertError){setError('Could not add customer/enquiry: '+insertError.message);return;}
    setEnquiries(old=>[data,...old]);setFilter('all');setSearch('');
    setManualEntry({name:'',company:'',email:'',phone:'',service:'',message:''});setManualEntryOpen(false);
    setSelectedEnquiryId(data.id);setNotice('Customer and manual enquiry added successfully.');
  }
  function startCustomerEdit(item){
    setCustomerEdit({name:item.name||'',company:item.company||'',email:item.email||'',phone:item.phone||'',service:item.service||'',message:item.message||''});
    setCustomerEditOpen(true);setError('');setNotice('');
  }
  async function saveCustomerEdit(e){
    e.preventDefault();
    if(!selectedEnquiry)return;
    if(!customerEdit.name.trim()||(!customerEdit.email.trim()&&!customerEdit.phone.trim())){setError('Enter the customer name and at least a phone number or email address.');return;}
    setCustomerEditBusy(true);setError('');setNotice('');
    const payload={name:customerEdit.name.trim(),company:customerEdit.company.trim()||null,email:customerEdit.email.trim()||null,phone:customerEdit.phone.trim()||null,service:customerEdit.service.trim()||null,message:customerEdit.message.trim()||'Customer details updated manually.'};
    const {error:updateError}=await crm.from('enquiries').update(payload).eq('id',selectedEnquiry.id);
    setCustomerEditBusy(false);
    if(updateError){setError('Could not update customer details: '+updateError.message);return;}
    setEnquiries(old=>old.map(row=>row.id===selectedEnquiry.id?{...row,...payload}:row));
    setCustomerEditOpen(false);setNotice('Customer details updated successfully.');
  }
  async function refresh(){setNotice('');const {data,error:loadError}=await crm.from('enquiries').select('*').order('created_at',{ascending:false});if(loadError)setError(loadError.message);else{setEnquiries(data||[]);setError('');setNotice('Enquiries refreshed.');}}
  async function updateStatus(id,status){
    const {error:updateError}=await crm.from('enquiries').update({status}).eq('id',id);
    if(updateError){setError('Could not update status: '+updateError.message);return;}
    setEnquiries(old=>old.map(item=>item.id===id?{...item,status}:item));
    setNotice('Enquiry status updated.');
  }
  function editDetails(item,field,value){setDetailsDraft(old=>({...old,[item.id]:{internal_notes:item.internal_notes||'',follow_up_at:item.follow_up_at||'',...(old[item.id]||{}),[field]:value}}));}
  async function saveDetails(item){
    const draft=detailsDraft[item.id]||{internal_notes:item.internal_notes||'',follow_up_at:item.follow_up_at||''};
    setSavingDetails(old=>({...old,[item.id]:true}));setError('');setNotice('');
    const payload={internal_notes:draft.internal_notes||null,follow_up_at:draft.follow_up_at||null};
    const {error:saveError}=await crm.from('enquiries').update(payload).eq('id',item.id);
    setSavingDetails(old=>({...old,[item.id]:false}));
    if(saveError){setError('Could not save enquiry notes/follow-up: '+saveError.message);return;}
    setEnquiries(old=>old.map(row=>row.id===item.id?{...row,...payload}:row));
    setDetailsDraft(old=>{const next={...old};delete next[item.id];return next;});
    setNotice('Internal notes and follow-up saved.');
  }
  function editQuote(item,field,value){setQuoteDraft(old=>({...old,[item.id]:{quote_number:item.quote_number||'',quote_amount:item.quote_amount??'',quote_valid_until:item.quote_valid_until||'',quote_status:item.quote_status||'not_prepared',...(old[item.id]||{}),[field]:value}}));}
  function getQuoteItems(item){return quoteItems[item.id]||item.quote_items||[{description:item.service||'IT services',quantity:1,rate:Number(item.quote_amount)||0}];}
  function changeQuoteItem(item,index,field,value){const rows=[...getQuoteItems(item)];rows[index]={...rows[index],[field]:value};setQuoteItems(old=>({...old,[item.id]:rows}));}
  function addQuoteItem(item){setQuoteItems(old=>({...old,[item.id]:[...getQuoteItems(item),{description:'',quantity:1,rate:0}]}));}
  function removeQuoteItem(item,index){setQuoteItems(old=>({...old,[item.id]:getQuoteItems(item).filter((_,i)=>i!==index)}));}
  function quoteTotal(item){return getQuoteItems(item).reduce((sum,row)=>sum+(Number(row.quantity)||0)*(Number(row.rate)||0),0);}
  function printQuotation(item){
    const rows=getQuoteItems(item), gst=Number(quoteGst[item.id]??item.quote_gst_rate??18), subtotal=rows.reduce((sum,row)=>sum+(Number(row.quantity)||0)*(Number(row.rate)||0),0), tax=subtotal*gst/100, total=subtotal+tax;
    const esc=v=>String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
    const money=v=>'₹'+Number(v||0).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
    const html='<!doctype html><html><head><meta charset="utf-8"><title>Quotation '+esc(item.quote_number||'')+'</title><style>body{font:14px Arial,sans-serif;color:#23352a;margin:36px}header{display:flex;justify-content:space-between;border-bottom:3px solid #168354;padding-bottom:18px}h1{color:#176b49;margin:0 0 6px}.muted{color:#66756a}.meta,.totals{margin:24px 0}table{width:100%;border-collapse:collapse;margin-top:22px}th{background:#e9f1e9;text-align:left}th,td{padding:11px;border:1px solid #d6dfd6}.right{text-align:right}.totals{margin-left:auto;width:310px}.totals div{display:flex;justify-content:space-between;padding:6px}.grand{font-weight:bold;font-size:18px;border-top:2px solid #176b49}.terms{white-space:pre-wrap;margin-top:28px}.foot{margin-top:50px;border-top:1px solid #ddd;padding-top:12px;color:#68776b;font-size:12px}@media print{button{display:none}body{margin:18mm}}</style></head><body><header><div><h1>Qynexa Technologies</h1><div class="muted">IT Solutions & Services</div><div>admin@qynexa.in</div></div><div class="right"><h2>QUOTATION</h2><div>Quote No: '+esc(item.quote_number||'—')+'</div><div>Date: '+new Date().toLocaleDateString('en-IN')+'</div><div>Valid until: '+esc((quoteDraft[item.id]?.quote_valid_until??item.quote_valid_until)||'—')+'</div></div></header><section class="meta"><h3>Prepared for</h3><b>'+esc(item.name)+'</b><div>'+esc(item.company||'')+'</div><div>'+esc(item.email)+'</div><div>'+esc(item.phone||'')+'</div></section><table><thead><tr><th>#</th><th>Description</th><th class="right">Qty</th><th class="right">Rate</th><th class="right">Amount</th></tr></thead><tbody>'+rows.map((row,i)=>'<tr><td>'+(i+1)+'</td><td>'+esc(row.description)+'</td><td class="right">'+Number(row.quantity||0)+'</td><td class="right">'+money(row.rate)+'</td><td class="right">'+money((Number(row.quantity)||0)*(Number(row.rate)||0))+'</td></tr>').join('')+'</tbody></table><div class="totals"><div><span>Subtotal</span><b>'+money(subtotal)+'</b></div><div><span>GST ('+gst+'%)</span><b>'+money(tax)+'</b></div><div class="grand"><span>Total</span><b>'+money(total)+'</b></div></div><section class="terms"><h3>Terms & Conditions</h3>'+esc(quoteTerms[item.id]??item.quote_terms??'Prices are valid until the date mentioned above. Work will commence after written acceptance of this quotation.')+'</section><div class="foot">Thank you for considering Qynexa Technologies. This quotation is subject to the terms stated above.</div><script>window.onload=()=>window.print()<\/script></body></html>';
    const win=window.open('','_blank');if(!win){setError('Please allow pop-ups for this site to print the quotation.');return;}win.document.write(html);win.document.close();
  }
  async function saveQuote(item){
    const draft=quoteDraft[item.id]||{quote_number:item.quote_number||'',quote_amount:item.quote_amount??'',quote_valid_until:item.quote_valid_until||'',quote_status:item.quote_status||'not_prepared'};
    const amount=quoteTotal(item);
    if(getQuoteItems(item).some(row=>!String(row.description||'').trim()||Number(row.quantity)<=0||Number(row.rate)<0)){setError('Each quotation line needs a description, quantity above zero and a non-negative rate.');return;}
    const gst=Number(quoteGst[item.id]??item.quote_gst_rate??18);
    if(!Number.isFinite(gst)||gst<0||gst>100){setError('Enter a valid GST percentage between 0 and 100.');return;}
    setSavingQuote(old=>({...old,[item.id]:true}));setError('');setNotice('');
    const payload={quote_number:draft.quote_number.trim()||null,quote_amount:amount,quote_valid_until:draft.quote_valid_until||null,quote_status:draft.quote_status,quote_items:getQuoteItems(item),quote_gst_rate:gst,quote_terms:quoteTerms[item.id]??item.quote_terms??null};
    const {error:saveError}=await crm.from('enquiries').update(payload).eq('id',item.id);
    setSavingQuote(old=>({...old,[item.id]:false}));
    if(saveError){setError('Could not save quotation details: '+saveError.message);return;}
    setEnquiries(old=>old.map(row=>row.id===item.id?{...row,...payload}:row));
    setQuoteDraft(old=>{const next={...old};delete next[item.id];return next;});
    setNotice('Quotation details saved.');
  }

  async function receiveCustomerPO(){
    if(!selectedEnquiry||!poNumber.trim()){setError('Enter the customer PO number.');return;}
    if(selectedEnquiry.quote_status!=='accepted'){setError('Mark the quotation as Accepted and save it before recording the customer PO.');return;}
    setPoBusy(true);setError('');setNotice('');
    let documentPath=null;
    if(poFile){
      const safeName=poFile.name.replace(/[^a-zA-Z0-9._-]/g,'_');
      documentPath=selectedEnquiry.id+'/'+Date.now()+'-'+safeName;
      const {error:uploadError}=await crm.storage.from('customer-pos').upload(documentPath,poFile,{upsert:false});
      if(uploadError){setPoBusy(false);setError('PO upload failed: '+uploadError.message);return;}
    }
    const {data:po,error:poError}=await crm.from('customer_purchase_orders').insert({enquiry_id:selectedEnquiry.id,quote_number:selectedEnquiry.quote_number||null,customer_po_number:poNumber.trim(),po_date:poDate||null,document_path:documentPath,notes:poNotes||null,created_by:session.user.id}).select().single();
    if(poError){setPoBusy(false);setError('Could not save customer PO: '+poError.message);return;}
    const subtotal=Number(selectedEnquiry.quote_amount)||0,gstRate=Number(selectedEnquiry.quote_gst_rate)||0,gstAmount=subtotal*gstRate/100;
    const soNumber='QYN-SO-'+new Date().getFullYear()+'-'+Date.now().toString().slice(-7);
    const {data:so,error:soError}=await crm.from('sales_orders').insert({enquiry_id:selectedEnquiry.id,customer_po_id:po.id,sales_order_number:soNumber,order_date:new Date().toISOString().slice(0,10),status:'confirmed',items:selectedEnquiry.quote_items||[],subtotal,gst_rate:gstRate,gst_amount:gstAmount,total_amount:subtotal+gstAmount,created_by:session.user.id}).select().single();
    setPoBusy(false);
    if(soError){setError('Customer PO saved, but Sales Order creation failed: '+soError.message+' You can retry after checking the Sales Orders table.');setCustomerPOs(old=>[po,...old]);return;}
    setCustomerPOs(old=>[po,...old]);setSalesOrders(old=>[so,...old]);setPoNumber('');setPoFile(null);setPoNotes('');setNotice('Customer PO recorded and Qynexa Sales Order '+soNumber+' created.');
  }
  function invoiceFinancials(rows,buyerStateCode){
    const sameState=String(buyerStateCode||'').trim()==='29';
    let taxable=0,cgst=0,sgst=0,igst=0;
    const items=(rows||[]).map(row=>{
      const qty=Number(row.quantity)||0,rate=Number(row.rate)||0,taxRate=Number(row.gst_rate??row.tax_rate??18),amount=qty*rate,tax=amount*taxRate/100;
      taxable+=amount;
      if(sameState){cgst+=tax/2;sgst+=tax/2;}else{igst+=tax;}
      return {...row,hsn_sac:row.hsn_sac||row.hsn||'',gst_rate:taxRate,amount};
    });
    return {items,taxable,cgst,sgst,igst,total:taxable+cgst+sgst+igst,gst_type:sameState?'intra':'inter'};
  }
  function invoiceNumber(){
    const now=new Date(),fyStart=now.getMonth()+1>=4?now.getFullYear():now.getFullYear()-1,fyEnd=String(fyStart+1).slice(-2);
    return 'QYN/'+String(fyStart).slice(-2)+'-'+fyEnd+'/'+now.getTime().toString().slice(-8);
  }
  function getInvoiceItems(so){
    const draft=invoiceBuyer[so.id]||{};
    return draft.invoice_items||((so.items||[]).map(row=>({...row,hsn_sac:row.hsn_sac||row.hsn||'',gst_rate:Number(row.gst_rate??row.tax_rate??so.gst_rate??18)})));
  }
  function updateInvoiceItem(so,index,field,value){
    const rows=[...getInvoiceItems(so)];rows[index]={...rows[index],[field]:value};
    setInvoiceBuyer(old=>({...old,[so.id]:{...(old[so.id]||{}),invoice_items:rows}}));
  }
  function addInvoiceItem(so){
    setInvoiceBuyer(old=>({...old,[so.id]:{...(old[so.id]||{}),invoice_items:[...getInvoiceItems(so),{description:'',hsn_sac:'',quantity:1,unit:'Nos',rate:0,gst_rate:18}]}}));
  }
  function removeInvoiceItem(so,index){
    setInvoiceBuyer(old=>({...old,[so.id]:{...(old[so.id]||{}),invoice_items:getInvoiceItems(so).filter((_,i)=>i!==index)}}));
  }
  async function createInvoice(so){
    if(!selectedEnquiry||!so)return;
    const failInvoice=message=>{setInvoiceErrors(old=>({...old,[so.id]:message}));setError(message);};
    setInvoiceErrors(old=>({...old,[so.id]:''}));
    const draft=invoiceBuyer[so.id]||{},buyerName=(draft.buyer_name??selectedEnquiry.name).trim(),stateCode=String(draft.buyer_state_code??'').trim();
    const rows=getInvoiceItems(so).map(row=>({...row,hsn_sac:row.hsn_sac||'',gst_rate:Number(row.gst_rate??18)}));
    if(!buyerName){failInvoice('Enter the buyer legal name before generating the invoice.');return;}
    if(!/^\d{2}$/.test(stateCode)||!String(draft.buyer_state??'').trim()){failInvoice('Enter the buyer state and its correct two-digit GST state code before generating the invoice.');return;}
    if(!rows.length||rows.some(row=>!String(row.description||'').trim()||!Number.isFinite(Number(row.quantity))||Number(row.quantity)<=0||!Number.isFinite(Number(row.rate))||Number(row.rate)<0||!Number.isFinite(Number(row.gst_rate))||Number(row.gst_rate)<0||Number(row.gst_rate)>100)){failInvoice('Check every product: enter a description, quantity above zero, a valid pre-GST price and a GST rate from 0 to 100.');return;}
    if(!session?.user?.id){failInvoice('Your administrator session has expired. Please sign out and sign in again.');return;}
    const totals=invoiceFinancials(rows,stateCode),number=invoiceNumber();
    setInvoiceBusy(true);setError('');setNotice('');
    try{
      const payload={enquiry_id:selectedEnquiry.id,sales_order_id:so.id,invoice_number:number,invoice_date:new Date().toISOString().slice(0,10),buyer_name:buyerName,buyer_company:draft.buyer_company??selectedEnquiry.company??null,buyer_address:draft.buyer_address||null,buyer_gstin:draft.buyer_gstin||null,buyer_state:draft.buyer_state,buyer_state_code:stateCode,consignee_name:draft.consignee_name||buyerName,consignee_address:draft.consignee_address||draft.buyer_address||null,consignee_gstin:draft.consignee_gstin||draft.buyer_gstin||null,consignee_state:draft.consignee_state||draft.buyer_state||'Karnataka',consignee_state_code:draft.consignee_state_code||stateCode,place_of_supply:draft.buyer_state,payment_terms:draft.payment_terms||'As agreed',eway_bill_number:draft.eway_bill_number||null,delivery_note:draft.delivery_note||null,dispatch_details:draft.dispatch_details||null,items:totals.items,taxable_value:totals.taxable,gst_type:totals.gst_type,cgst_amount:totals.cgst,sgst_amount:totals.sgst,igst_amount:totals.igst,total_amount:totals.total,amount_paid:0,balance_amount:totals.total,status:'unpaid',declaration:'We declare that this invoice shows the actual price of the goods/services described and that all particulars are true and correct.',created_by:session.user.id};
      const {data,error:insertError}=await crm.from('invoices').insert(payload).select().single();
      if(insertError){failInvoice('Could not create invoice: '+insertError.message);return;}
      setInvoices(old=>[data,...old]);setNotice('GST tax invoice '+number+' created successfully.');printTaxInvoice(data);
    }catch(err){failInvoice('Invoice generation failed: '+(err?.message||String(err)));}
    finally{setInvoiceBusy(false);}
  }
  function startInvoiceEdit(inv){
    setInvoiceEditDraft(old=>({...old,[inv.id]:{eway_bill_number:inv.eway_bill_number||'',delivery_note:inv.delivery_note||'',dispatch_details:inv.dispatch_details||''}}));
    setInvoiceEditOpen(old=>({...old,[inv.id]:true}));
  }
  async function saveInvoiceDispatch(inv){
    const draft=invoiceEditDraft[inv.id]||{};
    setInvoiceSaveBusy(true);setError('');setNotice('');
    const patch={eway_bill_number:draft.eway_bill_number?.trim()||null,delivery_note:draft.delivery_note?.trim()||null,dispatch_details:draft.dispatch_details?.trim()||null,updated_at:new Date().toISOString()};
    const {data,error:updateError}=await crm.from('invoices').update(patch).eq('id',inv.id).select().single();
    setInvoiceSaveBusy(false);
    if(updateError){setError('Could not update invoice dispatch details: '+updateError.message);return;}
    setInvoices(old=>old.map(item=>item.id===data.id?data:item));
    setInvoiceEditOpen(old=>({...old,[inv.id]:false}));
    setNotice('Invoice '+data.invoice_number+' dispatch details updated. Use Print / Save PDF to print the revised invoice.');
  }
  function printTaxInvoice(inv){
    const esc=v=>String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
    const money=v=>'₹'+Number(v||0).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
    const rows=inv.items||[],same=inv.gst_type==='intra';
    const body=rows.map((r,i)=>'<tr><td>'+(i+1)+'</td><td>'+esc(r.description)+'</td><td>'+esc(r.hsn_sac||'—')+'</td><td class="num">'+Number(r.quantity||0)+' '+esc(r.unit||'Nos')+'</td><td class="num">'+money(r.rate)+'</td><td class="num">'+money(r.amount??Number(r.quantity||0)*Number(r.rate||0))+'</td></tr>').join('');
    const html='<!doctype html><html><head><meta charset="utf-8"><title>Tax Invoice '+esc(inv.invoice_number)+'</title><style>*{box-sizing:border-box}body{font:12px Arial,sans-serif;color:#17251d;margin:24px}.invoice-page{border:1.5px solid #333;padding:14px;min-height:calc(100vh - 48px)}h1{font-size:20px;margin:0 0 4px;color:#116b49}.top{text-align:center;border-bottom:2px solid #167c55;padding-bottom:10px}.top h2{font-size:17px;margin:0 0 12px}.grid{display:grid;grid-template-columns:1fr 1fr;border:1px solid #555}.cell{padding:8px;border:1px solid #aaa;min-height:34px}.rowtitle{font-weight:bold;color:#174d39;margin-bottom:4px}table{width:100%;border-collapse:collapse;margin-top:14px}th,td{border:1px solid #777;padding:7px;vertical-align:top}th{background:#edf3ef}.num{text-align:right;white-space:nowrap}.summary{width:360px;margin:12px 0 12px auto}.summary div{display:flex;justify-content:space-between;padding:4px}.total{font-weight:bold;border-top:2px solid #176b49;font-size:14px}.bottom{display:grid;grid-template-columns:1fr 1fr;margin-top:22px;min-height:115px}.sign{border:1px solid #777;padding:10px;text-align:right;display:flex;flex-direction:column;justify-content:space-between}.declaration{border:1px solid #777;padding:10px}.small{font-size:10px;color:#56635b}@media print{body{margin:10mm}}</style></head><body><main class="invoice-page"><div class="top"><h2>Tax Invoice</h2><h1>Qynexa Technologies</h1><div class="small">(Additional trade name of Qynexa Enterprises)</div><div>Unit 101, Oxford Towers, 139/88, Old Airport Road, Kodihalli, Bengaluru Urban, Karnataka - 560008</div><div>GSTIN: 29FASPB4742R1ZR | State: Karnataka | Code: 29</div><div>admin@qynexa.in | +91 79075 33840</div></div><div class="grid"><div class="cell"><div class="rowtitle">Buyer (Bill To)</div><b>'+esc(inv.buyer_name)+'</b><div>'+esc(inv.buyer_company||'')+'</div><div>'+esc(inv.buyer_address||'')+'</div><div>GSTIN: '+esc(inv.buyer_gstin||'—')+'</div><div>State: '+esc(inv.buyer_state||'')+' ('+esc(inv.buyer_state_code||'')+')</div></div><div class="cell"><div><b>Invoice No:</b> '+esc(inv.invoice_number)+'</div><div><b>Date:</b> '+esc(inv.invoice_date)+'</div><div><b>Sales Order:</b> '+esc(inv.sales_order_id)+'</div><div><b>Payment Terms:</b> '+esc(inv.payment_terms||'—')+'</div><div><b>Place of Supply:</b> '+esc(inv.place_of_supply||'')+' ('+esc(inv.place_of_supply_code||'')+')</div></div><div class="cell"><div class="rowtitle">Consignee (Ship To)</div><b>'+esc(inv.consignee_name||inv.buyer_name)+'</b><div>'+esc(inv.consignee_address||inv.buyer_address||'')+'</div><div>GSTIN: '+esc(inv.consignee_gstin||'—')+'</div><div>State: '+esc(inv.consignee_state||'')+' ('+esc(inv.consignee_state_code||'')+')</div></div><div class="cell"><b>e-Way Bill No:</b> '+esc(inv.eway_bill_number||'—')+'<br/><b>Delivery Note:</b> '+esc(inv.delivery_note||'—')+'<br/><b>Dispatch:</b> '+esc(inv.dispatch_details||'—')+'</div></div><table><thead><tr><th>Sl No.</th><th>Description of Goods / Services</th><th>HSN/SAC</th><th>Quantity</th><th>Rate</th><th>Amount</th></tr></thead><tbody>'+body+'</tbody></table><div class="summary"><div><span>Taxable Value</span><b>'+money(inv.taxable_value)+'</b></div>'+(same?'<div><span>CGST</span><b>'+money(inv.cgst_amount)+'</b></div><div><span>SGST</span><b>'+money(inv.sgst_amount)+'</b></div>':'<div><span>IGST</span><b>'+money(inv.igst_amount)+'</b></div>')+'<div class="total"><span>Total Invoice Value</span><b>'+money(inv.total_amount)+'</b></div><div><span>Amount Paid</span><b>'+money(inv.amount_paid)+'</b></div><div><span>Balance Due</span><b>'+money(inv.balance_amount)+'</b></div></div><div class="bottom"><div class="declaration"><b>Declaration</b><p>'+esc(inv.declaration||'')+'</p><div class="small">This is a computer generated invoice.</div></div><div class="sign"><b>For Qynexa Technologies</b><div>Authorised Signatory</div></div></div><script>window.onload=()=>window.print()<\\/script></main></body></html>';
    const win=window.open('','_blank');if(!win){setError('Please allow pop-ups to print the tax invoice.');return;}win.document.write(html);win.document.close();
  }
  async function openPODocument(path){
    const {data,error:linkError}=await crm.storage.from('customer-pos').createSignedUrl(path,300);
    if(linkError){setError('Could not open PO document: '+linkError.message);return;}
    window.open(data.signedUrl,'_blank','noopener,noreferrer');
  }

  const visible=enquiries.filter(item=>(filter==='all'||(item.status||'new')===filter)&&[item.name,item.company,item.email,item.phone,item.service,item.message].some(v=>(v||'').toLowerCase().includes(search.toLowerCase())));
  if(loading)return <section className="section"><div className="container admin-shell"><p>Checking Company Login session…</p></div></section>;
  if(!session||!isAdmin)return <section className="section admin-section"><div className="container admin-shell admin-login"><span className="eyebrow">Qynexa Technologies</span><h1>Company Login</h1><p>Sign in with your existing authorised credentials to manage customer enquiries, billing and company operations.</p><form className="contact-form" onSubmit={signIn}><label>Email address<input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Password<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)}/></label><button className="btn" disabled={busy||!crm} type="submit"><LogIn size={17}/>{busy?'Signing in…':'Sign in'}</button><button className="btn btn-outline" disabled={busy||resetBusy} type="button" onClick={sendPasswordReset}>{resetBusy?'Sending reset link...':'Forgot password?'}</button>{resetStatus&&<div className="form-status" role="status">{resetStatus}</div>}{error&&<div className="form-status" role="alert">{error}</div>}</form><small className="privacy-note">Access is restricted to authorised Company Login accounts.</small></div></section>;
  return <section className="section admin-section"><div className="container admin-shell"><div className="admin-heading"><div><span className="eyebrow">Qynexa Technologies · Company workspace</span><h1>Customer & Billing</h1><p>Signed in as {session.user.email}</p></div><div className="admin-heading-actions"><Link className="btn btn-outline" to="/admin/documents">Company Documents</Link><Link className="btn btn-outline" to="/admin/employees">Employees & permissions</Link><button className="btn btn-outline" onClick={signOut}><LogOut size={16}/> Sign out</button></div></div>{(error||notice)&&<div className="form-status" role={error?"alert":"status"}>{error||notice}</div>}<div className="admin-toolbar"><div className="admin-search"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search enquiries…"/></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All statuses</option><option value="new">New</option><option value="contacted">Contacted</option><option value="quoted">Quoted</option><option value="closed">Closed</option></select><button className="btn btn-outline" onClick={refresh}><RefreshCw size={16}/> Refresh</button><button className="btn" type="button" onClick={()=>setManualEntryOpen(v=>!v)}>{manualEntryOpen?"Cancel":"+ Add customer / manual enquiry"}</button></div>{manualEntryOpen&&<form className="contact-form manual-entry-form" onSubmit={addManualEnquiry}><h3>Add customer / manual enquiry</h3><p>Enter the customer's details to create a new record in the enquiry dashboard.</p><div className="form-grid"><label>Customer name *<input required value={manualEntry.name} onChange={e=>setManualEntry(old=>({...old,name:e.target.value}))} placeholder="Full name"/></label><label>Company name<input value={manualEntry.company} onChange={e=>setManualEntry(old=>({...old,company:e.target.value}))} placeholder="Company / organisation"/></label><label>Email address<input type="email" value={manualEntry.email} onChange={e=>setManualEntry(old=>({...old,email:e.target.value}))} placeholder="Email address"/></label><label>Phone number<input value={manualEntry.phone} onChange={e=>setManualEntry(old=>({...old,phone:e.target.value}))} placeholder="Phone / WhatsApp number"/></label><label className="full-field">Service required<input value={manualEntry.service} onChange={e=>setManualEntry(old=>({...old,service:e.target.value}))} placeholder="IT support, Microsoft 365, hardware, etc."/></label><label className="full-field">Requirement / enquiry notes<textarea rows="3" value={manualEntry.message} onChange={e=>setManualEntry(old=>({...old,message:e.target.value}))} placeholder="Add the customer's requirement or discussion notes"/></label></div><small className="privacy-note">Customer name and at least one contact method (email or phone) are required. The record will be marked as New and tagged as Manual.</small><button className="btn" type="submit" disabled={manualEntryBusy}>{manualEntryBusy?"Saving…":"Save customer / enquiry"}</button></form>}{error&&<div className="form-status" role="alert">{error}</div>}{notice&&<p className="admin-notice">{notice}</p>}<div className="admin-summary"><strong>{enquiries.length}</strong><span>Total enquiries</span><strong>{enquiries.filter(x=>(x.status||'new')==='new').length}</strong><span>New enquiries</span></div>{selectedEnquiry? <div className="customer-workspace">
    <div className="workspace-top"><button className="btn btn-outline" onClick={()=>setSelectedEnquiryId(null)}>← Back to enquiries</button><div><span className="eyebrow">Customer & Billing workspace</span><h2>{selectedEnquiry.name}</h2><p>{selectedEnquiry.company||'Individual customer'} · {selectedEnquiry.email||'No email provided'} {selectedEnquiry.phone?'· '+selectedEnquiry.phone:''}</p></div><span className="workspace-status">{selectedEnquiry.status||'new'}</span></div>
    <div className="workspace-card"><div className="workspace-section-title"><div><span className="eyebrow">Customer record</span><h3>Customer details</h3></div><button type="button" className="btn btn-outline" onClick={()=>customerEditOpen?setCustomerEditOpen(false):startCustomerEdit(selectedEnquiry)}>{customerEditOpen?'Cancel':'Edit customer details'}</button></div>{customerEditOpen&&<form className="contact-form" onSubmit={saveCustomerEdit}><div className="form-grid"><label>Customer name *<input required value={customerEdit.name} onChange={e=>setCustomerEdit(old=>({...old,name:e.target.value}))}/></label><label>Company name<input value={customerEdit.company} onChange={e=>setCustomerEdit(old=>({...old,company:e.target.value}))}/></label><label>Email address (optional)<input type="email" value={customerEdit.email} onChange={e=>setCustomerEdit(old=>({...old,email:e.target.value}))} placeholder="Optional"/></label><label>Phone number<input value={customerEdit.phone} onChange={e=>setCustomerEdit(old=>({...old,phone:e.target.value}))} placeholder="Phone / WhatsApp"/></label><label className="full-field">Service required<input value={customerEdit.service} onChange={e=>setCustomerEdit(old=>({...old,service:e.target.value}))}/></label><label className="full-field">Requirement / enquiry notes<textarea rows="3" value={customerEdit.message} onChange={e=>setCustomerEdit(old=>({...old,message:e.target.value}))}/></label></div><small className="privacy-note">Email is optional. Please provide at least one contact method: phone number or email address.</small><button className="btn" type="submit" disabled={customerEditBusy}>{customerEditBusy?'Saving…':'Save customer details'}</button></form>}</div>
    <div className="workspace-tabs"><span>Enquiry details</span><span>Follow-up</span><span>Quotation</span></div>
    <div className="workspace-grid">
      <div className="workspace-card"><h3>Enquiry details</h3><p><b>Requirement:</b> {selectedEnquiry.service||'Not specified'}</p><p><b>Received:</b> {selectedEnquiry.created_at?new Date(selectedEnquiry.created_at).toLocaleString():'—'}</p><p className="workspace-message">{selectedEnquiry.message}</p><label>Status<select value={selectedEnquiry.status||'new'} onChange={e=>updateStatus(selectedEnquiry.id,e.target.value)}><option value="new">New</option><option value="contacted">Contacted</option><option value="quoted">Quoted</option><option value="closed">Closed</option></select></label></div>
      <div className="workspace-card"><h3>Internal notes & follow-up</h3><label>Internal notes<textarea rows="5" placeholder="Record customer discussions and requirements…" value={(detailsDraft[selectedEnquiry.id]?.internal_notes??selectedEnquiry.internal_notes??'')} onChange={e=>editDetails(selectedEnquiry,'internal_notes',e.target.value)}/></label><label>Follow-up date<input type="date" value={(detailsDraft[selectedEnquiry.id]?.follow_up_at??selectedEnquiry.follow_up_at??'')} onChange={e=>editDetails(selectedEnquiry,'follow_up_at',e.target.value)}/></label><button className="btn admin-save-btn" disabled={!!savingDetails[selectedEnquiry.id]} onClick={()=>saveDetails(selectedEnquiry)}>{savingDetails[selectedEnquiry.id]?'Saving…':'Save details'}</button></div>
    </div>
    <div className="workspace-card workspace-quotation"><div className="workspace-section-title"><div><span className="eyebrow">Commercial documents</span><h3>Quotation builder</h3></div><span className="workspace-hint">Create and manage a quotation for this customer</span></div>
      <div className="quote-fields"><label>Quote number<input value={(quoteDraft[selectedEnquiry.id]?.quote_number??selectedEnquiry.quote_number??'')} onChange={e=>editQuote(selectedEnquiry,'quote_number',e.target.value)} placeholder="e.g. QTN-2026-001"/></label><label>Valid until<input type="date" value={(quoteDraft[selectedEnquiry.id]?.quote_valid_until??selectedEnquiry.quote_valid_until??'')} onChange={e=>editQuote(selectedEnquiry,'quote_valid_until',e.target.value)}/></label><label>Quote status<select value={(quoteDraft[selectedEnquiry.id]?.quote_status??selectedEnquiry.quote_status??'not_prepared')} onChange={e=>editQuote(selectedEnquiry,'quote_status',e.target.value)}><option value="not_prepared">Not prepared</option><option value="draft">Draft</option><option value="sent">Sent</option><option value="accepted">Accepted</option><option value="rejected">Rejected</option><option value="expired">Expired</option></select></label></div>
      <div className="quote-line-items"><div className="quote-line-heading"><strong>Line items</strong><span>Description · Quantity · Rate (INR)</span></div>{getQuoteItems(selectedEnquiry).map((row,index)=><div className="quote-line" key={index}><input aria-label="Item description" placeholder="Description" value={row.description} onChange={e=>changeQuoteItem(selectedEnquiry,index,'description',e.target.value)}/><input aria-label="Quantity" type="number" min="0.01" step="0.01" value={row.quantity} onChange={e=>changeQuoteItem(selectedEnquiry,index,'quantity',e.target.value)}/><input aria-label="Rate" type="number" min="0" step="0.01" value={row.rate} onChange={e=>changeQuoteItem(selectedEnquiry,index,'rate',e.target.value)}/><button type="button" className="quote-remove" onClick={()=>removeQuoteItem(selectedEnquiry,index)} disabled={getQuoteItems(selectedEnquiry).length===1}>×</button></div>)}<button type="button" className="quote-add" onClick={()=>addQuoteItem(selectedEnquiry)}>+ Add item</button></div>
      <div className="quote-fields"><label>GST %<input type="number" min="0" max="100" step="0.01" value={quoteGst[selectedEnquiry.id]??selectedEnquiry.quote_gst_rate??18} onChange={e=>setQuoteGst(old=>({...old,[selectedEnquiry.id]:e.target.value}))}/></label><label>Terms & conditions<textarea rows="3" value={quoteTerms[selectedEnquiry.id]??selectedEnquiry.quote_terms??'Prices are valid until the date mentioned above. Work will commence after written acceptance of this quotation.'} onChange={e=>setQuoteTerms(old=>({...old,[selectedEnquiry.id]:e.target.value}))}/></label></div>
      <div className="quote-total-preview">Subtotal: ₹{quoteTotal(selectedEnquiry).toLocaleString('en-IN')}<br/>Total incl. GST: ₹{(quoteTotal(selectedEnquiry)*(1+Number(quoteGst[selectedEnquiry.id]??selectedEnquiry.quote_gst_rate??18)/100)).toLocaleString('en-IN',{maximumFractionDigits:2})}</div>
      <div className="workspace-actions"><button className="btn" disabled={!!savingQuote[selectedEnquiry.id]} onClick={()=>saveQuote(selectedEnquiry)}>{savingQuote[selectedEnquiry.id]?'Saving…':'Save quotation'}</button><button type="button" className="btn btn-outline" onClick={()=>printQuotation(selectedEnquiry)}>Print / Save PDF</button></div>
    </div>

    <div className="workspace-card workspace-orders"><div className="workspace-section-title"><div><span className="eyebrow">Order processing</span><h3>Customer Purchase Order</h3></div><span className="workspace-hint">Record the customer's official PO after quotation acceptance</span></div>
      {selectedEnquiry.quote_status!=='accepted'&&<p className="po-warning">Accept and save the quotation above before recording a customer PO.</p>}
      <div className="po-entry-grid"><label>Customer PO number<input value={poNumber} onChange={e=>setPoNumber(e.target.value)} placeholder="Customer's PO reference"/></label><label>PO date<input type="date" value={poDate} onChange={e=>setPoDate(e.target.value)}/></label><label>Customer PO document (PDF/image)<input type="file" accept=".pdf,.png,.jpg,.jpeg,.webp" onChange={e=>setPoFile(e.target.files?.[0]||null)}/></label></div>
      <label className="po-notes-label">Notes<textarea rows="2" value={poNotes} onChange={e=>setPoNotes(e.target.value)} placeholder="Optional PO notes"/></label>
      <button className="btn" disabled={poBusy||selectedEnquiry.quote_status!=='accepted'} onClick={receiveCustomerPO}>{poBusy?'Processing…':'Record PO & create Sales Order'}</button>
      <p className="workspace-hint">This records the customer's PO and creates a linked internal Qynexa Sales Order using the accepted quotation's saved items and totals.</p>
      <h3 className="orders-subheading">Received customer POs</h3>{customerPOs.length===0?<p className="workspace-hint">No customer POs recorded yet.</p>:<div className="document-list">{customerPOs.map(po=><div key={po.id}><b>{po.customer_po_number}</b><span>{po.po_date||'Date not provided'}</span>{po.document_path&&<button className="quote-add" onClick={()=>openPODocument(po.document_path)}>Open uploaded PO</button>}</div>)}</div>}
      <h3 className="orders-subheading">Qynexa Sales Orders</h3>{salesOrders.length===0?<p className="workspace-hint">No sales orders generated yet.</p>:<div className="document-list">{salesOrders.map(so=><div key={so.id}><b>{so.sales_order_number}</b><span>{so.status} · ₹{Number(so.total_amount).toLocaleString('en-IN',{minimumFractionDigits:2})}</span><small>Order date: {so.order_date}</small></div>)}</div>}
    </div>
    <div className="workspace-card workspace-orders">
      <h3 className="orders-subheading">GST Tax Invoices</h3>
      {salesOrders.length===0?<p className="workspace-hint">Create a Sales Order first to generate an invoice.</p>:<div className="invoice-create-list">{salesOrders.map(so=><div className="invoice-create-card" key={so.id}><div><b>{so.sales_order_number}</b><small>Order total: ₹{Number(so.total_amount).toLocaleString('en-IN',{minimumFractionDigits:2})}</small></div><div className="invoice-buyer-fields"><label>Buyer legal name<input value={invoiceBuyer[so.id]?.buyer_name??selectedEnquiry.name} onChange={e=>setInvoiceBuyer(old=>({...old,[so.id]:{...(old[so.id]||{}),buyer_name:e.target.value}}))}/></label><label>Buyer GSTIN<input value={invoiceBuyer[so.id]?.buyer_gstin??''} onChange={e=>setInvoiceBuyer(old=>({...old,[so.id]:{...(old[so.id]||{}),buyer_gstin:e.target.value}}))} placeholder="Optional"/></label><label>Billing address<input value={invoiceBuyer[so.id]?.buyer_address??''} onChange={e=>setInvoiceBuyer(old=>({...old,[so.id]:{...(old[so.id]||{}),buyer_address:e.target.value}}))} placeholder="Buyer billing address"/></label><label>Buyer state<input value={invoiceBuyer[so.id]?.buyer_state??''} onChange={e=>setInvoiceBuyer(old=>({...old,[so.id]:{...(old[so.id]||{}),buyer_state:e.target.value}}))}/></label><label>State code<input value={invoiceBuyer[so.id]?.buyer_state_code??''} onChange={e=>setInvoiceBuyer(old=>({...old,[so.id]:{...(old[so.id]||{}),buyer_state_code:e.target.value}}))}/></label><label>Payment terms<input value={invoiceBuyer[so.id]?.payment_terms??'As agreed'} onChange={e=>setInvoiceBuyer(old=>({...old,[so.id]:{...(old[so.id]||{}),payment_terms:e.target.value}}))}/></label><label>E-Way Bill No.<input value={invoiceBuyer[so.id]?.eway_bill_number??''} onChange={e=>setInvoiceBuyer(old=>({...old,[so.id]:{...(old[so.id]||{}),eway_bill_number:e.target.value}}))} placeholder="If applicable"/></label><label>Delivery Note No.<input value={invoiceBuyer[so.id]?.delivery_note??''} onChange={e=>setInvoiceBuyer(old=>({...old,[so.id]:{...(old[so.id]||{}),delivery_note:e.target.value}}))} placeholder="Delivery challan / note reference"/></label><label>Dispatch details<input value={invoiceBuyer[so.id]?.dispatch_details??''} onChange={e=>setInvoiceBuyer(old=>({...old,[so.id]:{...(old[so.id]||{}),dispatch_details:e.target.value}}))} placeholder="Transporter, mode, vehicle / LR number"/></label></div><div className="workspace-card"><h4>Invoice products & GST calculation</h4><p className="workspace-hint">Enter each product's unit price excluding GST. GST will be calculated automatically using the rate entered for that product.</p><div className="quote-line-heading"><strong>Product / service</strong><span>Qty · Unit price before GST (₹) · GST %</span></div>{getInvoiceItems(so).map((row,index)=><div className="quote-line" key={index}><input aria-label="Product description" placeholder="Product / service description" value={row.description||''} onChange={e=>updateInvoiceItem(so,index,'description',e.target.value)}/><input aria-label="Quantity" type="number" min="0.01" step="0.01" value={row.quantity??1} onChange={e=>updateInvoiceItem(so,index,'quantity',e.target.value)}/><input aria-label="Unit price excluding GST" type="number" min="0" step="0.01" value={row.rate??0} onChange={e=>updateInvoiceItem(so,index,'rate',e.target.value)}/><input aria-label="GST rate percentage" type="number" min="0" max="100" step="0.01" value={row.gst_rate??18} onChange={e=>updateInvoiceItem(so,index,'gst_rate',e.target.value)}/><button type="button" className="quote-remove" onClick={()=>removeInvoiceItem(so,index)} disabled={getInvoiceItems(so).length===1}>×</button></div>)}<button type="button" className="quote-add" onClick={()=>addInvoiceItem(so)}>+ Add product / service</button><div className="quote-total-preview">{(()=>{const rows=getInvoiceItems(so);const taxable=rows.reduce((sum,row)=>sum+(Number(row.quantity)||0)*(Number(row.rate)||0),0);const tax=rows.reduce((sum,row)=>sum+(Number(row.quantity)||0)*(Number(row.rate)||0)*(Number(row.gst_rate)||0)/100,0);return <>Taxable value (before GST): ₹{taxable.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})}<br/>GST amount: ₹{tax.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})}<br/>Total including GST: ₹{(taxable+tax).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})}</>;})()}</div></div><button className="btn" disabled={invoiceBusy} onClick={()=>createInvoice(so)}>{invoiceBusy?'Creating invoice…':'Generate GST Tax Invoice'}</button>{invoiceErrors[so.id]&&<div className="form-status" role="alert">{invoiceErrors[so.id]}</div>}</div>)}</div>}
      {invoices.length>0&&<div className="document-list">{invoices.map(inv=><div className="invoice-history-item" key={inv.id}><div className="invoice-history-heading"><b>{inv.invoice_number}</b><span>{inv.invoice_date} · ₹{Number(inv.total_amount).toLocaleString('en-IN',{minimumFractionDigits:2})} · {inv.status}</span><button className="quote-add" onClick={()=>printTaxInvoice(inv)}>Print / Save PDF</button><button className="quote-add" onClick={()=>invoiceEditOpen[inv.id]?setInvoiceEditOpen(old=>({...old,[inv.id]:false})):startInvoiceEdit(inv)}>{invoiceEditOpen[inv.id]?'Cancel':'Edit Invoice'}</button></div>{invoiceEditOpen[inv.id]&&<div className="invoice-buyer-fields"><label>E-Way Bill No.<input value={invoiceEditDraft[inv.id]?.eway_bill_number??''} onChange={e=>setInvoiceEditDraft(old=>({...old,[inv.id]:{...(old[inv.id]||{}),eway_bill_number:e.target.value}}))}/></label><label>Delivery Note No.<input value={invoiceEditDraft[inv.id]?.delivery_note??''} onChange={e=>setInvoiceEditDraft(old=>({...old,[inv.id]:{...(old[inv.id]||{}),delivery_note:e.target.value}}))}/></label><label>Dispatch details<input value={invoiceEditDraft[inv.id]?.dispatch_details??''} onChange={e=>setInvoiceEditDraft(old=>({...old,[inv.id]:{...(old[inv.id]||{}),dispatch_details:e.target.value}}))}/></label><button className="btn" disabled={invoiceSaveBusy} onClick={()=>saveInvoiceDispatch(inv)}>{invoiceSaveBusy?'Saving…':'Save invoice details'}</button></div>}</div>)}</div>}
    </div>
  </div> : visible.length===0?<div className="admin-empty">No enquiries match your search.</div>:<div className="admin-table-wrap"><table className="admin-table admin-list-table"><thead><tr><th>Customer</th><th>Requirement</th><th>Received</th><th>Status</th><th>Quotation</th><th>Action</th></tr></thead><tbody>{visible.map(item=><tr key={item.id}><td><strong>{item.name}</strong><small>{item.company||'—'}</small><a href={'mailto:'+item.email}>{item.email}</a>{item.phone&&<small>{item.phone}</small>}</td><td>{item.service||'Not specified'}</td><td>{item.created_at?new Date(item.created_at).toLocaleString():'—'}</td><td><span className="workspace-status">{item.status||'new'}</span></td><td>{item.quote_number||'Not created'}<small>{item.quote_amount!=null?'₹'+Number(item.quote_amount).toLocaleString('en-IN'):'—'}</small></td><td><button className="btn admin-open-btn" onClick={()=>setSelectedEnquiryId(item.id)}>Open customer →</button></td></tr>)}</tbody></table></div>}</div></section>;
}


function PasswordReset(){
  const token=new URLSearchParams(window.location.search).get('token');
  const invalid=Boolean(new URLSearchParams(window.location.search).get('error'))||!token;
  const [password,setPassword]=React.useState('');
  const [confirm,setConfirm]=React.useState('');
  const [busy,setBusy]=React.useState(false);
  const [error,setError]=React.useState('');
  const [status,setStatus]=React.useState('');
  async function submit(e){
    e.preventDefault();setError('');setStatus('');
    if(password!==confirm){setError('The passwords do not match.');return;}
    setBusy(true);
    try{
      const {error:resetError}=await recoveryAuth.resetPassword({newPassword:password,token});
      if(resetError)setError(resetError.message||'This reset link is invalid or expired.');
      else{setStatus('Your password has been set. Return to the administrator login and sign in with it.');setPassword('');setConfirm('');}
    }catch(resetError){setError(resetError.message||'This reset link is invalid or expired.');}
    finally{setBusy(false);}
  }
  return <section className="section admin-section"><div className="container admin-shell admin-login"><span className="eyebrow">Qynexa Technologies</span><h1>Set a new password</h1>{invalid?<div className="form-status" role="alert">This password reset link is invalid or expired. Return to Company Login and request another link.</div>:<form className="contact-form" onSubmit={submit}><p>Choose a new password for your Company Login account.</p><label>New password<input type="password" autoComplete="new-password" minLength={8} maxLength={128} required value={password} onChange={e=>setPassword(e.target.value)}/></label><label>Confirm new password<input type="password" autoComplete="new-password" minLength={8} maxLength={128} required value={confirm} onChange={e=>setConfirm(e.target.value)}/></label><button className="btn" type="submit" disabled={busy}>{busy?'Saving...':'Set password'}</button>{error&&<div className="form-status" role="alert">{error}</div>}{status&&<div className="form-status" role="status">{status}</div>}</form>}<Link className="text-link" to="/admin">Return to Company Login</Link></div></section>;
}

function NotFound(){return <PageIntro eyebrow="Page not found" title="We couldn't find that page." desc="Please use the navigation to continue exploring Qynexa Technologies."/>}
function App(){return <BrowserRouter basename={import.meta.env.BASE_URL}><Header/><main><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/partners" element={<Partners/>}/><Route path="/contact" element={<Contact/>}/><Route path="/admin/reset-password" element={<PasswordReset/>}/><Route path="/admin" element={<AdminPortal/>}/><Route path="/admin/documents" element={<CompanyDocuments/>}/><Route path="/admin/employees" element={<CompanyEmployees/>}/><Route path="*" element={<NotFound/>}/></Routes></main><Footer/><a className="whatsapp-float" href={waLink} target="_blank" rel="noreferrer" aria-label="Chat with Qynexa on WhatsApp"><Headset size={23}/></a></BrowserRouter>}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);

