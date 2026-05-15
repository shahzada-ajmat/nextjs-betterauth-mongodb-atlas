

export default function Home() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 bg-transparent relative overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-[#e9ede2] rounded-full blur-[120px] opacity-50 z-0" />

      <div className="relative z-10 max-w-4xl w-full text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 bg-[#a3b18a]/10 border border-[#a3b18a]/20 rounded-full">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a3b18a] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#a3b18a]"></span>
          </span>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#6b7e5f]">
            Introducing Billin.in 1.0
          </span>
        </div>

        <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight text-[#1c1f1c] leading-[1.1]">
          Precision billing. <br />
          <span className="text-[#a3b18a]">Effortless</span> inventory.
        </h1>

        <p className="mt-8 text-lg md:text-xl text-[#848d84] font-medium max-w-2xl mx-auto leading-relaxed">
          The modern operating system for your business. Seamlessly manage stock, 
          generate professional invoices, and track your growth in real-time.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="/auth/signup"
            className="w-full sm:w-auto px-8 py-4 bg-[#2d362d] hover:bg-[#1f261f] text-white font-bold rounded-2xl shadow-xl shadow-[#2d362d]/10 transition-all hover:shadow-2xl active:scale-[0.98] text-center"
          >
            Get Started Free
          </a>
          <a 
            href="/auth/signin"
            className="w-full sm:w-auto px-8 py-4 bg-white border border-[#e2e8e2] text-[#2d362d] font-bold rounded-2xl hover:bg-[#fafaf9] transition-all active:scale-[0.98] text-center"
          >
            Sign In to Account
          </a>
        </div>

        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-[#e2e8e2]/60 pt-12">
          <div>
            <div className="text-2xl font-bold text-[#1c1f1c]">99.9%</div>
            <div className="text-xs font-black uppercase tracking-widest text-[#a3b18a] mt-1">Uptime</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#1c1f1c]">256-bit</div>
            <div className="text-xs font-black uppercase tracking-widest text-[#a3b18a] mt-1">Encryption</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#1c1f1c]">Zero</div>
            <div className="text-xs font-black uppercase tracking-widest text-[#a3b18a] mt-1">Setup Fees</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#1c1f1c]">24/7</div>
            <div className="text-xs font-black uppercase tracking-widest text-[#a3b18a] mt-1">Support</div>
          </div>
        </div>
      </div>
    </div>
  );
}
