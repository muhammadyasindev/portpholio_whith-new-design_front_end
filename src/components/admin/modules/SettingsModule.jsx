import React, { useState } from 'react';
import { updateSettings, updateAdminPassword } from '../../../api';
import { useToast } from '../../ui/Toast';
import { Save, Key, Palette } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const SettingsModule = ({ settings, onUpdated }) => {
  const toast = useToast();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    siteTitle: settings?.siteTitle || '',
    siteTagline: settings?.siteTagline || '',
    metaDescription: settings?.metaDescription || '',
    keywords: settings?.keywords || '',
    ogImage: settings?.ogImage || '',
    socialLinks: {
      github: settings?.socialLinks?.github || 'https://github.com',
      linkedin: settings?.socialLinks?.linkedin || 'https://linkedin.com',
      twitter: settings?.socialLinks?.twitter || 'https://twitter.com',
      instagram: settings?.socialLinks?.instagram || 'https://instagram.com',
      whatsapp: settings?.socialLinks?.whatsapp || 'https://wa.me/923123456789'
    }
  });

  const [credentialsForm, setCredentialsForm] = useState({
    newUsername: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [savingSettings, setSavingSettings] = useState(false);
  const [savingCredentials, setSavingCredentials] = useState(false);

  const handleSocialChange = (field, val) => {
    setFormData((prev) => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [field]: val }
    }));
  };

  const handleSettingsSubmit = async (e) => {
    e.preventDefault();
    try {
      setSavingSettings(true);
      const res = await updateSettings(formData);
      if (res.data.success) {
        toast.success('Website & SEO settings updated!');
        if (onUpdated) onUpdated();
      }
    } catch (err) {
      toast.error('Failed to update website settings.');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleCredentialsSubmit = async (e) => {
    e.preventDefault();
    if (credentialsForm.newPassword !== credentialsForm.confirmPassword) {
      toast.error('New passwords do not match.');
      return;
    }
    if (!/^[a-zA-Z0-9._-]{3,32}$/.test(credentialsForm.newUsername.trim())) {
      toast.error('Username must be 3–32 letters, numbers, dots, underscores, or hyphens.');
      return;
    }
    if (
      credentialsForm.newPassword.length < 12 ||
      !/[a-z]/.test(credentialsForm.newPassword) ||
      !/[A-Z]/.test(credentialsForm.newPassword) ||
      !/[^A-Za-z0-9]/.test(credentialsForm.newPassword)
    ) {
      toast.error('Password must be at least 12 characters with uppercase, lowercase, and a symbol.');
      return;
    }

    try {
      setSavingCredentials(true);
      const res = await updateAdminPassword({
        currentPassword: credentialsForm.currentPassword,
        newUsername: credentialsForm.newUsername,
        newPassword: credentialsForm.newPassword,
        confirmPassword: credentialsForm.confirmPassword
      });
      if (res.data.success) {
        toast.success('Login credentials updated. Sign in again with your new username and password.');
        setCredentialsForm({ newUsername: '', currentPassword: '', newPassword: '', confirmPassword: '' });
        await logout();
        navigate('/admin/login', { replace: true });
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update login credentials.');
    } finally {
      setSavingCredentials(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      
      <form onSubmit={handleSettingsSubmit} className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white border border-stone-200 shadow-sm">
          <div>
            <h3 className="font-bold text-lg text-primary">SEO & Platform Settings</h3>
            <p className="text-xs text-secondary">
              Configure search engine metadata, Open Graph sharing, and social profiles.
            </p>
          </div>
          <button
            type="submit"
            disabled={savingSettings}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-darkBrown text-warmBeige text-xs font-semibold shadow-sm transition-all disabled:opacity-60 cursor-pointer self-start sm:self-auto"
          >
            <Save className="w-4 h-4" />
            <span>{savingSettings ? 'Saving...' : 'Save Settings'}</span>
          </button>
        </div>

        <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-mono uppercase text-stone-600 font-semibold mb-2">
                Website Meta Title *
              </label>
              <input
                type="text"
                value={formData.siteTitle}
                onChange={(e) => setFormData({ ...formData, siteTitle: e.target.value })}
                required
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-stone-200 bg-stone-50/50"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-stone-600 font-semibold mb-2">
                Site Tagline
              </label>
              <input
                type="text"
                value={formData.siteTagline}
                onChange={(e) => setFormData({ ...formData, siteTagline: e.target.value })}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-stone-200 bg-stone-50/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-stone-600 font-semibold mb-2">
              SEO Meta Description
            </label>
            <textarea
              rows={3}
              value={formData.metaDescription}
              onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-stone-200 bg-stone-50/50 resize-y"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-stone-600 font-semibold mb-2">
              SEO Keywords (Comma separated)
            </label>
            <input
              type="text"
              value={formData.keywords}
              onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-stone-200 bg-stone-50/50 font-mono"
            />
          </div>

          
          <div className="pt-4 border-t border-stone-100">
            <h4 className="text-xs font-mono uppercase text-stone-600 font-semibold mb-4">
              Social Media Accounts:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono text-stone-500 mb-1">GitHub URL</label>
                <input
                  type="text"
                  value={formData.socialLinks.github}
                  onChange={(e) => handleSocialChange('github', e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50/50 font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-stone-500 mb-1">LinkedIn URL</label>
                <input
                  type="text"
                  value={formData.socialLinks.linkedin}
                  onChange={(e) => handleSocialChange('linkedin', e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50/50 font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-stone-500 mb-1">Twitter / X URL</label>
                <input
                  type="text"
                  value={formData.socialLinks.twitter}
                  onChange={(e) => handleSocialChange('twitter', e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50/50 font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-stone-500 mb-1">WhatsApp Direct Link</label>
                <input
                  type="text"
                  value={formData.socialLinks.whatsapp}
                  onChange={(e) => handleSocialChange('whatsapp', e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50/50 font-mono"
                />
              </div>
            </div>
          </div>

          
          <div className="pt-4 border-t border-stone-100">
            <h4 className="text-xs font-mono uppercase text-stone-600 font-semibold mb-3 flex items-center gap-2">
              <Palette className="w-4 h-4 text-accent" />
              <span>Design System Color Palette</span>
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
              {[
                { name: 'Background', hex: '#FDFDFD', text: '#0A0909' },
                { name: 'Primary', hex: '#0A0909', text: '#FFFFFF' },
                { name: 'Secondary', hex: '#707070', text: '#FFFFFF' },
                { name: 'Dark Brown', hex: '#5E3A30', text: '#FFFFFF' },
                { name: 'Warm Beige', hex: '#CEB3A6', text: '#0A0909' },
                { name: 'Accent', hex: '#9C6455', text: '#FFFFFF' }
              ].map((c) => (
                <div
                  key={c.name}
                  className="p-3 rounded-xl border border-stone-200 text-center shadow-xs"
                  style={{ backgroundColor: c.hex, color: c.text }}
                >
                  <p className="font-bold text-[11px] leading-tight">{c.name}</p>
                  <p className="font-mono text-[10px] mt-1 opacity-90">{c.hex}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </form>

      
      <form onSubmit={handleCredentialsSubmit} className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-sm space-y-5">
        <div>
          <h3 className="font-bold text-base text-primary flex items-center gap-2">
            <Key className="w-4 h-4 text-accent" />
            <span>Security / Change Login Credentials</span>
          </h3>
          <p className="text-xs text-secondary mt-0.5">
            Your current password is verified before new credentials are saved. All active sessions are invalidated.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-mono text-stone-600 font-semibold mb-1">
              Current Username
            </label>
            <input
              type="text"
              value={user?.username || ''}
              readOnly
              className="w-full px-3 py-2 text-xs rounded-xl border border-stone-200 bg-stone-100 text-stone-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono text-stone-600 font-semibold mb-1">
              New Username
            </label>
            <input
              type="text"
              value={credentialsForm.newUsername}
              onChange={(e) => setCredentialsForm({ ...credentialsForm, newUsername: e.target.value })}
              minLength={3}
              maxLength={32}
              autoComplete="username"
              required
              className="w-full px-3 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono text-stone-600 font-semibold mb-1">
              Current Password
            </label>
            <input
              type="password"
              value={credentialsForm.currentPassword}
              onChange={(e) => setCredentialsForm({ ...credentialsForm, currentPassword: e.target.value })}
              autoComplete="current-password"
              required
              className="w-full px-3 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono text-stone-600 font-semibold mb-1">
              New Password
            </label>
            <input
              type="password"
              value={credentialsForm.newPassword}
              onChange={(e) => setCredentialsForm({ ...credentialsForm, newPassword: e.target.value })}
              minLength={12}
              autoComplete="new-password"
              required
              className="w-full px-3 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono text-stone-600 font-semibold mb-1">
              Confirm New Password
            </label>
            <input
              type="password"
              value={credentialsForm.confirmPassword}
              onChange={(e) => setCredentialsForm({ ...credentialsForm, confirmPassword: e.target.value })}
              minLength={12}
              autoComplete="new-password"
              required
              className="w-full px-3 py-2 text-xs rounded-xl border border-stone-200 bg-stone-50"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={savingCredentials}
            className="px-5 py-2 text-xs font-semibold rounded-xl bg-stone-800 hover:bg-black text-white transition-colors"
          >
            {savingCredentials ? 'Saving...' : 'Save Credentials'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SettingsModule;
