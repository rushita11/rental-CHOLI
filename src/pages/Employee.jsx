import React, { useEffect, useState } from 'react'
import { useFormik } from 'formik'

import { EmployeeForm, EmployeeTable } from '@/component'
import { addEmployee, deleteEmployee, getEmployee, updateEmployee } from '@/services'
import { employeeSchema } from '@/validations'
import { toast } from 'sonner'

export const Employee = () => {
    const [open, setOpen] = useState(false);
    const [employees, setEmployees] = useState([]);
    const [editItem, setEditItem] = useState(null);
    const [search, setSearch] = useState("");
    const [searchValue, setSearchValue] = useState("");
    const formik = useFormik({
        initialValues: {
            employeeName: "",
            mobile: "",
            role: "",
            salary: "",
            joiningDate: "",
            status: "",
            address: "",
        },
        validationSchema: employeeSchema,
        onSubmit: async (values, { resetForm }) => {
            const payload = {
                ...values,
                createdAt: editItem ? editItem?.createdAt : new Date().toLocaleTimeString(),
                updatedAt: new Date().toLocaleTimeString(),
                isDeleted: false
            }
            try {
                if (editItem) {
                    await updateEmployee(editItem?.id, payload);
                    toast.success("Employee data successfully update")
                } else {
                    await addEmployee(payload);
                    toast.success("Employee added successfully!")
                }
                setOpen(false);
                resetForm();
                setEditItem(null);
                fetchEmployee();
            } catch (error) {
                console.error("Employee Submit Error:", error);
                toast.error(
                    error?.message || "Failed to save employee data"
                );
            }
        }
    });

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
        setOpen(true);
        setValues({
            employeeName: item?.employeeName,
            mobile: item?.mobile,
            role: item?.role,
            salary: item?.salary,
            joiningDate: item?.joiningDate,
            status: item?.status,
            address: item?.address,
        });

    }    

    const handleSearchChange = (e) => {
        setSearch(e.target.value)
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

    useEffect(() => {
        const timer = setTimeout(() => {
            setSearchValue(search);
        }, 1000);
        return () => clearTimeout(timer);
    }, [search]);

    const { values, handleSubmit, handleChange, errors, setValues, handleBlur, touched } = formik;

    const filterData = employees.filter((e) => e.employeeName.toLowerCase().includes(searchValue.toLowerCase()));

    return (
        <>
            <EmployeeForm
                open={open}
                setOpen={setOpen}
                values={values}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                errors={errors}
                editItem={editItem}
                touched={touched}
                handleBlur={handleBlur}
            />
            <EmployeeTable
                employees={filterData}
                handleEdit={handleEdit}
                handleSearchChange={handleSearchChange}
                search={search}
                handleDelete={handleDelete}
            />
        </>
    )
}
