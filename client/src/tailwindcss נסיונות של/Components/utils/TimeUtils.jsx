export const formatDuration = (seconds) => {
  if (isNaN(seconds) || seconds < 0) {
    return "לא זמין";
  }

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  const parts = [];
  if (hours > 0) parts.push(`${hours} ${hours === 1 ? 'שעה' : 'שעות'}`);
  if (minutes > 0) parts.push(`${minutes} ${minutes === 1 ? 'דקה' : 'דקות'}`);
  if (secs > 0) parts.push(`${secs} ${secs === 1 ? 'שנייה' : 'שניות'}`);
  
  if (parts.length === 0) return "0 שניות";

  return parts.join(', ');
};