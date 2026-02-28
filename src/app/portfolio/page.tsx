import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Portfolio | No Code Savvy',
  description: 'View the no-code apps built across multiple stacks.',
};

export default function Portfolio() {
  return (
    <>
      
      
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl lg:text-7xl font-black tracking-tighter mb-6">
            Our Work
          </h1>
          <p
            className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            Slick digital products built faster, without traditional development headaches. Browse over 60+ platforms across multiple industries.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
              <a href="#cat-ecommerce" className="px-5 py-2 rounded-full border border-slate-300 dark:border-slate-700 hover:bg-primary hover:text-white hover:border-primary transition-colors dark:hover:bg-primary font-bold text-sm">E-Commerce</a>
              <a href="#cat-saas" className="px-5 py-2 rounded-full border border-slate-300 dark:border-slate-700 hover:bg-primary hover:text-white hover:border-primary transition-colors dark:hover:bg-primary font-bold text-sm">SaaS & Platforms</a>
              <a href="#cat-markets" className="px-5 py-2 rounded-full border border-slate-300 dark:border-slate-700 hover:bg-primary hover:text-white hover:border-primary transition-colors dark:hover:bg-primary font-bold text-sm">Marketplaces</a>
              <a href="#cat-landing" className="px-5 py-2 rounded-full border border-slate-300 dark:border-slate-700 hover:bg-primary hover:text-white hover:border-primary transition-colors dark:hover:bg-primary font-bold text-sm">Landing Pages</a>
          </div>
        </div>
      </section>

      <section id="cat-ecommerce" className="py-16 pt-24 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center md:text-left">
            <h2 className="text-3xl font-black tracking-tight flex items-center justify-center md:justify-start gap-3"><span className="material-symbols-outlined text-primary text-4xl">shopping_cart</span> E-Commerce & Retail</h2>
            <p className="text-slate-500 mt-2">High-converting online storefronts and bespoke retail experiences.</p>
        </div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_ec0bd38f9cd86b95eb59821c0caece60.jpg"
                alt="Scentbird"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Scentbird</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.scentbird.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_fd334022a8e61d3fcdcedd4ce24c10f5.jpg"
                alt="Gundo-shoe"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Gundo-shoe</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://gundo-shoe.webflow.io
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_e7dd9edfed88766cef39e273e30aaaba.jpg"
                alt="Kittenish"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Kittenish</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://kittenish.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_d45dda47b2b7f843155ed3703aba8bc0.jpg"
                alt="Opositiv"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Opositiv</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://opositiv.com/products/flo-pms-vitamin-capsules
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_64c6fabfec6b79079ee033804bc1a069.jpg"
                alt="Kboutiquere"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Kboutiquere</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.kboutiquere.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_459bd4652707f59bbaef7773d710aeec.jpg"
                alt="Boutiqueafricaine"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Boutiqueafricaine</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://boutiqueafricaine.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_b5f8dd1971f42992b2063e322397589f.jpg"
                alt="Felt"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Felt</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://felt.co.nz
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_757410eca7efacc4faf15da10eb9b34c.jpg"
                alt="Hatchcollection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Hatchcollection</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.hatchcollection.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_f1665c36d006eebcf50499b81c578cc9.jpg"
                alt="Allbirds"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Allbirds</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.allbirds.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_d6374239a1d5abfa6d05d9be699ac4c3.jpg"
                alt="Urban-bubble"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Urban-bubble</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.urban-bubble.co.uk/menu
              </p>
            </div>
          </a></div></section>
      <section id="cat-saas" className="py-16 bg-slate-50 dark:bg-slate-900/50 pt-24">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center md:text-left">
            <h2 className="text-3xl font-black tracking-tight flex items-center justify-center md:justify-start gap-3"><span className="material-symbols-outlined text-primary text-4xl">dashboard</span> SaaS & Web Platforms</h2>
            <p className="text-slate-500 mt-2">Complex internal tools, AI integrations, and dynamic dashboards.</p>
        </div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_081c25077940012b419c6fe509ee45ba.jpg"
                alt="Captions"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Captions</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.captions.ai
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_f4942049b632e59ec0a219a5b272939d.jpg"
                alt="Weglobalee"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Weglobalee</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://app.weglobalee.com/version-test/?dg=log_in
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_408022965aace854d2e1feb76169e3b7.jpg"
                alt="Agent"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Agent</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://agent.ai/sincode
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_3290e1fe05dfcfce13be2252eaa1946f.jpg"
                alt="Curtsyapp"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Curtsyapp</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://curtsyapp.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_7e51b1debff9972fc66e8737a4224c74.jpg"
                alt="Rise"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Rise</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://rise.fairsketch.com/index.php/signin?redirect=https://rise.fairsketch.com/index.php/dashboard/index/1
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_d0520e3811ca5f8b47c472d3874ee40b.jpg"
                alt="Oceanairtravels"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Oceanairtravels</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.oceanairtravels.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_cc370a1b5b260a50317b4a54d4540b8b.jpg"
                alt="App2"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">App2</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://app2.betterlegal.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_a6cead2eb187081addff1c33d48c0801.jpg"
                alt="Cratebase"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Cratebase</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.cratebase.io
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_afb874e07cfa2366c8ddbbe5c26d610a.jpg"
                alt="Thecaninetrainingcenter"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Thecaninetrainingcenter</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://thecaninetrainingcenter.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_27502c8333231b4fabd039486a8dc906.jpg"
                alt="Hometainment"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Hometainment</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://app.hometainment.co.uk/
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_e3bad5919ac9774c24f3ba3236db578c.jpg"
                alt="Nupt"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Nupt</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://nupt.ai/
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_8ba12cdeedd7608d11bda1241a00dc98.jpg"
                alt="Riskhero"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Riskhero</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://app.riskhero.com/login
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_2b68ee23b59efa123705e7f1e0a34918.jpg"
                alt="Cloover"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Cloover</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://cloover.co
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_4009cda4f968251656d725b07959a119.jpg"
                alt="Parallel-replica"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Parallel-replica</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://parallel-replica.bubbleapps.io/version-test
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_08da63b4314d2d20e42652c3d490874c.jpg"
                alt="Skillmatrix-ai"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Softr</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Skillmatrix-ai</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://skillmatrix-ai.softr.app/?fbclid=IwZXh0bgNhZW0CMTEAAR5ZCXQmAqNlfrZuD1-Z08x8oGCZexp07lng9fgF5UY5yfgU8tcapK6sY3aR9A_aem_Ye_3F8CyolSjd3qviOiOkg
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_d14630118217e1e6f098e87215c52b6d.jpg"
                alt="Automaticlaundry"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Softr</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Automaticlaundry</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://portal.automaticlaundry.com/sign-in
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_5a1b409637a7cf491887cfed41886df2.jpg"
                alt="A4g"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Softr</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">A4g</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.a4g.tech
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_43801165dd4a85bf7c10bd976263033f.jpg"
                alt="Affiliatesupps"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Softr</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Affiliatesupps</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://portal.affiliatesupps.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_7fb102a6822f1baab23ac5733fe0c936.jpg"
                alt="Status"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Softr</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Status</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://status.evict.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_4ce929cd7031058494c29362a03b8549.jpg"
                alt="Find"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Softr</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Find</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://find.avtraining.org
              </p>
            </div>
          </a></div></section>
      <section id="cat-markets" className="py-16 pt-24 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center md:text-left">
            <h2 className="text-3xl font-black tracking-tight flex items-center justify-center md:justify-start gap-3"><span className="material-symbols-outlined text-primary text-4xl">storefront</span> Marketplaces & Directories</h2>
            <p className="text-slate-500 mt-2">Multi-vendor platforms, job boards, and community networks.</p>
        </div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_fbd6b6e56b372bec3a246048e73b738a.jpg"
                alt="Dojochamp"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Dojochamp</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://dojochamp.com/
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_3a83a85549f54e64e5f506155568361d.jpg"
                alt="Yojana"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Yojana</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://yojana.academicunderdogs.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_c521acd3d8b0f12252007ecdd8337be9.jpg"
                alt="Esseyi"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Esseyi</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.esseyi.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_b13fccbe79de1b1e63d08867f693a575.jpg"
                alt="Vc"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Softr</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Vc</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://vc.menabytes.com
              </p>
            </div>
          </a></div></section>
      <section id="cat-landing" className="py-16 bg-slate-50 dark:bg-slate-900/50 pt-24">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center md:text-left">
            <h2 className="text-3xl font-black tracking-tight flex items-center justify-center md:justify-start gap-3"><span className="material-symbols-outlined text-primary text-4xl">web</span> Landing Pages & Corporate</h2>
            <p className="text-slate-500 mt-2">Beautiful, responsive, SEO-ready marketing sites and specific business sites.</p>
        </div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_b9b3d5a5a4d39cc435901fc697678710.jpg"
                alt="Addxstudio"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Addxstudio</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://addxstudio.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_4b022925ec20ec13325c7b9910a0cb27.jpg"
                alt="Fortunespacesolution"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Fortunespacesolution</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://fortunespacesolution.webflow.io
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_999cf6683e4605f859c89c4dbddf316f.jpg"
                alt="Jessicabouzane"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Jessicabouzane</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://jessicabouzane.californiarealtyagents.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_d2fe55f5cb599bd7272b5b93b558d2a2.jpg"
                alt="Accentadvisor"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Accentadvisor</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://accentadvisor.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_883859560fe6d7bd6c80dc32ccdac595.jpg"
                alt="Ckin"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Ckin</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://ckin.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_b5a558ce543c91898750dc48aae84ba5.jpg"
                alt="Justshredding"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Justshredding</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.justshredding.co.uk
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_3348f8282a0f0a41c1341f9286cb1f09.jpg"
                alt="Hotelfusionsf"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Hotelfusionsf</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.hotelfusionsf.com/stay
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_4a72c65b42e0b1c550c7a2f763742943.jpg"
                alt="Golfabl"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Golfabl</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://golfabl.com/
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_2a27e939e981d0bb5b0ae4b8a6fa0c81.jpg"
                alt="Vital-functions"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Vital-functions</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.vital-functions.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_61fc9f92979cea1f930c577c4a34d231.jpg"
                alt="Liliesmedispa"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Liliesmedispa</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.liliesmedispa.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_d9e9512ccbbe7b6cd6fe74d262c33990.jpg"
                alt="Fistralbayholidays"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Fistralbayholidays</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://fistralbayholidays.co.uk
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_97f6951a7fa755fe281304e2545f8a23.jpg"
                alt="Housingbasesanantonio"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Housingbasesanantonio</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://housingbasesanantonio.com/
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_227393819b59fc0c42bfae0f9ccad7ac.jpg"
                alt="Vivabenefits"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Vivabenefits</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://vivabenefits.com/PropertyOwners
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_86ea999d28fc6ee851bac546f0f88343.jpg"
                alt="Mwawazi"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Mwawazi</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.mwawazi.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_a7e36c4ab7644cd51972e3e622193306.jpg"
                alt="Carma"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Carma</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://carma.earth
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_8e8eaae4d3d1aa3cb6efc833327e5428.jpg"
                alt="Blumi"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Blumi</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://blumi.co.uk
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_6e74ba0687d02585d216742086c84b39.jpg"
                alt="Joey"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Joey</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://joey.travel
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_b5b5ae977aea87db4f4e0cb18a8e333b.jpg"
                alt="Saadajmalmd"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Saadajmalmd</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.saadajmalmd.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_fe369a06dd416f444b40978c234d9c7c.jpg"
                alt="Industrialresinflooringltd"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Industrialresinflooringltd</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://industrialresinflooringltd.co.uk
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_50a05dceb254d3bd61ca44f2cb1c560a.jpg"
                alt="Sustemic"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Sustemic</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://sustemic.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_eb3e4bbc15bd6da5f60f6fba71d18b46.jpg"
                alt="Force10doors"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Force10doors</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.force10doors.co.uk
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_0c88400e28d653afe24392584c1536eb.jpg"
                alt="Weesg"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Weesg</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.weesg.com/advisory/
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_5892d7c73c409d604e4ddc3a96997567.jpg"
                alt="Vulcan-uk"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Bubble</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Vulcan-uk</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.vulcan-uk.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_8467005d92b1f485f61e5f2a84d04125.jpg"
                alt="Knocos"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Softr</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Knocos</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://knocos.architects.org
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_5f8df47f690458724d25934f8c6c3177.jpg"
                alt="Cards"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Softr</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Cards</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://cards.mydollarplan.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_00dabf185e16a30ae23393563751fd0c.jpg"
                alt="Moneynomad"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Softr</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Moneynomad</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.moneynomad.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_627f0840a19c335a7b23b22c503789aa.jpg"
                alt="Teams"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Softr</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Teams</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://teams.acespace.org
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_82f7b9de08175ea5c378e2c494877453.jpg"
                alt="Edk"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Softr</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Edk</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://www.edk.co
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_feaa54e761fda8d12da411a34a3aa8b3.jpg"
                alt="Experts"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Softr</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Experts</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://experts.mymoid.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_fbddf91b3042dec10d8df98b92bc7476.jpg"
                alt="Egdoc"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Softr</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Egdoc</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://egdoc.eventgates.com/sign-in
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_df13694a00e928b714f9462aedc0ad18.jpg"
                alt="Info"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Softr</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Info</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://info.animalwebaction.com
              </p>
            </div>
          </a>
          <a href="/portfolio/" className="glass group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:border-primary/50 block">
            <div className="relative aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <Image width={800} height={450}
                src="/images/static/thum_b51542e1f37d48da09bb35d2fe4e6265.jpg"
                alt="Grants"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold shadow-xl">View Case Study</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap gap-2 mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">Softr</span>
              </div>
              <h3 className="text-2xl font-black tracking-tight mb-2 group-hover:text-primary transition-colors">Grants</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed truncate">
                https://grants.arlingtoneconomicdevelopment.com
              </p>
            </div>
          </a></div></section>
    </>
  );
}
