import React, { useEffect, useState } from 'react'
import { useFormik } from 'formik'
import { OutfitForm, OutfitTable } from '@/component';
import { outfitSchema } from '@/validations';
import { addOutfit, deleteOutfit, getOutfits, updateOutfit } from '@/services/outfitService';
import { toast } from 'sonner';
import { generateOutfitCodeHelper } from '@/helper';
import { useTableControls } from '@/hook';
import { getLoggedInUserRole } from '@/helper/authHelper';

export const Outfits = () => {
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [outfits, setOutfits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [updateImage, setUpdateImage] = useState(false);
  const limit = 3
  const uploadImageToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "we5knkcy");

    const res = await fetch(
      "https://api.cloudinary.com/v1_1/dm3fhdwbv/image/upload",
      {
        method: "POST",
        body: formData,
      }
    );
    const data = await res.json();

    return data.secure_url;
  };
  const formik = useFormik({
    initialValues: {
      outfitCode: "",
      outfitName: "",
      category: "",
      color: "",
      rentPrice: "",
      deposit: "",
      image: "",
      status: "",
    },
    validationSchema: outfitSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        let imageUrl = values.image;
        if (updateImage) {
          imageUrl = await uploadImageToCloudinary(values.image);
        }
        const payload = { ...values, image: imageUrl || "", updatedAt: new Date().toISOString() }
        if (editId) {
          await updateOutfit(editId, payload);

          toast.success("Outfit updated successfully");
        } else {
          await addOutfit(payload);
          toast.success("Outfit added successfully");
        }
        setOpen(false);
        resetForm();
        setEditId(null)
        setUpdateImage(false)
        fetchOutfits();
      } catch (error) {
        console.log("Fetch Outfit Error:", error.message || "Failed to add Outfit data");
        toast.error(
          error?.message || "Failed to add Outfit data"
        );
      } finally {
      }
    }
  });

  const handleoutfitForm = () => {
    setOpen(true);
  }

  const fetchOutfits = async () => {
    try {
      setLoading(true);
      const data = await getOutfits();
      setOutfits(data || []);
    } catch (error) {
      console.error("Fetch Outfit Error:", error);

      toast.error(
        error?.message || "Failed to fetch outfits"
      );
    }
    finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOutfits();
  }, []);


  const handleEdit = (item) => {
    if (!item) {
      alert("Product detail is required");
      return
    }
    setOpen(true);
    setEditId(item?.id);
    setValues({
      outfitCode: item?.outfitCode,
      outfitName: item.outfitName,
      category: item.category,
      color: item.color,
      rentPrice: item.rentPrice,
      deposit: item.deposit,
      image: item?.image,
      status: item?.status
    });
  }
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = (e) => {
      const base = e.target.result
      setValues({
        ...values,
        image: base
      });
    }
    reader.readAsDataURL(file);
    setUpdateImage(true)
  }
  const handleDelete = async (id) => {
    try {
      await deleteOutfit(id);
      await fetchOutfits();
      toast.success("Outfit deleted successfully");
    } catch (error) {
      console.error("Delete Outfit Error:", error);
      toast.error(
        error?.message || "Failed to delete outfit"
      );
    }

  }

  const handleRemoveImage = () => {
    setValues({
      ...values,
      image: ""
    })
  }
  const { handleSubmit, handleChange, values, setValues, errors, touched, handleBlur, setFieldValue } = formik;

  const generateOutfitCode = (category) => {
    const code = generateOutfitCodeHelper(category, outfits);
    setFieldValue('outfitCode', code);
  }


  const {
    handleSearch,
    currentPage,
    setCurrentPage,
    handleNext,
    handlePrivious,
    pages,
    paginatedData: paginatedOutfits,
    handleCategoryFilter,
    selectedCategory,
    search,
    total,
    startIndex,
    lastIndex
  } = useTableControls({ data: outfits, searchKey: ["outfitName", "color", "category"], limit })

  const handleOutfit = () => {
    setOpen(true)
  }

  console.log(getLoggedInUserRole(), "rrrrrrrrrrrrrrrrrrrrrrrr");

  return (
    <>
      <OutfitForm
        handleSubmit={handleSubmit}
        handleChange={handleChange}
        values={values}
        errors={errors}
        open={open}
        setOpen={setOpen}
        editId={editId}
        handleImageUpload={handleImageUpload}
        handleRemoveImage={handleRemoveImage}
        touched={touched}
        handleBlur={handleBlur}
        generateOutfitCode={generateOutfitCode}
      />
      <OutfitTable
        handleoutfitForm={handleoutfitForm}
        outfits={paginatedOutfits}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
        loading={loading}
        search={search}
        handleSearch={handleSearch}
        handleCategoryFilter={handleCategoryFilter}
        selectedCategory={selectedCategory}
        handlePrivious={handlePrivious}
        handleNext={handleNext}
        currentPage={currentPage}
        total={total}
        pages={pages}
        setCurrentPage={setCurrentPage}
        startIndex={startIndex}
        lastIndex={lastIndex}
        limit={limit}
        handleOutfit={handleOutfit}
      />
    </>
  )
}
