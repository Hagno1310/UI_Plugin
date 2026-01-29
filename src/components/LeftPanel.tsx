import React from "react";
import { VideoPlayer } from "./VideoPlayer";
import leftData from "../mock/data/left.json";

// The images are no longer needed for the video, but might be for other steps.
// Keep them for now in case other 'activeStepId' values use them.
import imgScreen from "../assets/f4fa1f643b66ef5806bbb5113e4a811e0f3721b3.png";
import imgPip from "../assets/e2f17d238b121116ac4d78a9c217f06b2cc8d368.png";

const images: Record<string, string> = {
    "f4fa1f643b66ef5806bbb5113e4a811e0f3721b3.png": imgScreen,
    "e2f17d238b121116ac4d78a9c217f06b2cc8d368.png": imgPip
};


export function LeftPanel({ activeStepId = 1, seekInfo }: { activeStepId?: number, seekInfo: { time: number } | null }) {


  // Logic to determine what to show based on step can be enhanced later.


  // For now, we assume step 1 (or any step) shows the video player.


  const stepData = leftData.find(d => d.id === activeStepId);


  const isVideoStep = true; // Let's assume we always show the video for now.





  return (


    // Outer Container


    <div


      className="relative flex flex-col items-center justify-center shrink-0 bg-black"


      style={{ width: 1106, height: 621 }}


    >


      {isVideoStep ? (


        <VideoPlayer seekInfo={seekInfo} />


      ) : (


        // Fallback to original image-based view for other steps if needed


        <div className="absolute inset-0 rounded-[11.2px] overflow-hidden">


          <img


            src={images[stepData?.image || ""] || imgScreen}


            className="w-full h-full object-cover pointer-events-none"


            alt="Screen Content"


          />


        </div>


      )}


    </div>


  );


}

