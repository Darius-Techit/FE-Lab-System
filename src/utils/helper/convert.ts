export const ConvertDate = (date: string) => {
  if (date !== "" && date !== null && date !== "null" && date !== undefined) {
    // console.log(date);
    const transferDate = date.split("T")[0];
    return transferDate;
  } else {
    return date;
  }
};


export const ConvertAllDate = (date: string) => {
  if (date !== "" && date !== null && date !== "null" && date !== undefined) {
    // console.log(date);
    const transferDate = date.split("T")[0];
    const transferHours = date.split("T")[1].split(".")[0];
    return transferDate + " " + transferHours;
  } else {
    return date;
  }
};
