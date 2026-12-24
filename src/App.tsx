/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0c1216]">
      {!loaded && (
        <div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-[#0c1216] text-[#e6eef2]"
          role="status"
          aria-live="polite"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#4fd1c5] bg-[#131d24] text-2xl font-semibold tracking-tight text-[#9be7de]">
            R
          </div>
          <p className="text-sm text-[#8aa0ad]">Loading RadiEye workspace...</p>
        </div>
      )}
      <iframe
        src="/radiye-app.html"
        title="RadiEye — Anatomy and Medical Imaging Reference"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full border-0 transition-opacity duration-200 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        allow="fullscreen"
      />
    </div>
  );
}
