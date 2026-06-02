import { db } from "@/firebase/firebaseConfig";
import { collection, getDocs, query, where } from "firebase/firestore";

export const getRentalHistory = async () => {
  const rentalHistoryRef = collection(db, "rentals");
  const q = query(
    rentalHistoryRef,
    where("isDeleted", "==", false),
    where("rentalStatus", "==", "completed"),
  );
  try {
    const querySnapshot = await getDocs(q);

    const historyData = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return historyData;
  } catch (error) {
    throw new Error(error);
  }
};
