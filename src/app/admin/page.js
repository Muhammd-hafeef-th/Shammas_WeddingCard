'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState('rsvp');
  const [wishes, setWishes] = useState([]);
  const [rsvps, setRsvps] = useState([]);
  const [loadingData, setLoadingData] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/admin/session', { cache: 'no-store' });
        if (active && res.ok) {
          const data = await res.json();
          setIsAuthenticated(Boolean(data?.authenticated));
        }
      } catch {
        // ignore
      } finally {
        if (active) setCheckingAuth(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (isAuthenticated) fetchAllData();
  }, [isAuthenticated]);

  const fetchAllData = async () => {
    setLoadingData(true);
    try {
      const [wishesRes, rsvpRes] = await Promise.all([
        fetch('/api/wishes'),
        fetch('/api/rsvp'),
      ]);
      if (wishesRes.ok) {
        const w = await wishesRes.json();
        setWishes(Array.isArray(w) ? w : []);
      }
      if (rsvpRes.ok) {
        const r = await rsvpRes.json();
        setRsvps(Array.isArray(r) ? r : []);
      }
    } catch (err) {
      console.error('Admin fetch error:', err);
    } finally {
      setLoadingData(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
      } else {
        setLoginError(data.error || 'Invalid credentials');
      }
    } catch {
      setLoginError('Network error. Please try again.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    setIsAuthenticated(false);
    setRsvps([]);
    setWishes([]);
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
    } catch {
      // ignore
    }
  };

  const handleDeleteRsvp = async (id) => {
    const res = await fetch(`/api/rsvp?id=${id}`, { method: 'DELETE' });
    if (res.ok) {
      setRsvps((prev) => prev.filter((item) => item._id !== id));
    }
  };

  const handleDeleteWish = async (id) => {
    const res = await fetch(`/api/wishes?id=${id}`, { method: 'DELETE' });
    if (res.ok) {
      setWishes((prev) => prev.filter((item) => item._id !== id));
    }
  };

  const totalAttendingGuests = rsvps
    .filter((r) => r.attendance === 'yes')
    .reduce((acc, r) => acc + (Number(r.guestCount) || 1), 0);

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#1E0409] text-[#FAF5EE]">
        <div className="w-8 h-8 border-2 border-[#D4AF6A] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen p-4 sm:p-8 text-[#FAF5EE]">
      <div className="petal-bg-fixed" aria-hidden="true" />
      <div className="petal-bg-overlay" aria-hidden="true" />

      <div className="relative z-10 max-w-4xl mx-auto">
        {!isAuthenticated ? (
          <div className="min-h-[85vh] flex items-center justify-center">
            <div className="burgundy-glass-card rounded-3xl p-8 sm:p-10 w-full max-w-md text-center">
              <p className="font-body text-[10px] tracking-[0.35em] uppercase text-[#D4AF6A] font-semibold mb-2">
                ADMINISTRATION
              </p>
              <h1 className="font-heading text-3xl text-[#FAF5EE] font-light mb-6">
                Shammas K &amp; Nafiya
              </h1>

              <form onSubmit={handleLogin} className="space-y-4 text-left">
                <div>
                  <label className="font-body text-[10px] tracking-[0.2em] uppercase text-[#D4AF6A] block mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="shammas@gmail.com"
                    className="w-full px-4 py-3 rounded-xl border border-[#D4AF6A]/35 bg-[#1A0308]/60 text-base sm:text-sm text-[#FAF5EE] outline-none focus:border-[#D4AF6A]"
                  />
                </div>
                <div>
                  <label className="font-body text-[10px] tracking-[0.2em] uppercase text-[#D4AF6A] block mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full px-4 py-3 rounded-xl border border-[#D4AF6A]/35 bg-[#1A0308]/60 text-base sm:text-sm text-[#FAF5EE] outline-none focus:border-[#D4AF6A]"
                  />
                </div>

                {loginError && (
                  <p className="font-body text-xs text-rose-300 text-center">{loginError}</p>
                )}

                <button
                  type="submit"
                  disabled={loggingIn}
                  className="w-full py-3.5 rounded-full bg-[#D4AF6A] hover:bg-[#E4C588] text-[#1E0409] font-body text-xs font-semibold tracking-[0.22em] uppercase transition-all cursor-pointer"
                >
                  {loggingIn ? 'Signing In...' : 'Sign In'}
                </button>
              </form>

              <div className="mt-6">
                <Link
                  href="/"
                  className="font-body text-[10px] tracking-[0.22em] uppercase text-[#EADFD7]/70 hover:text-[#D4AF6A]"
                >
                  &larr; Back to Invitation
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="burgundy-glass-card rounded-3xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-body text-[10px] tracking-[0.3em] uppercase text-[#D4AF6A] font-semibold">
                  WEDDING DASHBOARD
                </p>
                <h1 className="font-heading text-2xl sm:text-3xl text-[#FAF5EE] font-light">
                  Shammas K &amp; Nafiya Fidha
                </h1>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href="/"
                  className="py-2.5 px-5 rounded-full border border-[#D4AF6A]/45 text-[10px] font-body tracking-[0.2em] uppercase hover:bg-[#D4AF6A] hover:text-[#1E0409] transition-all"
                >
                  View Card
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="py-2.5 px-5 rounded-full bg-[#D4AF6A] text-[#1E0409] text-[10px] font-body font-semibold tracking-[0.2em] uppercase cursor-pointer"
                >
                  Logout
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="burgundy-glass-card rounded-2xl p-5 text-center">
                <p className="font-body text-[10px] tracking-[0.25em] uppercase text-[#D4AF6A]">
                  Total RSVPs
                </p>
                <p className="font-heading text-3xl mt-1">{rsvps.length}</p>
              </div>
              <div className="burgundy-glass-card rounded-2xl p-5 text-center">
                <p className="font-body text-[10px] tracking-[0.25em] uppercase text-[#D4AF6A]">
                  Confirmed Guests
                </p>
                <p className="font-heading text-3xl mt-1">{totalAttendingGuests}</p>
              </div>
              <div className="burgundy-glass-card rounded-2xl p-5 text-center">
                <p className="font-body text-[10px] tracking-[0.25em] uppercase text-[#D4AF6A]">
                  Blessings &amp; Wishes
                </p>
                <p className="font-heading text-3xl mt-1">{wishes.length}</p>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('rsvp')}
                className={`py-2.5 px-6 rounded-full font-body text-xs tracking-[0.2em] uppercase cursor-pointer transition-all ${
                  activeTab === 'rsvp'
                    ? 'bg-[#D4AF6A] text-[#1E0409] font-semibold'
                    : 'burgundy-glass-card text-[#EADFD7]'
                }`}
              >
                RSVPs ({rsvps.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('wishes')}
                className={`py-2.5 px-6 rounded-full font-body text-xs tracking-[0.2em] uppercase cursor-pointer transition-all ${
                  activeTab === 'wishes'
                    ? 'bg-[#D4AF6A] text-[#1E0409] font-semibold'
                    : 'burgundy-glass-card text-[#EADFD7]'
                }`}
              >
                Wishes ({wishes.length})
              </button>
            </div>

            {/* List */}
            <div className="burgundy-glass-card rounded-3xl p-6 sm:p-8">
              {loadingData ? (
                <p className="text-center font-body text-xs text-[#EADFD7]/70 py-8">Loading...</p>
              ) : activeTab === 'rsvp' ? (
                rsvps.length === 0 ? (
                  <p className="text-center font-body text-xs text-[#EADFD7]/70 py-8">
                    No RSVPs recorded yet.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {rsvps.map((r) => (
                      <div
                        key={r._id}
                        className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#1A0308]/55 border border-[#D4AF6A]/20"
                      >
                        <div>
                          <p className="font-heading text-lg text-[#FAF5EE]">{r.guestName}</p>
                          <p className="font-body text-[11px] text-[#D4AF6A] uppercase tracking-wider">
                            {r.attendance === 'yes'
                              ? `Attending · ${r.guestCount || 1} Guest(s)`
                              : 'Unable to Attend'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteRsvp(r._id)}
                          className="font-body text-[10px] tracking-[0.2em] uppercase text-rose-300 hover:text-rose-200 cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                )
              ) : wishes.length === 0 ? (
                <p className="text-center font-body text-xs text-[#EADFD7]/70 py-8">
                  No wishes recorded yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {wishes.map((w) => (
                    <div
                      key={w._id}
                      className="flex items-start justify-between gap-4 p-4 rounded-2xl bg-[#1A0308]/55 border border-[#D4AF6A]/20"
                    >
                      <div>
                        <p className="font-heading text-lg text-[#FAF5EE]">{w.guestName}</p>
                        <p className="font-body text-xs text-[#EADFD7]/85 italic mt-1">
                          &ldquo;{w.message}&rdquo;
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteWish(w._id)}
                        className="font-body text-[10px] tracking-[0.2em] uppercase text-rose-300 hover:text-rose-200 cursor-pointer shrink-0"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
