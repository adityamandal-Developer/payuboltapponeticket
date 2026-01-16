// export const formatDateWithTime = (str: string | Date) => {
//     const monthArr = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
//     const date = new Date(str);
//     const day = date.getDate() < 10 ? `0${date.getDate()}` : date.getDate();
//     const month = date.getMonth();
//     const year = date.getFullYear();
//     let hours = date.getHours() === 0 ? 12 : date.getHours() >= 13 ? date.getHours() - 12 < 10 ? `0${date.getHours() - 12}` : date.getHours() - 12 : date.getHours() < 10 ? `0${date.getHours()}` : date.getHours();
//     const minutes = date.getMinutes() < 10 ? `0${date.getMinutes()}` : date.getMinutes();
//     let amPm = date.getHours() >= 12 ? "pm" : "am"
//     return `${day} ${monthArr[month]} ${year}, ${hours}:${minutes} ${amPm}`
// }

export const formatDateWithTime = (str: string | Date) => {
  if (!str) return "-";

  const date = new Date(str);
  if (isNaN(date.getTime())) return "-"; // invalid date safeguard

  const monthArr = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  const day = date.getDate().toString().padStart(2, "0");
  const month = monthArr[date.getMonth()];
  const year = date.getFullYear();

  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const amPm = hours >= 12 ? "pm" : "am";

  hours = hours % 12 || 12; // convert 0 -> 12 and 13–23 -> 1–11
  const formattedHours = hours.toString().padStart(2, "0");

  return `${day} ${month} ${year}, ${formattedHours}:${minutes} ${amPm}`;
};


export const formatDateOnly = (str: string | Date) => {
    const monthArr = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const date = new Date(str);
    const day = date.getDate() < 10 ? `0${date.getDate()}` : date.getDate();
    const month = date.getMonth();
    const year = date.getFullYear();
    return `${day} ${monthArr[month]} ${year}`;
}