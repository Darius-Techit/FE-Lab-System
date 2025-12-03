export const sort = (items: any) => {
  items.sort((a: any, b: any) => {
    // Extract the numeric part and any suffix
    const numA = a.match(/(\d+)([A-Z]*)/);
    const numB = b.match(/(\d+)([A-Z]*)/);

    const numCompare = parseInt(numA[1]) - parseInt(numB[1]);
    if (numCompare !== 0) return numCompare;

    // If numbers are equal, compare the suffix (if any)
    return (numA[2] || "").localeCompare(numB[2] || "");
  });
};
