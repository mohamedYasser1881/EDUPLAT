import { motion } from 'motion/react';

export function SponsorsSection() {
  const sponsors = [
    {
      id: 1,
      name: 'Microsoft',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
    },
    {
      id: 2,
      name: 'Google',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
    },
    {
      id: 3,
      name: 'Amazon',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
    },
    {
      id: 4,
      name: 'Meta',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg',
    },
    {
      id: 5,
      name: 'IBM',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg',
    },
    {
      id: 6,
      name: 'Adobe',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8d/Adobe_Corporate_Logo.svg',
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-white dark:bg-slate-800 relative overflow-hidden">
      {/* Radial Glow Effects */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 w-96 h-96 bg-purple-500/8 dark:bg-purple-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 -translate-y-1/2 right-0 w-96 h-96 bg-amber-500/8 dark:bg-amber-500/15 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-block px-6 py-2 bg-amber-500/20 backdrop-blur-sm rounded-full mb-4 border border-amber-500/40">
            <span className="font-semibold text-amber-600 dark:text-amber-400">Trusted Partners</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our Corporate Sponsors
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Partnering with industry leaders to bring you world-class education and career opportunities
          </p>
        </motion.div>

        {/* Sponsors Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
            {sponsors.map((sponsor, index) => (
              <motion.div
                key={sponsor.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group"
              >
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all border border-purple-200/40 dark:border-purple-500/30 hover:border-amber-400/70 dark:hover:border-amber-400/60 backdrop-blur-sm h-full flex items-center justify-center hover:shadow-[0_20px_60px_-15px_rgba(168,85,247,0.4)] dark:hover:shadow-[0_20px_60px_-15px_rgba(245,158,11,0.4)]">
                  <img
                    src={sponsor.logo}
                    alt={sponsor.name}
                    className="w-full h-12 object-contain grayscale group-hover:grayscale-0 transition-all duration-300 opacity-70 group-hover:opacity-100"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          <div className="text-center p-6 bg-white/5 dark:bg-slate-800/60 backdrop-blur-sm rounded-xl border border-amber-300/20 dark:border-amber-500/30">
            <div className="text-3xl md:text-4xl font-bold text-amber-400 mb-2">500+</div>
            <div className="text-sm text-black/70 dark:text-white/70 font-medium">Partner Companies</div>
          </div>
          <div className="text-center p-6 bg-white/5 dark:bg-slate-800/60 backdrop-blur-sm rounded-xl border border-purple-300/20 dark:border-purple-500/30">
            <div className="text-3xl md:text-4xl font-bold text-purple-400 mb-2">95%</div>
            <div className="text-sm text-black/70 dark:text-white/70 font-medium">Job Placement Rate</div>
          </div>
          <div className="text-center p-6 bg-white/5 dark:bg-slate-800/60 backdrop-blur-sm rounded-xl border border-pink-300/20 dark:border-pink-500/30">
            <div className="text-3xl md:text-4xl font-bold text-pink-400 mb-2">$85K</div>
            <div className="text-sm text-black/70 dark:text-white/70 font-medium">Average Salary</div>
          </div>
          <div className="text-center p-6 bg-white/5 dark:bg-slate-800/60 backdrop-blur-sm rounded-xl border border-violet-300/20 dark:border-violet-500/30">
            <div className="text-3xl md:text-4xl font-bold text-violet-400 mb-2">10K+</div>
            <div className="text-sm text-black/70 dark:text-white/70 font-medium">Graduates Hired</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}