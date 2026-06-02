import { db } from "@/firebase/firebaseConfig";
import { collection, doc, getDocs, updateDoc } from "firebase/firestore";
import { addDoc } from "firebase/firestore";
export const addEmployee = async (payload) => {
  await addDoc(collection(db, "employees"), payload);
};

export const getEmployee = async () => {
  const data = await getDocs(collection(db, "employees"));
  const employeeData = data.docs.map((doc) => {
    return {
      id: doc?.id,
      ...doc.data(),
    };
  });
  return employeeData;
};

export const updateEmployee = async (id, payload) => {
  if (!id) {
    throw new Error("Id is required");
  }
  const employeeRef = doc(db, "employees", id);
  await updateDoc(employeeRef, payload);
};

export const deleteEmployee = async (item) => {
  if (!item) {
    throw new Error("Employee data is required");
  }
  const employeeRef = doc(db, "employees", item?.id);
  await updateDoc(employeeRef, item);
};
