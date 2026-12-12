import React, { useState } from 'react';
import { updateAbout } from '../../../api';
import { useToast } from '../../ui/Toast';
import { Save } from 'lucide-react';

const defaultPillars = [
  {
    tag: '01 / ARCHITECTURE',
    title: 'Scalable Systems',
    desc: 'Modular, maintainable codebases with clean architectural patterns, robust REST/GraphQL APIs, and enterprise-grade reliability.'
  },
  {
    tag: '02 / USER EXPERIENCE',
    title: 'Design-Driven Polish',
    desc: 'Obsession with subtle typography hierarchy, 60fps micro-interactions, and intuitive interfaces that make complex software feel effortless.'
  },
  {
    tag: '03 / PRODUCTION GRADE',
    title: 'Full Lifecycle Ownership',
    desc: 'End-to-end delivery from database schema modeling to cloud deployment, containerization, and continuous performance monitoring.'
  }
];

const AboutModule = ({ about, profile, onUpdated }) => {
  const toast = useToast();
  const [formData, setFormData] = useState({
    title: about?.title || 'About Me',
    subtitle: about?.subtitle || 'Crafting thoughtful digital solutions with precision, passion & purpose.',
    headline: about?.headline || '',
    bioParagraph1: about?.bioParagraph1 || '',
    bioParagraph2: about?.bioParagraph2 || '',
    developmentPhilosophy: about?.developmentPhilosophy || '',
    journeyStory: about?.journeyStory || '',
    stats: about?.stats || [
      { label: 'Projects Completed', value: `${profile?.completedProjects ?? 0}+`, counter: profile?.completedProjects ?? 0 },
      { label: 'Years Experience', value: `${profile?.yearsOfExperience ?? 0}+`, counter: profile?.yearsOfExperience ?? 0 },
      { label: 'Technologies Mastered', value: `${profile?.technologiesCount ?? 0}+`, counter: profile?.technologiesCount ?? 0 },
      { label: 'Client Satisfaction', value: `${profile?.clientSatisfaction ?? 0}%`, counter: profile?.clientSatisfaction ?? 0 }
    ],
    pillars: about?.pillars || defaultPillars
  });

  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleStatChange = (index, field, value) => {
    const updatedStats = [...formData.stats];
    updatedStats[index] = { ...updatedStats[index], [field]: value };
    setFormData({ ...formData, stats: updatedStats });
  };

  const handlePillarChange = (index, field, value) => {
    const updatedPillars = [...formData.pillars];
    updatedPillars[index] = { ...updatedPillars[index], [field]: value };
    setFormData({ ...formData, pillars: updatedPillars });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const res = await updateAbout(formData);
      if (res.data.success) {
        toast.success('About section and statistics updated successfully!');
        if (onUpdated) onUpdated();
      }
    } catch (err) {
      toast.error('Failed to update About details.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white border border-stone-200 shadow-sm">
        <div>
          <h3 className="font-bold text-lg text-primary">About Story & Statistics</h3>
          <p className="text-xs text-secondary">
            Manage your biography, technical philosophy, and key numeric milestones.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-darkBrown text-warmBeige text-xs font-semibold shadow-sm transition-all disabled:opacity-60 cursor-pointer self-start sm:self-auto"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save About Changes'}</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-mono uppercase text-stone-600 font-semibold mb-2">
              About Section Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm bg-stone-50/50"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase text-stone-600 font-semibold mb-2">
              About Section Subtitle
            </label>
            <input
              type="text"
              name="subtitle"
              value={formData.subtitle}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm bg-stone-50/50"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-stone-600 font-semibold mb-2">
            Biography Headline
          </label>
          <input
            type="text"
            name="headline"
            value={formData.headline}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm bg-stone-50/50"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-stone-600 font-semibold mb-2">
            Biography Paragraph 1 *
          </label>
          <textarea
            name="bioParagraph1"
            rows={4}
            value={formData.bioParagraph1}
            onChange={handleChange}
            required
            className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-darkBrown/30 bg-stone-50/50 resize-y"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-stone-600 font-semibold mb-2">
            Biography Paragraph 2
          </label>
          <textarea
            name="bioParagraph2"
            rows={4}
            value={formData.bioParagraph2}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-darkBrown/30 bg-stone-50/50 resize-y"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-stone-600 font-semibold mb-2">
            The Development Journey Story
          </label>
          <textarea
            name="journeyStory"
            rows={3}
            value={formData.journeyStory}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-darkBrown/30 bg-stone-50/50 resize-y"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-stone-600 font-semibold mb-2">
            Development Philosophy / Core Principle
          </label>
          <textarea
            name="developmentPhilosophy"
            rows={2}
            value={formData.developmentPhilosophy}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-darkBrown/30 bg-stone-50/50 resize-y"
          />
        </div>

        
        <div className="pt-4 border-t border-stone-100">
          <h4 className="text-xs font-mono uppercase text-stone-600 font-semibold mb-4">
            Numeric Milestone Counters:
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {formData.stats.map((st, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-stone-200 bg-stone-50 space-y-2">
                <input
                  type="text"
                  value={st.label}
                  onChange={(e) => handleStatChange(idx, 'label', e.target.value)}
                  placeholder="Metric Label"
                  className="w-full text-xs font-mono font-semibold px-2 py-1 border border-stone-200 rounded bg-white"
                />
                <input
                  type="text"
                  value={st.value}
                  onChange={(e) => handleStatChange(idx, 'value', e.target.value)}
                  placeholder="e.g. 45+"
                  className="w-full text-sm font-bold px-2 py-1 border border-stone-200 rounded bg-white font-mono"
                />
                <input
                  type="text"
                  value={st.desc || ''}
                  onChange={(e) => handleStatChange(idx, 'desc', e.target.value)}
                  placeholder="Optional detail"
                  className="w-full text-[11px] px-2 py-1 border border-stone-200 rounded bg-white"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-stone-100">
          <h4 className="text-xs font-mono uppercase text-stone-600 font-semibold mb-4">
            About Focus Cards
          </h4>
          <div className="space-y-4">
            {formData.pillars.map((pillar, index) => (
              <div key={index} className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl border border-stone-200 bg-stone-50">
                <input
                  type="text"
                  value={pillar.tag || ''}
                  onChange={(e) => handlePillarChange(index, 'tag', e.target.value)}
                  aria-label={`Focus card ${index + 1} label`}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-stone-200 bg-white"
                />
                <input
                  type="text"
                  value={pillar.title || ''}
                  onChange={(e) => handlePillarChange(index, 'title', e.target.value)}
                  aria-label={`Focus card ${index + 1} title`}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-stone-200 bg-white"
                />
                <textarea
                  rows={2}
                  value={pillar.desc || ''}
                  onChange={(e) => handlePillarChange(index, 'desc', e.target.value)}
                  aria-label={`Focus card ${index + 1} description`}
                  className="sm:col-span-2 w-full px-3 py-2 text-xs rounded-lg border border-stone-200 bg-white resize-y"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </form>
  );
};

export default AboutModule;
