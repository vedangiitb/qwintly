"use client";
import NavItems from "./NavItems";
import RecentChats from "./RecentChats";
import SidebarToggle from "./SidebarToggle";
import RateLimits from "./RateLimits";

export default function SideBar({
  sidebarExpanded,
  setSidebarExpanded,
}: Readonly<{
  sidebarExpanded: boolean;
  setSidebarExpanded: React.Dispatch<React.SetStateAction<boolean>>;
}>) {
  return (
    <div className="h-full flex flex-col min-h-0">
      <aside
        className={`will-change-transform fixed md:static bg-white/20 dark:bg-stone-900/20 backdrop-blur-xl left-0 top-0 md:top-auto transform transition-all duration-300 ease-in-out z-30 border-r border-stone-200/30 dark:border-stone-800/30 flex flex-col justify-between h-full min-h-0 p-3
         ${sidebarExpanded ? "translate-x-0 w-full md:w-56" : "-translate-x-full md:translate-x-0 md:w-16"}
      `}
      >
        <div className="flex flex-col gap-2 min-h-0 flex-1">
          <div>
            <SidebarToggle
              isExpanded={sidebarExpanded}
              onToggle={() => setSidebarExpanded(!sidebarExpanded)}
            />
          </div>

          <div>
            <NavItems isExpanded={sidebarExpanded} />
          </div>
          <RecentChats
            isExpanded={sidebarExpanded}
            setSidebarExpanded={setSidebarExpanded}
          />
        </div>

        <RateLimits isExpanded={sidebarExpanded} />
      </aside>

      {!sidebarExpanded && (
        <div className="fixed top-[7px] left-3 md:hidden z-30">
          <SidebarToggle
            isExpanded={sidebarExpanded}
            onToggle={() => setSidebarExpanded(!sidebarExpanded)}
          />
        </div>
      )}
    </div>
  );
}
