    export function formatDateToMySQL(date) {
        return date.toISOString().slice(0, 19).replace('T', ' ');
    }
    function formatDateForSQL(isoDate) {
  if (!isoDate) return null;
  return isoDate.split('T')[0];
}