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
  return `${prefix}-${String(nextNumber).padStart(3, "0")}`;
};

export const getOutfitStatusColor = (status) => {
  switch (status) {
    case "active":
      return { class: "bg-green-100 text-green-700", label: "Active" };

    case "maintenance":
      return { class: "bg-yellow-100 text-yellow-700", label: "Maintenance" };

    case "inactive":
      return { class: "bg-red-100 text-red-700", label: "InActive" };

    default:
      return { class: "bg-green-100 text-green-700", label: "Active" };
  }
};
