import { useState } from "react";
import Quote from "./Quote";
import Timer from "./Timer";
import Tasklist from "./Tasklist";

export default function Main() {
  const [start, setStart] = useState(false);
  const [taskVisibilility, setTaskVisibilility] = useState(false);
  return (
    <div className="w-full flex flex-col items-center pt-20">
      <Timer start={start} />
      <Quote />
      <div className="flex gap-5 text-xl mt-5">
        <button
          disabled={start}
          onClick={() => setStart(true)}
          className="cursor-pointer bg-blue-700 px-4 py-2 
          rounded-xl items-center hover:scale-110 transition-all
          duration-200 disabled:bg-gray-500"
        >
          ▶︎ Start
        </button>
        <button
          disabled={!start}
          onClick={() => setStart(false)}
          className="cursor-pointer bg-red-700 px-4 py-2 
          rounded-xl items-center hover:scale-110 transition-all
          duration-200 disabled:bg-gray-500"
        >
          ▐▐ Pause
        </button>
        <button
          onClick={() => setTaskVisibilility(!taskVisibilility)}
          className="cursor-pointer bg-amber-950 px-4 py-2 
          rounded-xl items-center hover:scale-110 transition-all
          duration-200"
        >
          📋 Tasks
        </button>
      </div>
      {taskVisibilility && <Tasklist />}
    </div>
  );
}
