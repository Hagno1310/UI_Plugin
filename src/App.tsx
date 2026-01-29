import React, { useState } from "react";
import { LeftPanel } from "./components/LeftPanel";
import { RightPanel } from "./components/RightPanel";

export default function App() {
  const [activeStepId, setActiveStepId] = useState(1);
  // Using an object wrapper to ensure prop reference changes, triggering useEffect.
  const [seekInfo, setSeekInfo] = useState<{ time: number } | null>(null);

  const handleJump = (id: number) => {
    setActiveStepId(id);

    // Check if the jump corresponds to the "Run tests and observe failure" step
    if (id === 1) {
      // 12 minutes and 5 seconds = 725 seconds
      setSeekInfo({ time: 725 });
    } else if (id === 2) {
      // 20 minutes and 39 seconds = 1239 seconds
      setSeekInfo({ time: 1239 });
    }
    // You could add other else-if blocks here for other jump points
  };

  return (
    <div className="flex w-full min-h-screen bg-[#1e1e1e] text-white font-sans overflow-hidden items-start justify-center p-4 pt-10">
      <div className="flex flex-row items-start relative shadow-2xl rounded-lg overflow-hidden bg-[#1e1e1e]">
        <LeftPanel activeStepId={activeStepId} seekInfo={seekInfo} />
        <RightPanel onJump={handleJump} />
      </div>
    </div>
  );
}
