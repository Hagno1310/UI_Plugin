import svgPaths from "./svg-g1zqo5nh6w";
import imgRectangle1724 from "figma:asset/e2f17d238b121116ac4d78a9c217f06b2cc8d368.png";

function Frame() {
  return (
    <div className="h-[11.868px] relative shrink-0 w-[83.077px]">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 83.0769 11.8681"
      >
        <g id="Frame 1430102372">
          <rect
            fill="var(--fill-0, #FF0033)"
            height="5.53846"
            id="Rectangle 1704"
            width="72"
            y="3.16484"
          />
          <circle
            cx="77.1429"
            cy="5.93407"
            fill="var(--fill-0, #FF0033)"
            id="Ellipse 116"
            r="5.93407"
          />
        </g>
      </svg>
    </div>
  );
}

function VideoTracker() {
  return (
    <div
      className="content-stretch flex gap-[3.956px] items-center relative shrink-0 w-[1080px]"
      data-name="video tracker"
    >
      <div className="bg-[#f03] h-[5.538px] shrink-0 w-[50.637px]" />
      <div className="bg-[#f03] h-[5.538px] shrink-0 w-[23.736px]" />
      <div className="bg-[#f03] h-[5.538px] shrink-0 w-[46.681px]" />
      <div className="bg-[#f03] h-[5.538px] shrink-0 w-[88.615px]" />
      <div className="bg-[#f03] h-[5.538px] shrink-0 w-[34.813px]" />
      <div className="bg-[#f03] h-[5.538px] shrink-0 w-[18.198px]" />
      <Frame />
      <div className="bg-[#d9d9d9] h-[5.538px] shrink-0 w-[36.396px]" />
      <div className="bg-[#d9d9d9] h-[5.538px] shrink-0 w-[19.78px]" />
      <div className="bg-[#d9d9d9] h-[5.538px] shrink-0 w-[50.637px]" />
      <div className="bg-[#d9d9d9] h-[5.538px] shrink-0 w-[26.11px]" />
      <div className="bg-[#d9d9d9] h-[5.538px] shrink-0 w-[28.484px]" />
      <div className="bg-[#d9d9d9] h-[5.538px] shrink-0 w-[34.022px]" />
      <div className="bg-[#d9d9d9] h-[5.538px] shrink-0 w-[17.407px]" />
      <div className="bg-[#d9d9d9] h-[5.538px] shrink-0 w-[26.901px]" />
      <div className="bg-[#d9d9d9] h-[5.538px] shrink-0 w-[41.934px]" />
      <div className="bg-[#d9d9d9] h-[5.538px] shrink-0 w-[48.264px]" />
      <div className="bg-[#d9d9d9] h-[5.538px] shrink-0 w-[42.725px]" />
      <div className="bg-[#d9d9d9] h-[5.538px] shrink-0 w-[18.198px]" />
      <div className="bg-[#d9d9d9] h-[5.538px] shrink-0 w-[16.615px]" />
      <div className="bg-[#d9d9d9] h-[5.538px] shrink-0 w-[25.319px]" />
      <div className="bg-[#d9d9d9] h-[5.538px] shrink-0 w-[27.692px]" />
      <div className="bg-[#d9d9d9] h-[5.538px] shrink-0 w-[53.011px]" />
      <div className="bg-[#d9d9d9] h-[5.538px] shrink-0 w-[37.187px]" />
      <div className="bg-[#d9d9d9] h-[5.538px] shrink-0 w-[63.297px]" />
      <div className="bg-[#d9d9d9] h-[5.538px] rounded-br-[2.769px] rounded-tr-[2.769px] shrink-0 w-[21.363px]" />
    </div>
  );
}

function PlayButton() {
  return (
    <div className="relative shrink-0 size-[39.56px]" data-name="play button">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 39.5604 39.5604"
      >
        <g id="play button">
          <rect
            fill="var(--fill-0, #404040)"
            fillOpacity="0.7"
            height="39.5604"
            rx="19.7802"
            width="39.5604"
          />
          <path
            d={svgPaths.p6a67b00}
            fill="var(--fill-0, white)"
            id="Vector"
            stroke="var(--stroke-0, #5F6065)"
            strokeLinejoin="round"
            strokeWidth="1.1303"
          />
        </g>
      </svg>
    </div>
  );
}

function TimingButton() {
  return (
    <div
      className="bg-[rgba(64,64,64,0.7)] content-stretch flex h-[38.769px] items-center justify-center px-[16.615px] py-[11.077px] relative rounded-[19.385px] shrink-0 w-[105.231px]"
      data-name="timing button"
    >
      <p
        className="css-ew64yg font-['Instrument_Sans:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[12.659px] text-white"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        10:05 / 16:06
      </p>
    </div>
  );
}

function VideoButton() {
  return (
    <div
      className="content-stretch flex gap-[11.077px] items-end relative shrink-0"
      data-name="video button"
    >
      <PlayButton />
      <TimingButton />
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4.747px] inset-[78.03%_0_0_0] items-start">
      <VideoTracker />
      <VideoButton />
    </div>
  );
}

function VideoTrackingPlaceholder() {
  return (
    <div
      className="h-[138.605px] relative shrink-0 w-full"
      data-name="video tracking placeholder"
    >
      <div className="absolute inset-0 pointer-events-none rounded-[9.614px]">
        <img
          alt=""
          className="absolute inset-0 max-w-none object-cover rounded-[9.614px] size-full"
          src={imgRectangle1724}
        />
        <div
          aria-hidden="true"
          className="absolute border-[0.801px] border-solid border-white inset-0 rounded-[9.614px]"
        />
      </div>
    </div>
  );
}

function AtomicSectionButton() {
  return (
    <div
      className="bg-[rgba(64,64,64,0.7)] content-stretch flex h-[30.445px] items-center justify-center px-[14.421px] py-[7.211px] relative rounded-[15.223px] shrink-0 w-[153.828px]"
      data-name="atomic section button"
    >
      <p
        className="css-ew64yg font-['Instrument_Sans:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[12.819px] text-white"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >{`10:05  Inspect stacktr..`}</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[11.217px] inset-[0_55.12%_29.49%_22.48%] items-center">
      <VideoTrackingPlaceholder />
      <AtomicSectionButton />
    </div>
  );
}

export default function Component() {
  return (
    <div className="relative size-full" data-name="Component 2">
      <Frame1 />
      <Frame2 />
    </div>
  );
}
