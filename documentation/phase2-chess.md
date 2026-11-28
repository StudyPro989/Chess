# Phase 2 — Chess Engine

Phase 2 adds a browser-based chess practice environment.

## Implemented

- `chess.js` legality validation
- Dragless click-to-move with legal target highlighting
- Board flip and SAN move history
- Pawn promotion selector
- Check, mate, stalemate and draw display
- Stockfish worker loading with configurable skill/depth levels
- Engine evaluation parsing
- Takeback, restart and PGN export
- `games` and `game_moves` database tables with RLS

## Stockfish setup

The practice page requires a browser-accessible Stockfish worker at:

```text
/public/stockfish/stockfish-17-lite.js
```

The official Stockfish distribution or a compatible licensed WebAssembly build must be copied there. The browser worker reports a clear error if unavailable. It is not represented as Stockfish unless the real engine worker is loaded.

Stockfish.js may require an accompanying `.wasm` file or a single-JS build depending on the selected distribution. The specific asset names vary by Stockfish release; follow the license and distribution instructions for the selected version.

## Database migration

Run:

```text
database/migrations/20261128_phase2_chess.sql
```

in the Supabase SQL Editor.

## Limitations

- Practice persistence UI is scaffolded in the schema, not a server-authoritative cloud save yet.
- Local two-player and custom FEN/PGN editors remain later Phase 2 follow-up work.
- Clocks are not synchronized yet; server clocks belong in the multiplayer phase.
- Browser stockfish strength levels use the engine's Skill Level/depth options and are not Elo estimates.
