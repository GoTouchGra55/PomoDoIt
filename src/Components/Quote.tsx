import { useEffect, useState } from "react";

export default function Quote() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://motivational-spark-api.vercel.app/api/quotes/random")
      .then((res) => {
        if (!res.ok) throw new Error(`Error ${res.status}`);
        return res.json();
      })
      .then(setData)
      .catch(setError);
  }, []);

  if (error) return <p>{error}</p>;
  if (!data) return <p>Loading...</p>;

  return (
    <div className="font-mono pt-8 text-sm flex flex-col text-gray-50">
      <h1>"{data.quote}"</h1>
      <p className="self-end pt-2 text-xl">— {data.author}</p>
    </div>
  );
}
