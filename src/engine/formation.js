import { CONSTANTS } from '../data/constants.js';
import { GENERAL_MAP, GROUP_MAP } from '../data/generals.js';
import { BONDS } from '../data/bonds.js';

/**
 * Tile representation:
 * { id: number, char: string, kind: 'troop'|'name', troopType?: 'blade'|'spear'|'bow'|'cannon', level: number (1..5), hasLevel: boolean }
 */

export function canPlaceTile(mapGrid, col, row) {
  if (row < 0 || row >= CONSTANTS.BOARD_ROWS || col < 0 || col >= CONSTANTS.BOARD_COLS) return false;
  return mapGrid[row][col] === '.';
}

export function canMergeTiles(a, b) {
  if (!a || !b) return false;
  if (a.char !== b.char) return false;
  // Section 2.7: unmerged name tiles internally have level=1 and hasLevel=false; two same-char same-level can merge
  return a.level === b.level && a.level < CONSTANTS.MAX_LEVEL;
}

export function mergeTiles(a, b, nextId) {
  return {
    id: nextId,
    char: a.char,
    kind: a.kind,
    troopType: a.troopType,
    level: Math.min(CONSTANTS.MAX_LEVEL, a.level + 1),
    hasLevel: true,
  };
}

/**
 * Find all possible matches on the board for generals belonging to the active formation groups.
 * Returns candidate matches:
 * { key, generalId, cells: [[c,r], ...], orientation: 'h'|'v', isMain, length }
 */
export function findCandidateMatches(board, activeGroupIds) {
  const allowedGenerals = new Set();
  for (const gid of activeGroupIds) {
    const grp = GROUP_MAP[gid];
    if (grp) {
      allowedGenerals.add(grp.mainId);
      allowedGenerals.add(grp.juniorId);
    } else if (GENERAL_MAP[gid]) {
      allowedGenerals.add(gid);
    }
  }

  const candidates = [];
  const checkSeq = (coords, orientation) => {
    const chars = coords.map(([c, r]) => board[r]?.[c]?.char || '');
    if (chars.some(ch => !ch)) return;
    const word = chars.join('');
    for (const gId of allowedGenerals) {
      const gen = GENERAL_MAP[gId];
      if (!gen || gen.glyphs.length !== coords.length) continue;
      if (gen.glyphs.join('') === word) {
        const key = `${gId}@${orientation}@${coords[0][0]},${coords[0][1]}`;
        candidates.push({
          key,
          generalId: gId,
          cells: coords,
          orientation,
          isMain: gen.isMain,
          length: gen.glyphs.length,
          orderPos: coords[0][1] * CONSTANTS.BOARD_COLS + coords[0][0],
        });
      }
    }
  };

  for (let r = 0; r < CONSTANTS.BOARD_ROWS; r++) {
    for (let c = 0; c < CONSTANTS.BOARD_COLS; c++) {
      // Horizontal lengths 2 & 3
      if (c + 1 < CONSTANTS.BOARD_COLS) checkSeq([[c, r], [c + 1, r]], 'h');
      if (c + 2 < CONSTANTS.BOARD_COLS) checkSeq([[c, r], [c + 1, r], [c + 2, r]], 'h');
      // Vertical lengths 2 & 3
      if (r + 1 < CONSTANTS.BOARD_ROWS) checkSeq([[c, r], [c, r + 1]], 'v');
      if (r + 2 < CONSTANTS.BOARD_ROWS) checkSeq([[c, r], [c, r + 1], [c, r + 2]], 'v');
    }
  }
  return candidates;
}

/**
 * Resolve non-overlapping formed generals with Section 2.8 priority:
 * 1. Override selected by user (overlapOverrides)
 * 2. Main > Junior
 * 3. Longer length (3 > 2)
 * 4. Earlier position (top-to-bottom, left-to-right)
 */
export function resolveFormations(board, activeGroupIds, overlapOverrides = {}) {
  const candidates = findCandidateMatches(board, activeGroupIds);

  // Detect which candidates overlap with at least one other candidate
  const overlapsMap = new Map(); // cellKey -> candidate[]
  for (const cand of candidates) {
    for (const [c, r] of cand.cells) {
      const ck = `${c},${r}`;
      if (!overlapsMap.has(ck)) overlapsMap.set(ck, []);
      overlapsMap.get(ck).push(cand);
    }
  }

  const switchableCells = new Set();
  for (const [ck, list] of overlapsMap.entries()) {
    if (list.length > 1) switchableCells.add(ck);
  }

  // Sort candidates by priority
  candidates.sort((a, b) => {
    const aOv = overlapOverrides[a.cells.map(p => `${p[0]},${p[1]}`).join('|')] ? 1 : 0;
    const bOv = overlapOverrides[b.cells.map(p => `${p[0]},${p[1]}`).join('|')] ? 1 : 0;
    // Also check per-cell override signature
    const aPreferred = Object.values(overlapOverrides).includes(a.key) ? 1 : 0;
    const bPreferred = Object.values(overlapOverrides).includes(b.key) ? 1 : 0;
    if (aPreferred !== bPreferred) return bPreferred - aPreferred;
    if (aOv !== bOv) return bOv - aOv;
    if (a.isMain !== b.isMain) return a.isMain ? -1 : 1;
    if (a.length !== b.length) return b.length - a.length;
    return a.orderPos - b.orderPos;
  });

  const usedCells = new Set();
  const usedGeneralIds = new Set();
  const formed = [];
  for (const cand of candidates) {
    if (usedGeneralIds.has(cand.generalId)) continue;
    if (cand.cells.some(([c, r]) => usedCells.has(`${c},${r}`))) continue;
    usedGeneralIds.add(cand.generalId);
    for (const [c, r] of cand.cells) usedCells.add(`${c},${r}`);
    // Determine if this formed general participates in an overlap conflict
    const conflictAlternatives = new Set([cand.key]);
    for (const [c, r] of cand.cells) {
      const list = overlapsMap.get(`${c},${r}`) || [];
      for (const alt of list) conflictAlternatives.add(alt.key);
    }
    formed.push({
      ...cand,
      hasOverlapChoice: conflictAlternatives.size > 1,
      alternatives: Array.from(conflictAlternatives),
    });
  }

  return { formed, candidates, switchableCells };
}

/**
 * Sync tile levels when a general is formed (Section 2.7.2):
 * Formed general level = max level of its constituent tiles.
 * All constituent tiles sync to that level (if > 1, or keep hasLevel if any had level).
 */
export function syncFormedTileLevels(board, formedItem) {
  let maxLv = 1;
  let anyHasLevel = false;
  for (const [c, r] of formedItem.cells) {
    const t = board[r][c];
    if (t) {
      if (t.level > maxLv) maxLv = t.level;
      if (t.hasLevel) anyHasLevel = true;
    }
  }
  for (const [c, r] of formedItem.cells) {
    const t = board[r][c];
    if (t) {
      t.level = maxLv;
      if (maxLv > 1 || anyHasLevel) t.hasLevel = true;
    }
  }
  return maxLv;
}

/**
 * Feed a single tile into an existing formed general (Section 2.7.4):
 * - fedTile must be a 'name' tile whose char is in the target general's glyphs.
 * - Target general must be < level 5.
 * - fedTile cannot be one of the target general's own cells.
 * - New level = min(5, max(genLevel + 1, fedTile.level)).
 * - Target EXP is preserved unless it hits level 5 (then EXP resets to 0).
 */
export function canFeedTileToGeneral(fedTile, targetGeneral, targetCurrentLevel) {
  if (!fedTile || !targetGeneral) return false;
  if (fedTile.kind !== 'name') return false;
  if (targetCurrentLevel >= CONSTANTS.MAX_LEVEL) return false;
  const gen = GENERAL_MAP[targetGeneral.generalId];
  if (!gen) return false;
  return gen.glyphs.includes(fedTile.char);
}

export function computeFedLevel(currentLevel, fedTileLevel) {
  return Math.min(CONSTANTS.MAX_LEVEL, Math.max(currentLevel + 1, fedTileLevel || 1));
}

/**
 * Evaluate active bonds from formed generals (Section 4):
 * - Up to 3 active bonds at once.
 * - Already active bonds stay active as long as their condition still holds.
 * - Remaining slots filled in BONDS table order.
 */
export function evaluateBonds(formedGenerals, prevActiveBondIds = [], allowCrossEra = false) {
  const presentIds = formedGenerals.map(f => f.generalId);
  const presentSet = new Set(presentIds);

  const checkBond = (bond) => {
    if (bond.crossEra && !allowCrossEra) return null;
    if (bond.type === 'exact') {
      if (bond.members.every(id => presentSet.has(id))) {
        return bond.members;
      }
      return null;
    }
    if (bond.type === 'subset') {
      const matched = bond.pool.filter(id => presentSet.has(id));
      if (matched.length >= bond.count) return matched.slice(0, bond.count);
      return null;
    }
    if (bond.type === 'junior_count') {
      const juniors = formedGenerals.filter(f => !GENERAL_MAP[f.generalId].isMain).map(f => f.generalId);
      if (juniors.length >= bond.count) return juniors.slice(0, bond.count);
      return null;
    }
    if (bond.type === 'char_count') {
      const matched = formedGenerals
        .filter(f => GENERAL_MAP[f.generalId].glyphs.includes(bond.char))
        .map(f => f.generalId);
      if (matched.length >= bond.count) return matched.slice(0, bond.count);
      return null;
    }
    return null;
  };

  const active = [];
  const activeIds = new Set();

  // Keep already-active bonds first
  for (const prevId of prevActiveBondIds) {
    const bond = BONDS.find(b => b.id === prevId);
    if (!bond) continue;
    const members = checkBond(bond);
    if (members) {
      active.push({ bond, members });
      activeIds.add(bond.id);
    }
    if (active.length >= CONSTANTS.MAX_BONDS) break;
  }

  // Fill remaining slots in table order
  for (const bond of BONDS) {
    if (active.length >= CONSTANTS.MAX_BONDS) break;
    if (activeIds.has(bond.id)) continue;
    const members = checkBond(bond);
    if (members) {
      active.push({ bond, members });
      activeIds.add(bond.id);
    }
  }

  return active;
}

/**
 * Find characters that would complete a bond that is currently missing 1 member (Section 4.2)
 */
export function findBondHintChars(formedGenerals, allowCrossEra = false) {
  const presentSet = new Set(formedGenerals.map(f => f.generalId));
  const hintChars = new Set();

  for (const bond of BONDS) {
    if (bond.crossEra && !allowCrossEra) continue;
    if (bond.type === 'exact') {
      const missing = bond.members.filter(id => !presentSet.has(id));
      if (missing.length === 1) {
        const gen = GENERAL_MAP[missing[0]];
        if (gen) gen.glyphs.forEach(ch => hintChars.add(ch));
      }
    } else if (bond.type === 'subset') {
      const have = bond.pool.filter(id => presentSet.has(id));
      if (have.length === bond.count - 1) {
        for (const id of bond.pool) {
          if (!presentSet.has(id)) {
            GENERAL_MAP[id]?.glyphs.forEach(ch => hintChars.add(ch));
          }
        }
      }
    }
  }
  return hintChars;
}

/**
 * Heritage (传承) check: returns Map<generalId, boolean> for active heritage pairs
 * Adjacent means any cell of main is orthogonally adjacent (Manhattan dist === 1) to any cell of junior.
 */
export function evaluateHeritage(formedGenerals) {
  const heritageActive = new Set();
  const byId = new Map();
  for (const f of formedGenerals) {
    if (!byId.has(f.generalId)) byId.set(f.generalId, []);
    byId.get(f.generalId).push(f);
  }

  for (const f of formedGenerals) {
    const gen = GENERAL_MAP[f.generalId];
    if (!gen || !gen.isMain) continue;
    const juniors = byId.get(gen.pairId);
    if (!juniors) continue;
    for (const jf of juniors) {
      let adjacent = false;
      for (const [c1, r1] of f.cells) {
        for (const [c2, r2] of jf.cells) {
          if (Math.abs(c1 - c2) + Math.abs(r1 - r2) === 1) {
            adjacent = true;
            break;
          }
        }
        if (adjacent) break;
      }
      if (adjacent) {
        heritageActive.add(f.key);
        heritageActive.add(jf.key);
      }
    }
  }
  return heritageActive;
}

/**
 * Check if two formed generals are orthogonally adjacent (used for Liu Bei & Kagetsuna passives)
 */
export function areGeneralsAdjacent(f1, f2) {
  if (!f1 || !f2 || f1.key === f2.key) return false;
  for (const [c1, r1] of f1.cells) {
    for (const [c2, r2] of f2.cells) {
      if (Math.abs(c1 - c2) + Math.abs(r1 - r2) === 1) return true;
    }
  }
  return false;
}
