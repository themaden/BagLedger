import { ControlPanel } from './components/ControlPanel';
import { PassengerApp } from './components/PassengerApp';
import { WorkerDashboard } from './components/WorkerDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';

function App() {
  return (
    <div
      className="min-h-screen text-[#e8eaed] flex flex-col font-sans p-4 md:p-6 lg:p-8 relative"
      style={{ background: '#0d1117' }}
    >
      {/* Subtle dot texture */}
      <div className="absolute inset-0 hologram-grid opacity-100 pointer-events-none z-0" />

      <div className="max-w-[1440px] w-full mx-auto flex flex-col gap-5 relative z-10">

        {/* Control Panel */}
        <ErrorBoundary fallbackTitle="Kontrol paneli yüklenemedi">
          <ControlPanel />
        </ErrorBoundary>

        {/* Dual Screen Simulation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">

          {/* Left: Passenger Phone SDK Simulator */}
          <div className="lg:col-span-4 xl:col-span-4 flex flex-col items-center">
            <div className="text-[11px] font-semibold text-[#8e8e93] uppercase tracking-wider mb-3 flex items-center gap-2 self-start pl-1">
              <span className="w-2 h-2 rounded-full bg-[#e30613] animate-ping" />
              Yolcu Mobil Cihazı (SDK Prototip)
            </div>
            <ErrorBoundary fallbackTitle="Yolcu uygulaması yüklenemedi">
              <PassengerApp />
            </ErrorBoundary>
          </div>

          {/* Right: Worker Web Dashboard */}
          <div className="lg:col-span-8 xl:col-span-8 flex flex-col">
            <div className="text-[11px] font-semibold text-[#8e8e93] uppercase tracking-wider mb-3 flex items-center gap-2 self-start pl-1">
              <span className="w-2 h-2 rounded-full bg-[#007aff]" />
              Çalışan Operasyon Kontrol Paneli (İstasyon Web Dashboard)
            </div>
            <ErrorBoundary fallbackTitle="Dashboard yüklenemedi">
              <WorkerDashboard />
            </ErrorBoundary>
          </div>

        </div>

        {/* Footer */}
        <div
          className="border-t pt-4 mt-1 flex flex-col sm:flex-row items-center justify-between text-[10px] text-[#8e8e93] font-semibold uppercase tracking-wider gap-2"
          style={{ borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <span>BagLedger 2026 — BagTrack AI</span>
          <span>React · TypeScript · Three.js (R3F) · Zustand · Tailwind CSS v4 · Framer Motion</span>
        </div>

      </div>
    </div>
  );
}

export default App;
