import { useEffect, useState } from "react";

function Typewriter({ text }) {
  const [display, setDisplay] = useState("");

  useEffect(() => {
    if (!text) return;

    setDisplay("");
    let i = 0;

    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplay((prev) => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <p className="text-lg leading-relaxed">
      {display}
    </p>
  );
}

export default Typewriter;