import React, { useState, useRef, useEffect } from "react";
import videoSrc from "../videos/assessment-recording-1769494274633.mp4";

// Re-used components from LeftPanel.tsx - It's better to move them to their own files later.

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

function VideoTracker({ duration, currentTime, onSeek }: { duration: number, currentTime: number, onSeek: (time: number) => void }) {
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current || duration <= 0) return;

    const rect = progressBarRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within the element.
    const width = rect.width;
    const percentage = x / width;
    const newTime = percentage * duration;

    onSeek(newTime);
  };

  return (
    <div
      ref={progressBarRef}
      className="flex items-center relative w-full h-[6px] cursor-pointer bg-[#d9d9d9] rounded-[2px] overflow-hidden"
      onClick={handleSeek}
    >
      <div
        className="bg-[#ff0033] h-full rounded-[2px]"
        style={{ width: `${progress}%` }}
      />
      {/* Scrubber head can be positioned based on progress later if needed */}
      {/* <div style={{ left: `calc(${progress}% - 41.5px)`}} className="absolute">
        <ScrubberHead/>
      </div> */}
    </div>
  );
}


function PlayButton({ isPlaying, onClick }: { isPlaying: boolean, onClick: () => void }) {
  return (
    <div className="relative shrink-0 size-[39.56px] cursor-pointer" onClick={onClick}>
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
        {isPlaying ? (
            // Pause Icon
            <path d="M13 12 H 17 V 28 H 13 Z M 23 12 H 27 V 28 H 23 Z" fill="white" />
        ) : (
            // Play Icon
            <path
                d="M28.3475 20.7619C27.908 22.3204 25.8311 23.4217 21.6771 25.6243C17.6616 27.7535 15.6539 28.8182 14.0358 28.3902C13.3669 28.2132 12.7574 27.8773 12.2658 27.4144C11.0769 26.2948 11.0769 24.1233 11.0769 19.7802C11.0769 15.4372 11.0769 13.2656 12.2658 12.1461C12.7574 11.6832 13.3669 11.3472 14.0358 11.1702C15.6539 10.7423 17.6616 11.8069 21.6771 13.9362C25.8311 16.1387 27.908 17.24 28.3475 18.7985C28.5289 19.4418 28.5289 20.1186 28.3475 20.7619Z"
                fill="white"
                stroke="#5F6065"
                strokeWidth="1.1303"
                strokeLinejoin="round"
            />
        )}
      </svg>
    </div>
  );
}

function formatTime(seconds: number) {
    const floorSeconds = Math.floor(seconds);
    const min = Math.floor(floorSeconds / 60);
    const sec = floorSeconds % 60;
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

function TimingButton({ currentTime, duration }: { currentTime: number, duration: number }) {
  return (
    <div className="bg-[rgba(64,64,64,0.7)] flex items-center justify-center px-[16.6px] py-[11px] h-[38.7px] rounded-[19.4px] shrink-0">
      <p className="font-sans font-medium text-[12.6px] text-white whitespace-nowrap">
        {formatTime(currentTime)} / {formatTime(duration)}
      </p>
    </div>
  );
}

function VideoButton({ isPlaying, onPlayPause, currentTime, duration }: { isPlaying: boolean, onPlayPause: () => void, currentTime: number, duration: number }) {
  return (
    <div className="flex gap-[11.077px] items-end relative shrink-0">
      <PlayButton isPlaying={isPlaying} onClick={onPlayPause} />
      <TimingButton currentTime={currentTime} duration={duration} />
    </div>
  );
}


export function VideoPlayer({ seekInfo }: { seekInfo: { time: number } | null }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  // Effect to handle external seek commands
  useEffect(() => {
    if (seekInfo && videoRef.current) {
      const video = videoRef.current;
      video.currentTime = seekInfo.time;
      // If the video is paused when a jump occurs, start playing.
      if (video.paused) {
        video.play();
        setIsPlaying(true);
      }
    }
  }, [seekInfo]);


  const handlePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };
  
  const handleSeek = (time: number) => {
    if(videoRef.current) {
        videoRef.current.currentTime = time;
        setCurrentTime(time);
    }
  }

  const handleSeekRelative = (offset: number) => {
    if (videoRef.current) {
      const newTime = Math.max(0, Math.min(duration, videoRef.current.currentTime + offset));
      handleSeek(newTime);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    switch (e.key) {
      case ' ':
        e.preventDefault(); // Prevent page scroll
        handlePlayPause();
        break;
      case 'ArrowLeft':
        handleSeekRelative(-5);
        break;
      case 'ArrowRight':
        handleSeekRelative(5);
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => setCurrentTime(video.currentTime);
    const handleLoadedMetadata = () => setDuration(video.duration);
    const handleEnded = () => setIsPlaying(false);

    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("ended", handleEnded);

    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <div 
      className="relative w-full h-full flex items-center justify-center bg-black outline-none"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <video
        ref={videoRef}
        src={videoSrc}
        className="w-full h-full object-contain"
        onClick={handlePlayPause}
      />
      <div
        className={`absolute flex flex-col gap-[4.747px] items-start w-[calc(100%-24px)] transition-opacity duration-300 ${isHovering ? 'opacity-100' : 'opacity-0'}`}
        style={{ inset: "auto 12px 4px 12px" }}
      >
        <VideoTracker duration={duration} currentTime={currentTime} onSeek={handleSeek} />
        <VideoButton isPlaying={isPlaying} onPlayPause={handlePlayPause} currentTime={currentTime} duration={duration} />
      </div>
    </div>
  );
}
