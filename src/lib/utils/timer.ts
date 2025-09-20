export function formatTime(seconds: number): string {
  const minutes = Math.floor(Math.abs(seconds) / 60);
  const remainingSeconds = Math.floor(Math.abs(seconds) % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}