"use client";

import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Mail } from "lucide-react";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-8 sm:p-20 font-sans selection:bg-blue-400 selection:text-white relative overflow-hidden">
      <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-500/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      
      <motion.div
        className="max-w-3xl w-full flex flex-col gap-16 md:gap-24 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header / Hero */}
        <motion.header variants={itemVariants} className="space-y-6">
          <h1 className="text-4xl sm:text-6xl font-medium tracking-tight text-white">
            Mavi Invest AB
          </h1>
          <p className="text-lg sm:text-xl text-blue-200/80 font-light max-w-xl leading-relaxed">
            A private holding company focused on building and scaling digital products. Owned by Josef Karakoca.
          </p>
        </motion.header>

        {/* Portfolio / Holdings */}
        <motion.section variants={itemVariants} className="space-y-8">
          <div className="flex items-center gap-4 border-b border-blue-800 pb-4">
            <h2 className="text-sm tracking-widest uppercase text-blue-400 font-semibold">
              Current Holdings
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="https://solace.care"
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 rounded-2xl border border-blue-800/50 bg-blue-900/10 hover:bg-blue-800/20 hover:border-blue-700 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-medium text-white group-hover:text-blue-200 transition-colors">
                  Solace AB
                </h3>
                <ExternalLink className="w-5 h-5 text-blue-400/50 group-hover:text-blue-400 transition-colors" />
              </div>
              <p className="text-blue-200/70 font-light text-sm mb-6">
                solace.care
              </p>
              <div className="flex items-center text-sm font-medium text-blue-400 group-hover:text-blue-300 transition-colors">
                Visit website <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </div>
            </a>

            <a
              href="https://presstospeak.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 rounded-2xl border border-blue-800/50 bg-blue-900/10 hover:bg-blue-800/20 hover:border-blue-700 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-medium text-white group-hover:text-blue-200 transition-colors">
                  PressToSpeak
                </h3>
                <ExternalLink className="w-5 h-5 text-blue-400/50 group-hover:text-blue-400 transition-colors" />
              </div>
              <p className="text-blue-200/70 font-light text-sm mb-6">
                presstospeak.com
              </p>
              <div className="flex items-center text-sm font-medium text-blue-400 group-hover:text-blue-300 transition-colors">
                Visit website <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </div>
            </a>
          </div>
        </motion.section>

        {/* Footer */}
        <motion.footer
          variants={itemVariants}
          className="pt-12 mt-12 border-t border-blue-800/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6"
        >
          <div className="space-y-1">
            <p className="text-white font-medium">Mavi Invest AB</p>
            <p className="text-blue-200/60 text-sm">© {new Date().getFullYear()} All rights reserved.</p>
          </div>
          
          <a
            href="mailto:hello@mavihq.com"
            className="inline-flex items-center gap-2 text-blue-200 hover:text-white transition-colors py-2 px-4 rounded-full bg-blue-800/30 hover:bg-blue-800/50 text-sm font-medium"
          >
            <Mail className="w-4 h-4" />
            hello@mavihq.com
          </a>
        </motion.footer>
      </motion.div>
    </main>
  );
}
