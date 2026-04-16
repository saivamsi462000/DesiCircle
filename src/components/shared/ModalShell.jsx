export default function ModalShell({ children, maxWidth = 'max-w-2xl' }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-6 backdrop-blur-sm">
      <div className={`w-full ${maxWidth} rounded-[30px] border border-orange-100 bg-white p-7 shadow-[0_28px_70px_rgba(15,23,42,0.16)]`}>
        {children}
      </div>
    </div>
  );
}
