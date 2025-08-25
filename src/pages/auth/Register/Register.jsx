import React, { useState } from "react";
import img from "../../../assets/images/signUp.svg";
import {
  Alert,
  Button,
  Datepicker,
  Label,
  Radio,
  TextInput,
} from "flowbite-react";
import { Controller, useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import ValidationError from "../../../components/shared/ValidationError/ValidationError";
import AppButton from "../../../components/shared/AppButton/AppButton";
import { HiInformationCircle } from "react-icons/hi";

const defaultValues = {
  name: "",
  email: "",
  password: "",
  rePassword: "",
  dateOfBirth: "",
  gender: "",
};

const schema = z
  .object({
    name: z.string().min(2, { message: "Name must be at least 2 characters" }),
    email: z.string().email({ message: "Invalid email" }),
    password: z
      .string()
      .min(8, { message: "Password must be at least 8 characters" })
      .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, {
        message:
          "Password must contain uppercase, lowercase, number & special character",
      }),
    rePassword: z.string(),
    dateOfBirth: z.string().regex(/^\d{2}-\d{2}-\d{4}$/, {
      message: "Invalid date format (DD-MM-YYYY)",
    }),
    gender: z.enum(["male", "female"], {
      message: "Please select your gender",
    }),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

export default function Register() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting, isValid },
  } = useForm({
    defaultValues,
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  async function onSubmit(data) {
    console.log(data);

    try {
      const { data: response } = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/users/signup`,
        data
      );

      if (response.message === "success") {
        // go to login page
        setApiError(null);
        navigate("/login");
      } else if (response.error) {
        throw new Error(response.error);
      }
    } catch (error) {
      console.log(error);
      setApiError(error.response.data.error);
    }
  }

  return (
    <section>
      <div className="grid grid-cols-2">
        <div>
          <img src={img} alt="signUp-photo" className="w-full object-cover" />
        </div>

        <div className="max-w-lg py-12 shadow-xl px-8">
          <h1 className=" mb-4 text-center">Register</h1>
          {apiError && (
            <Alert className="my-4" color="failure" icon={HiInformationCircle}>
              {apiError}
            </Alert>
          )}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4 mx-auto"
          >
            {/******************** Email input ********************/}
            <div className="block">
              <Label htmlFor="email">Your email</Label>
            </div>
            <TextInput
              id="email"
              type="email"
              placeholder="andrew@gmail.com"
              {...register("email")}
            />
            <ValidationError error={errors.email?.message} />

            {/******************** Name input ********************/}
            <div className="block">
              <Label htmlFor="name">Your name</Label>
            </div>
            <TextInput
              id="name"
              type="text"
              placeholder="Andrew Melad"
              {...register("name")}
            />
            <ValidationError error={errors.name?.message} />

            {/******************** Password input ********************/}
            <div className="block">
              <Label htmlFor="password">Your password</Label>
            </div>
            <TextInput
              id="password"
              type="password"
              placeholder="••••••••"
              {...register("password")}
            />
            <ValidationError error={errors.password?.message} />

            {/******************** Confirm Password input ********************/}
            <div className="block">
              <Label htmlFor="rePassword">Confirm password</Label>
            </div>
            <TextInput
              id="rePassword"
              type="password"
              placeholder="••••••••"
              {...register("rePassword")}
            />
            <ValidationError error={errors.rePassword?.message} />

            {/******************** Date of Birth input ********************/}
            <div className="block">
              <Label htmlFor="dateOfBirth">Date of Birth</Label>
            </div>
            <Controller
              name="dateOfBirth"
              control={control}
              render={({ field }) => (
                <Datepicker
                  {...field}
                  value={field.value ? new Date(field.value) : new Date()}
                  onChange={(date) => {
                    if (date) {
                      const formattedDate = new Date(date)
                        .toLocaleDateString("en-US", {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                        })
                        .replaceAll("/", "-");

                      return field.onChange(formattedDate);
                    }
                  }}
                />
              )}
            />

            {/* <TextInput id="dateOfBirth" type="date" {...register("dateOfBirth")} /> */}
            <ValidationError error={errors.dateOfBirth?.message} />

            {/******************** Gender input ********************/}
            <div className="block">
              <Label htmlFor="gender">Gender</Label>
            </div>
            <div className="flex max-w-md flex-col gap-4">
              <div className="flex items-center gap-2">
                <Radio id="male" value="male" {...register("gender")} />
                <Label htmlFor="male">Male</Label>
              </div>
              <div className="flex items-center gap-2">
                <Radio id="female" value="female" {...register("gender")} />
                <Label htmlFor="female">Female</Label>
              </div>
              <ValidationError error={errors.gender?.message} />
            </div>

            <AppButton
              type="submit"
              isLoading={isSubmitting}
              disabled={!isValid}
            >
              Register
            </AppButton>
          </form>
        </div>
      </div>
    </section>
  );
}
