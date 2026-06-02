import { db } from "@/firebase/firebaseConfig";
import {
  collection,
  doc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";

export const getReturnedOutfit = async () => {
  const returnRef = collection(db, "rentals");
  const q = query(
    returnRef,
    where("deliveryStatus", "==", "delivered"),
    where("returnStatus", "==", "not-returned"),
  );
  const querySnapshot = await getDocs(q);
  const fetchReturnRental = querySnapshot.docs.map((doc) => ({
    id: doc?.id,
    ...doc.data(),
  }));

  return fetchReturnRental;
};

export const updateReturn = async (id, payload) => {
  if (!id) {
    throw new Error("Rental ID is required");
  }
  const deliveryRef = doc(db, "rentals", id);
  await updateDoc(deliveryRef, payload);
};
