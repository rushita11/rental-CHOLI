import { useEffect, useState } from "react";

export const useTableControls = ({ data = [], searchKey = [] , limit=10}) => {  
  const [search, setSearch] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  // const limit = 3;
  const startIndex = (currentPage - 1) * limit;
  const lastIndex = startIndex + limit;

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchValue(search.toLocaleLowerCase());
    }, 1000);
    return () => clearTimeout(timer);
  }, [search]);

  const handleCategoryFilter = (e) => {
    setSelectedCategory(e.target.value);
  };

  const filteredOutFit = data.filter((item) => {
    const searchData = searchValue
      ? searchKey.some((key) =>
          item?.[key]?.toString().toLowerCase().includes(searchValue),
        )
      : true;
    const categoryData = selectedCategory
      ? item?.category.toLocaleLowerCase() === selectedCategory
      : true;
    return searchData && categoryData;
  });

  const total = filteredOutFit.length;
  const paginatedData = filteredOutFit.slice(startIndex, lastIndex);

  const handlePrivious = () => {
    setCurrentPage((prev) => prev - 1);
  };

  const handleNext = () => {
    setCurrentPage((prev) => prev + 1);
  };

  const totalPages = Math.ceil(total / limit);
  const pages = [...Array(totalPages)].map((_, i) => i + 1);

  return {
    handleSearch,
    currentPage,
    setCurrentPage,
    handleNext,
    handlePrivious,
    pages,
    paginatedData,
    handleCategoryFilter,
    selectedCategory,
    search,
    total,
    lastIndex,
    startIndex,
  };
};
