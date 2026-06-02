export const generateOutfitCodeHelper = (category, outfits) => {
  const prefixMap = {
    choli: "CH",
    lehenga: "LH",
    gown: "GW",
    saree: "SR",
  };
  const prefix = prefixMap[category];
  const filteredOutfit = outfits.filter((item) => item.category === category);
  const getNumber = filteredOutfit.map((item) => {
    return Number(item.outfitCode.split("-")[1]);
  });
  const nextNumber = getNumber.length > 0 ? Math.max(...getNumber) + 1 : 1;
  return `${prefix}-${String(nextNumber).padStart(3, "0")}`
};


