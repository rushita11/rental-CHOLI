import React, { useEffect, useState } from 'react'
import { useFormik } from 'formik'

import { EmployeeForm, EmployeeTable } from '@/component'
import { addEmployee, deleteEmployee, getEmployee, updateEmployee } from '@/services'
import { employeeSchema } from '@/validations'
import { toast } from 'sonner'
import { useTableControls } from '@/hook';
import emailJs from '@emailjs/browser'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '@/firebase/firebaseConfig'

export const Employee = () => {
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const [employees, setEmployees] = useState([]);
    const [editItem, setEditItem] = useState({});
    const [editId, setEditId] = useState(null)
    const limit = 3
    const formik = useFormik({
        initialValues: {
            employeeName: "",
            email: "",
            mobile: "",
            role: "",
            salary: "",
            joiningDate: "",
            status: "",
            address: "",
            employeeCode: ""
        },
        validationSchema: employeeSchema,
        onSubmit: async (values, { resetForm }) => {
            console.log("function calll");

            const basePayload = {
                ...values,
                role: "employee",
                updatedAt: new Date().toLocaleTimeString(),
                isDeleted: false,
            };
            try {
                setLoading(true);
                if (editId) {
                    const updatePayload = {
                        ...basePayload,
                        uid: editItem.uid || "",
                        createdAt: editItem.createdAt,
                        mustChangePassword: editItem.mustChangePassword || false,
                    };

                    await updateEmployee(editItem?.id, updatePayload);
                    toast.success("Employee data successfully update")
                } else {
                    const temporaryPassword = Math.floor(100000 + Math.random() * 900000).toString();
                    const userCredential = await createUserWithEmailAndPassword(auth, values.email, temporaryPassword);
                    const createPayload = {
                        ...basePayload,
                        uid: userCredential.user.uid,
                        mustChangePassword: true,
                        createdAt: new Date().toLocaleTimeString(),
                    };
                    await addEmployee(createPayload);
                    const res = await emailJs.send(
                        import.meta.env.VITE_EMAILJS_SERVICE_ID,
                        import.meta.env.VITE_EMAILJS_TEMPLATE_ID, {
                        employee_name: values.employeeName,
                        employee_email: values.email,
                        employee_password: temporaryPassword
                    }, import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
                    )
                    toast.success("Employee added successfully!")
                }
                setOpen(false);
                resetForm();
                setEditItem({});
                setEditId(null)
                fetchEmployee();
            } catch (error) {
                console.error("Employee Submit Error:", error);
                toast.error(
                    error?.message || "Failed to save employee data"
                );
            } finally {
                setLoading(false);
            }
        }
    });


    const generateEmployeeCode = () => {
        const getNumber = employees.map((item) => {
            return Number(item.employeeCode.split("-")[1]);
        });
        const nextNumber = getNumber.length > 0 ? Math.max(...getNumber) + 1 : 1;
        return `EMP-${String(nextNumber).padStart(3, "0")}`
    }

    const handleEmployeeName = (e) => {
        const { name, value } = e.target;
        if (!editItem) {
            const employeeCode = generateEmployeeCode();
            setFieldValue("employeeCode", employeeCode)
        }
        setFieldValue("employeeName", value);

    }

    const fetchEmployee = async () => {
        try {
            const data = await getEmployee();
            setEmployees(data || []);
        } catch (error) {
            console.error("Fetch Employee Error:", error);

            toast.error(
                error?.message || "Failed to fetch employee data"
            );
        }
    }

    useEffect(() => {
        fetchEmployee();
    }, []);

    const handleEdit = (item) => {
        if (!item) {
            toast.error("Employee detail is required");
        }
        setEditItem(item);
        setEditId(item.id)
        setOpen(true);
        setValues({
            employeeName: item?.employeeName,
            mobile: item?.mobile,
            role: item?.role,
            salary: item?.salary,
            joiningDate: item?.joiningDate,
            status: item?.status,
            address: item?.address,
            employeeCode: item?.employeeCode
        });

    }
    const handleDelete = async (item) => {
        if (!item) {
            throw new Error("Employee data is required");
        }
        try {
            const payload = {
                ...item,
                isDeleted: !item?.isDeleted,
                updatedAt: new Date().toLocaleTimeString()
            }
            await deleteEmployee(payload);
            toast.success(
                item.isDeleted
                    ? "Employee restored successfully"
                    : "Employee deleted successfully"
            );
            await fetchEmployee();
        } catch (error) {
            console.error("Delete Employee Error:", error);
            toast.error(
                error?.message || "Failed to update employee"
            );
        }
    }

    const handleEmployeeModal = (isOpen) => {
        setOpen(isOpen);
        if (!isOpen) {
            setEditItem({});
            setEditId(null);
            resetForm();
        }
    }

    const { values, handleSubmit, handleChange, errors, setValues, handleBlur, touched, setFieldValue, resetForm } = formik;

    const {
        handleSearch,
        currentPage,
        setCurrentPage,
        handleNext,
        handlePrivious,
        pages,
        paginatedData: paginatedEmployee,
        search,
        total,
        startIndex,
        lastIndex,
        selectedStatus,
        handleStatusFilter,
        sortBy,
        handleSortBy
    } = useTableControls({ data: employees, searchKey: ["outfitName", "color", "category"], limit })

    return (
        <>
            <EmployeeForm
                open={open}
                setOpen={setOpen}
                values={values}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                errors={errors}
                editId={editId}
                touched={touched}
                handleBlur={handleBlur}
                handleEmployeeName={handleEmployeeName}
                handleEmployeeModal={handleEmployeeModal}
                loading={loading}
            />
            <EmployeeTable
                employees={paginatedEmployee}
                handleEdit={handleEdit}
                search={search}
                handleDelete={handleDelete}
                handlePrivious={handlePrivious}
                handleNext={handleNext}
                currentPage={currentPage}
                total={total}
                pages={pages}
                setCurrentPage={setCurrentPage}
                startIndex={startIndex}
                lastIndex={lastIndex}
                handleSearch={handleSearch}
                selectedStatus={selectedStatus}
                handleStatusFilter={handleStatusFilter}
                handleSortBy={handleSortBy}
                sortBy={sortBy}
            />
        </>
    )
}
