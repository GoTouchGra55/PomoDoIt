import Quote from "./Quote";
import Timer from "./Timer";

export default function Main() {
  return (
    <div className="w-full flex flex-col items-center pt-20">
      <Timer />
      <Quote />
    </div>
  );
}
