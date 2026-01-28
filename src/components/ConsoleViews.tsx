import React from "react";
import { Icon } from "./Icon";

export function TerminalView() {
  return (
    // Frame13 -> Frame12
    <div className="flex flex-col gap-[7px] items-start shrink-0 w-[108px]">
      <div className="flex gap-[3px] items-center shrink-0">
        {/* TablerTerminal2 */}
        <div className="relative shrink-0 size-[14px]">
          <Icon name="terminal" className="text-[#d9d9d9]" />
        </div>
        <p className="font-['Roboto_Mono'] font-medium text-[#d9d9d9] text-[8.421px] text-right leading-normal">
          TERMINAL
        </p>
      </div>
      <p className="font-['Roboto_Mono'] font-normal text-[#ccc] text-[8.421px] text-right w-[108px] leading-normal whitespace-pre">
        npm test -- --verbose{" "}
      </p>
    </div>
  );
}

const errors = [
  { file: "parser.ts:41:42", method: "parse", active: true },
  {
    file: "config.service.ts:89:5",
    method: "loadConfig",
    active: false,
  },
  { file: "app.ts:156:8", method: "initialize", active: false },
  { file: "main.ts:23:3", method: "bootstrap", active: false },
];

export function ErrorView() {
  return (
    // Frame11
    <div className="flex flex-col gap-[5px] items-start justify-center shrink-0 w-full">
      {/* Frame9 */}
      <div className="flex gap-[3px] items-center shrink-0">
        <Icon name="error" className="text-[#f07178]" />
        <p className="font-['Roboto_Mono'] font-medium text-[#f07178] text-[8.421px] text-right leading-normal">
          ERRORS
        </p>
      </div>

      {/* Frame30: 287x140 */}
      <div className="bg-[#0d0d0d] flex flex-col h-[140px] items-center justify-center px-[4px] py-[10px] relative rounded-[6px] shrink-0 w-[287px]">
        <div className="absolute inset-0 border border-[#2a2a2a] rounded-[6px] pointer-events-none" />

        {/* Frame29 */}
        <div className="flex flex-col gap-[4px] items-center justify-center relative shrink-0 w-[267px]">
          <p className="font-['Roboto_Mono'] font-medium text-[#f07178] text-[8.421px] w-full leading-normal">
            TypeError at parser.ts:41
          </p>
          {/* Frame28 */}
          <div className="flex flex-col items-start relative shrink-0 w-full">
            {errors.map((err, i) => (
              <div
                key={i}
                className={`w-full h-[21px] relative shrink-0 ${err.active ? "bg-[#201212] rounded-[3px]" : "bg-[#0d0d0d]"}`}
              >
                <div className="flex flex-col items-center justify-center size-full">
                  <div className="flex items-end justify-between leading-[normal] relative shrink-0 text-right w-full px-[6px] py-[4px]">
                    <p className="font-['JetBrains_Mono'] font-normal relative shrink-0 text-[8.421px] text-white leading-normal">
                      {err.file}
                    </p>
                    <p className="font-['JetBrains_Mono'] font-medium relative shrink-0 text-[#ccc] text-[7.656px] leading-normal">
                      {err.method}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="font-['Roboto_Mono'] font-normal text-[#858585] text-[7.758px] w-full leading-normal">
            Click a frame to openfile
          </p>
        </div>
      </div>
    </div>
  );
}