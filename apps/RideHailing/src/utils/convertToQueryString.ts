export function convertToQueryString(data: any) {
    let queryStr = "";
    for (let key in data) {
        if (data.hasOwnProperty(key) && data[key] !== "" && data[key] !== null) {
            if (queryStr !== "") {
                queryStr += "&";
            }
            queryStr += `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`;
        }
    }
    return queryStr;
}