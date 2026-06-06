import { useState, useEffect } from 'react';

interface Props {
  lastUpdated: number | null;
}

export default function RefreshIndicator({ lastUpdated }: Props) {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const elapsed = lastUpdated ? Math.floor((now - lastUpdated) / 1000) : 0;
  const remaining = Math.max(0, 15 - elapsed);

  return (
    <div className="refresh-indicator">
      {lastUpdated ? (
        <>
          <span className="refresh-timer">
            Refreshing in <strong>{remaining}s</strong>
          </span>
          <span className="refresh-time">
            Last update: {new Date(lastUpdated).toLocaleTimeString()}
          </span>
        </>
      ) : (
        <span className="refresh-timer">Fetching data...</span>
      )}
    </div>
  );
}
