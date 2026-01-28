import React from 'react';
import { Icon } from './Icon';
import codeDiffData from '../mock/data/codediff.json';

type DiffLine = {
  oldLine?: number;
  newLine?: number;
  type: 'normal' | 'add' | 'remove';
  content: string;
};

export function CodeDiffView({ stepId }: { stepId?: number }) {
  const data = codeDiffData.find(d => d.id === stepId);

  return (
    <div className="flex flex-col gap-[5px] items-start justify-center relative shrink-0 w-full">
         {/* Frame38 - Header */}
         <div className="flex gap-[3px] items-center relative shrink-0">
            <Icon
                name="codeRounded"
                className="text-[#81c784]"
            />
            <p className="font-medium text-[#81c784] text-[8.421px] text-right leading-normal">
                CODE DIFF
            </p>
         </div>

        {!data ? (
            <p className="font-normal text-[#858585] text-[7.758px] w-full leading-normal pl-[5px]">
             </p>
        ) : (
            // Container42: 287x185, bg-[#101010], rounded-[7.076px]
            <div className="bg-[#101010] h-[185px] relative rounded-[7.076px] shrink-0 w-[287px] overflow-hidden">
                {/* Border Overlay */}
                <div className="absolute inset-0 border-[0.629px] border-[#2a2a2a] rounded-[7.076px] pointer-events-none" />

                {/* Content */}
                <div className="relative size-full overflow-hidden rounded-[inherit]">
                    {/* Header Container1: 287x21 bg-[#1a1a1a] */}
                    <div className="absolute bg-[#1a1a1a] flex flex-col h-[21px] items-center left-0 pb-[0.629px] pt-[4.246px] px-[8.491px] top-0 w-[287px]">
                        <div className="absolute inset-0 border-b-[0.629px] border-[#2a2a2a] pointer-events-none" />
                        <div className="h-[11.676px] relative shrink-0 w-full">
                            <p className="absolute font-normal leading-[11.676px] left-0 text-[#91969e] text-[7.784px] top-[0.55px]">@@ -38,5 +38,7 @@ function validateInput</p>
                        </div>
                    </div>

                    {/* Container41: 286x163 top-21 */}
                    <div className="absolute flex flex-col items-start left-px top-[21px] w-[286px] h-[163px]">
                        {data.lines.map((line, idx) => {
                            // Determine height based on content length or type to match Figma strictly
                            let height = 15.568;
                            if (line.type === 'remove') height = 17;
                            if (line.type === 'add') {
                                if (line.content.includes('ParsedResult') || line.content.includes('Missing config')) {
                                    height = 28.305;
                                } else {
                                    height = 15.568;
                                }
                            }

                            const bgColor = line.type === 'add' ? 'bg-[rgba(82,196,26,0.12)]' : line.type === 'remove' ? 'bg-[rgba(255,77,79,0.12)]' : '';

                            // Ensure explicit casting to expected type if JSON is loose type
                            const diffLine = line as DiffLine;

                            return (
                                <div key={idx} className={`flex w-full ${bgColor} shrink-0 items-start relative`} style={{ height }}>
                                    {/* Line Numbers Column */}
                                    <div className="relative shrink-0 w-[57.238px] h-full">
                                        <div className="absolute right-0 top-0 bottom-0 w-[0.629px] bg-[#2a2a2a]" />
                                        <div className="flex w-full h-full pr-[0.629px]">
                                            <div className="w-[28.305px] h-full relative shrink-0">
                                                {diffLine.oldLine && <p className="absolute font-normal leading-[12.737px] right-[4.715px] text-[#4a4a4a] text-[8.421px] text-right top-[1.97px]">{diffLine.oldLine}</p>}
                                            </div>
                                            <div className="w-[28.305px] h-full relative shrink-0">
                                                {diffLine.newLine && <p className="absolute font-normal leading-[12.737px] right-[4.715px] text-[#4a4a4a] text-[8.421px] text-right top-[1.97px]">{diffLine.newLine}</p>}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Code Content */}
                                    <div className="flex-1 relative h-full overflow-hidden">
                                        {diffLine.type === 'add' && (
                                            <div className="absolute left-[8.49px] top-[2.67px]">
                                                <p className="font-normal leading-[12.737px] text-[#b7f5a0] text-[8.421px]">+</p>
                                            </div>
                                        )}
                                        {diffLine.type === 'remove' && (
                                            <div className="absolute left-[8.49px] top-[2.67px]">
                                                <p className="font-normal leading-[12.737px] text-[#ff8a8a] text-[8.421px]">-</p>
                                            </div>
                                        )}
                                        <p 
                                            className={`absolute font-normal leading-[12.737px] top-[1.97px] ${diffLine.type === 'add' ? 'text-[#b7f5a0]' : diffLine.type === 'remove' ? 'text-[#ff8a8a]' : 'text-[#6b7280]'}`}
                                            style={{ left: diffLine.type === 'normal' ? '14.15px' : diffLine.type === 'remove' ? '18.76px' : (diffLine.content.includes('const trimmed') ? '18.83px' : '18.76px'), width: diffLine.type === 'add' && diffLine.content.includes('ParsedResult') ? '210px' : (diffLine.type === 'remove' ? '194px' : 'auto'), fontSize: '8.421px' }}
                                        >
                                            {diffLine.content}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        )}
    </div>
  );
}
