import s from "./Counter.module.scss";

import { useState } from "react";

interface CounterProps {
  classNames?: string;
}

export const Counter = ({ classNames }: CounterProps) => {
  const [count, sertCount] = useState<number>(0);
  return (
    // <div className={[s.counter, classNames].filter(Boolean).join(' ')}>

    <div>
      <h1 className={s.title}>{count}</h1>
      <button onClick={() => sertCount(count + 1)}>+</button>
    </div>
  );
};
