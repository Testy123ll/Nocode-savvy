import Link from 'next/link';

export const metadata = {
  title: 'Contact | No Code Savvy',
  description: "Let's Bring Your Idea to Life",
};

export default function Contact() {
  return (
    <>


<section className="py-24 relative overflow-hidden">
<div className="max-w-7xl mx-auto px-6 text-center z-10 relative">
<h1 className="text-5xl lg:text-7xl font-black tracking-tighter mb-4">Let's Bring Your Idea to Life</h1>
<p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
    Whether you’re ready to build your project, have a few questions, or just want to explore what's possible, I'm here to help. Reach out and let’s start a conversation.
</p>
</div>
<div className="absolute -top-32 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>
</section>


<section className="pb-24">
<div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16">

<div className="flex flex-col gap-10">
    <div>
        <h3 className="text-2xl font-bold mb-4">Click. Drag. BOOM! You’ve Got an App.</h3>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            Okay, there’s more to it than that… but that’s where I come in. I turn wild ideas into real, working platforms without the code headaches (unless we need a little PHP magic).
        </p>
        <p className="text-slate-600 dark:text-slate-400 mb-8 font-bold">
            Don’t overthink it. Just say hey!
        </p>
        
        <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">email</span>
                </div>
                <div>
                    <h4 className="font-bold">Email</h4>
                    <p className="text-slate-600 dark:text-slate-400">buildwithtimi8@gmail.com</p>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">alternate_email</span>
                </div>
                <div>
                    <h4 className="font-bold">Social</h4>
                    <p className="text-slate-600 dark:text-slate-400">
        <a href="https://twitter.com/nocodesavvy" target="_blank" className="hover:text-primary transition-colors block">@nocode savvy (X)</a>
        <a href="https://linkedin.com/in/nocodesavvy" target="_blank" className="hover:text-primary transition-colors block mt-1">@nocode savvy (LinkedIn)</a>
    </p>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">public</span>
                </div>
                <div>
                    <h4 className="font-bold">Location</h4>
                    <p className="text-slate-600 dark:text-slate-400">Remote. Worldwide.</p>
                </div>
            </div>
        </div>
    </div>
    
    <div className="glass p-8 rounded-xl border-l-4 border-primary">
        <h4 className="font-bold flex items-center gap-2 mb-2">Schedule a Call</h4>
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
            Want to skip the email thread? Let's hop on a 15-minute intro chat right now.
        </p>
        <a href="https://calendly.com/nocodesavvy" target="_blank" className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-bold transition-all glow-primary inline-flex items-center gap-2 w-max">
            Schedule a Call <span className="material-symbols-outlined text-sm">open_in_new</span>
        </a>
    </div>
</div>


<div className="glass p-10 rounded-xl border border-slate-200 dark:border-slate-800">
    <h3 className="text-2xl font-bold mb-6">Send Me a Message</h3>
    <form className="flex flex-col gap-6" action="mailto:buildwithtimi8@gmail.com" method="post" encType="text/plain">
        <div className="flex flex-col gap-2">
            <label className="font-medium text-sm text-slate-600 dark:text-slate-300" htmlFor="name">Full Name *</label>
            <input type="text" id="name" name="name" className="rounded-lg bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 px-4 py-3 focus:ring-primary focus:border-primary text-slate-900 dark:text-slate-100" placeholder="John Doe" required />
        </div>
        
        <div className="flex flex-col gap-2">
            <label className="font-medium text-sm text-slate-600 dark:text-slate-300" htmlFor="email">Email *</label>
            <input type="email" id="email" name="email" className="rounded-lg bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 px-4 py-3 focus:ring-primary focus:border-primary text-slate-900 dark:text-slate-100" placeholder="john@example.com" required />
        </div>
        
        <div className="flex flex-col gap-2">
            <label className="font-medium text-sm text-slate-600 dark:text-slate-300" htmlFor="subject">Subject</label>
            <input type="text" id="subject" name="subject" className="rounded-lg bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 px-4 py-3 focus:ring-primary focus:border-primary text-slate-900 dark:text-slate-100" placeholder="Project Inquiry" />
        </div>
        
        <div className="flex flex-col gap-2">
            <label className="font-medium text-sm text-slate-600 dark:text-slate-300" htmlFor="message">Message *</label>
            <textarea id="message" name="message" rows={5} className="rounded-lg bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 px-4 py-3 focus:ring-primary focus:border-primary text-slate-900 dark:text-slate-100" placeholder="Tell me about your idea..." required></textarea>
        </div>
        
        <div className="flex flex-col gap-2">
            <label className="font-medium text-sm text-slate-600 dark:text-slate-300" htmlFor="file">Have a project Sample in Mind? Attach File</label>
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg p-6 text-center cursor-pointer hover:border-primary transition-colors bg-white/50 dark:bg-slate-900/50">
                <input type="file" id="file" name="file" className="hidden" />
                <label htmlFor="file" className="cursor-pointer text-sm text-slate-600 dark:text-slate-400 flex flex-col items-center gap-2">
                    <span className="material-symbols-outlined text-3xl text-slate-400">cloud_upload</span>
                    <span className="font-bold text-primary">Click to upload files</span>
                </label>
            </div>
        </div>
        
        <button type="submit" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-bold transition-all glow-primary flex items-center justify-center gap-2 mt-2 w-full">
            Send Message <span className="material-symbols-outlined">send</span>
        </button>
    </form>
</div>
</div>
</section>


    </>
  );
}
