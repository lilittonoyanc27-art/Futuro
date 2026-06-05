/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import TheoryPanel from './TheoryPanel';
import GameHub from './GameHub';
import { regularVerbs, irregularVerbs, theorySections } from './data';
import { VerbInfo, UserStats } from './types';
import {
  BookOpen,
  Gamepad2,
  Table,
  Flame,
  Trophy,
  Award,
  Sparkles,
  RefreshCw,
  Search,
  Check,
  ChevronRight,
  Info
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'theory' | 'games' | 'verbs'>('theory');

  // Load stats from localStorage or fall back to defaults
  const [stats, setStats] = useState<UserStats>(() => {
    try {
      const saved = localStorage.getItem('futuro_simple_stats_v1');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error(e);
    }
    return {
      score: 0,
      streak: 0,
      completedSections: [],
      highScores: {},
      lastPlayed: new Date().toISOString()
    };
  });

  // Save stats when they change
  useEffect(() => {
    try {
      localStorage.setItem('futuro_simple_stats_v1', JSON.stringify(stats));
    } catch (e) {
      console.error(e);
    }
  }, [stats]);

  // Handler to mark lessons read
  const handleToggleSection = (id: number) => {
    setStats((prev) => {
      const alreadyCompleted = prev.completedSections.includes(id);
      const nextCompleted = alreadyCompleted
        ? prev.completedSections.filter((secId) => secId !== id)
        : [...prev.completedSections, id];

      // Give 10 XP points for reading a section first time
      const scoreBonus = !alreadyCompleted ? 15 : 0;

      return {
        ...prev,
        completedSections: nextCompleted,
        score: prev.score + scoreBonus
      };
    });
  };

  // Handler for games scores
  const handleUpdateScore = (points: number) => {
    setStats((prev) => ({
      ...prev,
      score: prev.score + points,
      lastPlayed: new Date().toISOString()
    }));
  };

  // Streak tracker
  const handleUpdateStreak = (reset: boolean) => {
    setStats((prev) => {
      if (reset) {
        return { ...prev, streak: 0 };
      } else {
        const newStreak = prev.streak + 1;
        return { ...prev, streak: newStreak };
      }
    });
  };

  // High score saver
  const handleUpdateHighScore = (gameId: string, score: number) => {
    setStats((prev) => ({
      ...prev,
      highScores: {
        ...prev.highScores,
        [gameId]: score
      }
    }));
  };

  // Reset entire course progress
  const handleResetProgress = () => {
    if (confirm('Վստա՞հ եք, որ ցանկանում եք զրոյացնել Ձեր ամբողջ արդյունքն ու կարդացած թեմաները:')) {
      setStats({
        score: 0,
        streak: 0,
        completedSections: [],
        highScores: {},
        lastPlayed: new Date().toISOString()
      });
    }
  };

  // Interactive sandbox lookup table state
  const [selectedVerb, setSelectedVerb] = useState<VerbInfo>(regularVerbs[0]);
  const [verbsSearch, setVerbsSearch] = useState('');

  // Combined list of verbs for lookup
  const allVerbs = [...regularVerbs, ...irregularVerbs];
  const filteredVerbs = allVerbs.filter(
    (v) =>
      v.infinitive.toLowerCase().includes(verbsSearch.toLowerCase()) ||
      v.translation.toLowerCase().includes(verbsSearch.toLowerCase())
  );

  // Derive achievements earned based on stats
  const achievements = [
    {
      id: 'first_steps',
      title: 'Առաջին Քայլեր',
      desc: 'Կարդացեք գոնե 3 տեսական թեմա',
      earned: stats.completedSections.length >= 3,
      icon: '🌱'
    },
    {
      id: 'scholar',
      title: 'Գիտնական',
      desc: 'Կարդացեք բոլոր 23 տեսական թեմաները',
      earned: stats.completedSections.length === theorySections.length,
      icon: '🎓'
    },
    {
      id: 'score_100',
      title: 'Հարյուրապետ',
      desc: 'Հավաքեք ավելի քան 100 ընդհանուր XP',
      earned: stats.score >= 100,
      icon: '🎖️'
    },
    {
      id: 'score_500',
      title: 'Իսպանիայի Փարոս',
      desc: 'Հավաքեք ավելի քան 500 ընդհանուր XP',
      earned: stats.score >= 500,
      icon: '🔥'
    },
    {
      id: 'streak_king',
      title: 'Կանոնավոր Ուսանող',
      desc: 'Հասեք 5-անգամյա անընդմեջ ճիշտ պատասխանների սերիայի',
      earned: stats.streak >= 5,
      icon: '👑'
    },
    {
      id: 'gamer',
      title: 'Խաղային Վարպետ',
      desc: 'Ունեցեք գրանցված ռեկորդներ գոնե 3 տարբեր խաղերում',
      earned: Object.keys(stats.highScores).length >= 3,
      icon: '🎮'
    }
  ];

  const earnedAchievementsCount = achievements.filter((a) => a.earned).length;

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-slate-800 font-sans antialiased flex flex-col lg:flex-row selection:bg-blue-100 selection:text-blue-900">
      
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex lg:w-[300px] bg-[#1E293B] text-[#F8FAFC] p-6 lg:p-8 flex-col border-r border-[#334155] shrink-0 font-sans min-h-screen sticky top-0 justify-between">
        <div className="space-y-8">
          {/* Logo / Title pairing */}
          <div>
            <h1 className="text-2xl font-bold text-blue-400 font-sans leading-tight">
              Իսպաներեն<br />
              <span className="text-white text-lg font-medium tracking-wide">Futuro Simple</span>
            </h1>
            <p className="text-[11px] text-slate-400 mt-1 font-sans">
              Հայալեզու ինտերակտիվ դասընթաց
            </p>
          </div>

          {/* Quick Stats Panel inside Sidebar */}
          <div className="bg-[#334155]/60 border border-[#334155] rounded-xl p-4 space-y-3.5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-300">Ընդհանուր XP</span>
              <div className="flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-amber-500 fill-amber-300" />
                <span className="font-mono text-sm font-black text-white">{stats.score}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-300">Օրական Սերիա</span>
              <div className="flex items-center gap-1.5">
                <Flame className={`w-4 h-4 ${stats.streak > 0 ? 'text-amber-500 fill-amber-300' : 'text-slate-400'}`} />
                <span className="font-mono text-sm font-black text-white">{stats.streak}x</span>
              </div>
            </div>

            <div className="pt-2.5 border-t border-[#334155]/80 flex items-center justify-between text-[11px]">
              <button
                onClick={handleResetProgress}
                title="Զրոյացնել ամբողջը"
                className="text-slate-400 hover:text-white underline transition-colors flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                Զրոյացնել
              </button>
              <span className="text-slate-450">Կարդացված՝ {stats.completedSections.length}/23</span>
            </div>
          </div>

          {/* Nav Items List */}
          <nav className="flex flex-col gap-1.5">
            <p className="text-[10px] font-black tracking-widest text-[#94A3B8] uppercase px-1 mb-1">Բաժիններ</p>
            <button
              onClick={() => setActiveTab('theory')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-semibold text-left transition-all cursor-pointer ${
                activeTab === 'theory'
                  ? 'bg-[#3B82F6] text-white shadow-md'
                  : 'text-[#F8FAFC]/90 hover:bg-[#334155]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>📖 Տեսություն (Theory)</span>
            </button>

            <button
              onClick={() => setActiveTab('verbs')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-semibold text-left transition-all cursor-pointer ${
                activeTab === 'verbs'
                  ? 'bg-[#3B82F6] text-white shadow-md'
                  : 'text-[#F8FAFC]/90 hover:bg-[#334155]'
              }`}
            >
              <Table className="w-4 h-4" />
              <span>🔄 Խոնարհում (Verbs)</span>
            </button>

            <button
              onClick={() => setActiveTab('games')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-semibold text-left transition-all cursor-pointer ${
                activeTab === 'games'
                  ? 'bg-[#3B82F6] text-white shadow-md'
                  : 'text-[#F8FAFC]/90 hover:bg-[#334155]'
              }`}
            >
              <Gamepad2 className="w-4 h-4" />
              <span>🎮 Խաղեր (Games)</span>
            </button>
          </nav>

          {/* Achievements Block inside Sidebar */}
          <div className="space-y-2.5">
            <p className="text-[10px] font-black tracking-widest text-[#94A3B8] uppercase px-1">
              Ձեռքբերումներ ({earnedAchievementsCount} / {achievements.length})
            </p>
            <div className="max-h-[180px] overflow-y-auto no-scrollbar space-y-1.5 pr-0.5">
              {achievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`p-2.5 rounded-lg border transition-all flex items-center gap-2.5 text-xs ${
                    ach.earned
                      ? 'bg-[#1E293B] border-emerald-500/20 text-[#E2E8F0]'
                      : 'bg-[#1E293B]/20 border-slate-700/30 text-slate-500 opacity-50'
                  }`}
                >
                  <span className="text-base select-none">{ach.icon}</span>
                  <div className="min-w-0 flex-1">
                    <p className={`font-semibold truncate ${ach.earned ? 'text-emerald-400' : 'text-slate-450'}`}>{ach.title}</p>
                    <p className="text-[9px] text-slate-400 truncate leading-none mt-0.5">{ach.desc}</p>
                  </div>
                  {ach.earned && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="border-t border-slate-700 pt-5 text-[10px] text-slate-400 font-mono space-y-0.5 mt-8">
          <p>Իսպաներենի ուսուցում</p>
          <p>App version 1.0.0</p>
        </div>
      </aside>

      {/* MOBILE HEADER BAR */}
      <header className="lg:hidden bg-[#1E293B] text-white border-b border-[#334155] sticky top-0 z-50 w-full shadow-md">
        <div className="px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-base font-bold text-blue-400 flex items-center gap-1.5">
              <span>Իսպաներեն</span>
              <span className="text-white text-xs px-2 py-0.5 bg-slate-700 rounded-sm font-mono leading-none">Futuro Simple</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-2.5">
            <div className="bg-[#334155] px-2.5 py-1 rounded-md text-xs font-bold font-mono text-emerald-400 flex items-center gap-1">
              <Trophy className="w-3.5 h-3.5" />
              <span>{stats.score}</span>
            </div>
            {stats.streak > 0 && (
              <div className="bg-[#334155] px-2.5 py-1 rounded-md text-xs font-bold font-mono text-amber-400 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-300" />
                <span>{stats.streak}x</span>
              </div>
            )}
          </div>
        </div>

        {/* Mobile quick tabs bar */}
        <div className="flex border-t border-[#334155]">
          <button
            onClick={() => setActiveTab('theory')}
            className={`flex-1 py-3 text-xs font-bold text-center border-b-2 transition-all ${
              activeTab === 'theory' ? 'border-[#3B82F6] text-[#3B82F6] bg-[#334155]/20' : 'border-transparent text-slate-350 hover:text-white'
            }`}
          >
            📖 Տեսություն ({stats.completedSections.length})
          </button>
          <button
            onClick={() => setActiveTab('verbs')}
            className={`flex-1 py-3 text-xs font-bold text-center border-b-2 transition-all ${
              activeTab === 'verbs' ? 'border-[#3B82F6] text-[#3B82F6] bg-[#334155]/20' : 'border-transparent text-slate-350 hover:text-white'
            }`}
          >
            🔄 Բայեր
          </button>
          <button
            onClick={() => setActiveTab('games')}
            className={`flex-1 py-3 text-xs font-bold text-center border-b-2 transition-all ${
              activeTab === 'games' ? 'border-[#3B82F6] text-[#3B82F6] bg-[#334155]/20' : 'border-transparent text-slate-350 hover:text-white'
            }`}
          >
            🎮 Խաղեր
          </button>
        </div>
      </header>

      {/* RIGHT SIDE: MAIN CONTENT PANEL AREA */}
      <main className="flex-1 p-4 md:p-8 flex flex-col gap-6 max-w-full overflow-y-auto">
        
        {/* GEOMETRIC COHESIVE TIPS ACTION BANNER */}
        <div className="bg-white border border-[#E2E8F0] p-5 rounded-xl shadow-xs relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4 font-sans">
          <div className="absolute right-0 top-0 bottom-0 opacity-5 translate-x-12 flex items-center select-none pointer-events-none text-9xl">
            🇪🇸
          </div>
          <div className="space-y-1 relative z-10">
            <div className="flex items-center gap-2">
              <span className="bg-[#DBEAFE] text-[#1E40AF] text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                Խորհուրդ
              </span>
              <p className="text-xs text-[#3B82F6] font-semibold flex items-center gap-1 font-sans">
                <Sparkles className="w-3 h-3 text-[#3B82F6]" />
                Սովորի՛ր խաղալով
              </p>
            </div>
            <h2 className="text-base font-bold text-[#1E293B] font-sans">
              Կարդացեք տեսությունը, այնուհետև ամրապնդեք խաղերով։
            </h2>
            <p className="text-xs text-slate-500 font-sans max-w-2xl leading-relaxed">
              1-ին խաղը կօգնի սերտել տեսությունը, 2-րդն ու 3-րդը կսովորեցնեն բայերի գրավոր կառուցվածքը, 4-րդն ու 5-րդը կզարգացնեն թարգմանական հմտությունները, իսկ 6-րդը կփորձարկի Ձեր արագաձգությունը:
            </p>
          </div>
          
          <div className="flex gap-2 self-start md:self-center shrink-0">
            <button
              onClick={() => setActiveTab('theory')}
              className={`px-4 py-2 rounded-lg font-bold text-xs cursor-pointer transition-all border ${
                activeTab === 'theory'
                  ? 'bg-[#3B82F6] text-white border-[#3B82F6] shadow-sm'
                  : 'bg-white border-[#E2E8F0] hover:bg-slate-50 text-slate-700'
              }`}
            >
              Տեսություն (23)
            </button>
            <button
              onClick={() => setActiveTab('games')}
              className={`px-4 py-2 rounded-lg font-bold text-xs cursor-pointer transition-all border ${
                activeTab === 'games'
                  ? 'bg-[#3B82F6] text-white border-[#3B82F6] shadow-sm'
                  : 'bg-white border-[#E2E8F0] hover:bg-slate-50 text-slate-700'
              }`}
            >
              6 Խաղեր
            </button>
          </div>
        </div>

        {/* ACTIVE MAIN TAB VIEW AREA */}
        <div id="main-active-panel" className="flex flex-col min-h-0">
          
          {/* TAB 1: THEORY READ STATION */}
          {activeTab === 'theory' && (
            <TheoryPanel
              completedSections={stats.completedSections}
              onToggleSection={handleToggleSection}
            />
          )}

          {/* TAB 2: ACTIVE GAME HUB */}
          {activeTab === 'games' && (
            <GameHub
              score={stats.score}
              streak={stats.streak}
              highScores={stats.highScores}
              onUpdateScore={handleUpdateScore}
              onUpdateStreak={handleUpdateStreak}
              onUpdateHighScore={handleUpdateHighScore}
            />
          )}

          {/* TAB 3: COMPLETE VERB CHEAT SHEET INTERACTIVE SANDBOX */}
          {activeTab === 'verbs' && (
            <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-[0_1px_3px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col h-[700px] lg:h-[750px]">
              
              {/* Search Header for Verbs Sheet with Geometric Color Theme */}
              <div className="bg-[#1E293B] p-6 text-white space-y-4 border-b border-[#334155]">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">🧩</span>
                  <div>
                    <h2 className="text-lg font-bold text-white font-sans">Բայերի Խոնարհման Սեղանակ</h2>
                    <p className="text-xs text-slate-300">Որոնիր կանոնավոր և անկանոն բայի ապառնի խոնարհումը</p>
                  </div>
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="verbs-lookup-search"
                    type="text"
                    placeholder="Որոնիր բայը իսպաներեն կամ հայերեն (օրինակ՝ tener, խոսել)..."
                    value={verbsSearch}
                    onChange={(e) => setVerbsSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-xs bg-slate-800 text-white placeholder:text-slate-400 border border-[#334155] rounded-lg focus:outline-hidden focus:bg-slate-800 focus:ring-1 focus:ring-[#3B82F6] transition-all"
                  />
                </div>
              </div>

              {/* Grid list splitter */}
              <div className="flex-1 grid grid-cols-1 md:grid-cols-12 min-h-0 bg-slate-50/20">
                
                {/* Left scroll list of verbs with Geometric Balance structure */}
                <div className="md:col-span-4 border-r border-[#E2E8F0] overflow-y-auto p-3 flex flex-col gap-1.5 max-h-[180px] md:max-h-none bg-[#F8FAFC]">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2 mb-1">Առկա Բայեր ({filteredVerbs.length})</p>
                  {filteredVerbs.map((v) => {
                    const isSelected = selectedVerb.infinitive === v.infinitive;
                    return (
                      <button
                        key={v.infinitive}
                        onClick={() => setSelectedVerb(v)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-lg border font-sans cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#DBEAFE] border-[#3B82F6]/30 text-[#1E293B] font-bold shadow-xs'
                            : 'bg-white border-[#E2E8F0] text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-sm">{v.infinitive}</span>
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                            v.regular ? 'bg-emerald-100 text-emerald-850' : 'bg-rose-100 text-rose-850'
                          }`}>
                            {v.regular ? 'Կան.`' : 'Անկան.`'}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-400 truncate mt-1">{v.translation}</p>
                      </button>
                    );
                  })}
                  {filteredVerbs.length === 0 && (
                    <p className="text-center text-xs text-slate-400 mt-4">Ոչինչ չի գտնվել</p>
                  )}
                </div>

                {/* Right layout detail panel with Geometric Balance elements */}
                <div className="md:col-span-8 bg-white p-6 md:p-8 overflow-y-auto flex flex-col justify-between min-h-0">
                  
                  {/* Verb Title */}
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-2xl font-black text-[#1E293B] font-sans tracking-tight">
                            {selectedVerb.infinitive}
                          </h2>
                          <span className={`text-xs font-bold px-2.5 py-0.5 rounded ${
                            selectedVerb.regular ? 'bg-emerald-100/70 border border-emerald-200 text-emerald-800' : 'bg-rose-100/70 border border-rose-200 text-rose-850'
                          }`}>
                            {selectedVerb.regular ? 'Կանոնավոր Բայ' : 'Անկանոն Բայ'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">Հայերեն թարգմանություն՝ <strong className="text-slate-700 font-sans font-bold">{selectedVerb.translation}</strong></p>
                      </div>

                      {selectedVerb.stem && (
                        <div className="text-right bg-[#FEF08A] border border-[#FACC15]/20 px-3 py-1 rounded-lg">
                          <span className="text-[9px] font-bold text-[#854D0E] block uppercase font-mono leading-none">Նոր արմատ</span>
                          <span className="text-xs font-black font-mono text-[#854D0E] leading-none mt-1 inline-block">{selectedVerb.stem}-</span>
                        </div>
                      )}
                    </div>

                    {/* Six persons table list with Geometric Balance cards structure */}
                    <div className="space-y-3">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <Info className="w-3.5 h-3.5" />
                        Ապառնի խոնարհման կաղապարներ
                      </p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="conjugations-sampler">
                        {selectedVerb.conjugations.map((conj) => (
                          <div
                            key={conj.pronoun}
                            className="p-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] flex flex-col justify-between"
                          >
                            <div className="flex justify-between items-center bg-white px-2 py-1 rounded border border-[#E2E8F0]">
                              <span className="text-[10px] font-bold text-[#3B82F6] uppercase font-mono">{conj.pronoun}</span>
                              <span className="text-[9px] text-slate-400 select-none">🇪🇸 / 🇦🇲</span>
                            </div>
                            <div className="mt-3">
                              <span className="text-sm font-bold text-slate-800 block font-mono">
                                {conj.spanish}
                              </span>
                              <span className="text-xs text-slate-500 block leading-tight font-sans mt-0.5">
                                {conj.armenian}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pedagogy explanation banner */}
                  <div className="mt-8 p-4 bg-[#DBEAFE]/80 border border-[#3B82F6]/10 rounded-lg flex gap-3">
                    <span className="text-lg">🎓</span>
                    <p className="text-xs text-[#1E40AF] font-sans leading-relaxed">
                      Նկատի՛ ունեցեք, որ բոլոր բայերի վերջավորությունները նույնն են՝ <strong className="font-semibold font-mono">-é, -ás, -á, -emos, -éis, -án:</strong> Կանոնավոր բայերի դեպքում դրանք ավելանում են ամբողջական բային, իսկ անկանոն բայերի դեպքում՝ փոխված արմատին։
                    </p>
                  </div>

                </div>

              </div>

            </div>
          )}

        </div>

      </main>

    </div>
  );
}
