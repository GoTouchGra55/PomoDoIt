const tabs = ["Focus", "Short Break", "Long Break"];

export default function Nav() {
  return (
    <div
      className="
      grid grid-cols-4 gap-15 center place-items-center
      font-mono text-3xl pt-5"
    >
      <a href="/">PomoDoIt</a>
      <div className="flex gap-10 text-lg mt-10 col-span-2 whitespace-nowrap">
        {tabs.map((tab) => (
          <a
            key={tab}
            href={tab.slice(0, 3)}
            className="cursor-pointer hover:scale-110 relative pb-1 after:absolute
            after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-white/90
            after:transition-all after:duration-300 hover:after:w-full
            transition-all duration-200 ease-in-out"
          >
            {tab}
          </a>
        ))}
      </div>
      <div />
    </div>
  );
}
