import { useEffect, useState, type ChangeEvent } from "react";

type Debounce = [
  {
    state: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  },
  string,
];

export default function useDebounce(duration: number = 1000): Debounce {
  const [state, setState] = useState<string>("");
  const [debounced, setDebounced] = useState<string>("");

  useEffect(() => {
    const t = setTimeout(() => setDebounced(state), duration);
    return () => clearTimeout(t);
  }, [state, duration]);

  const onChange = (e: ChangeEvent<HTMLInputElement>) =>
    setState(e.target.value);

  return [{ state, onChange }, debounced];
}
