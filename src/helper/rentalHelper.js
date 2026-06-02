export const generateCustomerId = (customers = []) => {
  const numbers = customers.map((c) =>
    Number(c.customerId.split("-")[1]),
  );
  console.log(numbers, "numbers");
  const nextNumber = numbers.length > 0 ? Math.max(...numbers)  + 1 : 1;
  return `Cus-${String(nextNumber).padStart(3, "0")}`;
};
