import ModalShell from '../shared/ModalShell';
import CloseButton from '../shared/CloseButton';

export default function AuthModal({ show, authMode, setAuthMode, authForm, setAuthForm, onSubmit, onClose }) {
  if (!show) return null;

  return (
    <ModalShell maxWidth="max-w-lg">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-teal-700">{authMode === 'signup' ? 'Create account' : 'Login'}</div>
          <h3 className="mt-2 text-3xl font-black text-slate-900">{authMode === 'signup' ? 'Sign up with Gmail or phone number' : 'Login to your account'}</h3>
          <div className="mt-2 text-sm text-slate-600">{authMode === 'signup' ? 'Create your account first using Gmail or phone number, then set a password to login anytime.' : 'Use the Gmail or phone number and password you created during signup.'}</div>
        </div>
        <CloseButton onClick={onClose} />
      </div>

      <div className="mt-6 grid gap-3">
        {authMode === 'signup' && <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none" placeholder="Full Name" value={authForm.fullName} onChange={(e) => setAuthForm({ ...authForm, fullName: e.target.value })} />}
        <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none" placeholder="Gmail or Phone Number" value={authForm.emailOrPhone} onChange={(e) => setAuthForm({ ...authForm, emailOrPhone: e.target.value })} />
        <input type="password" className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none" placeholder="Password" value={authForm.password} onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })} />
        <button onClick={onSubmit} className="rounded-2xl bg-orange-500 px-5 py-4 text-sm font-extrabold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600">{authMode === 'signup' ? 'Create Account' : 'Login'}</button>
        <button onClick={() => { setAuthMode(authMode === 'signup' ? 'login' : 'signup'); setAuthForm({ fullName: '', emailOrPhone: '', password: '' }); }} className="text-sm font-bold text-orange-600">{authMode === 'signup' ? 'Already created an account? Login' : 'Need to create an account first? Sign up'}</button>
      </div>
    </ModalShell>
  );
}
