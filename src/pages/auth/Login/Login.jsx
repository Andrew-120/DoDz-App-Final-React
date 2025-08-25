import React, { useContext, useState } from "react";
import img from "../../../assets/images/signIn.svg";
import { Alert, Label, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import ValidationError from "../../../components/shared/ValidationError/ValidationError";
import AppButton from "../../../components/shared/AppButton/AppButton";
import { HiInformationCircle } from "react-icons/hi";
import { AuthContext } from "../../../context/AuthContext";

const defaultValues = {
  email: "",
  password: "",
};

const schema = z.object({
  email: z.string().email({ message: "Invalid email" }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters" })
    .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, {
      message:
        "Password must contain uppercase, lowercase, number & special character",
    }),
});

export default function Login() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState(null);
  const { setToken } = useContext(AuthContext);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm({ defaultValues, resolver: zodResolver(schema) });

  async function onSubmit(data) {
    try {
      const { data: response } = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/users/signin`,
        data
      );

      if (response.message === "success") {
        setApiError(null);
        localStorage.setItem("token", response.token);
        setToken(response.token);
        navigate("/"); 
      } else if (response.error) {
        throw new Error(response.error);
      }
    } catch (error) {
      console.log(error);
      setApiError(error.response?.data?.error || "Something went wrong");
    }
  }

  return (
    <section>
      <div className="grid grid-cols-2">
        <div>
          <img src={img} alt="signIn-photo" className="w-full object-cover" />
        </div>

        <div className="max-w-lg py-12 shadow-xl px-8">
          <h1 className="mb-4 text-center">Login</h1>
          {apiError && (
            <Alert className="my-4" color="failure" icon={HiInformationCircle}>
              {apiError}
            </Alert>
          )}

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4 mx-auto"
          >
            {/* Email */}
            <Label htmlFor="email">Your email</Label>
            <TextInput
              id="email"
              type="email"
              placeholder="andrew@gmail.com"
              {...register("email")}
            />
            <ValidationError error={errors.email?.message} />

            {/* Password */}
            <Label htmlFor="password">Your password</Label>
            <TextInput
              id="password"
              type="password"
              placeholder="••••••••"
              {...register("password")}
            />
            <ValidationError error={errors.password?.message} />

            <AppButton
              type="submit"
              disabled={!isValid}
              isLoading={isSubmitting}
            >
              Login
            </AppButton>
          </form>
        </div>
      </div>
    </section>
  );
}
