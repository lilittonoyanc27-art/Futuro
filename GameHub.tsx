/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  trueFalseQuestions,
  conjugationBuilderChallenges,
  fillBlanksQuestions,
  scrambleChallenges,
  classifierQuestions,
  speedQuestions,
  ConjugationBuilderChallenge,
  ScrambleChallenge,
  ClassifierQuestion,
  SpeedQuestion
} from './data';
import { Question } from './types';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Trophy,
  Flame,
  Heart,
  RotateCcw,
  CheckCircle,
  XCircle,
  ArrowRight,
  HelpCircle,
  Clock,
  Check,
  Play,
  Grid,
  Volume2
} from 'lucide-react';

interface GameHubProps {
  score: number;
  streak: number;
  highScores: Record<string, number>;
  onUpdateScore: (points: number) => void;
  onUpdateStreak: (reset: boolean) => void;
  onUpdateHighScore: (gameId: string, score: number) => void;
}

export default function GameHub({
  score,
  streak,
  highScores,
  onUpdateScore,
  onUpdateStreak,
  onUpdateHighScore
}: GameHubProps) {
  const [selectedGame, setSelectedGame] = useState<string | null>(null);

  // General gameplay states
  const [gameState, setGameState] = useState<'lobby' | 'playing' | 'feedback' | 'ended'>('lobby');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameScore, setGameScore] = useState(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  // Game 1 state (True/False)
  const [tfQuestions, setTfQuestions] = useState<typeof trueFalseQuestions>([]);

  // Game 2 state (Conjugation Builder)
  const [cbChallenges, setCbChallenges] = useState<ConjugationBuilderChallenge[]>([]);
  const [selectedStem, setSelectedStem] = useState<string | null>(null);
  const [selectedEnding, setSelectedEnding] = useState<string | null>(null);

  // Game 3 state (Fill in blanks)
  const [fbQuestions, setFbQuestions] = useState<typeof fillBlanksQuestions>([]);
  const [selectedMultiChoice, setSelectedMultiChoice] = useState<string | null>(null);

  // Game 4 state (Translation Duel)
  const [scChallenges, setScChallenges] = useState<ScrambleChallenge[]>([]);
  const [scrambledPool, setScrambledPool] = useState<string[]>([]);
  const [assembledWords, setAssembledWords] = useState<string[]>([]);

  // Game 5 state (Classifier)
  const [classQuestions, setClassQuestions] = useState<ClassifierQuestion[]>([]);

  // Game 6 state (Speed Blitz)
  const [sqChallenges, setSqChallenges] = useState<SpeedQuestion[]>([]);
  const [timeLeft, setTimeLeft] = useState(45);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const gamesList = [
    {
      id: 'tf',
      name: '1. Ճի՞շտ է, թե՞ Սխալ',
      description: 'Արագ արձագանքիր կանոնների և բայերի վերաբերյալ պնդումներին՝ կուտակելով միավորներ։',
      icon: '✅',
      difficulty: 'Հեշտ',
      duration: 'Առանց ժամանակի',
      color: 'border-[#CBD5E1] hover:border-[#3B82F6] bg-white'
    },
    {
      id: 'cb',
      name: '2. Բայերի Խոնարհիչ',
      description: 'Կազմիր ճիշտ ապառնի բայաձևը՝ միացնելով արմատական հիմքն ու վերջավորությունը։',
      icon: '🧩',
      difficulty: 'Միջին',
      duration: 'Առանց ժամանակի',
      color: 'border-[#CBD5E1] hover:border-[#3B82F6] bg-white'
    },
    {
      id: 'fb',
      name: '3. Բաց թողնված Բառեր',
      description: 'Գտիր ճիշտ իսպաներեն բայաձևը նախադասություններն ամբողջացնելու համար։',
      icon: '✍️',
      difficulty: 'Հեշտ',
      duration: 'Առանց ժամանակի',
      color: 'border-[#CBD5E1] hover:border-[#3B82F6] bg-white'
    },
    {
      id: 'sc',
      name: '4. Թարգմանչաց Կռիվ',
      description: 'Դասավորիր խառնված բառաբլոկները ճիշտ հերթականությամբ՝ թարգմանելով հայերեն նախադասությունը։',
      icon: '⚔️',
      difficulty: 'Դժվար',
      duration: 'Առանց ժամանակի',
      color: 'border-[#CBD5E1] hover:border-[#3B82F6] bg-white'
    },
    {
      id: 'cl',
      name: '5. Ժամանակների Մրցավազք',
      description: 'Դասակարգիր նախադասությունները՝ ըստ Futuro Simple, Ir a + Inf կամ Futuro Perfecto-ի։',
      icon: '🏃',
      difficulty: 'Միջին',
      duration: 'Առանց ժամանակի',
      color: 'border-[#CBD5E1] hover:border-[#3B82F6] bg-white'
    },
    {
      id: 'sq',
      name: '6. Արագ Կայծակ (Bliz Quiz)',
      description: '45-վայրկյանանոց թեժ հարցաշար՝ խառը հարցերով, արագ մտածողության և բառապաշարի համար։',
      icon: '⚡',
      difficulty: 'Բարդ',
      duration: '45 վայրկյան',
      color: 'border-[#CBD5E1] hover:border-[#3B82F6] bg-white'
    }
  ];

  // Initialize games and shuffle arrays to prevent repeats
  const shuffleArray = <T,>(array: T[]): T[] => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  const handleStartGame = (gameId: string) => {
    setSelectedGame(gameId);
    setGameState('playing');
    setCurrentQuestionIndex(0);
    setLives(3);
    setGameScore(0);
    setFeedback(null);

    if (gameId === 'tf') {
      setTfQuestions(shuffleArray(trueFalseQuestions));
    } else if (gameId === 'cb') {
      setCbChallenges(shuffleArray(conjugationBuilderChallenges));
      setSelectedStem(null);
      setSelectedEnding(null);
    } else if (gameId === 'fb') {
      setFbQuestions(shuffleArray(fillBlanksQuestions));
      setSelectedMultiChoice(null);
    } else if (gameId === 'sc') {
      const shuffled = shuffleArray(scrambleChallenges);
      setScChallenges(shuffled);
      if (shuffled.length > 0) {
        setAssembledWords([]);
        setScrambledPool(shuffleArray(shuffled[0].words));
      }
    } else if (gameId === 'cl') {
      setClassQuestions(shuffleArray(classifierQuestions));
    } else if (gameId === 'sq') {
      setSqChallenges(shuffleArray(speedQuestions));
      setTimeLeft(45);
    }
  };

  // Speed Quiz Timer Effect
  useEffect(() => {
    if (selectedGame === 'sq' && gameState === 'playing') {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleEndGame();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [selectedGame, gameState]);

  const handleEndGame = () => {
    setGameState('ended');
    const existingHigh = highScores[selectedGame || ''] || 0;
    if (gameScore > existingHigh) {
      onUpdateHighScore(selectedGame || '', gameScore);
    }
    // Update global total score
    onUpdateScore(gameScore);
  };

  const handleQuitGame = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setSelectedGame(null);
    setGameState('lobby');
  };

  const handleAnswerTrueFalse = (userAnswer: string) => {
    const q = tfQuestions[currentQuestionIndex];
    const isCorrect = q.correctAnswer === userAnswer;

    if (isCorrect) {
      onUpdateStreak(false);
      setGameScore((prev) => prev + 15 + streak * 2);
      setFeedback({
        isCorrect: true,
        message: `Ճիշտ է։ ${q.explanation || ''}`
      });
    } else {
      onUpdateStreak(true);
      setLives((prev) => Math.max(0, prev - 1));
      setFeedback({
        isCorrect: false,
        message: `Սխալ է։ Ճիշտ պատասխանն էր՝ ${q.correctAnswer}։ ${q.explanation || ''}`
      });
    }
    setGameState('feedback');
  };

  // Game 2 Conjugation Check
  const handleCheckConjugation = () => {
    if (!selectedStem || !selectedEnding) return;
    const challenge = cbChallenges[currentQuestionIndex];
    const isCorrect =
      selectedStem === challenge.correctStem && selectedEnding === challenge.correctEnding;

    if (isCorrect) {
      onUpdateStreak(false);
      setGameScore((prev) => prev + 20 + streak * 2);
      setFeedback({
        isCorrect: true,
        message: `Հրաշալի է! ${challenge.pronoun} + ${challenge.verb} = ${challenge.fullCorrect} (${challenge.meaningArm})`
      });
    } else {
      onUpdateStreak(true);
      setLives((prev) => Math.max(0, prev - 1));
      setFeedback({
        isCorrect: false,
        message: `Սխալ է։ Ճիշտ ձևն էր՝ ${challenge.correctStem} + ${challenge.correctEnding} = ${challenge.fullCorrect} (${challenge.meaningArm})`
      });
    }
    setGameState('feedback');
  };

  // Game 3 Fill in Blanks Check
  const handleCheckFillBlank = (choice: string) => {
    setSelectedMultiChoice(choice);
    const q = fbQuestions[currentQuestionIndex];
    const isCorrect = q.correctAnswer === choice;

    if (isCorrect) {
      onUpdateStreak(false);
      setGameScore((prev) => prev + 15 + streak * 2);
      setFeedback({
        isCorrect: true,
        message: `Այո՛! ${q.explanation || ''}`
      });
    } else {
      onUpdateStreak(true);
      setLives((prev) => Math.max(0, prev - 1));
      setFeedback({
        isCorrect: false,
        message: `Սխալ է։ Ճիշտ տարբերակն է՝ «${q.correctAnswer}»։ ${q.explanation || ''}`
      });
    }
    setGameState('feedback');
  };

  // Game 4 Handle click on word block
  const handleWordSelect = (word: string, source: 'pool' | 'assembled') => {
    if (source === 'pool') {
      setAssembledWords((prev) => [...prev, word]);
      setScrambledPool((prev) => {
        const index = prev.indexOf(word);
        if (index > -1) {
          const next = [...prev];
          next.splice(index, 1);
          return next;
        }
        return prev;
      });
    } else {
      setScrambledPool((prev) => [...prev, word]);
      setAssembledWords((prev) => {
        const index = prev.indexOf(word);
        if (index > -1) {
          const next = [...prev];
          next.splice(index, 1);
          return next;
        }
        return prev;
      });
    }
  };

  const handleCheckScramble = () => {
    const challenge = scChallenges[currentQuestionIndex];
    const userAnswerStr = assembledWords.join(' ').replace(/[.,!?¿¡]/g, '').toLowerCase().trim();
    const correctStr = challenge.spanish.replace(/[.,!?¿¡]/g, '').toLowerCase().trim();

    const isCorrect = userAnswerStr === correctStr;

    if (isCorrect) {
      onUpdateStreak(false);
      setGameScore((prev) => prev + 25 + streak * 2);
      setFeedback({
        isCorrect: true,
        message: `Ճիշտ թարգմանություն՝ "¡${challenge.spanish}!"`
      });
    } else {
      onUpdateStreak(true);
      setLives((prev) => Math.max(0, prev - 1));
      setFeedback({
        isCorrect: false,
        message: `Ոչ լիարժեք կամ սխալ: Ճիշտ նախադասությունն էր՝ "${challenge.spanish}"`
      });
    }
    setGameState('feedback');
  };

  // Game 5 Classify
  const handleClassify = (type: "Futuro Simple" | "Ir a + Infinitivo" | "Futuro Perfecto") => {
    const q = classQuestions[currentQuestionIndex];
    const isCorrect = q.correctType === type;

    if (isCorrect) {
      onUpdateStreak(false);
      setGameScore((prev) => prev + 20 + streak * 2);
      setFeedback({
        isCorrect: true,
        message: `Ճիշտ համընկնում! ${q.explanation}`
      });
    } else {
      onUpdateStreak(true);
      setLives((prev) => Math.max(0, prev - 1));
      setFeedback({
        isCorrect: false,
        message: `Սխալ է։ Ճիշտ պատասխանն էր՝ ${q.correctType}։ ${q.explanation}`
      });
    }
    setGameState('feedback');
  };

  // Game 6 Speed Blitz Answer
  const handleSpeedAnswer = (choice: string) => {
    const q = sqChallenges[currentQuestionIndex];
    const isCorrect = q.correctAnswer === choice;

    if (isCorrect) {
      onUpdateStreak(false);
      setGameScore((prev) => prev + 10 + streak);
    } else {
      onUpdateStreak(true);
      // lives don't decrease in Speed quiz, just next question, but streak resets!
    }

    // Move next immediately (Speed blitz has no feedback state style)
    const nextIdx = currentQuestionIndex + 1;
    if (nextIdx < sqChallenges.length) {
      setCurrentQuestionIndex(nextIdx);
    } else {
      handleEndGame();
    }
  };

  const handleNextQuestion = () => {
    setFeedback(null);
    setSelectedStem(null);
    setSelectedEnding(null);
    setSelectedMultiChoice(null);

    let maxQuestions = 5; // standard game length
    let qListLength = 0;

    if (selectedGame === 'tf') qListLength = tfQuestions.length;
    else if (selectedGame === 'cb') qListLength = cbChallenges.length;
    else if (selectedGame === 'fb') qListLength = fbQuestions.length;
    else if (selectedGame === 'sc') qListLength = scChallenges.length;
    else if (selectedGame === 'cl') qListLength = classQuestions.length;

    const nextIdx = currentQuestionIndex + 1;

    if (lives <= 0 || nextIdx >= Math.min(maxQuestions, qListLength)) {
      handleEndGame();
    } else {
      setCurrentQuestionIndex(nextIdx);
      setGameState('playing');

      // Refresh scramble pools for game 4
      if (selectedGame === 'sc') {
        setAssembledWords([]);
        setScrambledPool(shuffleArray(scChallenges[nextIdx].words));
      }
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      
      {/* GAME SELECTION LOBBY */}
      {gameState === 'lobby' && (
        <div className="w-full space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-2xl font-extrabold text-slate-900 flex items-center justify-center gap-2">
              <Sparkles className="w-6 h-6 text-indigo-500 animate-pulse" />
              Ինտերակտիվ Վարժանքներ և 6 Խաղեր
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed font-sans">
              Ամրապնդիր իսպաներենի ապառնի ժամանակները զվարճալի խաղերի միջոցով։ Ընտրիր ստորև բերված 6 տարբերակներից մեկը:
            </p>
          </div>

          <div id="games-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {gamesList.map((game) => {
              const gameHighScore = highScores[game.id] || 0;
              return (
                <div
                  key={game.id}
                  className={`border rounded-2xl p-5 hover:shadow-lg transition-all duration-300 flex flex-col justify-between ${game.color} border-slate-150 relative overflow-hidden`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-3xl bg-white p-2 text-center rounded-2xl shadow-xs border border-slate-50">
                        {game.icon}
                      </span>
                      <div className="flex gap-1.5">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                          game.difficulty === 'Հեշտ' ? 'bg-emerald-100 text-emerald-800' :
                          game.difficulty === 'Միջին' ? 'bg-blue-100 text-blue-800' : 'bg-rose-100 text-rose-800'
                        }`}>
                          {game.difficulty}
                        </span>
                        <span className="text-[10px] bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Clock className="w-2.5 h-2.5" />
                          {game.duration}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 font-sans">
                        {game.name}
                      </h3>
                      <p className="text-xs text-slate-500 font-sans leading-relaxed">
                        {game.description}
                      </p>
                    </div>
                  </div>

                  {/* High score and play button */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Ռեկորդ</p>
                      <p className="text-xs font-bold font-mono text-indigo-700 flex items-center gap-1 mt-0.5">
                        <Trophy className="w-3.5 h-3.5 text-amber-500 fill-amber-200" />
                        {gameHighScore} միավոր
                      </p>
                    </div>

                    <button
                      onClick={() => handleStartGame(game.id)}
                      className="px-4.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1 hover:shadow-md cursor-pointer transition-all"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      Խաղալ
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ACTIVE GAME INTERFACE */}
      {gameState !== 'lobby' && selectedGame && (
        <div className="w-full max-w-2xl bg-white border border-slate-100 rounded-3xl p-5 md:p-8 shadow-xl shadow-indigo-150/20 relative overflow-hidden">
          
          {/* TOP BAR / STATS BOARD */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <button
                onClick={handleQuitGame}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold text-slate-600 cursor-pointer transition-colors"
              >
                ← Ելք
              </button>
              <span className="text-sm font-bold text-slate-900 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-xl">
                {gamesList.find((g) => g.id === selectedGame)?.name}
              </span>
            </div>

            <div className="flex items-center gap-4">
              {/* Score indicator */}
              <div className="text-center">
                <span className="text-[10px] font-bold text-slate-400 block tracking-wider uppercase">Միավոր</span>
                <span className="text-sm font-black font-mono text-indigo-600">{gameScore}</span>
              </div>

              {/* Lives indicators */}
              {selectedGame !== 'sq' && (
                <div className="text-center">
                  <span className="text-[10px] font-bold text-slate-400 block tracking-wider uppercase">Կյանքեր</span>
                  <div className="flex gap-0.5 mt-0.5">
                    {[1, 2, 3].map((heart) => (
                      <Heart
                        key={heart}
                        className={`w-4 h-4 ${
                          heart <= lives ? 'text-rose-500 fill-rose-100' : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Speed Quiz Timer bar */}
              {selectedGame === 'sq' && (
                <div className="text-right flex items-center gap-1.5 bg-purple-50 px-2.5 py-1 rounded-xl border border-purple-100">
                  <Clock className="w-4 h-4 text-purple-600 animate-pulse" />
                  <span className="text-sm font-mono font-black text-purple-700">{timeLeft}վ</span>
                </div>
              )}
            </div>
          </div>

          {/* GAME SCREENS */}

          {/* GAME OVER AND FINISHED STATE */}
          {gameState === 'ended' && (
            <div className="text-center space-y-6 py-6">
              <div className="relative inline-block">
                <span className="text-6xl">🏆</span>
                <span className="absolute -top-3 -right-2 text-2xl animate-bounce">✨</span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold font-sans text-slate-900">Խաղն ավարտվեց:</h3>
                <p className="text-sm text-slate-500 font-sans">
                  Դուք հաղթահարեցիք այս վարժությունը հետևյալ արդյունքով`
                </p>
                <div className="text-3xl font-black font-mono text-indigo-600 my-4 bg-indigo-50 inline-block px-6 py-2.5 rounded-2xl border border-indigo-100/60">
                  {gameScore} միավոր
                </div>
              </div>

              {/* High Score Celebration */}
              {gameScore >= (highScores[selectedGame] || 0) && gameScore > 0 && (
                <p className="text-xs font-bold text-emerald-600 font-sans flex items-center justify-center gap-1 max-w-sm mx-auto bg-emerald-50 border border-emerald-100 py-2.5 px-4 rounded-xl animate-pulse">
                  🎉 Շնորհավորում ենք! Սա ձեր նոր լավագույն ռեկորդն է այս խաղում։
                </p>
              )}

              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => handleStartGame(selectedGame)}
                  className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-2 cursor-pointer transition-all shadow-xs"
                >
                  <RotateCcw className="w-4 h-4" />
                  Փորձել նորից
                </button>
                <button
                  onClick={handleQuitGame}
                  className="px-6 py-3 rounded-2xl border border-slate-200 hover:bg-slate-50 font-bold text-xs text-slate-600 cursor-pointer transition-colors"
                >
                  Մյուս խաղերը
                </button>
              </div>
            </div>
          )}

          {/* PLAYING STATE */}
          {gameState === 'playing' && (
            <div>
              {/* Question progress */}
              {selectedGame !== 'sq' && (
                <div className="flex items-center gap-1.5 mb-6">
                  <div className="flex-1 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-indigo-650 h-full rounded-full transition-all duration-300"
                      style={{ width: `${((currentQuestionIndex + 1) / 5) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-[10px] font-black text-slate-400 font-mono">
                    {currentQuestionIndex + 1} / 5
                  </span>
                </div>
              )}

              {/* GAME 1: TRUE / FALSE */}
              {selectedGame === 'tf' && tfQuestions[currentQuestionIndex] && (
                <div className="space-y-6">
                  <div className="bg-slate-50/50 border border-slate-100 p-6 rounded-2xl text-center space-y-4">
                    <span className="text-3xl text-indigo-500">❓</span>
                    <h4 className="text-md md:text-lg font-bold font-sans text-slate-800 leading-relaxed">
                      {tfQuestions[currentQuestionIndex].prompt}
                    </h4>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => handleAnswerTrueFalse('Ճիշտ է')}
                      className="py-4 rounded-2xl bg-white hover:bg-emerald-50 hover:text-emerald-700 font-bold text-slate-705 border border-slate-200 hover:border-emerald-300 transition-all text-sm md:text-base shadow-xs hover:shadow-md cursor-pointer"
                    >
                      👍 Ճիշտ է
                    </button>
                    <button
                      onClick={() => handleAnswerTrueFalse('Սխալ է')}
                      className="py-4 rounded-2xl bg-white hover:bg-rose-50 hover:text-rose-700 font-bold text-slate-705 border border-slate-200 hover:border-rose-300 transition-all text-sm md:text-base shadow-xs hover:shadow-md cursor-pointer"
                    >
                      👎 Սխալ է
                    </button>
                  </div>
                </div>
              )}

              {/* GAME 2: CONJUGATION BUILDER */}
              {selectedGame === 'cb' && cbChallenges[currentQuestionIndex] && (
                <div className="space-y-6">
                  <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4.5 text-center space-y-1">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
                      Բայը՝ {cbChallenges[currentQuestionIndex].verb} ({cbChallenges[currentQuestionIndex].meaning})
                    </p>
                    <h3 className="text-lg font-black text-slate-800 font-sans">
                      Կազմիր ապառնի ձևը դեմքի համար՝
                      <span className="bg-indigo-100 text-indigo-800 px-2.5 py-0.5 rounded-lg inline-block ml-1 font-bold">
                        {cbChallenges[currentQuestionIndex].pronoun}
                      </span>
                    </h3>
                  </div>

                  {/* Built display */}
                  <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 flex items-center justify-center gap-1.5 bg-indigo-50/10 min-h-[50px]">
                    {selectedStem ? (
                      <span className="bg-blue-600 text-white font-bold px-4 py-2 rounded-xl text-lg shadow-sm">
                        {selectedStem}
                      </span>
                    ) : (
                      <span className="text-slate-400 font-mono text-sm">[Ընտրել արմատ]</span>
                    )}

                    <span className="text-slate-400 font-black">+</span>

                    {selectedEnding ? (
                      <span className="bg-indigo-600 text-white font-bold px-4 py-2 rounded-xl text-lg shadow-sm">
                        -{selectedEnding}
                      </span>
                    ) : (
                      <span className="text-slate-400 font-mono text-sm">[Ընտրել վերջավորություն]</span>
                    )}

                    {(selectedStem || selectedEnding) && (
                      <button
                        onClick={() => {
                          setSelectedStem(null);
                          setSelectedEnding(null);
                        }}
                        className="p-1 text-slate-400 hover:text-rose-500 hover:bg-slate-100 rounded-lg ml-3 cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {/* STEM OPTIONS */}
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">1. Ընտրիր հիմքը (Stem)</p>
                      <div className="flex flex-wrap gap-2.5">
                        {cbChallenges[currentQuestionIndex].stems.map((stem) => (
                          <button
                            key={stem}
                            onClick={() => setSelectedStem(stem)}
                            className={`px-4.5 py-2.5 rounded-2xl text-sm font-bold transition-all border shadow-xs cursor-pointer ${
                              selectedStem === stem
                                ? 'bg-blue-600 text-white border-blue-600 scale-102 font-bold shadow-md'
                                : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                            }`}
                          >
                            {stem}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* ENDING OPTIONS */}
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">2. Ընտրիր վերջավորությունը (Ending)</p>
                      <div className="flex flex-wrap gap-2.5">
                        {cbChallenges[currentQuestionIndex].endings.map((ending) => (
                          <button
                            key={ending}
                            onClick={() => setSelectedEnding(ending)}
                            className={`px-4.5 py-2.5 rounded-2xl text-sm font-bold transition-all border shadow-xs cursor-pointer ${
                              selectedEnding === ending
                                ? 'bg-indigo-600 text-white border-indigo-600 scale-102 font-bold shadow-md'
                                : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                            }`}
                          >
                            -{ending}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Check action */}
                  <button
                    onClick={handleCheckConjugation}
                    disabled={!selectedStem || !selectedEnding}
                    className={`w-full py-3.5 rounded-2xl font-bold text-sm cursor-pointer transition-all ${
                      selectedStem && selectedEnding
                        ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    Ստուգել
                  </button>
                </div>
              )}

              {/* GAME 3: FILL IN THE BLANKS */}
              {selectedGame === 'fb' && fbQuestions[currentQuestionIndex] && (
                <div className="space-y-6">
                  {/* Prompt sentence card */}
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 text-center space-y-4">
                    <h3 className="text-xl font-bold font-sans text-indigo-950 tracking-wide">
                      {fbQuestions[currentQuestionIndex].prompt}
                    </h3>
                    <p className="text-xs text-slate-450 italic font-sans border-t border-slate-200/65 pt-3">
                      {fbQuestions[currentQuestionIndex].context}
                    </p>
                  </div>

                  {/* Options List */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {fbQuestions[currentQuestionIndex].options.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleCheckFillBlank(option)}
                        className="py-3.5 px-5 bg-white hover:bg-indigo-50/50 hover:text-indigo-900 border border-slate-200 hover:border-indigo-300 font-bold text-slate-700 rounded-2xl text-left transition-all text-sm md:text-base flex items-center justify-between shadow-xs hover:shadow-md cursor-pointer"
                      >
                        <span className="font-sans font-semibold">{option}</span>
                        <div className="w-5 h-5 rounded-full border border-slate-300 transition-colors" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* GAME 4: TRANSLATION DUEL (SCRAMBLE BUILDER) */}
              {selectedGame === 'sc' && scChallenges[currentQuestionIndex] && (
                <div className="space-y-6">
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 text-center space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Հայերեն նախադասություն՝</p>
                    <h3 className="text-lg font-bold font-sans text-slate-800 leading-relaxed">
                      « {scChallenges[currentQuestionIndex].armenian} »
                    </h3>
                  </div>

                  {/* Shelf line for assembled blocks */}
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Քո թարգմանությունը՝</p>
                    <div className="border border-indigo-150 bg-indigo-50/5 rounded-2xl p-5 min-h-[70px] flex flex-wrap gap-2.5 items-center">
                      {assembledWords.map((word) => (
                        <button
                          key={word}
                          onClick={() => handleWordSelect(word, 'assembled')}
                          className="px-3.5 py-2 bg-indigo-600 text-white font-bold text-xs ring-4 ring-indigo-500/20 rounded-xl flex items-center gap-1 hover:bg-rose-500 hover:ring-rose-550/10 cursor-pointer shadow-xs transition-all"
                        >
                          {word}
                        </button>
                      ))}
                      {assembledWords.length === 0 && (
                        <p className="text-slate-400 text-xs font-mono w-full text-center">Կտտացրեք ստորև նշված բառաբլոկներին՝ նախադասությունը կազմելու համար</p>
                      )}
                    </div>
                  </div>

                  {/* Palette of scrambled words */}
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Բառերի բլոկներ՝</p>
                    <div className="flex flex-wrap gap-2 bg-slate-50/50 p-4 rounded-2xl border border-slate-150 min-h-[60px]">
                      {scrambledPool.map((word) => (
                        <button
                          key={word}
                          onClick={() => handleWordSelect(word, 'pool')}
                          className="px-4.5 py-2.5 bg-white border border-slate-250 hover:bg-slate-100 font-bold hover:border-slate-350 text-slate-700 text-xs rounded-xl shadow-xs cursor-pointer transition-all active:scale-95 text-center font-sans"
                        >
                          {word}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Actions row */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        // Reset pool
                        setAssembledWords([]);
                        setScrambledPool(shuffleArray(scChallenges[currentQuestionIndex].words));
                      }}
                      className="px-5 py-3 rounded-2xl border border-slate-200 hover:bg-slate-50 text-slate-500 cursor-pointer transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleCheckScramble}
                      disabled={assembledWords.length === 0}
                      className={`flex-1 py-3.5 rounded-2xl font-bold text-sm cursor-pointer transition-all ${
                        assembledWords.length > 0
                          ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md'
                          : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      Ստուգել թարգմանությունը
                    </button>
                  </div>
                </div>
              )}

              {/* GAME 5: TENSE CLASSIFIER */}
              {selectedGame === 'cl' && classQuestions[currentQuestionIndex] && (
                <div className="space-y-6">
                  {/* Sentence presentation card */}
                  <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 text-center space-y-4">
                    <span className="text-[10px] font-black bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full uppercase tracking-wider block mx-auto w-max">Իսպաներեն`</span>
                    <h3 className="text-xl font-bold text-indigo-950 tracking-wide font-sans md:text-2xl leading-relaxed">
                      {classQuestions[currentQuestionIndex].sentence}
                    </h3>
                    <p className="text-sm font-sans text-slate-500 border-t border-slate-200 pt-3 italic">
                      Հայերեն թարգմանություն` {classQuestions[currentQuestionIndex].translation}
                    </p>
                  </div>

                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider text-center">Ո՞ր ժամանակաձևն է օգտագործված այս նախադասության մեջ։</p>

                  <div className="flex flex-col gap-3">
                    <button
                      onClick={() => handleClassify("Futuro Simple")}
                      className="py-4.5 px-6 rounded-2xl text-left bg-white border border-slate-200 hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-300 transition-all shadow-xs cursor-pointer font-sans"
                    >
                      <span className="font-extrabold text-base md:text-lg block">Futuro Simple (Պարզ Ապառնի)</span>
                      <span className="text-xs text-slate-400 block mt-0.5">Օրինակ՝ hablaré, comerás, vivirán, tendré... (կգնամ, կուտեմ)</span>
                    </button>
                    <button
                      onClick={() => handleClassify("Ir a + Infinitivo")}
                      className="py-4.5 px-6 rounded-2xl text-left bg-white border border-slate-200 hover:bg-blue-50 hover:text-blue-800 hover:border-blue-300 transition-all shadow-xs cursor-pointer font-sans"
                    >
                      <span className="font-extrabold text-base md:text-lg block">Ir a + Infinitivo (Մտադրված Ապագա)</span>
                      <span className="text-xs text-slate-400 block mt-0.5">Օրինակ՝ voy a estudiar, vamos a comer... (պատրաստվում եմ)</span>
                    </button>
                    <button
                      onClick={() => handleClassify("Futuro Perfecto")}
                      className="py-4.5 px-6 rounded-2xl text-left bg-white border border-slate-200 hover:bg-indigo-50 hover:text-indigo-800 hover:border-indigo-300 transition-all shadow-xs cursor-pointer font-sans"
                    >
                      <span className="font-extrabold text-base md:text-lg block">Futuro Perfecto (Ապառնի Ավարտված)</span>
                      <span className="text-xs text-slate-400 block mt-0.5">Օրինակ՝ habré hecho, habremos llegado... (արդեն արած կլինեմ)</span>
                    </button>
                  </div>
                </div>
              )}

              {/* GAME 6: SPEED BLITZ TIME ATTACK */}
              {selectedGame === 'sq' && sqChallenges[currentQuestionIndex] && (
                <div className="space-y-6">
                  {/* Prompt */}
                  <div className="bg-purple-900 border border-purple-950 rounded-2xl p-6 text-center text-white space-y-2">
                    <span className="text-xs font-bold text-purple-200 uppercase tracking-widest font-mono">ՀԱՐՑ {currentQuestionIndex + 1}</span>
                    <h3 className="text-lg md:text-xl font-bold font-sans select-none">
                      {sqChallenges[currentQuestionIndex].prompt}
                    </h3>
                  </div>

                  {/* Multi-choices list */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {sqChallenges[currentQuestionIndex].options.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleSpeedAnswer(option)}
                        className="py-4 px-5 bg-white hover:bg-purple-50/50 border border-slate-200 hover:border-purple-300 text-slate-700 hover:text-purple-900 font-bold rounded-2xl text-left transition-all text-sm md:text-base cursor-pointer shadow-xs active:scale-98"
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  <div className="text-center font-mono text-xs text-slate-400">
                    Ճիշտ պատասխանները կուտակում են +10 միավոր: Շտապե՛ք:
                  </div>
                </div>
              )}

            </div>
          )}

          {/* VISUAL FEEDBACK STEP (NOT USED FOR GAME 6 SPEED BLITZ) */}
          {gameState === 'feedback' && feedback && (
            <div className="space-y-6 text-center py-4">
              <div className="flex items-center justify-center">
                {feedback.isCorrect ? (
                  <CheckCircle className="w-16 h-16 text-emerald-500 fill-emerald-100 animate-pulse" />
                ) : (
                  <XCircle className="w-16 h-16 text-rose-500 fill-rose-100 animate-bounce" />
                )}
              </div>

              <div className="space-y-2">
                <h3 className={`text-xl font-black ${
                  feedback.isCorrect ? 'text-emerald-600' : 'text-rose-600'
                }`}>
                  {feedback.isCorrect ? '¡Excelente! (Ճիշտ է)' : '¡Incorrecto! (Սխալ է)'}
                </h3>
                <p className="text-sm font-sans text-slate-650 max-w-sm mx-auto leading-relaxed border-t border-slate-100 pt-3">
                  {feedback.message}
                </p>
              </div>

              <button
                onClick={handleNextQuestion}
                className={`w-full py-3.5 rounded-2xl font-bold text-sm cursor-pointer transition-all text-white flex items-center justify-center gap-2 ${
                  feedback.isCorrect ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                Առաջ
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
