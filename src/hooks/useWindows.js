import { useEffect, useReducer } from 'react';
import { apps } from '../data/apps';

const MENU = 28;
const DOCK = 92;

function place(id, count) {
  const { width, height } = apps[id];
  const w = Math.min(width, window.innerWidth - 40);
  const h = Math.min(height, window.innerHeight - MENU - DOCK - 16);
  const step = (count % 5) * 26;
  return {
    w,
    h,
    x: Math.max(12, Math.round((window.innerWidth - w) / 2) - 20 + step),
    y: MENU + 24 + Math.min(step, Math.max(0, window.innerHeight - MENU - DOCK - h - 24)),
  };
}

const clamp = (win, x, y) => ({
  x: Math.min(Math.max(x, 140 - win.w), window.innerWidth - 140),
  y: Math.min(Math.max(y, MENU), window.innerHeight - 80),
});

function reducer(state, action) {
  const { id } = action;
  const top = state.top + 1;
  const edit = (change) => state.list.map((win) => (win.id === id ? { ...win, ...change(win) } : win));

  switch (action.type) {
    case 'open': {
      const target = action.target ? { value: action.target, key: top } : null;
      if (state.list.some((win) => win.id === id)) {
        return { top, list: edit((win) => ({ z: top, min: false, target: target || win.target })) };
      }
      return { top, list: [...state.list, { id, z: top, min: false, zoom: false, target, ...place(id, state.list.length) }] };
    }
    case 'focus': return { top, list: edit(() => ({ z: top })) };
    case 'close': return { ...state, list: state.list.filter((win) => win.id !== id) };
    case 'closeAll': return { ...state, list: [] };
    case 'minimise': return { ...state, list: edit(() => ({ min: true })) };
    case 'zoom': return { top, list: edit((win) => ({ zoom: !win.zoom, z: top })) };
    case 'move': return { ...state, list: edit((win) => clamp(win, action.x, action.y)) };
    case 'fit': return { ...state, list: state.list.map((win) => ({ ...win, ...clamp(win, win.x, win.y) })) };
    default: return state;
  }
}

export function useWindows(first) {
  const [state, dispatch] = useReducer(reducer, first, (id) => ({
    top: 1,
    list: [{ id, z: 1, min: false, zoom: false, target: null, ...place(id, 0) }],
  }));

  useEffect(() => {
    const fit = () => dispatch({ type: 'fit' });
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  const visible = state.list.filter((win) => !win.min);
  const active = visible.reduce((a, b) => (!a || b.z > a.z ? b : a), null);
  return { windows: state.list, activeId: active?.id, dispatch };
}
