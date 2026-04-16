import { logoPath } from '../../utils/logo';

export default function Header({ navItems, activeTab, setActiveTab, userAccount, setAuthMode, setShowAuthModal, setShowPostModal }) {
  return (
    <header className="sticky top-0 z-40 border-b border-orange-100/80 bg-[#fff8f1]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-3">
          <img src={logoPath} alt="DesiCircle logo" className="h-12 w-auto object-contain" />
        </div>

        <nav className="hidden md:flex items-center gap-2 rounded-full border border-orange-100 bg-white/80 px-2 py-2 shadow-sm">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                activeTab === item.key
                  ? 'bg-orange-500 text-white shadow'
                  : 'text-slate-600 hover:bg-orange-50 hover:text-orange-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {userAccount && (
            <div className="hidden md:block rounded-full bg-teal-50 px-4 py-2 text-sm font-bold text-teal-700">
              {userAccount.fullName}
            </div>
          )}

          <button
            onClick={() => {
              setAuthMode(userAccount ? 'login' : 'signup');
              setShowAuthModal(true);
            }}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
          >
            {userAccount ? 'Login' : 'Create Account'}
          </button>

          <button
            onClick={() => setShowPostModal(true)}
            className="rounded-full bg-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-orange-600"
          >
            Create Post
          </button>
        </div>
      </div>
    </header>
  );
}
