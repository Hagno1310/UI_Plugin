import React from 'react';
import { LeftPanel } from './components/LeftPanel';
import { RightPanel } from './components/RightPanel';

export default function App() {
  return (
    <div className="flex w-full min-h-screen bg-[#1e1e1e] text-white font-sans overflow-hidden items-start justify-center p-4 pt-10">
       {/* Main Container matching Frame35/Frame33 dimensions but flexible */}
      <div className="flex flex-row items-start relative shadow-2xl rounded-lg overflow-hidden bg-[#1e1e1e]">
        <LeftPanel />
        <RightPanel />
      </div>
    </div>
  );
}
