import Link from 'next/link';
import Image from 'next/image';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';

export default function Home() {
  return (
    <>
      

<section className="relative py-24 overflow-hidden">
<div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
<div className="flex flex-col gap-8">
<div>
<span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
<span className="relative flex h-2 w-2">
<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
<span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
</span>
                            Fast-Track Your Launch
                        </span>
</div>
<h1 className="text-5xl lg:text-7xl font-black tracking-tighter leading-[1.1]">
                        We Build Custom Software <br/>
<span className="text-primary">10x Faster with Bubble.</span>
</h1>
<p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
    Scale your startup or automate your enterprise without the technical debt. We build powerful, logic-heavy web applications using Bubble's advanced no-code capabilities.
</p>
<div className="flex flex-wrap gap-4">
<a href="/contact" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-bold transition-all glow-primary text-center inline-block">
    Start Your Project
</a>
<a href="/portfolio" className="border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 px-8 py-4 rounded-lg font-bold transition-all text-center inline-block">
    View Portfolio
</a>
</div>
</div>
<div className="relative flex justify-center lg:justify-end">
<div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full animate-pulse"></div>
<div className="relative glass rounded-2xl overflow-hidden border border-primary/20 w-full shadow-2xl p-10 flex items-center justify-center bg-slate-50 dark:bg-slate-900/80 aspect-square group hover:border-primary/50 transition-all duration-500">
  {/* Floating decoration dots */}
  <div className="absolute top-4 left-4 w-2 h-2 rounded-full bg-primary/40 animate-ping" style={{animationDelay: '0s'}}></div>
  <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-primary/40 animate-ping" style={{animationDelay: '1s'}}></div>
  <div className="absolute bottom-4 left-4 w-2 h-2 rounded-full bg-primary/40 animate-ping" style={{animationDelay: '2s'}}></div>
  <img
    src="/images/hero-architecture.svg"
    alt="No-Code Architecture Diagram"
    width={480}
    height={480}
    className="w-full h-auto object-contain max-h-[85%] drop-shadow-2xl group-hover:scale-105 transition-transform duration-700 dark:invert-[0.15] dark:brightness-110"
  />
</div>
</div>
</div>
</section>


<section className="py-24 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300" id="services">
<div className="max-w-7xl mx-auto px-6">
<div className="text-center mb-16">
<h2 className="text-3xl font-bold tracking-tight mb-4">No-Code Services</h2>
<p className="text-slate-600 dark:text-slate-400">The perfect stack for modern digital products.</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
<div className="glass p-8 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col gap-4">
<div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
<span className="material-symbols-outlined">bubble_chart</span>
</div>
<h3 className="text-xl font-bold">Custom Web Applications</h3>
<p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
    Need a powerful, fully custom website? I build applications using modern no-code setups tailored to your unique vision, managing planning, design, and launch.
</p>
</div>
<div className="glass p-8 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col gap-4">
<div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
<span className="material-symbols-outlined">hub</span>
</div>
<h3 className="text-xl font-bold">API Integration & Plugins</h3>
<p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
    Enhance your website's power by connecting it to third-party services. Seamless API integrations for tools like payment processors, email systems, and CRMs.
</p>
</div>
<div className="glass p-8 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col gap-4">
<div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
<span className="material-symbols-outlined">speed</span>
</div>
<h3 className="text-xl font-bold">Performance Optimization</h3>
<p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
    Analyze performance issues and eliminate bottlenecks. I’ll optimize your no-code web app for speed, scalability, and security, delivering fast load times.
</p>
</div>
</div>
<div className="text-center mt-12">
    <a href="service-details.html" className="font-bold text-primary hover:underline flex items-center justify-center gap-2">Read more about our capabilities <span className="material-symbols-outlined text-sm">arrow_forward</span></a>
</div>
</div>
</section>


<section className="py-24 transition-colors duration-300 overflow-hidden" id="about">
<div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
    
    <div className="relative flex justify-center lg:justify-start">
        <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full"></div>
        <div className="relative glass rounded-full overflow-hidden border-4 border-slate-800 w-[384px] h-[384px] shadow-2xl">
            <Image width={800} height={450} className="w-full h-full object-cover" alt="Emmanuel Ajibewe" src="/images/static/ext_a01196f0818e72d678318dd646551f50.jpg"/>
        </div>
    </div>
    
    <div className="flex flex-col gap-6">
        <h2 className="text-4xl lg:text-5xl font-black tracking-tighter">Hey, I’m Emmanuel.</h2>
        <p className="text-xl text-primary font-bold">I Build Slick Apps Without Code.</p>
        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            From local shops to global startups, I help brands build digital products faster, without traditional development headaches. I specialize in crafting clean, responsive, and scalable web applications that help businesses grow, automate, and connect with their audience in smarter ways.
        </p>
        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            While I’m a no-code expert, that doesn’t mean I’m limited to no-code alone. I can also work with traditional programming languages like PHP, Python, and JavaScript when deeper customization or integration is required. This gives me the flexibility to choose the best tools for your project.
        </p>
        <div className="flex flex-wrap gap-3 mt-4">
            <span className="glass px-4 py-2 rounded-lg text-sm font-bold border border-slate-200 dark:border-slate-800 shadow-sm">Bubble</span>
            <span className="glass px-4 py-2 rounded-lg text-sm font-bold border border-slate-200 dark:border-slate-800 shadow-sm">Lovable</span>
            <span className="glass px-4 py-2 rounded-lg text-sm font-bold border border-slate-200 dark:border-slate-800 shadow-sm">Wix</span>
            <span className="glass px-4 py-2 rounded-lg text-sm font-bold border border-slate-200 dark:border-slate-800 shadow-sm">Framer</span>
            <span className="glass px-4 py-2 rounded-lg text-sm font-bold border border-slate-200 dark:border-slate-800 shadow-sm">Figma</span>
            <span className="bg-primary/10 text-primary px-4 py-2 rounded-lg text-sm font-bold shadow-sm">Custom Code (JS/PHP)</span>
        </div>
    </div>
</div>
</section>


<section className="py-24 bg-slate-50 dark:bg-slate-900/50" id="portfolio">
<div className="max-w-7xl mx-auto px-6">
<div className="flex justify-between items-end mb-12">
<div>
<h2 className="text-4xl font-black tracking-tight mb-2">My Projects</h2>
<p className="text-slate-600 dark:text-slate-400">Here are some of the platforms I’ve built using no-code tools like Bubble and Wix.</p>
</div>
<a className="text-primary font-bold flex items-center gap-2 hover:underline" href="/portfolio">
                        View All Projects <span className="material-symbols-outlined">arrow_forward</span>
</a>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">

<Link href="/portfolio/joey" className="group cursor-pointer block">
<div className="aspect-video rounded-xl overflow-hidden mb-4 bg-slate-200 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 relative">
<Image width={800} height={450} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" alt="Joey Travels" src="/images/static/thum_6e74ba0687d02585d216742086c84b39.jpg"/>
<div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
    <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
</div>
</div>
<h4 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors">Joey Travels</h4>
<p className="text-sm text-slate-500 mb-2">Bubble • Travel Platform</p>
</Link>


<Link href="/portfolio/mwawazi" className="group cursor-pointer block">
<div className="aspect-video rounded-xl overflow-hidden mb-4 bg-slate-200 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 relative">
<Image width={800} height={450} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" alt="Mwawazi" src="/images/static/thum_86ea999d28fc6ee851bac546f0f88343.jpg"/>
<div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
    <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
</div>
</div>
<h4 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors">Mwawazi</h4>
<p className="text-sm text-slate-500 mb-2">Bubble • SaaS Platform</p>
</Link>


<Link href="/portfolio/esseyi" className="group cursor-pointer block">
<div className="aspect-video rounded-xl overflow-hidden mb-4 bg-slate-200 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 relative">
<Image width={800} height={450} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" alt="Esseyi" src="/images/static/thum_c521acd3d8b0f12252007ecdd8337be9.jpg"/>
<div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
    <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
</div>
</div>
<h4 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors">Esseyi</h4>
<p className="text-sm text-slate-500 mb-2">Bubble • Educational Platform</p>
</Link>
</div>
</div>
</section>


<TestimonialsCarousel />


<section className="py-24 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300" id="faq">
<div className="max-w-4xl mx-auto px-6">
<div className="text-center mb-16">
<h2 className="text-3xl font-bold tracking-tight mb-4">Frequently Asked Questions</h2>
<p className="text-slate-600 dark:text-slate-400">Have questions? I’ve got answers.</p>
</div>
<div className="flex flex-col gap-4">
    
    <details className="group glass rounded-xl border border-slate-200 dark:border-slate-800 [&_summary::-webkit-details-marker]:hidden">
        <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-lg">
            What kind of projects do you work on?
            <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180">expand_more</span>
        </summary>
        <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 leading-relaxed">
            Everything from MVPs for startups to internal dashboards for enterprises. I build marketplaces, SaaS products, booking systems, and heavily logic-driven web applications.
        </div>
    </details>

    <details className="group glass rounded-xl border border-slate-200 dark:border-slate-800 [&_summary::-webkit-details-marker]:hidden">
        <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-lg">
            Do you only use no-code tools?
            <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180">expand_more</span>
        </summary>
        <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 leading-relaxed">
            No! While I specialize in the speeds of No-Code platforms like Bubble, I also utilize custom programming like JavaScript, PHP, and Python when deeper customization or specific API logic requires it.
        </div>
    </details>

    <details className="group glass rounded-xl border border-slate-200 dark:border-slate-800 [&_summary::-webkit-details-marker]:hidden">
        <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-lg">
            How long does a project typically take?
            <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180">expand_more</span>
        </summary>
        <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 leading-relaxed">
            A typical MVP takes anywhere from 2 to 6 weeks depending on requirements. My hybrid approach means we get to market much faster than traditional coding.
        </div>
    </details>

    <details className="group glass rounded-xl border border-slate-200 dark:border-slate-800 [&_summary::-webkit-details-marker]:hidden">
        <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-lg">
            Can you work with an existing app?
            <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180">expand_more</span>
        </summary>
        <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 leading-relaxed">
            Absolutely. I often take over existing Bubble applications or website builds to fix performance bottlenecks, restructure databases, or implement entirely new feature sets on top of existing logic.
        </div>
    </details>

    <details className="group glass rounded-xl border border-slate-200 dark:border-slate-800 [&_summary::-webkit-details-marker]:hidden">
        <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-lg">
            Do you offer ongoing support or maintenance?
            <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180">expand_more</span>
        </summary>
        <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 leading-relaxed">
            Yes, I offer monthly retainers for ongoing improvements, database monitoring, bug fixes, and feature expansions so your application gracefully scales as your user-base grows.
        </div>
    </details>

    <details className="group glass rounded-xl border border-slate-200 dark:border-slate-800 [&_summary::-webkit-details-marker]:hidden">
        <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-lg">
            Can you integrate third-party tools and APIs?
            <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180">expand_more</span>
        </summary>
        <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 leading-relaxed">
            If it has an API, I can connect it. Stripe, OpenAI, SendGrid, Twilio, external SQL databases, you name it. API integrations are a core part of building robust applications.
        </div>
    </details>

    <details className="group glass rounded-xl border border-slate-200 dark:border-slate-800 [&_summary::-webkit-details-marker]:hidden">
        <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-lg">
            How do we get started?
            <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180">expand_more</span>
        </summary>
        <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 leading-relaxed">
            It starts with a free 15-minute intro chat. We'll discuss your idea, outline scope, and define if a no-code approach is perfect for your specific business requirements.
        </div>
    </details>
</div>
</div>
</section>


<section className="py-24">
<div className="max-w-7xl mx-auto px-6">
<div className="bg-primary rounded-xl p-12 lg:p-24 text-center text-white relative overflow-hidden">
<div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
<div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full -ml-32 -mb-32 blur-3xl"></div>
<div className="relative z-10 flex flex-col items-center gap-8">
<h2 className="text-4xl lg:text-5xl font-black tracking-tighter">Ready to Build Something Together?</h2>
<p className="text-xl opacity-90 max-w-2xl">Don’t overthink it. Just say hey! Whether you’re ready to build your project or just have a few questions, I'm here to help.</p>
<a href="/contact" className="bg-white text-primary hover:bg-slate-100 px-10 py-5 rounded-lg text-lg font-bold transition-all shadow-xl inline-block mt-4">
    Schedule a Call
</a>
<p className="text-sm opacity-80 mt-2">buildwithtimi8@gmail.com | @nocode savvy</p>
</div>
</div>
</div>
</section>

    </>
  );
}
