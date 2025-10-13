export function getDateFromToday(daysFromToday: number): string {
  if (daysFromToday > 6){
    daysFromToday = 6;
  }
  const today = new Date();
  const result = new Date(today);
  result.setDate(today.getDate() + daysFromToday);

  const year = result.getFullYear();
  const month = String(result.getMonth() + 1).padStart(2, '0'); // months are 0-based
  const day = String(result.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}


