import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import { auth } from "@/firebase/firebaseConfig";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { LoginSchema } from "@/validations";
import { getEmployee } from "@/services";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import { STORAGE_KEYS } from "@/component";

export const SignUp = () => {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      // name: "",
      email: "",
      password: "",
      // mobile: "",
    },
    validationSchema: LoginSchema,
    onSubmit: async (values) => {
      console.log(values);
      try {

        const data = await signInWithEmailAndPassword(auth, values.email, values.password);

        const authUser = data.user;

        console.log(data, "data.user");
        const loggedInUser = employees.find((e) => e.uid === authUser.uid);
        localStorage.setItem(STORAGE_KEYS.LOGIN_USER, JSON.stringify(loggedInUser));
        console.log(loggedInUser, "loggedIn user");
        if (loggedInUser.role === "employee" ? navigate('/') : navigate("/rental"));



      } catch (error) {
        console.log(error, "eeeeeeeeeeeeeeeeeeeeeeeee");

      }
    },
  });

  const fetchEmployee = async () => {
    try {
      const data = await getEmployee();
      setEmployees(data || []);
    } catch (error) {
      toast.error(error.message);
    }
  }

  useEffect(() => {
    fetchEmployee();
  }, [])

  const { values, handleChange, handleSubmit } = formik;

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fff8f4] px-4">
      <div className="w-full max-w-md rounded-2xl border border-[#ead6cb] bg-white p-6 shadow-sm">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-[#8b0029]">
            Create Account
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Register to manage your rental system
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* <div>
            <label className="mb-2 block text-sm font-semibold text-slate-800">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={values.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="h-11 w-full rounded-lg border border-[#ead6cb] px-3 text-sm outline-none focus:border-[#8b0029]"
            />
          </div> */}

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-800">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="h-11 w-full rounded-lg border border-[#ead6cb] px-3 text-sm outline-none focus:border-[#8b0029]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-800">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={values.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="h-11 w-full rounded-lg border border-[#ead6cb] px-3 text-sm outline-none focus:border-[#8b0029]"
            />
          </div>

          {/* <div>
            <label className="mb-2 block text-sm font-semibold text-slate-800">
              Mobile Number
            </label>
            <input
              type="tel"
              name="mobile"
              value={values.mobile}
              onChange={handleChange}
              placeholder="Enter mobile number"
              className="h-11 w-full rounded-lg border border-[#ead6cb] px-3 text-sm outline-none focus:border-[#8b0029]"
            />
          </div> */}

          <button
            type="submit"
            className="mt-2 h-11 w-full rounded-lg bg-[#8b0029] text-sm font-semibold text-white transition hover:bg-[#6f0021]"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};


// {
//   uid,
//   name,
//   email,
//   photoURL,
//   role: "admin",
//   status: "active",
//   isDeleted: false,
//   createdAt,
//   updatedAt,
//   lastLoginAt
// }