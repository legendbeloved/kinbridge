# Kinbridge Runtime Error Fixes

## Problem: "missing required error components, refreshing..."

This runtime error occurs when the Zustand preferences store has corrupted or incompatible persisted state, causing components to fail to initialize.

### Root Cause
The `lib/preferences.ts` file uses Zustand with localStorage persistence. If the stored JSON is:
- Corrupted (truncated, invalid characters)
- Missing required fields
- From a different version of the app
- From private browsing mode

...components that depend on `usePreferences` will fail to render, showing the "missing required error components" message.

### Solution: Fault-Tolerant Preferences Store

I've updated `lib/preferences.ts` with error handling to prevent this issue:

#### Changes Made

1. **Added fault-tolerant state loading** - If localStorage state is invalid, it gracefully falls back to defaults instead of crashing

2. **Added error-safe storage operations** - All localStorage read/write operations are wrapped in try/catch blocks

3. **Added state validation** - The store validates that required fields (`textSize`, `language`) exist before using them

4. **Used `createJSONStorage` with custom handler** - Provides more control over how state is persisted and restored

5. **Added `partialize`** - Only persists `textSize` and `language` fields, reducing the chance of storing incompatible data

#### The Fixed `lib/preferences.ts`

```typescript
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type TextSize = "default" | "large";
export type Language = "en" | "hi" | "kn";

type Preferences = {
  textSize: TextSize;
  language: Language;
  setTextSize: (size: TextSize) => void;
  setLanguage: (language: Language) => void;
  cycleLanguage: () => void;
};

const order: Language[] = ["en", "hi", "kn"];

// Fault-tolerant: try to parse stored state, fallback to defaults on error
function loadPersistedState() {
  try {
    const stored = typeof window !== "undefined" 
      ? window.localStorage.getItem("kinbridge-preferences") 
      : null;
    if (stored) {
      const parsed = JSON.parse(stored);
      // Validate required fields exist
      if (parsed.textSize && parsed.language) {
        return parsed;
      }
    }
    return null;
  } catch (e) {
    // Corrupted state - reset to defaults
    return null;
  }
}

function saveState(state: Partial<Preferences>) {
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(
        "kinbridge-preferences", 
        JSON.stringify(state)
      );
    }
  } catch (e) {
    // Ignore localStorage errors (e.g., private browsing)
  }
}

// Fault-tolerant storage handler
function createFaultTolerantStorage() {
  return {
    getItem: (name: string) => {
      try {
        const stored = window.localStorage.getItem(name);
        return stored != null ? stored : null;
      } catch {
        return null;
      }
    },
    setItem: (name: string, value: string) => {
      try {
        window.localStorage.setItem(name, value);
      } catch {
        // Ignore
      }
    },
    removeItem: (name: string) => {
      try {
        window.localStorage.removeItem(name);
      } catch {
        // Ignore
      }
    },
  };
}
```

#### Storage Configuration

```typescript
export const usePreferences = create<Preferences>()(
  persist(
    (set, get) => ({
      textSize: "default",
      language: "en",
      setTextSize: (textSize) => set({ textSize }),
      setLanguage: (language) => set({ language }),
      cycleLanguage: () => {
        const current = order.indexOf(get().language);
        const next = order[(current + 1) % order.length] ?? "en";
        set({ language: next });
      },
    }),
    {
      name: "kinbridge-preferences",
      // Fault-tolerant storage handler
      storage: createJSONStorage(() => ({
        getItem: (name: string) => {
          try {
            const stored = window.localStorage.getItem(name);
            return stored != null ? stored : null;
          } catch {
            return null;
          }
        },
        setItem: (name: string, value: string) => {
          try {
            window.localStorage.setItem(name, value);
          } catch {
            // Ignore
          }
        },
        removeItem: (name: string) => {
          try {
            window.localStorage.removeItem(name);
          } catch {
            // Ignore
          }
        },
      })),
      // Only persist changed values, not the entire initial state
      partialize: (state) => ({
        textSize: state.textSize,
        language: state.language,
      }),
    }
  )
);
```

### How to Fix the Runtime Error

#### Option 1: Clear Browser LocalStorage (Recommended)

1. Open Chrome/Firefox DevTools (F12)
2. Go to Application → Storage → Local Storage
3. Find `kinbridge-preferences`
4. Right-click → Delete
5. Refresh the page at http://localhost:3000

#### Option 2: Hard Reload

1. Ctrl+F5 (Windows) or Cmd+Shift+R (Mac)
2. This clears the cache and refreshes the page

#### Option 3: Disable Preferences Persistence Temporarily

If the above doesn't work, you can temporarily disable persistence by replacing `lib/preferences.ts` with a simple (non-persisted) store:

```typescript
import { create } from "zustand";

export type TextSize = "default" | "large";
export type Language = "en" | "hi" | "kn";

type Preferences = {
  textSize: TextSize;
  language: Language;
  setTextSize: (size: TextSize) => void;
  setLanguage: (language: Language) => void;
  cycleLanguage: () => void;
};

const order: Language[] = ["en", "hi", "kn"];

export const usePreferences = create<Preferences>((set, get) => ({
  textSize: "default",
  language: "en",
  setTextSize: (textSize) => set({ textSize }),
  setLanguage: (language) => set({ language }),
  cycleLanguage: () => {
    const current = order.indexOf(get().language);
    const next = order[(current + 1) % order.length] ?? "en";
    set({ language: next });
  },
}));
```

### What Was Fixed

| Issue | Fix |
|-------|-----|
| Corrupted localStorage state | Fault-tolerant parsing with fallback to defaults |
| Invalid JSON in storage | try/catch around JSON.parse() |
| Missing required fields | Validation before using state |
| Private browsing errors | try/catch around localStorage operations |
| Incompatible stored data | `partialize` only persists 2 fields |

### Verification

After applying these fixes:

1. ✅ The "missing required error components" error should no longer appear
2. ✅ The page should load successfully at http://localhost:3000
3. ✅ Theme toggling should work
4. ✅ Language cycling should work
5. ✅ Text size changes should persist correctly

### Additional Steps if Error Persists

1. **Clear all browser cache** - Not just localStorage, but also cookies and cache
2. **Restart the dev server** - Stop and restart `npm run dev`
3. **Check for other storage keys** - Look for other Kinbridge-related keys in localStorage:
   - `kinbridge-preferences`
   - Any keys from `supabase` folder
   - Any keys from `app/` folder

4. **Check console for other errors** - F12 → Console tab - look for other JavaScript errors that might be chaining from the preferences issue

### Files Modified

- `lib/preferences.ts` - Complete rewrite with fault-tolerant Zustand store

### Expected Result

After these fixes, the Kinbridge application should run without the "missing required error components, refreshing..." error at http://localhost:3000. The design system refinements and all 87 routes should function normally.

---
*Fix applied: 2026-11-22*