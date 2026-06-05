import * as Yup from "yup";
// const convertDate = (date) => {
//   const [day, month, year] = date.split("-");

//   return `${year}-${month}-${day}`;
// };
export const outfitSchema = Yup.object({
  outfitName: Yup.string()
    .trim()
    .min(2, "Outfit name must be at least 2 characters")
    .max(50, "Outfit name is too long")
    .required("Outfit name is required"),

  status: Yup.string().required("Status is required"),

  color: Yup.string()
    .trim()
    .min(2, "Color must be at least 2 characters")
    .required("Color is required"),

  category: Yup.string().required("Category is required"),

  rentPrice: Yup.number()
    .typeError("Rent price must be a number")
    .positive("Rent price must be greater than 0")
    .required("Rent price is required"),

  deposit: Yup.number()
    .typeError("Security deposit must be a number")
    .min(
      Yup.ref("rentPrice"),
      "Security deposit should be greater than or equal to rent price",
    )
    .required("Security deposit is required"),

  // stock: Yup.number()
  //   .typeError("Stock must be a number")
  //   .integer("Stock must be whole number")
  //   .min(1, "Minimum stock should be 1")
  //   .required("Stock is required"),

  // status: Yup.string().required("Status is required"),
});

const setTimeToDate = (date, time) => {
  if (!date || !time) return null;

  const newDate = new Date(date);
  const [hours, minutes] = time.split(":");

  newDate.setHours(Number(hours));
  newDate.setMinutes(Number(minutes));
  newDate.setSeconds(0);
  newDate.setMilliseconds(0);

  return newDate;
};

export const rentalSchema = (mode) =>
  Yup.object({
    customerId: Yup.string().required("Customer name is required"),

    mobile: Yup.string()
      .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits")
      .required("Mobile number is required"),

    givenDate: Yup.date().required("Given date is required"),

    givenTime: Yup.string().required("Given time is required"),

    returnDate: Yup.date()
      .required("Return date is required")
      .min(Yup.ref("givenDate"), "Return date cannot be before given date"),
    discountPercentage: Yup.number().typeError("Discount must be in number"),
    discountValue: Yup.number().typeError("Discount must be in number"),
    returnTime: Yup.string()
      .required("Return time is required")
      .test(
        "return-date-time-check",
        "Return date & time must be after given date & time",
        function (value) {
          const { givenDate, givenTime, returnDate } = this.parent;

          if (!givenDate || !givenTime || !returnDate || !value) return true;

          const givenDateTime = setTimeToDate(givenDate, givenTime);

          const returnDateTime = setTimeToDate(returnDate, value);

          return returnDateTime > givenDateTime;
        },
      ),

    outfitDocId: Yup.string().required("Outfit is required"),

    discountPercentage: Yup.number()
      .typeError("Discount percentage must be a number")
      .min(0, "Discount percentage cannot be negative")
      .max(100, "Discount percentage cannot be more than 100")
      .nullable(),

    discountValue: Yup.number()
      .typeError("Discount value must be a number")
      .min(0, "Discount value cannot be negative")
      .test(
        "discount-not-more-than-rent",
        "Discount value cannot be more than rent price",
        function (value) {
          const { rentPrice } = this.parent;

          if (!value || !rentPrice) return true;

          return Number(value) <= Number(rentPrice);
        },
      )
      .nullable(),

    paidAmount: Yup.number()
      .typeError("Paid amount must be a number")
      .min(0, "Paid amount cannot be negative")
      .test(
        "paid-not-more-than-total",
        "Paid amount cannot be more than payable rent + deposit",
        function (value) {
          const { rentPrice, discountValue, deposit } = this.parent;

          if (!value) return true;

          const payableRent =
            Number(rentPrice || 0) - Number(discountValue || 0);
          const totalAmount = payableRent + Number(deposit || 0);

          return Number(value) <= totalAmount;
        },
      )
      .required("Paid amount is required"),

    deliveryAmount: Yup.number()
      .typeError("Delivery amount must be a number")
      .min(0, "Delivery amount cannot be negative")
      .test(
        "delivery-amount-match",
        "Delivery amount must match remaining amount",
        function (value) {
          console.log(mode, "mode in the schemaaaaaaaaaaaaaa");

          if (mode !== "active") return true;

          const { rentPrice, deposit, discountValue, paidAmount } = this.parent;

          const totalAmount =
            Number(rentPrice || 0) +
            Number(deposit || 0) -
            Number(discountValue || 0);

          const remainingAmount = totalAmount - Number(paidAmount || 0);

          return Number(value || 0) === remainingAmount;
        },
      )
      .when([], {
        is: () => mode === "active",
        then: (schema) => schema.required("Delivery amount is required"),
        otherwise: (schema) => schema.notRequired(),
      }),

    notes: Yup.string().max(300, "Notes cannot be more than 300 characters"),
    advancePaymentMode: Yup.string().required("Payment mode is required"),
    deliveryPaymentMode: Yup.string().test(
      "payment-mode-required",
      "Payment mode is required",
      function (value) {
        if (mode !== "active") {
          return true;
        }

        return !!value;
      },
    ),
  });

export const employeeSchema = Yup.object({
  employeeName: Yup.string()
    .trim()
    .min(2, "Employee name must be at least 2 characters")
    .max(50, "Employee name is too long")
    .required("Employee name is required"),
  email: Yup.string().email().required(),
  mobile: Yup.string()
    .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits")
    .required("Mobile number is required"),

  role: Yup.string().required("Role is required"),

  salary: Yup.number()
    .typeError("Salary must be a number")
    .positive("Salary must be greater than 0")
    .required("Salary is required"),

  joiningDate: Yup.date().required("Joining date is required"),

  status: Yup.string().required("Status is required"),

  address: Yup.string()
    .trim()
    .min(5, "Address must be at least 5 characters")
    .required("Address is required"),
});

export const returnSchema = Yup.object({
  paymentMode: Yup.string().required("Refund payment mode is required"),

  damageCharge: Yup.number()
    .typeError("Damage charge must be a valid number")
    .min(0, "Damage charge cannot be negative")
    .nullable(),

  lateCharge: Yup.number()
    .typeError("Late charge must be a valid number")
    .min(0, "Late charge cannot be negative")
    .nullable(),

  otherCharge: Yup.number()
    .typeError("Other charge must be a valid number")
    .min(0, "Other charge cannot be negative")
    .nullable(),

  returnNotes: Yup.string()
    .max(300, "Return notes cannot be more than 300 characters")
    .test(
      "note-required-if-damage",
      "Please add damage details in return notes",
      function (value) {
        const { damageCharge } = this.parent;

        if (Number(damageCharge || 0) > 0 && !value) {
          return false;
        }

        return true;
      },
    ),

  deposit: Yup.number(),

  totalCharge: Yup.number().test(
    "charges-not-more-than-deposit",
    "Total charges cannot be more than deposit amount",
    function () {
      const { damageCharge, lateCharge, otherCharge, deposit } = this.parent;

      const totalCharge =
        Number(damageCharge || 0) +
        Number(lateCharge || 0) +
        Number(otherCharge || 0);

      return totalCharge <= Number(deposit || 0);
    },
  ),
});

export const customerSchema = Yup.object({
  customerName: Yup.string()
    .trim()
    .min(2, "Customer name must be at least 2 characters")
    .required("Customer name is required"),

  mobile: Yup.string()
    .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits")
    .required("Mobile number is required"),

  alternateMobile: Yup.string()
    .matches(/^[0-9]{10}$/, "Alternate mobile must be 10 digits")
    .notOneOf([Yup.ref("mobile")], "Alternate mobile must be different")
    .nullable()
    .notRequired(),

  email: Yup.string().email("Enter valid email").notRequired(),

  address: Yup.string()
    .trim()
    .min(5, "Address must be at least 5 characters")
    .required("Address is required"),

  city: Yup.string().trim().notRequired(),

  notes: Yup.string().trim().notRequired(),
});

export const LoginSchema = Yup.object({
  email: Yup.string().email("Enter valid email").required("Email is required"),
});
