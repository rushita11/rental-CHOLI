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

export const addRental = async (values) => {
  try {
    const rentalQuery = query(
      collection(db, "rentals"),
      where("outfitDocId", "==", values.outfitDocId),
    );

    const rentalSnapshot = await getDocs(rentalQuery);
    const isAlreadyBooked = rentalSnapshot.docs.some((doc) => {
      const rental = doc.data();

      const existingGivenDate = new Date(rental.givenDate);
      const existingReturnDate = new Date(rental.returnDate);

      const newGivenDate = new Date(values.givenDate);
      const newReturnDate = new Date(values.returnDate);

      return (
        existingGivenDate <= newReturnDate && existingReturnDate >= newGivenDate
      );
    });

    if (isAlreadyBooked) {
      throw new Error("This outfit is already booked for selected date");
    }

    console.log(values, "valuesssssssssssssssssssssssssssss");
    

    await addDoc(collection(db, "rentals"), values);
  } catch (error) {
    console.log(error, "errrrrrr");
    
    throw error;
  }
};

export const getRental = async () => {
  const rentalRef = collection(db, "rentals");
  const q = query(
    rentalRef,
    where("isDeleted", "==", false),
    where("rentalStatus", "in", ["booked", "active"]),
  );
  const querySnapshot = await getDocs(q);

  const rentals = querySnapshot.docs.map((doc) => {
    return {
      id: doc?.id,
      ...doc.data(),
    };
  });

  console.log(rentals, "rentalsrentalsrentalsrentalsrentalsrentalsrentalsrentalsrentalsrentalsrentalsrentals");
  
  return rentals;
};

export const deleteRental = async (item) => {
  const rentalRef = doc(db, "rentals", item?.id);
  await updateDoc(rentalRef, { isDeleted: true });
};

export const updateRental = async (payload) => {
  const rentalRef = doc(db, "rentals", payload?.id);
  try {
    await updateDoc(rentalRef, payload);
  } catch (error) {
    console.log(error, "eeeeee");
  }
};
