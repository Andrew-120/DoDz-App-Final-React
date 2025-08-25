import { Button, Card, Label, Textarea } from 'flowbite-react'
import React, { useRef } from 'react'
import AppButton from '../shared/AppButton/AppButton'
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { IoMdCloudUpload } from 'react-icons/io';
import { toast } from 'react-toastify';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Helmet } from 'react-helmet';


export default function Add() {
    const fileInputRef = useRef(null);
    const {register, handleSubmit, reset, formState:{errors, isSubmitting, isValid}} = useForm();
    const queryClient = useQueryClient();

    const {mutate, isPending} = useMutation({
      mutationFn: addPost,
      onSuccess: () => {
        reset();
        toast.success("Post created successfully", {
          theme: "dark",
        });
        queryClient.invalidateQueries(['all-posts']);
        queryClient.invalidateQueries(['profile-posts']);
      },
      onError: (error) => {
        console.log(error);
        toast.error("Post creation failed", {
          theme: "dark",
        });
      }
    })


    async function addPost(data) {
        const formData = new FormData();
        formData.append('body', data.body);
        if (fileInputRef.current.files[0]) {
        formData.append('image', fileInputRef.current.files[0]);
        }
    
        return await axios.post(`${import.meta.env.VITE_BASE_URL}/posts`, formData, {
            headers: { 
                token: localStorage.getItem("token")
             },
          });
    }




  return (
    <>
    <Helmet>
        <title>DoDz - Add Post</title>
        <meta name="description" content="Create a new post" />
        <link rel="icon" href="/favicon.ico" />
    </Helmet>
    
      <section className='py-6'>
        <div className='max-w-3xl mx-auto'>
            <div className='flex flex-col gap-6'>
                <Card>
                    <form onSubmit={handleSubmit(mutate)} className="flex flex-col gap-4">
        <div>
          <div className="mb-2 block">
            <Label htmlFor="comment">Post comment</Label>
          </div>

          <div className='flex items-center gap-4'>
              <Textarea
              {...register("body")}
            id="comment"
            rows={2}
            placeholder="Leave a comment......"
          />

            <input
            {...register("image")}
            type="file"
            className="hidden"
            ref={fileInputRef}
            />
            

          <IoMdCloudUpload onClick={() => fileInputRef.current.click()} className="text-4xl cursor-pointer" />
          </div>
        </div>
                      <AppButton type="submit" disabled={!isValid || isPending} isLoading={isPending}> Create a post </AppButton>
                    </form>
                </Card>
            </div>
        </div>
      </section>
    </>
  )
}

