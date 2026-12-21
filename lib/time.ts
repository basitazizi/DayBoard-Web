/** "9 AM", "11:30 AM". Matches how the DayBoard app writes times. */
export function formatTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const ap = h >= 12 ? "PM" : "AM";
  const h12 = ((h + 11) % 12) + 1;
  return `${h12}${m ? ":" + String(m).padStart(2, "0") : ""} ${ap}`;
}

/** "25 min", "1h 5m", "2h". The same wording as the app's countdown. */
export function formatCountdown(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const r = minutes % 60;
  return r ? `${h}h ${r}m` : `${h}h`;
}
