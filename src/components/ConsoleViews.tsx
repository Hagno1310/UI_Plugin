import React from "react";
import { Icon } from "./Icon";
import terminalData from "../mock/data/terminal.json";
import errorData from "../mock/data/error.json";

export function TerminalView({ stepId }: { stepId?: number }) {
  const data = terminalData.find((t) => t.id === stepId);

  if (!data) return null;

  return (
    // Frame13 -> Frame12
    <div className="flex flex-col gap-[7px] items-start shrink-0 w-full">
      <div className="flex gap-[3px] items-center shrink-0">
        {/* TablerTerminal2 */}
        <div className="relative shrink-0 size-[14px]">
          <Icon name="terminal" className="text-[#d9d9d9]" />
        </div>
        <p className="font-medium text-[#d9d9d9] text-[8.421px] text-right leading-normal">
          TERMINAL
        </p>
      </div>
      <div className="font-normal text-[#ccc] text-[8.421px] text-left w-full leading-normal whitespace-pre-wrap break-all">
        {data.lines.map((line, index) => (
            <p key={index}>{line}</p>
        ))}
      </div>
    </div>
  );
}

export function ErrorView({ stepId }: { stepId?: number }) {
  const data = errorData.find((e) => e.id === stepId);

  if (!data) return null;

  return (
    // Frame11
    <div className="flex flex-col gap-[5px] items-start justify-center shrink-0 w-full">
      {/* Frame9 */}
      <div className="flex gap-[3px] items-center shrink-0">
        <Icon name="error" className="text-[#f07178]" />
        <p className="font-medium text-[#f07178] text-[8.421px] text-right leading-normal">
          ERRORS
        </p>
      </div>

      {/* Frame30: 287x140 */}
      <div className="bg-[#0d0d0d] flex flex-col h-auto items-center justify-center px-[4px] py-[10px] relative rounded-[6px] shrink-0 w-[287px]">
        <div className="absolute inset-0 border border-[#2a2a2a] rounded-[6px] pointer-events-none" />

        {/* Frame29 */}
        <div className="flex flex-col gap-[4px] items-center justify-center relative shrink-0 w-[267px]">
          <p className="font-medium text-[#f07178] text-[8.421px] w-full leading-normal whitespace-pre-wrap">
            {Array.isArray(data.message) ? data.message.join('\n') : data.message}
          </p>
          {/* Frame28 */}
          {data.frames && data.frames.length > 0 && (
            <>
              <div className="flex flex-col items-start relative shrink-0 w-full">
                {data.frames.map((err, i) => (
                  <div
                    key={i}
                    className={`w-full h-[21px] relative shrink-0 ${err.active ? "bg-[#201212] rounded-[3px]" : "bg-[#0d0d0d]"}`}
                  >
                    <div className="flex flex-col items-center justify-center size-full">
                      <div className="flex items-end justify-between leading-[normal] relative shrink-0 text-right w-full px-[6px] py-[4px]">
                        <p className="font-normal relative shrink-0 text-[8.421px] text-white leading-normal">
                          {err.file}
                        </p>
                        <p className="font-medium relative shrink-0 text-[#ccc] text-[7.656px] leading-normal">
                          {err.method}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="font-normal text-[#858585] text-[7.758px] w-full leading-normal">
                Click a frame to openfile
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}