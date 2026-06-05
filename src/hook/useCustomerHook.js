import { generateCustomerId } from "@/helper/rentalHelper";
import {
  addCustomer,
  deleteCustomers,
  getCustomers,
  updateCustomer,
} from "@/services";
import { customerSchema } from "@/validations";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export const useCustomerHook = () => {
  const [customers, setCustomers] = useState([]);
  const [customerPopup, setCustomerPopup] = useState(false);
  const [customerEdit, setCustomerEdit] = useState(false);
  const [editCustomerData, setEditCustomerData] = useState({});
  const [editId, setEditId] = useState(null);

  const fetchCustomers = async () => {
    try {
      const data = await getCustomers();
      setCustomers(data || []);
    } catch (error) {
      console.error("Fetch Customer Error:", error);
      toast.error(error?.message || "Failed to fetch customer data");
    }
  };
  useEffect(() => {
    fetchCustomers();
  }, []);
  const customerFormik = useFormik({
    initialValues: {
      customerName: "",
      mobile: "",
      alternateMobile: "",
      email: "",
      address: "",
      city: "",
      notes: "",
    },
    validationSchema: customerSchema,
    onSubmit: async (values, { resetForm }) => {
      const customerExist = customers.some(
        (c) =>
          customers?.customerId !== values.customerId &&
          Number(c.mobile) === Number(values.mobile),
      );
      if (customerExist) {
        toast.error("Customer already registered with this mobile number");
        return;
      }
      try {
        const customerId = generateCustomerId(customers);
        const payload = {
          ...values,
          customerId: customerEdit ? editCustomerData?.customerId : customerId,
          isDeleted: false,
        };
        if (editId) {
          await updateCustomer(editCustomerData?.id, values);
          toast.success("Customer updated successfully");
        } else {
          await addCustomer(payload);
          toast.success("Customer added successfully");
        }
        setEditId(null);
        setCustomerPopup(false);
        resetForm();
        setEditCustomerData({});
        fetchCustomers();
      } catch (error) {
        console.error("Customer Submit Error:", error);
        toast.error(error?.message || "Failed to save customer data");
      }
    },
  });

  const { setValues } = customerFormik;

  const handleCustomerEdit = (customer) => {
    setCustomerEdit(true);
    setCustomerPopup(true);
    setEditCustomerData(customer);
    setEditId(customer?.id)
    setValues({
      customerName: customer?.customerName,
      mobile: customer?.mobile,
      alternameMobile: customer?.alternameMobile,
      city: customer?.city,
      email: customer?.email,
      notes: customer?.notes,
      address: customer?.address,
    });
  };

  const handleCustomerDelete = async (customer) => {
    try {
      await deleteCustomers(customer);
      toast.success("Customer deleted successfully");
      await fetchCustomers();
    } catch (error) {
      console.error("Delete Customer Error:", error);

      toast.error(error?.message || "Failed to delete customer");
    }
  };
  return {
    customerFormik,
    customerPopup,
    customers,
    setCustomerPopup,
    handleCustomerEdit,
    handleCustomerDelete,
    editId,
  };
};
