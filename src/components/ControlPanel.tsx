import React from 'react';
import { useSimStore } from '../store/useSimStore';
import type { ScenarioType } from '../store/useSimStore';
import { Play, RefreshCw, ShieldAlert, Award, FileWarning, Clock, AlertTriangle } from 'lucide-react';

export const ControlPanel: React.FC = () => {
  const { currentScenario, triggerScenario, resetSim } = useSimStore();

  const scenarios = [
    {
      id: 'NORMAL' as ScenarioType,
      title: 'Normal Akış',
      desc: 'Standart bagaj teslim ve yükleme.',
      icon: Play,
      accentColor: '#28a745',
      accentBg: 'rgba(40,167,69,0.10)',
      accentBorder: 'rgba(40,167,69,0.25)',
    },
    {
      id: 'FRAUD' as ScenarioType,
      title: 'Fraud Engelleme',
      desc: '3D mesh kanıtıyla sahte hasar tespiti.',
      icon: ShieldAlert,
      accentColor: '#f59e0b',
      accentBg: 'rgba(245,158,11,0.10)',
      accentBorder: 'rgba(245,158,11,0.25)',
    },
    {
      id: 'DAMAGE' as ScenarioType,
      title: 'Hasar & Tazminat',
      desc: 'Hasar tespiti ve otomatik mil teklifi.',
      icon: Award,
      accentColor: '#e30613',
      accentBg: 'rgba(227,6,19,0.10)',
      accentBorder: 'rgba(227,6,19,0.25)',
    },
    {
      id: 'FAILSAFE' as ScenarioType,
      title: 'Failsafe AI',
      desc: 'Yırtık barkodlu valizin özellik eşleşmesi.',
      icon: FileWarning,
      accentColor: '#007aff',
      accentBg: 'rgba(0,122,255,0.10)',
      accentBorder: 'rgba(0,122,255,0.25)',
    },
    {
      id: 'DELAY' as ScenarioType,
      title: 'Gecikme Alarmı',
      desc: 'VIP transfer bagajı öncelikli yükleme.',
      icon: Clock,
      accentColor: '#5856d6',
      accentBg: 'rgba(88,86,214,0.10)',
      accentBorder: 'rgba(88,86,214,0.25)',
    },
    {
      id: 'STUCK' as ScenarioType,
      title: 'Takılma Alarmı',
      desc: 'Bantta sıkışma & otonom robot müdahale.',
      icon: AlertTriangle,
      accentColor: '#ff3b30',
      accentBg: 'rgba(255,59,48,0.10)',
      accentBorder: 'rgba(255,59,48,0.25)',
    },
  ];

  return (
    <div
      className="w-full ios-card p-5 relative overflow-hidden"
    >
      {/* Red left accent bar */}
      <div
        className="absolute top-0 left-0 w-1 h-full rounded-l-2xl"
        style={{ background: 'linear-gradient(180deg, #e30613 0%, #b5000b 60%, transparent 100%)' }}
      />

      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 pl-2">

        {/* Brand / Title */}
        <div className="flex items-center gap-3.5 shrink-0">
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center font-black text-white text-sm tracking-wider shadow-lg select-none"
            style={{
              background: 'linear-gradient(145deg, #e30613, #900008)',
              boxShadow: '0 4px 14px rgba(227,6,19,0.30)',
            }}
          >
            BLG
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tight text-[#e8eaed] m-0 flex items-center gap-2">
              <span className="thy-gradient-red-text">BagTrack AI</span>
              <span
                className="text-[9px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                style={{
                  background: 'rgba(227,6,19,0.08)',
                  color: '#e30613',
                  border: '0.5px solid rgba(227,6,19,0.20)',
                }}
              >
                TERMINAL Cockpit
              </span>
            </h1>
            <p className="text-xs text-[#8e8e93] font-medium tracking-tight mt-0.5">
              Bütünsel Bagaj İzlenebilirlik ve Otonom Hasar Analiz Konsolu
            </p>
          </div>
        </div>

        {/* Scenario Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:flex flex-wrap items-center gap-2 w-full lg:w-auto">
          {scenarios.map((scen) => {
            const Icon = scen.icon;
            const isActive = currentScenario === scen.id;

            return (
              <button
                key={scen.id}
                onClick={() => triggerScenario(scen.id)}
                className="flex-1 min-w-[128px] lg:flex-none flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-left transition-all duration-200 cursor-pointer active:scale-[0.97]"
                style={{
                  background: isActive ? scen.accentBg : 'rgba(255,255,255,0.04)',
                  border: `0.5px solid ${isActive ? scen.accentBorder : 'rgba(255,255,255,0.08)'}`,
                  boxShadow: isActive ? `0 2px 10px ${scen.accentBg}` : 'none',
                  transform: isActive ? 'scale(1.02)' : 'scale(1)',
                }}
              >
                <div
                  className="p-1.5 rounded-lg shrink-0"
                  style={{
                    background: isActive ? scen.accentBg : 'rgba(255,255,255,0.06)',
                    color: isActive ? scen.accentColor : '#8e8e93',
                  }}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div
                    className="text-[11px] font-bold whitespace-nowrap"
                    style={{ color: isActive ? scen.accentColor : '#e8eaed' }}
                  >
                    {scen.title}
                  </div>
                  <div className="text-[9px] text-[#8e8e93] hidden xl:block leading-tight mt-0.5 font-medium">
                    {scen.desc.length > 32 ? scen.desc.substring(0, 32) + '…' : scen.desc}
                  </div>
                </div>
              </button>
            );
          })}

          {/* Reset button */}
          <button
            onClick={() => resetSim()}
            className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl ios-btn-ghost transition-all cursor-pointer min-w-[100px] active:scale-[0.97]"
            title="Simülasyonu Sıfırla"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#8e8e93]" />
            <span className="text-[11px] font-bold text-[#e8eaed]">Sıfırla</span>
          </button>
        </div>
      </div>
    </div>
  );
};
