import { useState, useEffect } from 'react';

interface Props {
  lastUpdated: number | null;
}

export default function FloatingTimer({ lastUpdated }: Props) {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const elapsed = lastUpdated ? Math.floor((now - lastUpdated) / 1000) : 0;
  const remaining = Math.max(0, 15 - elapsed);

  return (
    <div className="floating-timer">
      {lastUpdated ? (
        <span>Refreshing in <strong>{remaining}s</strong></span>
      ) : (
        <span>Fetching data...</span>
      )}
    </div>
  );
}
