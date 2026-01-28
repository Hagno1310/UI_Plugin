import React from "react";
import imgScreen from "../assets/f4fa1f643b66ef5806bbb5113e4a811e0f3721b3.png";
import imgPip from "../assets/e2f17d238b121116ac4d78a9c217f06b2cc8d368.png";
import { Icon } from "./Icon";
import leftData from "../mock/data/left.json";

const RedBars = [50.6, 23.7, 46.7, 88.6, 34.8, 18.2];
const GreyBars = [
  36.4, 19.8, 50.6, 26.1, 28.5, 34.0, 17.4, 26.9, 41.9, 48.3,
  42.7, 18.2, 16.6, 25.3, 27.7, 53.0, 37.2, 63.3, 21.4,
];

const images: Record<string, string> = {
    "f4fa1f643b66ef5806bbb5113e4a811e0f3721b3.png": imgScreen,
    "e2f17d238b121116ac4d78a9c217f06b2cc8d368.png": imgPip
};

function ScrubberHead() {
  return (
    <div className="h-[11.868px] relative shrink-0 w-[83.077px]">
      <svg
        className="block size-full"
        fill="none"
        viewBox="0 0 83.0769 11.8681"
      >
        <g>
          <rect
            fill="#FF0033"
            height="5.53846"
            width="72"
            y="3.16484"
            rx="2"
          />
          <circle
            cx="77.1429"
            cy="5.93407"
            fill="#FF0033"
            r="5.93407"
            stroke="#1a1a1a"
            strokeWidth="0.5"
          />
        </g>
      </svg>
    </div>
  );
}

function VideoTracker() {
  return (
    <div className="flex gap-[3.956px] items-center relative shrink-0 w-[1080px] overflow-hidden">
      {RedBars.map((w, i) => (
        <div
          key={`red-${i}`}
          className="bg-[#ff0033] h-[5.538px] shrink-0 rounded-[2px]"
          style={{ width: w }}
        />
      ))}
      <ScrubberHead />
      {GreyBars.map((w, i) => (
        <div
          key={`grey-${i}`}
          className="bg-[#d9d9d9] h-[5.538px] shrink-0 rounded-[2px]"
          style={{ width: w }}
        />
      ))}
    </div>
  );
}

function PlayButton() {
  return (
    <div className="relative shrink-0 size-[39.56px]">
      <svg
        className="block size-full"
        fill="none"
        viewBox="0 0 39.5604 39.5604"
      >
        <rect
          fill="#404040"
          fillOpacity="0.7"
          height="39.5604"
          rx="19.7802"
          width="39.5604"
          y="0" x="0"
        />
        <path
          d="M28.3475 20.7619C27.908 22.3204 25.8311 23.4217 21.6771 25.6243C17.6616 27.7535 15.6539 28.8182 14.0358 28.3902C13.3669 28.2132 12.7574 27.8773 12.2658 27.4144C11.0769 26.2948 11.0769 24.1233 11.0769 19.7802C11.0769 15.4372 11.0769 13.2656 12.2658 12.1461C12.7574 11.6832 13.3669 11.3472 14.0358 11.1702C15.6539 10.7423 17.6616 11.8069 21.6771 13.9362C25.8311 16.1387 27.908 17.24 28.3475 18.7985C28.5289 19.4418 28.5289 20.1186 28.3475 20.7619Z"
          fill="white"
          stroke="#5F6065"
          strokeWidth="1.1303"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function TimingButton() {
  return (
    <div className="bg-[rgba(64,64,64,0.7)] flex items-center justify-center px-[16.6px] py-[11px] h-[38.7px] rounded-[19.4px] shrink-0 w-[105.2px]">
      <p className="font-sans font-medium text-[12.6px] text-white">
        10:05 / 16:06
      </p>
    </div>
  );
}

function VideoButton() {
  return (
    <div className="flex gap-[11.077px] items-end relative shrink-0">
      <PlayButton />
      <TimingButton />
    </div>
  );
}

function VideoTrackingPlaceholder() {
  return (
    <div className="h-[138.605px] relative shrink-0 w-full">
      <div className="absolute inset-0 rounded-[9.6px] overflow-hidden">
        <img
          src={imgPip}
          className="absolute inset-0 w-full h-full object-cover"
          alt=""
        />
        <div className="absolute inset-0 border-[0.8px] border-white rounded-[9.6px] pointer-events-none" />
      </div>
    </div>
  );
}

function AtomicSectionButton() {
  return (
    <div className="bg-[rgba(64,64,64,0.7)] flex items-center justify-center px-[14.4px] py-[7.2px] h-[30.4px] rounded-[15.2px] shrink-0 w-[153.8px]">
      <p className="font-sans font-medium text-[12.8px] text-white">
        10:05 Inspect stacktr..
      </p>
    </div>
  );
}

// Controls Group
function ControlsGroup() {
  return (
    <div
      className="absolute flex flex-col gap-[4.747px] items-start"
      style={{ inset: "78.03% 0px 0px 0px" }}
    >
      <VideoTracker />
      <VideoButton />
    </div>
  );
}

// PIP Group
function PipGroup() {
  return (
    <div
      className="absolute flex flex-col gap-[11.217px] items-center"
      style={{ inset: "0px 55.12% 29.49% 22.48%" }}
    >
      <VideoTrackingPlaceholder />
      <AtomicSectionButton />
    </div>
  );
}

// Overlay Container
function OverlayContainer() {
  return (
    <div className="relative shrink-0 w-[1080px] h-[255.671px]">
      <ControlsGroup />
      <PipGroup />
    </div>
  );
}

export function LeftPanel({ activeStepId = 1 }: { activeStepId?: number }) {
  // Find data for this step
  const stepData = leftData.find(d => d.id === activeStepId);
  // Default to imgScreen if not found or if image key invalid
  const imgSrc = (stepData && images[stepData.image]) ? images[stepData.image] : imgScreen;

  return (
    // Outer Container: Matches Frame1 in Frame1430102406.tsx
    // 1106x621, flex-col, justify-end, relative
    <div
      className="relative flex flex-col items-center justify-end px-[12.8px] py-[10.4px] shrink-0"
      style={{ width: 1106, height: 621 }}
    >
      {/* ScreenPlaceholder: absolute inset-0 */}
      <div className="absolute inset-0 rounded-[11.2px] overflow-hidden">
        <img
          src={imgSrc}
          className="w-full h-full object-cover pointer-events-none transition-all duration-300"
          alt="Screen Content"
        />
      </div>

      {/* Component (OverlayContainer) */}
      <OverlayContainer />
    </div>
  );
}