import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import EVVehicleLoader from './EVVehicleLoader';

const CAR_PRESETS = ['Porsche Taycan EV', 'Tata Nexon EV', 'Tata Punch EV', 'Mahindra XUV400', 'MG ZS EV'];
const BIKE_PRESETS = ['Ola S1 Pro', 'Ather 450X', 'TVS iQube', 'Bajaj Chetak', 'Hero Vida V1'];

export function getUsers() {
  try { return JSON.parse(localStorage.getItem('ev_users') || '{}'); } catch { return {}; }
}
export function saveUsers(users) {
  localStorage.setItem('ev_users', JSON.stringify(users));
}

const BG = (
  <>
    <div style={{ position: 'absolute', top: '-10%', left: '30%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,212,20,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
    <div style={{ position: 'absolute', bottom: '-10%', right: '20%', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,240,255,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.4, pointerEvents: 'none' }} />
  </>
);

const cardStyle = {
  width: '100%', maxWidth: 520,
  background: 'rgba(17, 17, 16, 0.92)',
  border: '1px solid rgba(212, 212, 20, 0.35)',
  borderRadius: 20, padding: '36px 32px',
  backdropFilter: 'blur(20px)',
  boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(212,212,20,0.1)',
  position: 'relative', zIndex: 10,
};

const inputStyle = {
  fontSize: 14, padding: '12px 16px',
  background: 'rgba(30,30,27,0.8)',
  border: '1px solid var(--border-strong)',
  borderRadius: 10, width: '100%', boxSizing: 'border-box',
};

const labelStyle = {
  display: 'block', fontSize: 11, fontWeight: 800,
  letterSpacing: '0.08em', textTransform: 'uppercase',
  color: 'var(--accent)', marginBottom: 8,
};

function Logo() {
  return (
    <div style={{ textAlign: 'center', marginBottom: 24 }}>
      <div style={{ width: 56, height: 56, background: 'var(--accent)', borderRadius: 14, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, color: '#080805', fontWeight: 900, boxShadow: '0 0 24px rgba(212,212,20,0.5)', marginBottom: 12 }}>⚡</div>
      <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em', margin: '0 0 6px 0' }}>EV Multi-Agent OS</h2>
    </div>
  );
}

function ErrorBox({ msg }) {
  if (!msg) return null;
  return (
    <div style={{ padding: '10px 14px', borderRadius: 8, background: 'rgba(255,80,80,0.12)', border: '1px solid rgba(255,80,80,0.4)', color: '#ff5050', fontSize: 12, fontWeight: 600 }}>
      ⚠️ {msg}
    </div>
  );
}

// ── Step 1: Login ─────────────────────────────────────────────────────────────
function LoginStep({ onSuccess, onGoRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!email.trim()) return setError('Please enter your email.');
    if (!password) return setError('Please enter your password.');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const users = getUsers();
      const user = users[email.toLowerCase()];
      if (!user) return setError('No account found. Please register first.');
      if (user.password !== password) return setError('Incorrect password.');
      onSuccess(user);
    }, 150);
  }

  return (
    <motion.div key="login" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} style={cardStyle}>
      <Logo />
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', margin: '0 0 24px 0' }}>Sign in to your EV account</p>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div>
          <label style={labelStyle}>📧 Email</label>
          <input className="rydex-input" style={inputStyle} type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div>
          <label style={labelStyle}>🔑 Password</label>
          <input className="rydex-input" style={inputStyle} type="password" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <ErrorBox msg={error} />
        <motion.button whileTap={{ scale: 0.98 }} type="submit" disabled={loading} className="btn-primary"
          style={{ width: '100%', padding: '14px 20px', fontSize: 14, fontWeight: 800, justifyContent: 'center', background: 'var(--accent)', color: '#080805', border: 'none', borderRadius: 10, cursor: loading ? 'not-allowed' : 'pointer' }}>
          {loading ? <EVVehicleLoader label="Signing in…" compact /> : 'SIGN IN →'}
        </motion.button>
      </form>
      <div style={{ marginTop: 20, textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
        Don't have an account?{' '}
        <button onClick={onGoRegister} style={{ background: 'none', border: 'none', color: 'var(--accent)', fontWeight: 700, cursor: 'pointer', fontSize: 12 }}>Register here</button>
      </div>
    </motion.div>
  );
}

// ── Step 2: Register ──────────────────────────────────────────────────────────
function RegisterStep({ onSuccess, onGoLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!name.trim()) return setError('Please enter your name.');
    if (!email.trim()) return setError('Please enter your email.');
    if (password.length < 4) return setError('Password must be at least 4 characters.');
    if (password !== confirm) return setError('Passwords do not match.');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const users = getUsers();
      if (users[email.toLowerCase()]) return setError('An account with this email already exists.');
      const newUser = { name: name.trim(), email: email.toLowerCase(), password, vehicles: [] };
      users[email.toLowerCase()] = newUser;
      saveUsers(users);
      onSuccess(newUser);
    }, 150);
  }

  return (
    <motion.div key="register" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} style={cardStyle}>
      <Logo />
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', margin: '0 0 24px 0' }}>Create your EV account</p>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={labelStyle}>👤 Full Name</label>
          <input className="rydex-input" style={inputStyle} type="text" placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div>
          <label style={labelStyle}>📧 Email</label>
          <input className="rydex-input" style={inputStyle} type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div>
          <label style={labelStyle}>🔑 Password</label>
          <input className="rydex-input" style={inputStyle} type="password" placeholder="Min. 4 characters" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <div>
          <label style={labelStyle}>🔑 Confirm Password</label>
          <input className="rydex-input" style={inputStyle} type="password" placeholder="Repeat password" value={confirm} onChange={e => setConfirm(e.target.value)} />
        </div>
        <ErrorBox msg={error} />
        <motion.button whileTap={{ scale: 0.98 }} type="submit" disabled={loading} className="btn-primary"
          style={{ width: '100%', padding: '14px 20px', fontSize: 14, fontWeight: 800, justifyContent: 'center', background: 'var(--accent)', color: '#080805', border: 'none', borderRadius: 10, cursor: loading ? 'not-allowed' : 'pointer' }}>
          {loading ? <EVVehicleLoader label="Creating account…" compact /> : 'CREATE ACCOUNT →'}
        </motion.button>
      </form>
      <div style={{ marginTop: 20, textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
        Already have an account?{' '}
        <button onClick={onGoLogin} style={{ background: 'none', border: 'none', color: 'var(--accent)', fontWeight: 700, cursor: 'pointer', fontSize: 12 }}>Sign in</button>
      </div>
    </motion.div>
  );
}

// ── Vehicle Form (shared by Add & Select screens) ─────────────────────────────
function VehicleForm({ onSubmit, submitLabel, loading }) {
  const [vehicleType, setVehicleType] = useState('car');
  const [vehicleName, setVehicleName] = useState('Porsche Taycan EV');

  function handleTypeChange(type) {
    setVehicleType(type);
    setVehicleName(type === 'car' ? 'Porsche Taycan EV' : 'Ola S1 Pro');
  }

  const presets = vehicleType === 'car' ? CAR_PRESETS : BIKE_PRESETS;

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({ vehicleType, vehicleName });
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <label style={labelStyle}>⚡ Vehicle Type</label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {[{ type: 'car', icon: '🚗', label: 'Electric Car' }, { type: 'bike', icon: '🏍', label: 'Electric Bike / Scooter' }].map(({ type, icon, label }) => (
            <motion.div key={type} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => handleTypeChange(type)}
              style={{ background: vehicleType === type ? 'rgba(212,212,20,0.12)' : 'rgba(30,30,27,0.6)', border: `2px solid ${vehicleType === type ? 'var(--accent)' : 'rgba(255,255,255,0.08)'}`, borderRadius: 14, padding: '16px 14px', cursor: 'pointer', transition: 'all 0.25s', position: 'relative', boxShadow: vehicleType === type ? '0 0 20px rgba(212,212,20,0.25)' : 'none' }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>{icon}</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 14, fontWeight: 800, color: vehicleType === type ? 'var(--accent)' : '#fff' }}>{label}</div>
              {vehicleType === type && <div style={{ position: 'absolute', top: 10, right: 10, fontSize: 12, color: 'var(--accent)' }}>✓</div>}
            </motion.div>
          ))}
        </div>
      </div>
      <div>
        <label style={labelStyle}>{vehicleType === 'car' ? '🚗' : '🏍'} Vehicle Model</label>
        <input className="rydex-input" style={inputStyle} type="text" value={vehicleName} onChange={e => setVehicleName(e.target.value)} placeholder={vehicleType === 'car' ? 'e.g. Porsche Taycan EV' : 'e.g. Ola S1 Pro'} />
        <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
          {presets.map(p => (
            <button type="button" key={p} onClick={() => setVehicleName(p)}
              style={{ fontSize: 11, fontWeight: 700, padding: '5px 10px', borderRadius: 8, background: vehicleName === p ? 'rgba(212,212,20,0.2)' : 'rgba(255,255,255,0.04)', border: `1px solid ${vehicleName === p ? 'var(--accent)' : 'var(--border-muted)'}`, color: vehicleName === p ? 'var(--accent)' : 'var(--text-secondary)', cursor: 'pointer', transition: 'all 0.2s' }}>
              {p}
            </button>
          ))}
        </div>
      </div>
      <motion.button whileTap={{ scale: 0.98 }} type="submit" disabled={loading} className="btn-primary"
        style={{ width: '100%', padding: '14px 20px', fontSize: 14, fontWeight: 800, justifyContent: 'center', background: 'var(--accent)', color: '#080805', border: 'none', borderRadius: 10, cursor: loading ? 'not-allowed' : 'pointer' }}>
        {loading ? <EVVehicleLoader label="Saving…" compact /> : submitLabel}
      </motion.button>
    </form>
  );
}

// ── Step 3: Add First Vehicle (after register) ────────────────────────────────
function AddVehicleStep({ user, onSuccess }) {
  const [loading, setLoading] = useState(false);

  function handleSubmit({ vehicleType, vehicleName }) {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const vehicle = { id: `v_${Date.now()}`, type: vehicleType, name: vehicleName };
      const updatedUser = { ...user, vehicles: [vehicle], activeVehicleId: vehicle.id };
      const users = getUsers();
      users[user.email] = updatedUser;
      saveUsers(users);
      onSuccess(updatedUser, vehicle);
    }, 150);
  }

  return (
    <motion.div key="vehicle" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} style={cardStyle}>
      <Logo />
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', margin: '0 0 4px 0' }}>
        Welcome, <strong style={{ color: 'var(--accent)' }}>{user.name}</strong>!
      </p>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', margin: '0 0 24px 0' }}>Register your first vehicle to continue</p>
      <VehicleForm onSubmit={handleSubmit} submitLabel="REGISTER VEHICLE →" loading={loading} />
    </motion.div>
  );
}

// ── Step 4: Select Vehicle (on login when user has vehicles) ──────────────────
function SelectVehicleStep({ user, onSelect, onAddNew }) {
  const vehicles = user.vehicles || [];

  return (
    <motion.div key="select" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} style={cardStyle}>
      <Logo />
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', margin: '0 0 4px 0' }}>
        Welcome back, <strong style={{ color: 'var(--accent)' }}>{user.name}</strong>!
      </p>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', margin: '0 0 24px 0' }}>Select a vehicle to continue</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
        {vehicles.map(v => (
          <motion.div key={v.id} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} onClick={() => onSelect(v)}
            style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', borderRadius: 12, background: 'rgba(30,30,27,0.7)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', transition: 'all 0.2s' }}>
            <span style={{ fontSize: 28 }}>{v.type === 'bike' ? '🏍' : '🚗'}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 15, color: '#fff' }}>{v.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{v.type === 'bike' ? 'Electric Bike / Scooter' : 'Electric Car'}</div>
            </div>
            <span style={{ fontSize: 18, color: 'var(--accent)' }}>→</span>
          </motion.div>
        ))}
      </div>

      <button onClick={onAddNew}
        style={{ width: '100%', padding: '12px', borderRadius: 10, background: 'rgba(0,240,255,0.08)', border: '1px dashed rgba(0,240,255,0.4)', color: '#00f0ff', fontSize: 13, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s' }}>
        + Add New Vehicle
      </button>
    </motion.div>
  );
}

// ── Step 5: Add Another Vehicle (from select screen) ─────────────────────────
function AddAnotherVehicleStep({ user, onSuccess, onBack }) {
  const [loading, setLoading] = useState(false);

  function handleSubmit({ vehicleType, vehicleName }) {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const vehicle = { id: `v_${Date.now()}`, type: vehicleType, name: vehicleName };
      const updatedUser = { ...user, vehicles: [...(user.vehicles || []), vehicle] };
      const users = getUsers();
      users[user.email] = updatedUser;
      saveUsers(users);
      onSuccess(updatedUser, vehicle);
    }, 150);
  }

  return (
    <motion.div key="add-another" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} style={cardStyle}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 20, lineHeight: 1 }}>←</button>
        <Logo />
      </div>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', margin: '-16px 0 24px 0' }}>Add a new vehicle to your account</p>
      <VehicleForm onSubmit={handleSubmit} submitLabel="ADD VEHICLE →" loading={loading} />
    </motion.div>
  );
}

// ── Main Export ───────────────────────────────────────────────────────────────
export default function VehicleLogin({ onLogin }) {
  const [step, setStep] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);

  function buildSession(user, vehicle) {
    return {
      ...user,
      vehicleType: vehicle.type,
      vehicleName: vehicle.name,
      vehicleModel: vehicle.name,
      activeVehicleId: vehicle.id,
      loginTime: new Date().toISOString(),
    };
  }

  function handleLoginSuccess(user) {
    const vehicles = user.vehicles || [];
    if (vehicles.length === 0) {
      // Legacy user with no vehicles array — go add first vehicle
      setCurrentUser(user);
      setStep('vehicle');
    } else {
      setCurrentUser(user);
      setStep('select');
    }
  }

  function handleRegisterSuccess(user) {
    setCurrentUser(user);
    setStep('vehicle');
  }

  function handleFirstVehicleSuccess(updatedUser, vehicle) {
    onLogin(buildSession(updatedUser, vehicle));
  }

  function handleVehicleSelect(vehicle) {
    onLogin(buildSession(currentUser, vehicle));
  }

  function handleAddAnotherSuccess(updatedUser, vehicle) {
    setCurrentUser(updatedUser);
    onLogin(buildSession(updatedUser, vehicle));
  }

  return (
    <div style={{ minHeight: '100vh', width: '100%', background: '#080805', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', position: 'relative', overflow: 'hidden', fontFamily: 'var(--font-body)', color: 'var(--text-primary)' }}>
      {BG}
      <AnimatePresence mode="wait">
        {step === 'login' && <LoginStep key="login" onSuccess={handleLoginSuccess} onGoRegister={() => setStep('register')} />}
        {step === 'register' && <RegisterStep key="register" onSuccess={handleRegisterSuccess} onGoLogin={() => setStep('login')} />}
        {step === 'vehicle' && <AddVehicleStep key="vehicle" user={currentUser} onSuccess={handleFirstVehicleSuccess} />}
        {step === 'select' && <SelectVehicleStep key="select" user={currentUser} onSelect={handleVehicleSelect} onAddNew={() => setStep('add-another')} />}
        {step === 'add-another' && <AddAnotherVehicleStep key="add-another" user={currentUser} onSuccess={handleAddAnotherSuccess} onBack={() => setStep('select')} />}
      </AnimatePresence>
    </div>
  );
}
