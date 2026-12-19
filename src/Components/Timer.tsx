interface TimerProps {
  start: boolean;
}

export default function Timer({ start }: TimerProps) {
  return (
    <div
      className="border-2 w-60 h-60 rounded-full flex justify-center
      items-center"
    >
      <div className="text-6xl font-mono">25:00</div>
    </div>
  );
}
