import React, { useState } from 'react';
import {
  Save,
  Download,
  RotateCcw,
  ShieldCheck,
  Bell,
  CreditCard,
  Building2,
  Database,
  Lock,
  AlertTriangle
} from 'lucide-react';
import { superAdminTheme as theme } from '../../superAdminTheme';

export const SETTINGS_STORAGE_KEY = 'nirghos_platform_settings';

const defaultSettings = {
  platformName: 'Nirghos ERP',
  supportEmail: 'nirghoserp@gmail.com',
  supportPhone: '+91 84012 30372',
  gstin: '27AAACA1234F1Z8',
  officeAddress: 'Ahmedabad, Gujarat, India',
  smtpHost: 'smtp.gmail.com (Port 587)',
  defaultGstPercent: '18',
  invoicePrefix: 'INV-2026-',
  paymentMode: 'Test Mode',
  notifyNewLead: true,
  notifyPlanExpiry: true,
  notifyNewTicket: true,
  maintenanceMode: false,
  sessionTimeoutMinutes: '60',
  lastBackupAt: 'Today at 03:00 AM'
};

const getStoredSettings = () => {
  try {
    const saved = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (saved) {
      return { ...defaultSettings, ...JSON.parse(saved) };
    }
  } catch (err) {
    console.error('Failed to read platform settings:', err);
  }
  return defaultSettings;
};

export const SystemSettingsManager = ({
  showNotification,
  tenants,
  leads,
  categories,
  tickets,
  teamMembers
}) => {
  const [settings, setSettings] = useState(() => getStoredSettings());
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [confirmAdminPassword, setConfirmAdminPassword] = useState('');

  const handleSaveSettings = (e) => {
    e.preventDefault();
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
      window.dispatchEvent(new Event('nirghos_settings_updated'));
      showNotification('Platform System Settings saved successfully!');
    } catch (err) {
      console.error('Failed to save settings:', err);
      showNotification('Failed to save settings.');
    }
  };

  const handleToggle = (key) => {
    const updated = { ...settings, [key]: !settings[key] };
    setSettings(updated);
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(updated));
  };

  const handleUpdatePassword = () => {
    if (!newAdminPassword || newAdminPassword.length < 6) {
      showNotification('Password must be at least 6 characters.');
      return;
    }
    if (newAdminPassword !== confirmAdminPassword) {
      showNotification('Passwords do not match.');
      return;
    }
    localStorage.setItem('nirghos_superadmin_password', newAdminPassword);
    setNewAdminPassword('');
    setConfirmAdminPassword('');
    showNotification('Super Admin password updated successfully!');
  };

  const handleExportBackup = () => {
    const nowStr = new Date().toLocaleString('en-IN');
    const backupPayload = {
      exportedAt: nowStr,
      platform: settings.platformName,
      settings,
      tenants,
      leads,
      categories,
      tickets,
      teamMembers
    };
    const blob = new Blob([JSON.stringify(backupPayload, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nirghos-erp-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);

    const updated = { ...settings, lastBackupAt: nowStr };
    setSettings(updated);
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(updated));
    showNotification('Full platform JSON backup downloaded!');
  };

  const handleResetAllDemoData = () => {
    if (
      !window.confirm(
        'Reset ALL demo data (Tenants, Inquiries, Categories, Tickets, Team, Settings) back to defaults?'
      )
    ) {
      return;
    }
    const keys = [
      'nirghos_registered_tenants',
      'nirghos_leads_inquiries',
      'nirghos_industries_categories',
      'nirghos_support_tickets',
      'nirghos_team_members',
      'nirghos_plans_data',
      SETTINGS_STORAGE_KEY
    ];
    keys.forEach((k) => localStorage.removeItem(k));
    showNotification('All demo data reset! Reloading...');
    setTimeout(() => window.location.reload(), 800);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-white">Platform System Settings</h2>
          <p className="text-xs text-slate-400">
            Global configurations for brand, billing, notifications, security, and backups
          </p>
        </div>
        <button
          type="button"
          onClick={handleSaveSettings}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs cursor-pointer ${theme.buttons.primary}`}
        >
          <Save className="w-4 h-4" />
          <span>Save All Settings</span>
        </button>
      </div>

      <form
        onSubmit={handleSaveSettings}
        className="max-h-[calc(100vh-210px)] overflow-y-auto pr-1.5 space-y-5"
      >
        {/* 1. Platform Brand & Support Details */}
        <div className={`p-5 rounded-2xl ${theme.card.bg} border ${theme.card.border} ${theme.card.shadow} space-y-4`}>
          <h3 className="font-bold text-sm text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-sky-400" />
            <span>Platform Brand & Support Details</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
            <div>
              <label className={`${theme.form.label} block mb-1`}>Platform Name</label>
              <input
                type="text"
                value={settings.platformName}
                onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
                className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus}`}
              />
            </div>
            <div>
              <label className={`${theme.form.label} block mb-1`}>Support Email</label>
              <input
                type="email"
                value={settings.supportEmail}
                onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus} font-mono`}
              />
            </div>
            <div>
              <label className={`${theme.form.label} block mb-1`}>Support Phone / WhatsApp</label>
              <input
                type="text"
                value={settings.supportPhone}
                onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
                className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus} font-mono`}
              />
            </div>
            <div>
              <label className={`${theme.form.label} block mb-1`}>Company GSTIN</label>
              <input
                type="text"
                value={settings.gstin}
                onChange={(e) => setSettings({ ...settings, gstin: e.target.value.toUpperCase() })}
                className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus} font-mono uppercase`}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={`${theme.form.label} block mb-1`}>Office Address</label>
              <input
                type="text"
                value={settings.officeAddress}
                onChange={(e) => setSettings({ ...settings, officeAddress: e.target.value })}
                className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus}`}
              />
            </div>
          </div>
        </div>

        {/* 2. Billing, GST & Payment Gateway */}
        <div className={`p-5 rounded-2xl ${theme.card.bg} border ${theme.card.border} ${theme.card.shadow} space-y-4`}>
          <h3 className="font-bold text-sm text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-emerald-400" />
            <span>Billing, GST & Payment Gateway</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs">
            <div>
              <label className={`${theme.form.label} block mb-1`}>Default GST (%)</label>
              <input
                type="number"
                value={settings.defaultGstPercent}
                onChange={(e) => setSettings({ ...settings, defaultGstPercent: e.target.value })}
                className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus} font-mono`}
              />
            </div>
            <div>
              <label className={`${theme.form.label} block mb-1`}>Invoice Prefix</label>
              <input
                type="text"
                value={settings.invoicePrefix}
                onChange={(e) => setSettings({ ...settings, invoicePrefix: e.target.value })}
                className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus} font-mono`}
              />
            </div>
            <div>
              <label className={`${theme.form.label} block mb-1`}>Razorpay / UPI Mode</label>
              <select
                value={settings.paymentMode}
                onChange={(e) => setSettings({ ...settings, paymentMode: e.target.value })}
                className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus}`}
              >
                <option value="Test Mode">Test Mode (Sandbox)</option>
                <option value="Live Mode">Live Mode (Production)</option>
              </select>
            </div>
            <div>
              <label className={`${theme.form.label} block mb-1`}>SMTP Host</label>
              <input
                type="text"
                value={settings.smtpHost}
                onChange={(e) => setSettings({ ...settings, smtpHost: e.target.value })}
                className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus} font-mono`}
              />
            </div>
          </div>
        </div>

        {/* 3. Notification & Alert Toggles */}
        <div className={`p-5 rounded-2xl ${theme.card.bg} border ${theme.card.border} ${theme.card.shadow} space-y-3`}>
          <h3 className="font-bold text-sm text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <Bell className="w-4 h-4 text-amber-400" />
            <span>Notification & Alert Toggles</span>
          </h3>

          {[
            {
              key: 'notifyNewLead',
              title: 'New Website Inquiry Alert',
              desc: 'Send instant email & WhatsApp notification when a new demo inquiry arrives'
            },
            {
              key: 'notifyPlanExpiry',
              title: 'Plan Expiry Auto-Reminder',
              desc: 'Automatically notify clients 7 days before subscription renewal date'
            },
            {
              key: 'notifyNewTicket',
              title: 'Support Ticket Escalation',
              desc: 'Alert support head whenever a High-priority ticket is created'
            }
          ].map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-900/70 border border-slate-800/80 text-xs"
            >
              <div>
                <p className="font-semibold text-white">{item.title}</p>
                <p className="text-[11px] text-slate-400">{item.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => handleToggle(item.key)}
                className={`w-11 h-6 rounded-full transition relative cursor-pointer shrink-0 ${
                  settings[item.key] ? 'bg-sky-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                    settings[item.key] ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>

        {/* 4. Security & Maintenance Mode */}
        <div className={`p-5 rounded-2xl ${theme.card.bg} border ${theme.card.border} ${theme.card.shadow} space-y-4`}>
          <h3 className="font-bold text-sm text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-sky-400" />
            <span>Security & Maintenance Mode</span>
          </h3>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/70 border border-slate-800/80 text-xs">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className={`w-4 h-4 ${settings.maintenanceMode ? 'text-amber-400' : 'text-slate-500'}`} />
              <div>
                <p className="font-semibold text-white">Platform Maintenance Mode</p>
                <p className="text-[11px] text-slate-400">
                  Enable during scheduled upgrades or database migrations
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleToggle('maintenanceMode')}
              className={`w-11 h-6 rounded-full transition relative cursor-pointer shrink-0 ${
                settings.maintenanceMode ? 'bg-amber-500' : 'bg-slate-700'
              }`}
            >
              <span
                className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                  settings.maintenanceMode ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
            <div>
              <label className={`${theme.form.label} block mb-1`}>Session Timeout</label>
              <select
                value={settings.sessionTimeoutMinutes}
                onChange={(e) => setSettings({ ...settings, sessionTimeoutMinutes: e.target.value })}
                className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus}`}
              >
                <option value="30">30 Minutes</option>
                <option value="60">1 Hour</option>
                <option value="120">2 Hours</option>
                <option value="never">Never Timeout</option>
              </select>
            </div>
            <div>
              <label className={`${theme.form.label} block mb-1`}>New Admin Password</label>
              <input
                type="password"
                placeholder="Min 6 characters"
                value={newAdminPassword}
                onChange={(e) => setNewAdminPassword(e.target.value)}
                className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus}`}
              />
            </div>
            <div className="flex flex-col justify-end gap-1.5">
              <input
                type="password"
                placeholder="Confirm password"
                value={confirmAdminPassword}
                onChange={(e) => setConfirmAdminPassword(e.target.value)}
                className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus}`}
              />
              <button
                type="button"
                onClick={handleUpdatePassword}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-400 font-semibold transition flex items-center justify-center gap-1 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Update Password</span>
              </button>
            </div>
          </div>
        </div>

        {/* 5. Data Export & Reset Tools */}
        <div className={`p-5 rounded-2xl ${theme.card.bg} border ${theme.card.border} ${theme.card.shadow} space-y-3`}>
          <h3 className="font-bold text-sm text-white border-b border-slate-800 pb-2 flex items-center gap-2">
            <Database className="w-4 h-4 text-emerald-400" />
            <span>Data Export & Reset Tools</span>
          </h3>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-xs">
            <div>
              <p className="font-semibold text-white">Full Platform JSON Backup</p>
              <p className="text-[11px] text-slate-400">
                Last backup: {settings.lastBackupAt} · Includes Tenants, Inquiries, Categories, Tickets & Staff
              </p>
            </div>
            <button
              type="button"
              onClick={handleExportBackup}
              className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Backup (JSON)</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-xl bg-red-950/20 border border-red-900/40 text-xs">
            <div>
              <p className="font-semibold text-red-300">Reset All Demo Data</p>
              <p className="text-[11px] text-slate-400">
                Clears all browser changes and restores default 25 categories, tenants, leads & staff
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetAllDemoData}
              className="px-3.5 py-2 rounded-xl bg-red-600/20 hover:bg-red-600/30 border border-red-500/40 text-red-300 font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo Data</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SystemSettingsManager;
