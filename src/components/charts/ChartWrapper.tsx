import { useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
  minWidth?: number;
  height?: number;
};

const ChartWrapper = ({ children, minWidth = 600, height = 256 }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className="overflow-x-auto w-full">
      <div
        ref={ref}
        style={{
          minWidth: `${minWidth}px`,
          height: `${height}px`,
          visibility: ready ? "visible" : "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default ChartWrapper;