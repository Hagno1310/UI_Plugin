import React from "react";
import { Icon } from "./Icon";
import { TerminalView, ErrorView } from "./ConsoleViews";
import { CodeDiffView } from "./CodeDiffView";

// Helper for Steps
function StepHeader({
  title,
  time,
  icons = [],
  expanded = false,
  duration,
}: {
  title: string;
  time: string;
  icons?: React.ReactNode[];
  expanded?: boolean;
  duration?: string;
}) {
  return (
    <div className="flex flex-col gap-[3px] items-start relative shrink-0 w-[287px]">
      {/* Frame17 / Frame5 etc. */}
      <div className="flex items-center justify-between relative shrink-0 w-[287px]">
        {/* Left side text + icons */}
        <div className="flex gap-[6px] items-start relative shrink-0">
          <p
            className={`font-['Inter'] font-medium text-[10.379px] text-white leading-normal ${expanded ? "text-right w-[204px]" : "text-right"}`}
          >
            {title}
          </p>
          {icons.length > 0 && (
            <div className="flex gap-[2px] items-start relative shrink-0">
              {icons}
            </div>
          )}
        </div>
        {/* Arrow */}
        <div className="w-[12px] h-[7px] flex items-center justify-center relative shrink-0">
          <div
            className={`transform ${expanded ? "rotate-[90.76deg]" : "rotate-0"}`}
          >
            <Icon
              name="arrowOutlined"
              className="text-[#858585] h-[7px]"
              size={7}
            />
          </div>
        </div>
      </div>

      {/* Time line */}
      <div className="flex gap-[4px] items-center relative shrink-0">
        <Icon
          name="clockOutline"
          size={12.5}
          className="text-[#858585]"
        />
        <div className="flex font-['Instrument_Sans'] font-normal gap-[4px] items-center leading-[normal] text-[7.638px]">
          <p className="text-[#858585]">{time}</p>
          {duration && (
            <p className="text-[#0e639c]">{duration}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function VeeAgentBlock() {
  return (
    <div className="flex flex-col gap-[7px] items-start justify-center relative shrink-0 w-full">
      {/* Header */}
      <div className="flex gap-[6px] items-center relative shrink-0">
        {/* Grid Icon */}
        <div className="inline-grid grid-cols-[max-content] grid-rows-[max-content] items-start justify-items-start leading-[0] relative shrink-0 w-[14px] h-[14px]">
          <div className="bg-[#4d97f6] col-start-1 row-start-1 ml-0 mt-0 w-[4.667px] h-[4.667px]" />
          <div className="bg-[#0b72fb] col-start-1 row-start-1 ml-[4.67px] mt-0 w-[4.667px] h-[4.667px]" />
          <div className="bg-[#0552bc] col-start-1 row-start-1 ml-[9.33px] mt-0 w-[4.667px] h-[4.667px]" />

          <div className="bg-[#0a67ea] col-start-1 row-start-1 ml-[9.33px] mt-[4.67px] w-[4.667px] h-[4.667px]" />
          <div className="bg-[#0b5bcc] col-start-1 row-start-1 ml-[4.67px] mt-[4.67px] w-[4.667px] h-[4.667px]" />
          <div className="bg-[#006ef7] col-start-1 row-start-1 ml-0 mt-[4.67px] w-[4.667px] h-[4.667px]" />

          <div className="bg-[#0968ea] col-start-1 row-start-1 ml-0 mt-[9.33px] w-[4.667px] h-[4.667px]" />
          <div className="bg-[#0873ff] col-start-1 row-start-1 ml-[4.67px] mt-[9.33px] w-[4.667px] h-[4.667px]" />
          <div className="bg-[#1c7efb] col-start-1 row-start-1 ml-[9.33px] mt-[9.33px] w-[4.667px] h-[4.667px]" />
        </div>
        <p className="font-['Roboto_Mono'] font-medium text-[#0866ff] text-[8.421px] leading-normal">
          Vee — Screening agent{" "}
        </p>
      </div>

      {/* Text */}
      <p className="font-['Roboto_Mono'] font-normal text-[#ccc] text-[8.421px] min-w-full leading-normal">
        Candidate checked failing tests before asking Claude,
        validating assumptions and surfacing concrete errors to
        ground the next debugging step.
      </p>
    </div>
  );
}

function JumpButton() {
  return (
    <div className="bg-[#0e639c] h-[26px] relative rounded-[4px] shrink-0 w-full">
      <div className="flex flex-col items-start px-[96px] py-[5px] relative size-full">
        <div className="flex gap-[4px] items-center relative shrink-0">
          <Icon
            name="playFilled"
            size={16}
            className="text-white"
          />
          <p className="font-['Inter'] font-medium text-[7.734px] text-white tracking-[0.696px] leading-normal">
            Jump to timeline
          </p>
        </div>
      </div>
    </div>
  );
}

export function RightPanel() {
  return (
    <div className="flex flex-col items-start relative w-[304px] bg-[#1e1e1e] border-l border-[#2a2a2a] h-[773px] shrink-0">
      {/* Step 1: Collapsed */}
      <div className="bg-[#1e1e1e] h-[59px] relative shrink-0 w-full overflow-hidden">
        <div className="absolute border-[#2d2d2d] border-b-[0.5px] inset-0 pointer-events-none" />
        <div className="flex flex-col items-start px-[8px] py-[14px] relative size-full">
          <StepHeader
            title="Run tests and observe failure"
            time="08:23 - 10:04"
            icons={[
              <Icon
                key="1"
                name="terminal"
                className="text-[#CCCCCC]"
              />,
              <Icon
                key="2"
                name="error"
                className="text-[#F07178]"
              />,
            ]}
          />
        </div>
      </div>

      {/* Step 2: Expanded */}
      <div className="bg-[#1a1a1a] h-[597px] relative shrink-0 w-full overflow-hidden">
        <div className="absolute border-[#0e639c] border-l-[1.5px] inset-0 pointer-events-none" />
        <div className="absolute h-0 left-[1.5px] top-[596.5px] w-[302px]">
          <div className="absolute inset-0 border-b-[0.5px] border-[#2C2C2C]" />
        </div>

        {/* Frame21: Container for expanded content */}
        <div className="absolute flex flex-col gap-[9px] h-[569px] items-center justify-center left-[9px] top-[14px] w-[287px]">
          {/* ExecutionStep2 */}
          <div className="flex flex-col gap-[3px] items-start relative shrink-0 w-full">
            {/* ExecutionStep1 (Header) */}
            <StepHeader
              title="Inspect stacktrace and open relevant file"
              time="10:05 - 15:03"
              expanded={true}
              icons={[
                <Icon
                  key="1"
                  name="terminal"
                  className="text-[#D9D9D9]"
                />,
                <Icon
                  key="2"
                  name="codeRounded"
                  className="text-[#81C784]"
                />,
              ]}
            />

            {/* Frame18 */}
            <div className="flex flex-col gap-[10px] items-start relative shrink-0 w-[287px]">
              {/* Frame13 */}
              <div className="flex flex-col gap-[10px] items-start relative shrink-0 w-full">
                <TerminalView />
                <div className="h-0 relative shrink-0 w-[287px]">
                  <div className="absolute inset-[-0.3px_0] border-b-[0.6px] border-[#2D2D2D]" />
                </div>
              </div>

              {/* Frame37 */}
              <div className="flex flex-col items-end relative shrink-0 w-[287px]">
                {/* Frame14 */}
                <div className="flex flex-col gap-[10px] items-end relative shrink-0 w-[287px]">
                  <ErrorView />
                  <div className="h-0 relative shrink-0 w-[287px]">
                    <div className="absolute inset-[-0.3px_0] border-b-[0.6px] border-[#2D2D2D]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Frame40 */}
            <div className="flex flex-col gap-[10px] items-end relative shrink-0 w-[287px]">
              {/* Frame39 */}
              <div className="flex flex-col gap-[5px] items-start justify-center relative shrink-0 w-full">
                {/* Frame38 */}
                <div className="flex gap-[3px] items-center relative shrink-0">
                  <Icon
                    name="codeRounded"
                    className="text-[#81c784]"
                  />
                  <p className="font-['Roboto_Mono'] font-medium text-[#81c784] text-[8.421px] text-right leading-normal">
                    CODE DIFF
                  </p>
                </div>
                <CodeDiffView />
              </div>
              <div className="h-0 relative shrink-0 w-[287px]">
                <div className="absolute inset-[-0.3px_0] border-b-[0.6px] border-[#2D2D2D]" />
              </div>
            </div>
          </div>

          {/* Frame19 */}
          <VeeAgentBlock />

          {/* Frame7 */}
          <JumpButton />
        </div>
      </div>

      {/* Step 3: Collapsed */}
      <div className="bg-[#1e1e1e] h-[59px] relative shrink-0 w-full overflow-hidden">
        <div className="absolute border-[#2d2d2d] border-b-[0.5px] inset-0 pointer-events-none" />
        <div className="flex flex-col items-start px-[8px] py-[14px] relative size-full">
          <StepHeader
            title="Asking Claude for diagnosis and minimal fix"
            time="10:05 - 15:03"
            duration="(51s)"
            icons={[
              <Icon
                key="1"
                name="star"
                className="text-[#0E639C]"
                size={15}
              />,
              <Icon
                key="2"
                name="codeRounded"
                className="text-[#81C784]"
              />,
            ]}
          />
        </div>
      </div>

      {/* Step 4: Collapsed */}
      <div className="bg-[#1e1e1e] h-[59px] relative shrink-0 w-full overflow-hidden">
        <div className="absolute border-[#2d2d2d] border-b-[0.5px] inset-0 pointer-events-none" />
        <div className="flex flex-col items-start px-[8px] py-[14px] relative size-full">
          <StepHeader
            title="Apply fix in parser.ts"
            time="10:05 - 15:03"
            duration="(51s)"
            icons={[
              <Icon
                key="1"
                name="terminal"
                className="text-[#CCCCCC]"
              />,
            ]}
          />
        </div>
      </div>
    </div>
  );
}