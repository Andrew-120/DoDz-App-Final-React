import { Textarea } from 'flowbite-react'
import React from 'react'
import AppButton from '../shared/AppButton/AppButton'
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {Helmet} from "react-helmet";

export default function AddComment({ post }) {
    const { register, handleSubmit, reset, formState:{isValid} } = useForm();

    const queryClient = useQueryClient();


    const {mutate, isPending} = useMutation({
      mutationFn: addComment,
      onSuccess: () => {
        reset();
        toast.success(data.data.message, {
          theme: "dark",
        });

        queryClient.invalidateQueries(['details-post', post]);
        queryClient.invalidateQueries(['profile-posts', post]);
        queryClient.invalidateQueries(['all-posts', post]);
      },

      onError: (error) => {
              console.log(error);
              toast.error("Comment creation failed", {
                theme: "dark",
              });
            }


    })

    async function addComment(data) {
        const commentData = {...data, post};


        return axios.post(`${import.meta.env.VITE_API_URL}/comments`, 
          commentData,
        {
          headers: {
            token: localStorage.getItem('token')
          },
        }
      );
    }

  return (
    <>
    <Helmet>
        <title>DoDz - Add Comment</title>
        <meta name="description" content="Add a comment on DoDz" />
    </Helmet>
    
    <form onSubmit={handleSubmit(mutate)} className="flex flex-col gap-4">

              <Textarea
                  {...register("content", { required: true })}
                id="comment"
                rows={2}
                placeholder="Leave a comment......"
              />

                <AppButton type="submit" disabled={!isValid || isPending} isLoading={isPending}> Create a comment </AppButton>
    </form>
    
    </>
  )
}
