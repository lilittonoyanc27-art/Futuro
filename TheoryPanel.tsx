/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { theorySections } from './data';
import { TheorySection } from './types';
import { Search, CheckCircle, Circle, BookOpen, Sparkles, HelpCircle, List } from 'lucide-react';

interface TheoryPanelProps {
  completedSections: number[];
  onToggleSection: (id: number) => void;
}

export function parseCustomMarkdown(content: string) {
  const lines = content.split('\n');
  return lines.map((line, idx) => {
    // Empty line
    if (line.trim() === '') {
      return <div key={idx} className="h-3" />;
    }

    // Bold lines or lists
    // Tables handling
    if (line.startsWith('|') && line.includes('---')) {
      return null; // Skip table header separator line
    }

    if (line.startsWith('|')) {
      const cells = line
        .split('|')
        .slice(1, -1)
        .map((cell) => cell.trim());
      const isHeader = idx === 0 || lines[idx - 1]?.trim() === '' || idx < 3; // heuristic

      // Check if it looks like a separator
      if (cells.every((c) => c.startsWith(':---') || c.startsWith('---') || c.includes('---'))) {
        return null;
      }

      return (
        <div
          key={idx}
          className={`grid grid-cols-3 gap-2 px-3 py-2 text-xs border-b border-[#E2E8F0] ${
            isHeader ? 'bg-[#F1F5F9] font-bold text-[#1E293B] border-t border-[#CBD5E1]' : 'text-slate-750 hover:bg-[#F8FAFC]'
          }`}
        >
          {cells.map((cell, cIdx) => {
            // format bold inside cells
            const formatted = formatInlineText(cell);
            return <div key={cIdx}>{formatted}</div>;
          })}
        </div>
      );
    }

    // Headers
    if (line.startsWith('###')) {
      return (
        <h4 key={idx} className="text-sm font-bold text-slate-800 mt-4 mb-2 flex items-center gap-2">
          <span className="w-1.5 h-3 bg-[#3B82F6] rounded-xs"></span>
          {formatInlineText(line.replace('###', '').trim())}
        </h4>
      );
    }
    if (line.startsWith('##')) {
      return (
        <h3 key={idx} className="text-base font-bold text-[#1E293B] mt-5 mb-3 border-l-4 border-[#3B82F6] pl-3">
          {formatInlineText(line.replace('##', '').trim())}
        </h3>
      );
    }
    if (line.startsWith('#')) {
      return (
        <h2 key={idx} className="text-lg font-black text-[#1E293B] mt-6 mb-4 pb-2 border-b border-[#E2E8F0]">
          {formatInlineText(line.replace('#', '').trim())}
        </h2>
      );
    }

    // Quotes / Examples block
    if (line.startsWith('>')) {
      return (
        <div key={idx} className="p-4 bg-amber-55 border-l-4 border-amber-350 rounded-r italic text-slate-700 my-3 leading-relaxed">
          {formatInlineText(line.replace('>', '').trim())}
        </div>
      );
    }

    // Bullet points
    if (line.trim().startsWith('*') || line.trim().startsWith('-')) {
      // Remove mark
      const rawText = line.trim().replace(/^[\*\-]\s*/, '');
      return (
        <div key={idx} className="flex items-start gap-2.5 my-1.5 pl-4 text-slate-700 leading-relaxed">
          <span className="text-[#3B82F6] font-bold text-md mt-0.5">•</span>
          <span className="text-xs md:text-sm">{formatInlineText(rawText)}</span>
        </div>
      );
    }

    // Normal line
    return (
      <p key={idx} className="text-slate-750 text-xs md:text-sm leading-relaxed my-2">
        {formatInlineText(line)}
      </p>
    );
  });
}

// Convert **text** to <strong> and other basics safely
function formatInlineText(text: string) {
  // Simple regex parser for **bold** and *italic* and — separators
  const parts = [];
  let currentIndex = 0;

  // Replace em dash
  const cleanText = text.replace(/ — /g, ' ── ');

  // Match nested **
  const regex = /\*\*([^*]+)\*\*/g;
  let match;

  while ((match = regex.exec(cleanText)) !== null) {
    const matchIndex = match.index;
    if (matchIndex > currentIndex) {
      parts.push(cleanText.substring(currentIndex, matchIndex));
    }
    parts.push(
      <strong key={matchIndex} className="font-bold text-slate-900 bg-slate-100 px-1 rounded text-[13px]">
        {match[1]}
      </strong>
    );
    currentIndex = regex.lastIndex;
  }

  if (currentIndex < cleanText.length) {
    parts.push(cleanText.substring(currentIndex));
  }

  return parts.length > 0 ? <>{parts}</> : cleanText;
}

export default function TheoryPanel({ completedSections, onToggleSection }: TheoryPanelProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeSectionId, setActiveSectionId] = useState<number>(1);

  const categories = [
    { value: 'all', label: 'Բոլորը' },
    { value: 'intro', label: 'Կիրառություն' },
    { value: 'conjugation', label: 'Կազմությունը' },
    { value: 'examples', label: 'Կանոնավոր' },
    { value: 'irregular', label: 'Անկանոն' },
    { value: 'comparison', label: 'Ir a + Inf' },
    { value: 'perfecto', label: 'Futuro Perfecto' },
    { value: 'summary', label: 'Ամփոփում' }
  ];

  // Filter theory sections based on category and search term
  const filteredSections = useMemo(() => {
    return theorySections.filter((section) => {
      const matchesCategory = selectedCategory === 'all' || section.category === selectedCategory;
      const matchesSearch =
        section.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        section.markdownContent.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  // Find the selected active section object
  const activeSection = useMemo(() => {
    return theorySections.find((s) => s.id === activeSectionId) || theorySections[0];
  }, [activeSectionId]);

  const completionPercentage = Math.round((completedSections.length / theorySections.length) * 100);

  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-sm overflow-hidden flex flex-col h-[700px] lg:h-[750px] w-full">
      
      {/* Header Info Banner */}
      <div className="bg-[#1E293B] p-5 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#334155]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-slate-850 rounded-lg border border-[#334155]">
            <BookOpen className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h2 className="text-base font-bold font-sans">Իսպաներենի Ապառնի Ժամանակներ</h2>
            <p className="text-xs text-slate-300">Մանրամասն տեսական դասընթաց՝ օրինակներով և թարգմանություններով</p>
          </div>
        </div>

        {/* Learning progress indicator */}
        <div className="flex flex-col md:items-end gap-1 bg-slate-800 px-4 py-2 rounded-lg border border-[#334155] min-w-[170px]">
          <div className="flex items-center justify-between w-full text-xs font-semibold">
            <span className="text-slate-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#3B82F6]" />
              Յուրացումը՝
            </span>
            <span className="text-white px-1.5 py-0.5 rounded-md font-mono text-xs">{completionPercentage}%</span>
          </div>
          <div className="w-full bg-[#1E293B] rounded-full h-1.5 mt-1 overflow-hidden">
            <div
              className="bg-[#3B82F6] h-full rounded-full transition-all duration-700 ease-out"
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>
          <p className="text-[10px] text-slate-400 mt-1">
            Կարդացված՝ {completedSections.length} / {theorySections.length}
          </p>
        </div>
      </div>

      {/* Nav Filters & Search Bar */}
      <div className="p-4 border-b border-[#E2E8F0] bg-slate-55 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="theory-search-input"
            type="text"
            placeholder="Որոնել թեմա, բառ կամ թարգմանություն..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-1.5 text-xs bg-white border border-[#E2E8F0] rounded-lg focus:outline-hidden focus:ring-1 focus:ring-[#3B82F6] focus:border-[#3B82F6] transition-all font-sans text-slate-700"
          />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 -mx-4 px-4 md:mx-0 md:px-0">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest shrink-0 hidden md:inline font-sans">Կատեգորիա՝</span>
          <div id="theory-categories" className="flex gap-1">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-3 py-1 rounded text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                  selectedCategory === cat.value
                    ? 'bg-[#3B82F6] text-white shadow-xs'
                    : 'bg-white hover:bg-slate-100 text-slate-600 border border-[#E2E8F0]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0 bg-slate-50/20">
        
        {/* Left Side: Topic outline navigation */}
        <div className="lg:col-span-4 border-r border-[#E2E8F0] overflow-y-auto p-3 flex flex-col gap-1.5 max-h-[200px] lg:max-h-none border-b lg:border-b-0 bg-[#F8FAFC]">
          <div className="text-[10px] font-black text-[#64748B] uppercase tracking-wider px-2 py-1 flex items-center gap-1.5 font-sans">
            <List className="w-3.5 h-3.5" />
            Դասացանկ
          </div>
          {filteredSections.map((section) => {
            const isRead = completedSections.includes(section.id);
            const isActive = activeSectionId === section.id;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSectionId(section.id)}
                className={`group text-left px-3 py-2.5 rounded-lg transition-all duration-200 flex items-start gap-2.5 cursor-pointer border ${
                  isActive
                    ? 'bg-[#DBEAFE] border-[#3B82F6]/20 font-bold text-[#1E293B] shadow-xs'
                    : 'bg-white border-[#E2E8F0] hover:bg-slate-50 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleSection(section.id);
                  }}
                  className="mt-0.5 shrink-0 cursor-pointer flex items-center justify-center"
                >
                  {isRead ? (
                    <CheckCircle className="w-4 h-4 text-emerald-500 fill-emerald-100/55" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-300 group-hover:text-[#3B82F6] transition-colors" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold truncate leading-tight font-sans">{section.title}</p>
                  <p className="text-[9px] text-slate-400 mt-0.5 capitalize group-hover:text-slate-500 font-sans">
                    {section.category === 'intro' ? 'Կիրառություն' :
                     section.category === 'conjugation' ? 'Կազմություն' :
                     section.category === 'examples' ? 'Օրինակներ' :
                     section.category === 'irregular' ? 'Անկանոն բայեր' :
                     section.category === 'comparison' ? 'Համեմատություն' :
                     section.category === 'perfecto' ? 'Futuro Perfecto' : 'Ամփոփում'}
                  </p>
                </div>
              </button>
            );
          })}
          {filteredSections.length === 0 && (
            <div className="p-8 text-center text-slate-400 text-xs font-sans">
              Ոչինչ չի գտնվել Ձեր որոնման հարցմամբ
            </div>
          )}
        </div>

        {/* Right Side: Detailed active section content reader */}
        <div className="lg:col-span-8 flex flex-col min-h-0 bg-white">
          <div className="flex-1 overflow-y-auto p-5 md:p-8 font-sans max-w-none">
            {/* Topic header */}
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4 mb-6">
              <div>
                <span className="text-[10px] font-bold bg-[#DBEAFE] text-[#1E40AF] px-2.5 py-1 rounded uppercase tracking-wider">
                  Թեմա {activeSection.id}
                </span>
                <h1 className="text-lg md:text-xl font-bold text-[#1E293B] mt-2 font-sans tracking-tight leading-snug">
                  {activeSection.title}
                </h1>
              </div>

              <button
                onClick={() => onToggleSection(activeSection.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold cursor-pointer transition-all border ${
                  completedSections.includes(activeSection.id)
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-white hover:bg-slate-100 text-slate-600 border-[#CBD5E1]'
                }`}
              >
                {completedSections.includes(activeSection.id) ? (
                  <>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 fill-emerald-100" />
                    Կարդացված
                  </>
                ) : (
                  <>
                    <Circle className="w-3.5 h-3.5 text-slate-400" />
                    Նշել կարդացված
                  </>
                )}
              </button>
            </div>

            {/* Custom rendered body */}
            <div className="custom-markdown space-y-4 font-sans">
              {parseCustomMarkdown(activeSection.markdownContent)}
            </div>

            {/* Micro quiz or help block for this section */}
            <div className="mt-8 p-4 bg-slate-50 border border-[#E2E8F0] rounded-lg flex gap-3">
              <span className="text-lg shrink-0">💡</span>
              <div>
                <h4 className="text-[10px] font-bold text-[#1E293B] uppercase tracking-wide font-sans">Օգտակար է հիշել</h4>
                <p className="text-xs text-slate-500 mt-1 font-sans leading-relaxed">
                  Այս թեմայի վերաբերյալ գիտելիքները փորձարկելու համար անցեք <span className="font-semibold text-[#3B82F6]">«Խաղեր և Վարժություններ»</span> բաժին և ընտրեք համապատասխան խաղը։
                </p>
              </div>
            </div>
          </div>

          {/* Bottom navigation buttons inside card reader */}
          <div className="border-t border-[#E2E8F0] p-4 bg-slate-55 flex items-center justify-between">
            <button
              onClick={() => {
                if (activeSection.id > 1) {
                  setActiveSectionId(activeSection.id - 1);
                }
              }}
              disabled={activeSection.id === 1}
              className={`px-3 py-1.5 text-xs font-semibold rounded border border-[#E2E8F0] flex items-center gap-1.5 transition-colors ${
                activeSection.id === 1
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed border-none'
                  : 'bg-white hover:bg-slate-100 text-slate-600 cursor-pointer hover:border-slate-300'
              }`}
            >
              ← Նախորդ
            </button>

            <span className="text-xs font-semibold font-mono text-slate-400">
              {activeSection.id} / {theorySections.length}
            </span>

            <button
              onClick={() => {
                if (activeSection.id < theorySections.length) {
                  // toggle read for current section as they complete it
                  if (!completedSections.includes(activeSection.id)) {
                    onToggleSection(activeSection.id);
                  }
                  setActiveSectionId(activeSection.id + 1);
                }
              }}
              disabled={activeSection.id === theorySections.length}
              className={`px-3 py-1.5 text-xs font-semibold rounded border flex items-center gap-1.5 transition-colors ${
                activeSection.id === theorySections.length
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed border-none'
                  : 'bg-[#3B82F6] hover:bg-[#2563EB] text-white border-[#3B82F6] cursor-pointer'
              }`}
            >
              Հաջորդը →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
