import { db } from "@/firebase/firebaseConfig";
import {
  collection,
  doc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";

export const getDeliveryRental = async () => {
  const orderRef = collection(db, "rentals");
  const q = query(orderRef, where("deliveryStatus", "==", "pending"));
  const querySnapshot = await getDocs(q);

  const fetchDeliveryRental = querySnapshot.docs.map((doc) => {
    return {
      id: doc?.id,
      ...doc.data(),
    };
  });

  return fetchDeliveryRental;
};

export const updateDelivery = async (id, payload) => {
  if (!id) {
    throw new Error("Rental ID is required");
  }
  const deliveryRef = doc(db, "rentals", id);
  await updateDoc(deliveryRef, payload);
};
