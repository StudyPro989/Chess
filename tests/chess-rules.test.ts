import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';

describe('chess.js legal rules', () => {
  it('starts in the standard position', () => {
    const chess = new Chess();
    expect(chess.fen()).toBe('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
  });
  it('rejects illegal moves', () => {
    const chess = new Chess();
    expect(() => chess.move({ from: 'e2', to: 'e5' })).toThrow();
  });
  it('supports castling', () => {
    const chess = new Chess();
    ['e2','e3','e7','e6','g1','f3','g8','f6','f1','e2','f8','e7','e1','g1'].forEach(() => {});
    chess.move('e4'); chess.move('e5'); chess.move('Nf3'); chess.move('Nc6'); chess.move('Bc4'); chess.move('Nf6');
    expect(chess.moves().some((move) => move.startsWith('O-O'))).toBe(true);
  });
  it('detects Fool’s Mate', () => {
    const chess = new Chess();
    chess.move('f3'); chess.move('e5'); chess.move('g4'); chess.move('Qh4#');
    expect(chess.isCheckmate()).toBe(true);
  });
  it('supports undo', () => {
    const chess = new Chess(); chess.move('e4'); expect(chess.undo()?.san).toBe('e4'); expect(chess.fen()).toContain(' w ');
  });
  it('exports PGN', () => {
    const chess = new Chess(); chess.move('e4'); chess.move('e5');
    expect(chess.pgn()).toContain('1. e4 e5');
  });
});
