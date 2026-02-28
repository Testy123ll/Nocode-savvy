import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import fs from 'fs';
import path from 'path';

// Define the shape of our project data
interface Project {
  url: string;
  slug: string;
  title: string;
  category: string;
}

// Function to fetch the static data
function getProjects(): Project[] {
  const filePath = path.join(process.cwd(), 'data', 'projects.json');
  if (!fs.existsSync(filePath)) return [];
  const fileContents = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(fileContents);
}

// Generate static routes at build time
export async function generateStaticParams() {
  const projects = getProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

// Set dynamic SEO per project
export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
) {
  const resolvedParams = await params;
  const project = getProjects().find((p) => p.slug === resolvedParams.slug);
  if (!project) return {};

  return {
    title: `${project.title} - No Code Case Study | Emmanuel Ajibewe`,
    description: `Read the full case study about how I developed ${project.title} quickly and securely without traditional coding constraints.`,
  };
}

// Main page renderer
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const project = getProjects().find((p) => p.slug === resolvedParams.slug);

  if (!project) return notFound();

  // Create formatted category
  const formattedCategory = project.category === 'ecommerce' ? 'E-Commerce & Retail' :
                            project.category === 'saas' ? 'SaaS & Web Platforms' :
                            project.category === 'marketplaces' ? 'Marketplaces & Directories' :
                            'Landing Pages & Corporate';

  const imgSrc = `/images/projects/${project.slug}.png`;

  return (
    <>
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center z-10 relative">
          <div className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold mb-6 tracking-wide uppercase">
            {formattedCategory}
          </div>
          <h1 className="text-5xl lg:text-7xl font-black tracking-tighter mb-4 capitalize">
            {project.title}
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed mt-4">
            A comprehensive overview of how {project.title} leverages modern no-code architecture to solve real-world problems.
          </p>
        </div>
        <div className="absolute -top-32 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>
      </section>

      <section className="pb-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="rounded-2xl overflow-hidden glass border-4 border-white/10 shadow-2xl mb-16 aspect-video">
            <Image
              src={imgSrc} 
              alt={`${project.title} Screenshot`} 
              priority
              width={800}
              height={450}
              className="w-full h-full object-cover" 
            />
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none prose-slate">
            <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Project Overview</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
              {project.title} stands as a testament to the speed and efficiency of building with no-code tools. From ideation to deployment, the architecture was designed to be scalable, secure, and user-friendly. By avoiding traditional backend complications, the product was brought to market in record time, enabling rapid iteration based on actual user feedback.
            </p>

            <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Key Features</h3>
            <ul className="list-disc pl-6 mb-8 text-slate-600 dark:text-slate-300 gap-2 flex flex-col">
              <li>Responsive user interface fully adapted to mobile, tablet, and desktop environments.</li>
              <li>Dynamic data handling and customized database structures tailored to specific business logic.</li>
              <li>Optimized load times through efficient query design and asset caching.</li>
              <li>Seamless third-party integrations expanding native capabilities.</li>
            </ul>

            <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Development Process</h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
              The development journey for {project.title} involved deep collaboration to extract the core business requirements. I mapped out the database schema and planned the user experience using standardized no-code workflows. This allowed me to prioritize functionality first and polish the user interface iteratively without extensive technical debt.
            </p>

            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-xl border border-slate-200 dark:border-slate-800 my-10 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none"></div>
               <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white relative z-10">The Result</h3>
               <p className="text-slate-600 dark:text-slate-300 leading-relaxed relative z-10">
                 A robust, fast, and highly maintainable application ready to scale. Instead of managing servers, the focus shifted to managing growth, marketing, and the overall user journey successfully.
               </p>
            </div>
            
            <div className="mt-12 text-center">
              <Link href={project.url} target="_blank" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-bold transition-all glow-primary inline-flex items-center gap-2">
                Visit Live Site <span className="material-symbols-outlined text-sm">open_in_new</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Next Steps Banner */}
      <section className="py-24 border-t border-slate-200 dark:border-slate-800 relative overflow-hidden bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">Need Something Similar?</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
            If you're looking to build a platform like {project.title} without the traditional development headaches, let's talk.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-bold transition-all glow-primary items-center justify-center flex gap-2">
              Start Your Project <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
            <Link href="/portfolio" className="bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 px-8 py-4 rounded-lg font-bold transition-all items-center justify-center flex">
              Back to Portfolio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
