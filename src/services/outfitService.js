import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore";

import { db } from "@/firebase/firebaseConfig";

export const addOutfit = async (values) => {
  await addDoc(collection(db, "outfits"), values);
};

export const getOutfits = async () => {
  const querySnapshot = await getDocs(collection(db, "outfits"));
  const outfits = querySnapshot.docs.map((doc) => {
    return {
      id: doc.id,
      ...doc.data(),
    };
  });

  return outfits;
};

export const updateOutfit = async (id, values) => {
  if (!id) {
    throw new Error("Outfit ID is required");
  }

  const outfitRef = doc(db, "outfits", id);

  await updateDoc(outfitRef, values);
};

export const deleteOutfit = async (id) => {
  if (!id) {
    throw new Error("Outfit ID is required");
  }

  const outfitRef = doc(db, "outfits", id);

  await deleteDoc(outfitRef);
};

// export const uploadImage = async(file, folderName="outfits") =>{
//   try{
//     console.log(file, "file");

//    const imagePath = `${folderName}/${Date.now()}-${file}`;
//    console.log(imagePath, "imagePath");

//    const imageRef = ref(storage, imagePath);
//    console.log(imageRef, "imageRef");

//   const uploadResult = await uploadBytes(imageRef, file);
//    console.log(uploadResult, "uploadResult");

//    const imageUrl = await getDownloadURL(imageRef);
//    return {
//     imagePath,
//     imageUrl
//    }
//   }catch(error){
//     console.log(error, "errrrrrrr");

//   }
// }
