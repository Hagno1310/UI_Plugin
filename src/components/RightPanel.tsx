import React, { useState } from "react";
import { Icon } from "./Icon";
import { TerminalView, ErrorView } from "./ConsoleViews";
import { CodeDiffView } from "./CodeDiffView";
import rightData from "../mock/data/right.json";
import errorData from "../mock/data/error.json";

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
            className={`font-medium text-[10.379px] text-white leading-normal ${expanded ? "text-left" : "text-left"}`}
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
            className={`transform ${expanded ? "rotate-[90.76deg]" : "rotate-0"} transition-transform duration-200`}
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
        <div className="flex font-normal gap-[4px] items-center leading-[normal] text-[7.638px]">
          <p className="text-[#858585]">{time || "00:00 - 00:00"}</p>
          {duration && (
            <p className="text-[#0e639c]">{duration}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function VeeAgentBlock({ stepId }: { stepId: number }) {
  const data = errorData.find(e => e.id === stepId);
  if (!data?.veeAgent) return null;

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
        <p className="font-medium text-[#0866ff] text-[8.421px] leading-normal">
          {data.veeAgent.title}
        </p>
      </div>

      {/* Text */}
      <p className="font-normal text-[#ccc] text-[8.421px] min-w-full leading-normal">
        {data.veeAgent.content}
      </p>
    </div>
  );
}

function JumpButton({ onClick }: { onClick?: () => void }) {
  return (
    <div 
        className="bg-[#0e639c] h-[26px] relative rounded-[4px] shrink-0 w-full cursor-pointer hover:bg-[#1177bb] transition-colors"
        onClick={(e) => {
            e.stopPropagation();
            onClick && onClick();
        }}
    >
      <div className="flex flex-col items-start px-[96px] py-[5px] relative size-full">
        <div className="flex gap-[4px] items-center relative shrink-0">
          <Icon
            name="playFilled"
            size={16}
            className="text-white"
          />
          <p className="font-medium text-[7.734px] text-white tracking-[0.696px] leading-normal whitespace-nowrap">
            Jump to timeline
          </p>
        </div>
      </div>
    </div>
  );
}

function StepContent({ stepId }: { stepId: number }) {
    // We render the component but let the internal component decide to render null if no data.
    // However, for layout spacing (mb, borders), we might need to know if data exists.
    // For now, let's just render them. 
    // If we want to hide the "border" separators when empty, we should check data existence here.
    // A simple way is to check if Terminal changes.
    // Using imports here is tricky due to scope, but we can't easily check inside the component 
    // without importing json here too. 
    // OR, we just let them render empty or null?
    // ConsoleViews returns null if !data. So we just need to handle the separators.
    
    // Actually, `TerminalView` returns null if no data.
    
    return (
        <div className="flex flex-col gap-[10px] items-start relative shrink-0 w-[287px] mb-[9px]">
            {/* Frame13 */}
            <div className="flex flex-col gap-[10px] items-start relative shrink-0 w-full">
            <TerminalView stepId={stepId} />
            <div className="h-0 relative shrink-0 w-[287px]">
                <div className="absolute inset-[-0.3px_0] border-b-[0.6px] border-[#2D2D2D]" />
            </div>
            </div>

            {/* Frame37 */}
            <div className="flex flex-col items-end relative shrink-0 w-[287px]">
            {/* Frame14 */}
            <div className="flex flex-col gap-[10px] items-end relative shrink-0 w-[287px]">
                <ErrorView stepId={stepId} />
                <div className="h-0 relative shrink-0 w-[287px]">
                <div className="absolute inset-[-0.3px_0] border-b-[0.6px] border-[#2D2D2D]" />
                </div>
            </div>
            </div>

            {/* Frame40 */}
            <div className="flex flex-col gap-[10px] items-end relative shrink-0 w-[287px]">
            {/* Frame39 */}
                <CodeDiffView stepId={stepId} />
            <div className="h-0 relative shrink-0 w-[287px]">
                <div className="absolute inset-[-0.3px_0] border-b-[0.6px] border-[#2D2D2D]" />
            </div>
            </div>

             {/* Frame19 */}
             <VeeAgentBlock stepId={stepId} />
        </div>
    );
}

const SidebarItem = ({ item, onJump }: { item: any, onJump?: (id: number) => void }) => {
    // 0: Collapsed
    // 1: Expanded (Show Button only)
    // 2: Active (Show Content + Button)
    const [expansionState, setExpansionState] = useState(0);

    const handleHeaderClick = () => {
        if (expansionState === 0) setExpansionState(1);
        else setExpansionState(0);
    };

    const handleJumpClick = () => {
        setExpansionState(2);
        if (onJump) onJump(item.id);
    };

    const isActive = expansionState > 0;
    const isFullContent = expansionState === 2;

    // Default icons if none
    const icons = item.icons && item.icons.length > 0 ? item.icons : [
        <Icon key="1" name="terminal" className="text-[#CCCCCC]" size={12}/>
    ];

    // For now we always try to render StepContent, relying on its internal null checks or default behavior.
    // Ideally we would check if content exists to show the "No detailed content" message, 
    // but for this task "add data sample similarly" implies we want to show it if data exists.
    // If we want to show "No detailed content" when NO data (terminal/error/diff), we would need a helper.
    // For now, let's assume if the user asks for details, they provide data.
    
    return (
        <div className={`
            relative shrink-0 w-full overflow-hidden flex flex-col items-start
            ${isActive ? 'bg-[#1a1a1a]' : 'bg-[#1e1e1e]'}
            ${isActive ? 'py-[14px]' : ''} 
        `}>
            {/* Left Border for active state */}
            {isActive && (
                <div className="absolute border-[#0e639c] border-l-[1.5px] inset-y-0 left-0 pointer-events-none" />
            )}
            
            {/* Bottom Border for all items (simulated) */}
            <div className="absolute border-[#2d2d2d] border-b-[0.5px] inset-x-0 bottom-0 pointer-events-none" />

            <div className={`flex flex-col items-start px-[8px] relative w-full ${!isActive ? 'py-[14px]' : ''}`}>
                <div onClick={handleHeaderClick} className="cursor-pointer w-full">
                    <StepHeader
                        title={item.title}
                        time={item.time}
                        duration={item.duration}
                        expanded={isActive}
                        icons={icons.map((icon: any, idx: number) => (
                             // If icons is just data, we might need to map it. 
                             <Icon key={idx} name="terminal" className="text-[#CCCCCC]" />
                        ))}
                    />
                </div>

                <div 
                    className={`sidebar-expandable w-full ${isActive ? 'active' : ''}`}
                >
                    <div className="w-[287px] flex flex-col">
                        {/* Inner content expandable */}
                        <div className={`inner-expandable ${isFullContent ? 'active' : ''}`}>
                             <StepContent stepId={item.id} />
                        </div>
                        <JumpButton onClick={handleJumpClick} />
                    </div>
                </div>
            </div>
        </div>
    );
};

// css styles for animation
const animationStyles = `
.sidebar-expandable {
  transition: max-height 0.3s ease-in-out, opacity 0.3s ease-in-out, margin-top 0.3s ease-in-out;
  overflow: hidden;
  max-height: 0;
  opacity: 0;
  margin-top: 0;
}
.sidebar-expandable.active {
  max-height: 2000px;
  opacity: 1;
  margin-top: 9px;
}

.inner-expandable {
  transition: max-height 0.3s ease-in-out, opacity 0.3s ease-in-out, margin-bottom 0.3s ease-in-out;
  overflow: hidden;
  max-height: 0;
  opacity: 0;
  margin-bottom: 0px;
}
.inner-expandable.active {
  max-height: 2000px;
  opacity: 1;
  margin-bottom: 9px; /* Restore the margin bottom for spacing from button */
}
`;

import { Input, Select, ConfigProvider, theme } from "antd";

// ... (existing code)

function SidebarHeader() {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorBgContainer: '#2d2d2d',
          colorBorder: '#3c3c3c',
          colorText: '#cccccc',
          colorTextPlaceholder: '#797979',
          borderRadius: 4,
          controlHeight: 28,
        },
        components: {
            Input: {
                activeBorderColor: '#007fd4',
                hoverBorderColor: '#007fd4',
                paddingInline: 8,
            },
            Select: {
                selectorBg: '#2d2d2d',
                optionSelectedBg: '#3c3c3c',
                colorBorder: '#3c3c3c',
                controlItemBgActive: '#3c3c3c',
            }
        }
      }}
    >
      <div style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          padding: '20px 20px 16px 20px',
          gap: '12px',
          backgroundColor: '#1e1e1e',
          flexShrink: 0,
          zIndex: 10,
          borderBottom: '1px solid #2a2a2a'
      }}>
        <h2 className="font-semibold text-[11px] text-[#BBBBBB] uppercase tracking-wide">Action Feed</h2>
        
        {/* Search Input */}
        <div className="w-full">
            <Input 
                placeholder="Search actions, files, prompts..." 
                prefix={<Icon name="search" size={14} className="text-[#C5C5C5] mr-[4px]" />}
                className="text-[12px] bg-[#2d2d2d] border-[#3c3c3c] hover:border-[#007fd4] focus:border-[#007fd4]"
                style={{ fontSize: '12px' }}
            />
        </div>

        {/* Filter Dropdown */}
        <div className="w-full">
            <Select
                defaultValue="chronological"
                style={{ width: '100%', height: '28px' }}
                suffixIcon={<Icon name="chevronDown" size={14} className="text-[#cccccc]" />}
                className="text-[12px] custom-select"
                bordered={true}
                options={[
                    { value: 'chronological', label: 'Chronological' },
                ]}
            />
        </div>
        </div>
    </ConfigProvider>
  );
}

export function RightPanel({ onJump }: { onJump?: (id: number) => void }) {
  return (
    <>
    <style>{animationStyles}</style>
    <div className="flex flex-col items-start relative w-[304px] bg-[#1e1e1e] border-l border-[#2a2a2a] h-full shrink-0 overflow-hidden">
      <SidebarHeader />
      <div className="flex-1 w-full overflow-y-auto">
        {rightData.map((item) => (
            <SidebarItem key={item.id} item={item} onJump={onJump} />
        ))}
      </div>
    </div>
    </>
  );
}