import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Sparkles, Shield, MapPin } from 'lucide-react';

const About = ({ about, profile }) => {
  const defaultStats = [
    { label: 'Projects Completed', value: profile?.completedProjects ? `${profile.completedProjects}+` : '' },
    { label: 'Years Experience', value: profile?.yearsOfExperience ? `${String(profile.yearsOfExperience).padStart(2, '0')}+` : '' },
    { label: 'Technologies Mastered', value: profile?.technologiesCount ? `${profile.technologiesCount}+` : '' },
    { label: 'Client Satisfaction', value: profile?.clientSatisfaction ? `${profile.clientSatisfaction}%` : '' }
  ];
  const stats = Array.isArray(about?.stats) ? about.stats : defaultStats.filter((stat) => stat.value);
  const pillars = Array.isArray(about?.pillars) ? about.pillars : [];
  const pillarIcons = [Code2, Sparkles, Shield];

  return (
    <section id="about" className="relative py-24 md:py-32 bg-white select-none border-t border-stone-200/80">



      <div className="relative max-w-7xl mx-auto px-6 md:px-12">


        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-black tracking-tight font-sans flex items-center gap-1.5">
            <span className="text-stone-400 font-light">/</span>{about?.title || 'ABOUT ME'}
          </h2>
          {about?.subtitle && (
            <p className="text-sm md:text-base text-stone-500 font-normal mt-2 max-w-md">
              {about.subtitle}
            </p>
          )}
        </motion.div>


        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16">


          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {about?.headline && (
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-black tracking-tight leading-[1.2] font-sans">
                {about.headline}
              </h3>
            )}

            {(about?.bioParagraph1 || about?.story) && (
              <p className="text-base sm:text-lg text-stone-600 leading-relaxed font-normal">
                {about.bioParagraph1 || about.story}
              </p>
            )}
            {about?.bioParagraph2 && (
              <p className="text-base sm:text-lg text-stone-600 leading-relaxed font-normal">
                {about.bioParagraph2}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-stone-50 border border-stone-200 text-xs font-medium text-stone-800">
                <MapPin className="w-3.5 h-3.5 text-stone-600" />
                <span>{profile?.location}</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-stone-50 border border-stone-200 text-xs font-medium text-stone-800">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{profile?.availabilityStatus}</span>
              </div>
            </div>
          </motion.div>


          {(about?.developmentPhilosophy || about?.journeyStory) && <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-stone-50/80 p-7 sm:p-8 rounded-3xl border border-stone-200/90 space-y-5 shadow-xs hover:shadow-md transition-shadow duration-300"
          >
            {about?.developmentPhilosophy && (
              <>
                <p className="text-xs font-mono uppercase tracking-wider text-stone-400 font-semibold">
                  Development Philosophy
                </p>
                <p className="text-xs sm:text-sm text-stone-800 font-medium leading-relaxed">
                  {about.developmentPhilosophy}
                </p>
              </>
            )}
            {about?.journeyStory && (
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {about.journeyStory}
              </p>
            )}
          </motion.div>}

        </div>

        {stats.length > 0 && <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 sm:p-8 rounded-3xl bg-stone-50/60 border border-stone-200/80 mb-16">
          {stats.map((st, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-1.5 cursor-default transition-all duration-300"
            >
              <p className="text-3xl sm:text-4xl md:text-5xl font-black text-black tracking-tight font-sans">
                {st.value}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-stone-800">
                {st.label}
              </p>
              {st.desc && <p className="text-[11px] text-stone-500 font-mono">{st.desc}</p>}
            </motion.div>
          ))}
        </div>}

        {pillars.length > 0 && <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((item, idx) => {
            const Icon = pillarIcons[idx % pillarIcons.length];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="p-7 rounded-2xl bg-white border border-stone-200/90 hover:border-black hover:shadow-lg transition-all duration-300 group space-y-4 cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-stone-50 border border-stone-200/80 flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-colors duration-300 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono text-stone-400 font-semibold tracking-wider">
                    {item.tag}
                  </span>
                  <h4 className="text-lg font-bold text-black tracking-tight">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-500 leading-relaxed font-normal pt-1">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default About;
