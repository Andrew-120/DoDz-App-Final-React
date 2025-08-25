import { Avatar } from "flowbite-react";
import React, { useContext } from "react";
import { formatDate } from "../../lib/formatDate";
import img from "../../assets/images/person.png";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AuthContext } from "../../context/AuthContext";
import {Helmet} from "react-helmet";
import { toast } from "react-toastify";
import axios from "axios";


export default function CommentPostHeader({
  user: { name, photo, createdAt, body, _id }, mediaId,
  isComment = false, setIsEditing
}) {

  const {userData} = useContext(AuthContext);

  const queryClient = useQueryClient();


  const { mutate: handleDeletePost} = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      toast.success("Post deleted successfully", {
        theme: "dark",
      });
      queryClient.invalidateQueries(['all-posts']);
      queryClient.invalidateQueries(['profile-posts']);
    },
    onError: (error) => {
      toast.error("Post deletion failed", {
        theme: "dark",
      });
    }

  });

  async function deletePost() {
    const endPoint = isComment ? "comments" : "posts";
    return await axios.delete(`${import.meta.env.VITE_BASE_URL}/${endPoint}/${mediaId}`, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });
  }
  return (
    <>
    <Helmet>
        <title>DoDz - Comment</title>
        <meta name="description" content="View and share posts on DoDz" />
    </Helmet>
    
      <header className="flex items-center justify-between">
        <div className="flex items-center">
          <Avatar
          alt={name}
          img={
            photo && !photo.includes("undefined")
              ? photo
              : `${import.meta.env.VITE_BASE_URL}/${img}`
          }
          rounded
          className="me-4"
        />
        <div>
          <h2 className="text-lg mb-0 font-bold tracking-tight text-gray-900 dark:text-white">
            {name}
          </h2>
          <span>{formatDate(createdAt)}</span>
        </div>
        </div>

        {/* Dropdown for edit, delete options */}
        <Dropdown inline label="">
          <DropdownItem onClick={() => setIsEditing(true)}> Edit</DropdownItem>
          <DropdownItem onClick={handleDeletePost}>Delete</DropdownItem>
        </Dropdown>


      </header>

      <h2
        className={`text-lg font-bold tracking-tight text-gray-900 dark:text-white ${
          isComment ? "ps-14" : ""
        }`}
      >
        {body}
      </h2>
    </>
  );
}
