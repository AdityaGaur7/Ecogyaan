// components/Layout.js
export default function Layout({ children }) {
  return (
    <div className="min-h-screen" style={{ background: '#faf7f2' }}>
      {/* Header */}
      <header className="border-b border-earth-200 bg-white/70 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-forest-600 flex items-center justify-center">
              <span className="text-white text-sm">🌿</span>
            </div>
            <span
              className="text-xl font-display font-semibold text-forest-800 tracking-tight"
              style={{ fontFamily: 'Fraunces, serif' }}
            >
              Ecoyaan
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-forest-600 bg-forest-50 px-3 py-1.5 rounded-full border border-forest-200">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Secure Checkout
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-earth-200 mt-16 py-6 text-center text-xs text-earth-500">
        © 2025 Ecoyaan · Sustainable Living, Delivered
      </footer>
    </div>
  );
}
