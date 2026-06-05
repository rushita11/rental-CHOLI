export const PAYMENT_MODES = [
  {
    label: "Cash",
    value: "cash",
  },
  {
    label: "UPI",
    value: "upi",
  },
  {
    label: "Card",
    value: "card",
  },
  {
    label: "Bank Transfer",
    value: "bank-transfer",
  },
  {
    label: "Cheque",
    value: "cheque",
  },
];

export const SORT_TYPES = {
  NEWEST: "newest",
  OLDEST: "oldest",
  RENT_LOW_HIGH: "rent-low-high",
  RENT_HIGH_LOW: "rent-high-low",
  RETURN_NEAR: "return-near",
  NEWEST_COMPLETED: "newest-completed",
  OLDEST_COMPLETED: "oldest-completed",
  NAME_ASC: "name-asc",
  NAME_DESC: "name-desc",
  SALARY_LOW_HIGH: "salary-asc",
  SALARY_HIGH_LOW: "salary-desc",
  JOINING_NEWEST: "date-desc",
  JOINING_OLDEST: "date-asc",
};

export const SORT_OPTIONS = [
  { label: "Newest First", value: SORT_TYPES.NEWEST },
  { label: "Oldest First", value: SORT_TYPES.OLDEST },
  { label: "Rent Low to High", value: SORT_TYPES.RENT_LOW_HIGH },
  { label: "Rent High to Low", value: SORT_TYPES.RENT_HIGH_LOW },
  { label: "Return Date Near First", value: SORT_TYPES.RETURN_NEAR },
];

export const HISTORY_SORT_OPTIONS = [
  {
    label: "Newest Completed",
    value: SORT_TYPES.NEWEST_COMPLETED,
  },
  {
    label: "Oldest Completed",
    value: SORT_TYPES.OLDEST_COMPLETED,
  },
  {
    label: "Rent High to Low",
    value: SORT_TYPES.RENT_HIGH_LOW,
  },
  {
    label: "Rent Low to High",
    value: SORT_TYPES.RENT_LOW_HIGH,
  },
];

export const EMPLOYEE_SORT_OPTIONS = [
  { label: "Name A-Z", value: "name-asc" },
  { label: "Name Z-A", value: "name-desc" },
  { label: "Salary Low-High", value: "salary-asc" },
  { label: "Salary High-Low", value: "salary-desc" },
  { label: "Joining Date Newest", value: "date-desc" },
  { label: "Joining Date Oldest", value: "date-asc" },
];

export const CATEGORY_OPTIONS = [
  {
    label: "Choli",
    value: "choli",
  },
  {
    label: "Lehenga",
    value: "lehenga",
  },
  {
    label: "Gown",
    value: "gown",
  },
  {
    label: "Saree",
    value: "saree",
  },
];

export const CUSTOMER_STATUS_OPTIONS = [
  { label: "All Status", value: "" },
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
];

export const ROLE_OPTIONS = [
  // { label: "All Roles", value: "" },
  { label: "Manager", value: "manager" },
  // { label: "Tailor", value: "tailor" },
  // { label: "Sales Staff", value: "sales-staff" },
  { label: "Employee", value: "employee" },
  // { label: "Delivery Staff", value: "delivery-staff" },
  // { label: "Cleaning Staff", value: "cleaning-staff" },
];

export const STATUS_OPTIONS = [
  // { label: "All Status", value: "" },
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
  { label: "On Leave", value: "on-leave" },
];

export const OUTFIT_STATUS = {
  ACTIVE: "active",
  MAINTENANCE: "maintenance",
  INACTIVE: "inactive",
};

export const OUTFIT_STATUS_OPTIONS = [
  {
    label: "Active",
    value: OUTFIT_STATUS.ACTIVE,
  },
  {
    label: "Maintenance",
    value: OUTFIT_STATUS.MAINTENANCE,
  },
  {
    label: "Inactive",
    value: OUTFIT_STATUS.INACTIVE,
  },
];
export const ACTION_BUTTON_VARIANTS = {
  view: "text-[#8b0029] bg-[#fff0f5] border-[#f3c4d4] hover:bg-[#fde4ec]",

  edit: "text-emerald-700 bg-emerald-50 border-emerald-200 hover:bg-emerald-100",

  delete: "text-red-700 bg-red-50 border-red-200 hover:bg-red-100",

  restore: "text-amber-700 bg-amber-50 border-amber-200 hover:bg-amber-100",

  print: "text-violet-700 bg-violet-50 border-violet-200 hover:bg-violet-100",

  download: "text-sky-700 bg-sky-50 border-sky-200 hover:bg-sky-100",
};
