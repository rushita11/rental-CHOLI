import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import { auth } from "@/firebase/firebaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";
import { LoginSchema } from "@/validations";
import { getEmployee } from "@/services";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import { FormButton, FormInput, STORAGE_KEYS } from "@/component";
import { LoaderCircle } from "lucide-react";
import { getFirebaseErrorMessage } from "@/helper";

export const SignUp = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: LoginSchema,
    onSubmit: async (values) => {
      try {
        setLoading(true)
        const data = await signInWithEmailAndPassword(auth, values.email, values.password);
        const authUser = data.user;
        const loggedInUser = employees.find((e) => e.uid === authUser.uid);
        localStorage.setItem(STORAGE_KEYS.LOGIN_USER, JSON.stringify(loggedInUser));
        if (loggedInUser.role === "employee" ? navigate('/') : navigate("/rental"));
        toast.success("Successfully login");
      } catch (error) {
        console.log(error, "error");
        console.log(error.code, "codddddddd");

        toast.error(getFirebaseErrorMessage(error.code));
      }
      finally {
        setLoading(false);
      }
    },
  });

  const fetchEmployee = async () => {
    try {
      const data = await getEmployee();
      setEmployees(data || []);
    } catch (error) {
      console.log(error.code, "code");

      toast.error(error.message);
    }
  }

  useEffect(() => {
    fetchEmployee();
  }, [])

  const { values, handleChange, handleSubmit, errors, handleBlur, touched } = formik;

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


          <FormInput
            label="Email"
            name="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Enter your email"
            error={errors.email}
            touched={touched.email}
            width="w-full"
          />
          <FormInput
            label="Password"
            name="password"
            type="password"
            value={values.password}
            onChange={handleChange}
            placeholder="Enter password"
            width="w-full"
          />



          <FormButton
            type="submit"
            disabled={loading}

            title={loading ? <LoaderCircle size={18} className="animate-spin" /> : "Login"}
            className="text-white w-full"

          />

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