import {
  Avatar,
  Card,
  Label,
  Modal,
  ModalBody,
  ModalHeader,
} from "flowbite-react";
import { lazy, Suspense, useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { Link } from "react-router-dom";
import { MdEditSquare } from "react-icons/md";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "react-toastify";
import { Helmet } from "react-helmet";

const AppButton = lazy(() => import("../../components/shared/AppButton/AppButton"));

export default function ProfileCard() {
  const { userData, geProfileData } = useContext(AuthContext);
  const [openModal, setOpenModal] = useState(false);
  const { register, handleSubmit } = useForm();

  async function changeProfilePicture(data) {
    const formData = new FormData();
    formData.append("photo", data.photo[0]);
    return await axios.put(
      `${import.meta.env.VITE_BASE_URL}/users/upload-photo`,
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
  }

  const { mutate: handleProfilePicture, isPending } = useMutation({
    mutationFn: changeProfilePicture,
    onSuccess: () => {
      setOpenModal(false);
      toast.success("Profile picture updated successfully", {
        theme: "dark",
      });
      geProfileData(localStorage.getItem("token"));
    },
    onError: (error) => {
      toast.error("Profile picture update failed", {
        theme: "dark",
      });
    },
  });

  return (
    <>
      <Helmet>
        <title>DoDz - Profile</title>
        <meta name="description" content="User profile page" />
        <link rel="icon" href="/favicon.ico" />
      </Helmet>

      <Card className="max-w-3xl mx-auto">
        {userData && (
          <div className="flex flex-col items-center pb-10">
            <div className="relative">
              <Avatar
                alt={userData.name}
                img={userData.photo}
                rounded
                className="mb-3 rounded-full shadow-lg size-full object-cover h-32 w-32"
              />

              <MdEditSquare
                className="absolute bottom-0 right-0 cursor-pointer dark:bg-gray-900 dark:text-white p-2 size-8 rounded"
                onClick={() => setOpenModal(true)}
              />
            </div>

            <h5 className="mb-1 text-xl font-medium text-gray-900 dark:text-white">
              {userData.name}
            </h5>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {userData.email}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {userData.dateOfBirth}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {userData.gender}
            </span>
            <div className="mt-4 flex space-x-3 lg:mt-6">
              <Link
                to={"/change-password"}
                className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-center text-sm font-medium text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:hover:border-gray-700 dark:hover:bg-gray-700 dark:focus:ring-gray-700"
              >
                Change Password
              </Link>
            </div>
          </div>
        )}
      </Card>

      <Modal
        show={openModal}
        size="md"
        onClose={() => setOpenModal(false)}
        popup
      >
        <ModalHeader />
        <ModalBody>
          <form
            onSubmit={handleSubmit(handleProfilePicture)}
            className="flex flex-col gap-4 w-full items-center justify-center"
          >
            <Label
              htmlFor="dropzone-file"
              className="flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-700 dark:hover:border-gray-500 dark:hover:bg-gray-600"
            >
              <div className="flex flex-col items-center justify-center pb-6 pt-5">
                <svg
                  className="mb-4 h-8 w-8 text-gray-500 dark:text-gray-400"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 20 16"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                  />
                </svg>
                <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                  <span className="font-semibold">Click to upload</span> or drag
                  and drop
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  SVG, PNG, JPG or GIF (MAX. 800x400px)
                </p>
              </div>
              <FileInput
                {...register("photo")}
                id="dropzone-file"
                className="hidden"
              />
            </Label>

            <Suspense
              fallback={
                <Spinner
                  size="sm"
                  aria-label="Info spinner example"
                  className="me-3"
                  light
                />
              }
            >
              <AppButton type="submit" isLoading={isPending}>
                Upload
              </AppButton>
            </Suspense>
          </form>
        </ModalBody>
      </Modal>
    </>
  );
}
