'use client';

import { useState, useEffect, useCallback } from 'react';

interface ServiceRow {
  id: string;
  name: string;
  description: string;
  price_display: string;
  frequency: 'one_time' | 'recurring';
  features: string[];
  popular: boolean;
  flowglad_price_slug: string;
  enabled: boolean;
  sort_order: number;
}

const BLANK: Omit<ServiceRow, 'id' | 'sort_order'> = {
  name: '',
  description: '',
  price_display: '',
  frequency: 'one_time',
  features: [],
  popular: false,
  flowglad_price_slug: '',
  enabled: true,
};

export default function AdminServicesPage() {
  const [password, setPassword] = useState('');
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState('');

  const [services, setServices] = useState<ServiceRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [editing, setEditing] = useState<ServiceRow | null>(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState<Omit<ServiceRow, 'id' | 'sort_order'>>(BLANK);
  const [featuresRaw, setFeaturesRaw] = useState('');

  const headers = { 'Content-Type': 'application/json', 'x-admin-password': password };

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/services', { headers });
      if (res.status === 401) { setAuthed(false); return; }
      const data = await res.json() as { services?: ServiceRow[]; error?: string };
      if (data.error) { setError(data.error); return; }
      setServices(data.services ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [password]);

  async function handleAuth(e: React.FormEvent) {
    e.preventDefault();
    setAuthError('');
    const res = await fetch('/api/admin/services', { headers });
    if (res.status === 401) { setAuthError('Wrong password.'); return; }
    setAuthed(true);
    const data = await res.json() as { services?: ServiceRow[] };
    setServices(data.services ?? []);
  }

  function openAdd() {
    setForm(BLANK);
    setFeaturesRaw('');
    setAdding(true);
    setEditing(null);
  }

  function openEdit(s: ServiceRow) {
    setForm({
      name: s.name,
      description: s.description,
      price_display: s.price_display,
      frequency: s.frequency,
      features: s.features,
      popular: s.popular,
      flowglad_price_slug: s.flowglad_price_slug,
      enabled: s.enabled,
    });
    setFeaturesRaw(s.features.join('\n'));
    setEditing(s);
    setAdding(false);
  }

  function formWithFeatures() {
    return { ...form, features: featuresRaw.split('\n').map((f) => f.trim()).filter(Boolean) };
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');
    const payload = formWithFeatures();

    if (!payload.name.trim()) { setError('Service name is required.'); return; }
    if (!payload.flowglad_price_slug.trim()) { setError('Flowglad price slug is required — this routes checkout to the correct product.'); return; }

    try {
      if (editing) {
        const res = await fetch('/api/admin/services', {
          method: 'PATCH',
          headers,
          body: JSON.stringify({ id: editing.id, ...payload }),
        });
        const data = await res.json() as { error?: string };
        if (data.error) { setError(data.error); return; }
        setSuccess(`"${payload.name}" updated.`);
      } else {
        const res = await fetch('/api/admin/services', {
          method: 'POST',
          headers,
          body: JSON.stringify(payload),
        });
        const data = await res.json() as { error?: string };
        if (data.error) { setError(data.error); return; }
        setSuccess(`"${payload.name}" added.`);
      }
      setEditing(null);
      setAdding(false);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Save failed');
    }
  }

  async function toggleEnabled(s: ServiceRow) {
    const res = await fetch('/api/admin/services', {
      method: 'PATCH',
      headers,
      body: JSON.stringify({ id: s.id, enabled: !s.enabled }),
    });
    const data = await res.json() as { error?: string };
    if (data.error) { setError(data.error); return; }
    setServices((prev) => prev.map((r) => r.id === s.id ? { ...r, enabled: !r.enabled } : r));
  }

  async function handleDelete(s: ServiceRow) {
    if (!confirm(`Delete "${s.name}"? This cannot be undone.`)) return;
    const res = await fetch('/api/admin/services', {
      method: 'DELETE',
      headers,
      body: JSON.stringify({ id: s.id }),
    });
    const data = await res.json() as { error?: string };
    if (data.error) { setError(data.error); return; }
    setSuccess(`"${s.name}" deleted.`);
    await load();
  }

  useEffect(() => {
    if (authed) void load();
  }, [authed, load]);

  // ── Auth gate ──────────────────────────────────────────────────────────────
  if (!authed) {
    return (
      <div className="min-h-screen bg-steel-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-sm">
          <h1 className="font-heading text-2xl font-bold text-navy-900 mb-1">Admin</h1>
          <p className="text-steel-500 text-sm mb-6">Services manager — enter your admin password.</p>
          <form onSubmit={handleAuth} className="space-y-4">
            <input
              type="password"
              placeholder="Admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-steel-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              autoFocus
            />
            {authError && <p className="text-red-600 text-sm">{authError}</p>}
            <button type="submit" className="btn-primary w-full">Sign In →</button>
          </form>
        </div>
      </div>
    );
  }

  // ── Admin panel ────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-steel-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading text-3xl font-bold text-navy-900 uppercase">Services</h1>
            <p className="text-steel-500 text-sm mt-1">Changes appear on the booking page immediately.</p>
          </div>
          <button onClick={openAdd} className="btn-primary">+ Add Service</button>
        </div>

        {/* Alerts */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-4 text-sm">{error}</div>
        )}
        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg px-4 py-3 mb-4 text-sm">{success}</div>
        )}

        {/* Add / Edit form */}
        {(adding || editing) && (
          <div className="bg-white rounded-2xl shadow-sm border border-steel-200 p-6 mb-8">
            <h2 className="font-heading font-bold text-navy-900 text-xl uppercase mb-6">
              {editing ? `Edit: ${editing.name}` : 'New Service'}
            </h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-navy-700 uppercase tracking-wide mb-1">
                    Service Name *
                  </label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Spring Repair"
                    className="w-full border border-steel-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy-700 uppercase tracking-wide mb-1">
                    Price
                  </label>
                  <input
                    value={form.price_display}
                    onChange={(e) => setForm((f) => ({ ...f, price_display: e.target.value }))}
                    placeholder="$149 or From $249"
                    className="w-full border border-steel-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-700 uppercase tracking-wide mb-1">
                  Description
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder="What's included in this service..."
                  rows={2}
                  className="w-full border border-steel-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-navy-700 uppercase tracking-wide mb-1">
                    Frequency
                  </label>
                  <select
                    value={form.frequency}
                    onChange={(e) => setForm((f) => ({ ...f, frequency: e.target.value as 'one_time' | 'recurring' }))}
                    className="w-full border border-steel-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent bg-white"
                  >
                    <option value="one_time">One-time</option>
                    <option value="recurring">Recurring</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy-700 uppercase tracking-wide mb-1">
                    Flowglad Price Slug *
                  </label>
                  <input
                    value={form.flowglad_price_slug}
                    onChange={(e) => setForm((f) => ({ ...f, flowglad_price_slug: e.target.value }))}
                    placeholder="spring-repair-standard"
                    className="w-full border border-steel-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent font-mono"
                  />
                  <p className="text-xs text-steel-400 mt-1">Must match the price slug in your Flowglad dashboard.</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-700 uppercase tracking-wide mb-1">
                  Features (one per line)
                </label>
                <textarea
                  value={featuresRaw}
                  onChange={(e) => setFeaturesRaw(e.target.value)}
                  placeholder={"1-year parts & labor warranty\nBalance test included"}
                  rows={3}
                  className="w-full border border-steel-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-none font-mono"
                />
              </div>

              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.popular}
                    onChange={(e) => setForm((f) => ({ ...f, popular: e.target.checked }))}
                    className="w-4 h-4 accent-accent"
                  />
                  <span className="text-sm text-navy-700">Mark as Popular</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.enabled}
                    onChange={(e) => setForm((f) => ({ ...f, enabled: e.target.checked }))}
                    className="w-4 h-4 accent-accent"
                  />
                  <span className="text-sm text-navy-700">Enabled (visible on site)</span>
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" className="btn-primary">Save Service</button>
                <button
                  type="button"
                  onClick={() => { setEditing(null); setAdding(false); setError(''); }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Service list */}
        {loading ? (
          <div className="text-steel-500 text-sm">Loading...</div>
        ) : (
          <div className="space-y-3">
            {services.map((s) => (
              <div
                key={s.id}
                className={`bg-white rounded-xl border px-5 py-4 flex items-start gap-4 shadow-sm transition-opacity ${s.enabled ? 'border-steel-200' : 'border-steel-200 opacity-60'}`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-heading font-bold text-navy-900">{s.name}</span>
                    {s.popular && (
                      <span className="text-xs bg-accent text-white font-semibold px-2 py-0.5 rounded-full">Popular</span>
                    )}
                    {!s.enabled && (
                      <span className="text-xs bg-steel-200 text-steel-600 font-semibold px-2 py-0.5 rounded-full">Hidden</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-steel-500">
                    <span className="font-semibold text-accent">{s.price_display}</span>
                    <span>·</span>
                    <span>{s.frequency === 'recurring' ? 'Recurring' : 'One-time'}</span>
                    {s.flowglad_price_slug && (
                      <>
                        <span>·</span>
                        <span className="font-mono text-xs text-steel-400">{s.flowglad_price_slug}</span>
                      </>
                    )}
                  </div>
                  {s.description && (
                    <p className="text-xs text-steel-400 mt-1 truncate">{s.description}</p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => toggleEnabled(s)}
                    className="text-xs border border-steel-200 rounded-lg px-3 py-1.5 text-steel-600 hover:bg-steel-50 transition-colors"
                    title={s.enabled ? 'Hide from site' : 'Show on site'}
                  >
                    {s.enabled ? 'Hide' : 'Show'}
                  </button>
                  <button
                    onClick={() => openEdit(s)}
                    className="text-xs border border-accent/30 text-accent rounded-lg px-3 py-1.5 hover:bg-accent/5 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => void handleDelete(s)}
                    className="text-xs border border-red-200 text-red-500 rounded-lg px-3 py-1.5 hover:bg-red-50 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

            {services.length === 0 && !adding && (
              <div className="bg-white rounded-xl border border-steel-200 p-8 text-center text-steel-400">
                No services yet. Click "+ Add Service" to get started.
              </div>
            )}
          </div>
        )}

        {/* Footer note */}
        <p className="text-xs text-steel-400 text-center mt-8">
          Changes are live immediately. Flowglad price slugs must match your Flowglad dashboard exactly.
        </p>
      </div>
    </div>
  );
}
