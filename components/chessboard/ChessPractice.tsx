'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chess, type Square } from 'chess.js';
import { FlipHorizontal2, RotateCcw, Download, Upload, Volume2 } from 'lucide-react';

const PIECES: Record<string, string> = {
  wp: '♙', wn: '♘', wb: '♗', wr: '♖', wq: '♕', wk: '♔',
  bp: '♟', bn: '♞', bb: '♝', br: '♜', bq: '♛', bk: '♚',
};

const LEVELS = [
  { name: 'Beginner', skill: 1, depth: 3 },
  { name: 'Easy', skill: 3, depth: 5 },
  { name: 'Medium', skill: 7, depth: 8 },
  { name: 'Advanced', skill: 12, depth: 11 },
  { name: 'Expert', skill: 16, depth: 15 },
  { name: 'Maximum', skill: 20, depth: 18 },
];

export function ChessPractice() {
  const [game, setGame] = useState(() => new Chess());
  const [selected, setSelected] = useState<Square | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [level, setLevel] = useState(2);
  const [engineStatus, setEngineStatus] = useState<'loading' | 'ready' | 'thinking' | 'error'>('loading');
  const [evaluation, setEvaluation] = useState('Starting position');
  const [promotion, setPromotion] = useState<{from: Square; to: Square} | null>(null);
  const worker = useRef<Worker | null>(null);

  useEffect(() => {
    try {
      worker.current = new Worker('/stockfish/stockfish-17-lite.js');
      worker.current.onmessage = (event) => {
        const text = String(event.data);
        if (text === 'uciok') setEngineStatus('ready');
        if (text.startsWith('info ') && text.includes('score cp')) {
          const match = text.match(/score cp (-?\d+)/);
          if (match) {
            const score = Number(match[1]) / 100;
            setEvaluation(`${score >= 0 ? '+' : ''}${score.toFixed(2)} pawns`);
          }
        }
        if (text.startsWith('bestmove ')) {
          setEngineStatus('ready');
        }
      };
      worker.current.postMessage('uci');
      worker.current.postMessage(`setoption name Skill Level value ${LEVELS[level].skill}`);
    } catch {
      setEngineStatus('error');
    }
    return () => worker.current?.terminate();
  }, []);

  useEffect(() => {
    worker.current?.postMessage(`setoption name Skill Level value ${LEVELS[level].skill}`);
  }, [level]);

  const position = game.board();
  const legalMoves = useMemo(() => selected ? game.moves({ square: selected, verbose: true }) : [], [game, selected]);
  const moveTargets = useMemo(() => new Set(legalMoves.map((move) => move.to)), [legalMoves]);
  const lastMove = game.history({ verbose: true }).at(-1);

  const makeMove = useCallback((from: Square, to: Square, promotionType: 'q' | 'r' | 'b' | 'n' = 'q') => {
    try {
      const copy = new Chess(game.fen());
      const move = copy.move({ from, to, promotion: promotionType });
      if (!move) return false;
      setGame(copy);
      setSelected(null);
      setPromotion(null);
      if (!copy.isGameOver()) {
        setEngineStatus('thinking');
        const job = worker.current;
        if (job) {
          job.postMessage(`setoption name Skill Level value ${LEVELS[level].skill}`);
          job.postMessage(`position fen ${copy.fen()}`);
          job.postMessage(`go depth ${LEVELS[level].depth}`);
        }
      }
      return true;
    } catch { return false; }
  }, [game, level]);

  useEffect(() => {
    if (!worker.current || engineStatus !== 'thinking' || game.turn() === 'w') return;
  }, [engineStatus, game]);

  useEffect(() => {
    if (!worker.current) return;
    const onMove = (event: MessageEvent) => {
      const text = String(event.data);
      if (!text.startsWith('bestmove ')) return;
      const move = text.split(' ')[1];
      if (!move || move === '(none)' || game.isGameOver()) return;
      try {
        const copy = new Chess(game.fen());
        copy.move({ from: move.slice(0, 2) as Square, to: move.slice(2, 4) as Square, promotion: move[4] as 'q'|'r'|'b'|'n'|undefined });
        setGame(copy);
      } catch {}
    };
    worker.current.addEventListener('message', onMove);
    return () => worker.current?.removeEventListener('message', onMove);
  }, [game]);

  function clickSquare(square: Square, piece?: { type: string; color: string }) {
    if (engineStatus === 'thinking') return;
    if (selected) {
      if (selected === square) { setSelected(null); return; }
      const candidate = legalMoves.find((move) => move.to === square);
      if (candidate) {
        if (candidate.isPromotion()) { setPromotion({from: selected, to: square}); return; }
        makeMove(selected, square);
        return;
      }
    }
    if (piece?.color === game.turn()) setSelected(square);
  }

  function restart() { setGame(new Chess()); setSelected(null); setEvaluation('Starting position'); }
  function takeback() { const copy = new Chess(game.fen()); if (copy.undo()) { copy.undo(); setGame(copy); } }
  function exportPgn() {
    const blob = new Blob([game.pgn()], {type: 'text/plain'});
    const url = URL.createObjectObjectURL(blob); const a = document.createElement('a');
    a.href = url; a.download = 'checkmate-game.pgn'; a.click(); URL.revokeObjectURL(url);
  }

  let squares: {square: Square; piece?: {type:string;color:string}}[] = [];
  for (const row of position) for (const square of row) if (square) squares.push({square: square.square, piece: {type:square.type,color:square.color}});
  const squareNames: Square[] = [];
  const ranks = flipped ? [1,2,3,4,5,6,7,8] : [8,7,6,5,4,3,2,1];
  const files = flipped ? ['h','g','f','e','d','c','b','a'] : ['a','b','c','d','e','f','g','h'];
  for (const rank of ranks) for (const file of files) squareNames.push(`${file}${rank}` as Square);

  const status = game.isCheckmate() ? 'Checkmate' : game.isStalemate() ? 'Stalemate' : game.isDraw() ? 'Draw' : game.inCheck() ? 'Check' : engineStatus === 'thinking' ? 'Computer thinking…' : 'Your move';

  return <div className="grid gap-5 xl:grid-cols-[minmax(380px,680px)_320px]">
    <section>
      <div className="mb-3 flex items-center justify-between"><div><p className="text-xs text-slate-500">PRACTICE GAME</p><h2 className="mt-1 text-lg font-bold">You vs Stockfish</h2></div><div className={`rounded-full px-3 py-1 text-xs ${engineStatus === 'error' ? 'bg-red-500/10 text-red-300' : 'bg-emerald-500/10 text-emerald-300'}`}>{engineStatus === 'error' ? 'Engine unavailable' : status}</div></div>
      <div className="grid aspect-square w-full grid-cols-8 overflow-hidden rounded-xl border border-white/10 shadow-2xl">
        {squareNames.map((square) => {
          const fileIndex = square.charCodeAt(0)-97; const rank = Number(square[1]);
          const piece = squares.find((item) => item.square === square)?.piece;
          const light = (fileIndex + rank) % 2 === 1;
          const isSelected = selected === square;
          const isTarget = moveTargets.has(square);
          const isLast = lastMove && (lastMove.from === square || lastMove.to === square);
          return <button key={square} onClick={() => clickSquare(square,piece)} aria-label={square} className={`relative grid place-items-center text-[clamp(24px,6vw,64px)] leading-none ${light?'bg-[#e6eddf]':'bg-[#4a8062]'} ${isSelected?'ring-4 ring-inset ring-yellow-400/80':''} ${isLast?'after:absolute after:inset-0 after:bg-yellow-300/25':''}`}>
            {piece && <span className="relative z-10 drop-shadow-[0_2px_1px_rgba(0,0,0,.25)]">{PIECES[`${piece.color}${piece.type}`]}</span>}
            {isTarget && <span className="absolute z-20 h-3 w-3 rounded-full bg-slate-900/35" />}
          </button>;
        })}
      </div>
      {promotion && <div className="mt-3 flex items-center gap-2 rounded-xl border border-white/10 bg-[#12161b] p-3"><span class="mr-2 text-sm text-slate-400">Promote to</span>{(['q','r','b','n'] as const).map((piece)=><button key={piece} onClick={()=>makeMove(promotion.from,promotion.to,piece)} className="h-12 w-12 rounded-lg bg-white/5 text-3xl hover:bg-white/10">{PIECES[`w${piece}`]}</button>)}</div>}
    </section>

    <aside className="space-y-4">
      <div className="card p-4"><p className="text-xs text-slate-500">ENGINE EVALUATION</p><p className="mt-2 text-xl font-bold text-emerald-400">{evaluation}</p></div>
      <div className="card p-4"><label className="text-xs text-slate-500">COMPUTER STRENGTH</label><select value={level} onChange={(e)=>setLevel(Number(e.target.value))} className="input-field mt-2">{LEVELS.map((item,index)=><option key={item.name} value={index}>{item.name}</option>)}</select></div>
      <div className="card p-4"><p className="mb-3 text-xs text-slate-500">MOVE HISTORY</p><div className="max-h-44 overflow-y-auto text-sm"><p className="text-slate-400">{game.history().length ? game.history().map((move,index)=><span key={index} className="mr-2 inline-block"><span className="mr-1 text-slate-600">{index%2===0?`${index/2+1}.`:''}</span>{move}</span>) : 'No moves yet'}</p></div></div>
      <div className="grid grid-cols-2 gap-2"><button onClick={takeback} className="button-secondary"><RotateCcw size={16}/> Takeback</button><button onClick={()=>setFlipped(!flipped)} className="button-secondary"><FlipHorizontal2 size={16}/> Flip</button><button onClick={restart} className="button-secondary">Restart</button><button onClick={exportPgn} className="button-secondary"><Download size={16}/> PGN</button></div>
    </aside>
  </div>;
}
