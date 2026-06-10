import { create } from 'zustand';

export type AppID = 'control-center' | 'projects-lab' | 'terminal' | 'archive' | 'previewer';

export interface OSWindow {
  id: AppID;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  zIndex: number;
  width: number | string;
  height: number | string;
  x: number;
  y: number;
}

interface OSState {
  windows: Record<AppID, OSWindow>;
  activeApp: AppID | null;
  highestZIndex: number;
  openApp: (id: AppID) => void;
  closeApp: (id: AppID) => void;
  minimizeApp: (id: AppID) => void;
  focusApp: (id: AppID) => void;
  activeProjectId: string | null;
  setActiveProjectId: (id: string | null) => void;
  updateWindowPosition: (id: AppID, x: number, y: number) => void;
  updateWindowSize: (id: AppID, width: number | string, height: number | string) => void;
  previewFilePath: string | null;
  setPreviewFilePath: (path: string | null) => void;
}

const initialWindows: Record<AppID, OSWindow> = {
  'control-center': { id: 'control-center', title: 'CONTROL CENTER', isOpen: false, isMinimized: false, zIndex: 0, width: 1334, height: 800, x: 80, y: 40 },
  'projects-lab': { id: 'projects-lab', title: 'PROJECTS LAB', isOpen: false, isMinimized: false, zIndex: 0, width: 900, height: 700, x: 150, y: 100 },
  'terminal': { id: 'terminal', title: 'TERMINAL', isOpen: false, isMinimized: false, zIndex: 0, width: 600, height: 400, x: 200, y: 150 },
  'archive': { id: 'archive', title: 'ARCHIVE', isOpen: false, isMinimized: false, zIndex: 0, width: 700, height: 500, x: 250, y: 200 },
  'previewer': { id: 'previewer', title: 'DOCUMENT PREVIEWER', isOpen: false, isMinimized: false, zIndex: 0, width: 850, height: 650, x: 220, y: 80 },
};

export const useOSStore = create<OSState>((set, get) => ({
  windows: initialWindows,
  activeApp: null,
  activeProjectId: null,
  setActiveProjectId: (id) => set({ activeProjectId: id }),
  highestZIndex: 2,

  openApp: (id) => set((state) => {
    const newZ = state.highestZIndex + 1;
    return {
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], isOpen: true, isMinimized: false, zIndex: newZ }
      },
      highestZIndex: newZ,
      activeApp: id
    };
  }),

  closeApp: (id) => set((state) => ({
    windows: {
      ...state.windows,
      [id]: { ...state.windows[id], isOpen: false }
    },
    activeApp: state.activeApp === id ? null : state.activeApp
  })),

  minimizeApp: (id) => set((state) => ({
    windows: {
      ...state.windows,
      [id]: { ...state.windows[id], isMinimized: true }
    },
    activeApp: state.activeApp === id ? null : state.activeApp
  })),

  focusApp: (id) => set((state) => {
    if (state.activeApp === id && !state.windows[id].isMinimized) return {};
    const newZ = state.highestZIndex + 1;
    return {
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], isMinimized: false, zIndex: newZ }
      },
      highestZIndex: newZ,
      activeApp: id
    };
  }),

  updateWindowPosition: (id, x, y) => set((state) => ({
    windows: {
      ...state.windows,
      [id]: { ...state.windows[id], x, y }
    }
  })),

  updateWindowSize: (id, width, height) => set((state) => ({
    windows: {
      ...state.windows,
      [id]: { ...state.windows[id], width, height }
    }
  })),
  previewFilePath: null,
  setPreviewFilePath: (path) => set({ previewFilePath: path })
}));
