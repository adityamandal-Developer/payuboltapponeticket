export const formatDateWithTime = (str: string | Date) => {
    const monthArr = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    const date = new Date(str);
    const day = date.getDate() < 10 ? `0${date.getDate()}` : date.getDate();
    const month = date.getMonth();
    const year = date.getFullYear();
    let hours = date.getHours() === 0 ? 12 : date.getHours() >= 13 ? date.getHours() - 12 < 10 ? `0${date.getHours() - 12}` : date.getHours() - 12 : date.getHours() < 10 ? `0${date.getHours()}` : date.getHours();
    const minutes = date.getMinutes() < 10 ? `0${date.getMinutes()}` : date.getMinutes();
    let amPm = date.getHours() >= 12 ? "pm" : "am"
    return `${day} ${monthArr[month]} ${year}, ${hours}:${minutes} ${amPm}`
}

export const formatDateOnly = (str: string | Date) => {
    const monthArr = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const date = new Date(str);
    const day = date.getDate() < 10 ? `0${date.getDate()}` : date.getDate();
    const month = date.getMonth();
    const year = date.getFullYear();
    return `${day} ${monthArr[month]} ${year}`;
}