"use client";

import { BackgroundCubesGrid } from "./background-cubes-grid";

export default function BackgroundCubesGridPerspectiveDemo() {
  return (
    <div className="relative isolate flex min-h-200 w-full items-center justify-center overflow-hidden px-5 py-24 sm:px-8">
      <BackgroundCubesGrid variant="perspective" className="-z-10" />
    </div>
  );
}
