import React from 'react';
import { Icon } from './Icon';

type DiffLine = {
  oldLine?: number;
  newLine?: number;
  type: 'normal' | 'add' | 'remove';
  content: string;
};

const diffData: DiffLine[] = [
  { oldLine: 38, newLine: 38, type: 'normal', content: 'function validateInput(input) {' },
  { oldLine: 39, type: 'remove', content: 'const parse = (input) => input.trim();' },
  { newLine: 39, type: 'add', content: 'cxport function parse(input: string): ParsedResult {' },
  { newLine: 40, type: 'add', content: 'const trimmed = input.trim();' },
  { oldLine: 40, newLine: 41, type: 'normal', content: 'if (!input) return null;' },
  { newLine: 42, type: 'add', content: 'if (!config) throw new TypeError("Missing config");' },
  { oldLine: 41, newLine: 43, type: 'normal', content: 'return processInput(input);' },
  { oldLine: 42, newLine: 44, type: 'normal', content: '}' },
];

export function CodeDiffView() {
  return (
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
                    <p className="absolute font-['JetBrains_Mono'] font-normal leading-[11.676px] left-0 text-[#91969e] text-[7.784px] top-[0.55px]">@@ -38,5 +38,7 @@ function validateInput</p>
                </div>
            </div>

            {/* Container41: 286x163 top-21 */}
            <div className="absolute flex flex-col items-start left-px top-[21px] w-[286px] h-[163px]">
                {diffData.map((line, idx) => {
                     // Determine height based on content length or type to match Figma strictly
                     // Figma uses specific Containers for each line.
                     // Container5 (normal): 15.568px
                     // Container10 (remove): 17px
                     // Container15 (add long): 28.305px
                     // Container20 (add short): 15.568px
                     // Container25 (normal): 15.568px
                     // Container30 (add long): 28.305px
                     // Container35 (normal): 15.568px
                     // Container40 (normal): 15.568px
                     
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

                     return (
                        <div key={idx} className={`flex w-full ${bgColor} shrink-0 items-start relative`} style={{ height }}>
                            {/* Line Numbers Column */}
                            <div className="relative shrink-0 w-[57.238px] h-full">
                                <div className="absolute right-0 top-0 bottom-0 w-[0.629px] bg-[#2a2a2a]" />
                                <div className="flex w-full h-full pr-[0.629px]">
                                     <div className="w-[28.305px] h-full relative shrink-0">
                                        {line.oldLine && <p className="absolute font-['JetBrains_Mono'] font-normal leading-[12.737px] right-[4.715px] text-[#4a4a4a] text-[8.421px] text-right top-[1.97px]">{line.oldLine}</p>}
                                     </div>
                                     <div className="w-[28.305px] h-full relative shrink-0">
                                        {line.newLine && <p className="absolute font-['JetBrains_Mono'] font-normal leading-[12.737px] right-[4.715px] text-[#4a4a4a] text-[8.421px] text-right top-[1.97px]">{line.newLine}</p>}
                                     </div>
                                </div>
                            </div>

                            {/* Code Content */}
                            <div className="flex-1 relative h-full overflow-hidden">
                                {line.type === 'add' && (
                                     <div className="absolute left-[8.49px] top-[2.67px]">
                                         <p className="font-['JetBrains_Mono'] font-normal leading-[12.737px] text-[#b7f5a0] text-[8.421px]">+</p>
                                     </div>
                                )}
                                {line.type === 'remove' && (
                                     <div className="absolute left-[8.49px] top-[2.67px]">
                                         <p className="font-['JetBrains_Mono'] font-normal leading-[12.737px] text-[#ff8a8a] text-[8.421px]">-</p>
                                     </div>
                                )}
                                <p 
                                    className={`absolute font-['Roboto_Mono'] font-normal leading-[12.737px] top-[1.97px] ${line.type === 'add' ? 'text-[#b7f5a0]' : line.type === 'remove' ? 'text-[#ff8a8a]' : 'text-[#6b7280]'}`}
                                    style={{ left: line.type === 'normal' ? '14.15px' : line.type === 'remove' ? '18.76px' : (line.content.includes('const trimmed') ? '18.83px' : '18.76px'), width: line.type === 'add' && line.content.includes('ParsedResult') ? '210px' : (line.type === 'remove' ? '194px' : 'auto'), fontSize: '8.421px' }}
                                >
                                    {line.content}
                                </p>
                            </div>
                        </div>
                     );
                })}
            </div>
        </div>
    </div>
  );
}
