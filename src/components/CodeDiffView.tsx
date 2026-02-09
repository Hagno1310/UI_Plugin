import React from "react";
import { Icon } from "./Icon";
import codeDiffData from "../mock/data/codediff.json";

type DiffLine = {
  oldLine?: number;
  newLine?: number;
  type: "normal" | "add" | "remove";
  content: string;
};

export function CodeDiffView({ stepId }: { stepId?: number }) {
  const data = codeDiffData.find((d) => d.id === stepId);

  return (
    <div className="flex flex-col gap-[5px] items-start justify-center relative shrink-0 w-full">
      {/* Frame38 - Header */}
      <div className="flex gap-[3px] items-center relative shrink-0">
        <Icon name="codeRounded" className="text-[#81c784]" />
        <p className="font-medium text-[#81c784] text-[8.421px] text-right leading-normal">
          CODE DIFF
        </p>
      </div>

      {!data ? (
        <p className="font-normal text-[#858585] text-[7.758px] w-full leading-normal pl-[5px]"></p>
        ) : (
            <div className="bg-[#101010] relative rounded-[7.076px] shrink-0 w-[287px] overflow-hidden">
                {/* Border Overlay */}
                <div className="absolute inset-0 border-[0.629px] border-[#2a2a2a] rounded-[7.076px] pointer-events-none" />

                {/* Header */}
                <div className="bg-[#1a1a1a] flex flex-col h-[21px] items-center pb-[0.629px] pt-[4.246px] px-[8.491px] w-full">
                    <div className="absolute inset-x-0 top-0 h-[21px] border-b-[0.629px] border-[#2a2a2a] pointer-events-none" />
                    <div className="h-[11.676px] relative shrink-0 w-full">
                        <p className="absolute font-normal leading-[11.676px] left-0 text-[#91969e] text-[7.784px] top-[0.55px]">{data.header}</p>
                    </div>
                </div>

                {/* Lines Container */}
                <div className="flex flex-col items-start w-full px-px pb-2">
                    {(() => {
                        let currentOldLine = 0;
                        let currentNewLine = 0;

                        if (data.header) {
                            const match = data.header.match(/@@ -(\d+),\d+ \+(\d+),\d+ @@/);
                            if (match) {
                                currentOldLine = parseInt(match[1]);
                                currentNewLine = parseInt(match[2]);
                            } else {
                                currentOldLine = 1;
                                currentNewLine = 1;
                            }
                        } else {
                            currentOldLine = 1;
                            currentNewLine = 1;
                        }

                        return data.lines.map((line, idx) => {
                            const bgColor = line.type === 'add' ? 'bg-[rgba(82,196,26,0.12)]' : line.type === 'remove' ? 'bg-[rgba(255,77,79,0.12)]' : '';
                            const textColor = line.type === 'add' ? 'text-[#b7f5a0]' : line.type === 'remove' ? 'text-[#ff8a8a]' : 'text-[#6b7280]';
                            const prefix = line.type === 'add' ? '+' : line.type === 'remove' ? '-' : '';

                            let displayOldLine: number | undefined = undefined;
                            let displayNewLine: number | undefined = undefined;

                            if (line.type === 'normal') {
                                displayOldLine = currentOldLine++;
                                displayNewLine = currentNewLine++;
                            } else if (line.type === 'remove') {
                                displayOldLine = currentOldLine++;
                            } else if (line.type === 'add') {
                                displayNewLine = currentNewLine++;
                            }

                            return (
                                <div key={idx} className={`flex w-full ${bgColor} shrink-0 items-center relative h-[17px]`}>
                                    {/* Line Numbers Column */}
                                    <div className="relative shrink-0 w-[57.238px] h-full">
                                        <div className="absolute right-0 top-0 bottom-0 w-[0.629px] bg-[#2a2a2a]" />
                                        <div className="flex w-full h-full pr-[0.629px]">
                                            <div className="w-[28.305px] h-full relative shrink-0 text-right">
                                                {displayOldLine !== undefined && <p className="font-normal leading-[12.737px] text-[#4a4a4a] text-[8.421px] relative top-[1.97px] right-[4.715px]">{displayOldLine}</p>}
                                            </div>
                                            <div className="w-[28.305px] h-full relative shrink-0 text-right">
                                                {displayNewLine !== undefined && <p className="font-normal leading-[12.737px] text-[#4a4a4a] text-[8.421px] relative top-[1.97px] right-[4.715px]">{displayNewLine}</p>}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Code Content */}
                                    <div className="flex-1 relative h-full overflow-hidden flex items-center">
                                        <p
                                            className={`font-normal leading-[12.737px] text-[8.421px] pl-1 ${textColor}`}
                                        >
                                            {prefix} {line.content}
                                        </p>
                                    </div>
                                </div>
                            );
                        });
                    })()}
                </div>
            </div>
        )}
    </div>
  );
}
