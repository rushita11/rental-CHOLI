import { SORT_TYPES } from "@/component";
import { useEffect, useState } from "react";

export const useTableControls = ({ data = [], searchKey = [], limit = 10 }) => {
  const [search, setSearch] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const startIndex = (currentPage - 1) * limit;
  const lastIndex = startIndex + limit;
  const [sortBy, setSortBy] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const handleSortBy = (e) => {
    setSortBy(e.target.value);
  };

  const handleStatusFilter = (e) => {
    setSelectedStatus(e.target.value);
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

  const getFilteredAndSortedData = (
    data = [],
    searchValue = "",
    searchKey = [],
    selectedCategory = "",
  ) => {
    
    const filteredData = data.filter((item) => {
      const searchData = searchValue
        ? searchKey.some((key) =>
            item?.[key]?.toString().toLowerCase().includes(searchValue),
          )
        : true;
      const categoryData = selectedCategory
        ? item?.category.toLocaleLowerCase() === selectedCategory
        : true;
      const statusData = selectedStatus
        ? item?.status.toLocaleLowerCase() === selectedStatus
        : true;

      return searchData && categoryData && statusData;
    });
    const sortedData = [...filteredData].sort((a, b) => {
      switch (sortBy) {
        case SORT_TYPES.RENT_LOW_HIGH:
          return Number(a.rentPrice) - Number(b.rentPrice);
        case SORT_TYPES.RENT_HIGH_LOW:
          return Number(b.rentPrice) - Number(a.rentPrice);
        case SORT_TYPES.NEWEST:
          return new Date(b.createdAt) - new Date(a.createdAt);
        case SORT_TYPES.OLDEST:
          return new Date(a.createdAt) - new Date(b.createdAt);
        case SORT_TYPES.RETURN_NEAR:
          return new Date(a.returnDate) - new Date(b.returnDate);
        case SORT_TYPES.NEWEST_COMPLETED:
          return new Date(b.returnedAt) - new Date(a.returnedAt);
        case SORT_TYPES.OLDEST_COMPLETED:
          return new Date(a.returnedAt) - new Date(b.returnedAt);
        case SORT_TYPES.NAME_ASC:
          return a.employeeName.localeCompare(b.employeeName);

        case SORT_TYPES.NAME_DESC:
          return b.employeeName.localeCompare(a.employeeName);

        case SORT_TYPES.SALARY_LOW_HIGH:
          return Number(a.salary) - Number(b.salary);

        case SORT_TYPES.SALARY_HIGH_LOW:
          return Number(b.salary) - Number(a.salary);

        case SORT_TYPES.JOINING_NEWEST:
          return new Date(b.joiningDate) - new Date(a.joiningDate);

        case SORT_TYPES.JOINING_OLDEST:
          return new Date(a.joiningDate) - new Date(b.joiningDate);
        default:
          return 0;
      }
    });
    return sortedData;
  };
  const filteredOutFit = getFilteredAndSortedData(
    data,
    searchValue,
    searchKey,
    selectedCategory,
  );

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
    sortBy,
    handleSortBy,
    handleStatusFilter,
    selectedStatus,
  };
};
