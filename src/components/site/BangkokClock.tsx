import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

// Live current date/time in Bangkok. Rendered only after hydration to avoid mismatches.
export function BangkokClock({ className }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  let locale: string | undefined;
  try { locale = navigator.language; new Date().toLocaleDateString(locale); } catch { locale = "en-GB"; }
  const date = now?.toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Bangkok" });
  const time = now?.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Asia/Bangkok" });
  return (
    <span className={className} aria-label="Current time in Bangkok">
      <Clock className="mr-1.5 inline h-3.5 w-3.5 align-[-2px] text-copper" aria-hidden />
      <span className="sr-only">Current time in Bangkok: </span>
      {now ? <time dateTime={now.toISOString()}>{date} · <span className="tabular-nums">{time}</span></time> : <span className="opacity-0">--</span>}
      <span className="ml-1.5 opacity-70">ICT (UTC+7)</span>
    </span>
  );
}
