import React, { useState } from "react";

interface TabEntry {
  tab: string;
  tabContent: () => React.ReactNode;
}

interface TabProps {
  tabs: TabEntry[];
}

export default function Tab({ tabs }: TabProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <div className="tabs tabs-border">
        {tabs.map((tab, index) => (
          <button
            key={tab.tab}
            className={`tab ${index === activeIndex ? "tab-active" : ""}`}
            onClick={() => setActiveIndex(index)}
          >
            {tab.tab}
          </button>
        ))}
      </div>
      <div className="bg-base-100 rounded p-4 mt-4">
        {tabs[activeIndex].tabContent()}
      </div>
    </div>
  );
}
