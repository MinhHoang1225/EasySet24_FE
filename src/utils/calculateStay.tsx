export function calculateStay(checkIn: Date, checkOut: Date): number {
  const diffInMs = checkOut.getTime() - checkIn.getTime();
  const diffInDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));
  return diffInDays > 0 ? diffInDays : 0;
}
