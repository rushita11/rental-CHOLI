export const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case "available":
      return "bg-green-100 text-green-700";

    case "rented":
      return "bg-red-100 text-red-700";

    case "maintenance":
      return "bg-yellow-100 text-yellow-700";

    default:
      return "bg-slate-100 text-slate-700";
  }
};

export const getEmployeeStatusColor = (status = "active") => {
  const employeeStatus =
    status === "active"
      ? "bg-green-100 text-green-700"
      : status === "inactive"
        ? "bg-red-100 text-red-700"
        : "bg-yellow-100 text-yellow-700";

  return employeeStatus;
};


