import './index.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { requestExpandedMode } from '@devvit/web/client';

export const App = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-2 bg-[#fff8e7] px-4 py-5 text-center">
      <div className="text-[2.2em] leading-none">🚗</div>
      <h1 className="text-xl font-black tracking-tight text-[#1a1a2e]">
        Daily Detour
      </h1>
      <p className="max-w-[300px] text-sm leading-snug text-[#4a4a68]">
        One city grid a day. Road closures, one-way streets, and a courier who
        needs the shortest way home. Beat par — come back tomorrow for a new map.
      </p>
      <button
        className="mt-1 cursor-pointer rounded-full bg-[#d93900] px-6 py-2.5 text-base font-bold text-white transition-colors hover:bg-[#b32e00]"
        onClick={(e) => requestExpandedMode(e.nativeEvent, 'game')}
      >
        ▶ Play today&apos;s map
      </button>
      <p className="text-xs text-[#8a8aa3]">
        Free · New puzzle every day · Streaks &amp; leaderboard
      </p>
    </div>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
