'use client';

import { useEffect, useState } from 'react';

/**
 * The current year. The page is built ahead of time, so the server passes the year it was
 * built in, and the visitor's browser then switches to the current year. The footer moves
 * to the new year every January without a new build.
 */
export default function CurrentYear({ builtIn }: { builtIn: number }) {
  const [year, setYear] = useState(builtIn);
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return <>{year}</>;
}
