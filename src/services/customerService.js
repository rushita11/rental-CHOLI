import { db } from "@/firebase/firebaseConfig";
import {
  addDoc,
  collection,
  doc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";

export const addCustomer = async (values) => {
  await addDoc(collection(db, "customers"), values);
};

export const getCustomers = async () => {
  const customerRef = collection(db, "customers");
  const q = query(customerRef, where("isDeleted", "==", false));
  const querySnapshot = await getDocs(q);
  const customers = querySnapshot.docs.map((doc) => {
    return {
      id: doc?.id,
      ...doc.data(),
    };
  });

  return customers;
};

export const updateCustomer = async (id, payload) => {
  if (!id) {
    throw new Error("Customer ID is required");
  }
  const customerRef = doc(db, "customers", id);
  await updateDoc(customerRef, payload);
};

export const deleteCustomers = async (customer) => {
  if (!customer?.id) {
    throw new Error("Customer ID is required");
  }
  const deleteDoc = doc(db, "customers", customer?.id);
  console.log(deleteDoc, "deleteDoc");

  await updateDoc(deleteDoc, { isDeleted: true });
};
