import { Card } from 'flowbite-react'
import React from 'react'
import CommentPostHeader from './CommentPostHeader'
import { useMutation } from '@tanstack/react-query'
import AppButton from '../shared/AppButton/AppButton';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import {Helmet} from "react-helmet";


export default function CommentItem({comment}) {
    const {register, handleSubmit} = useForm();
    const [isEditing, setIsEditing] = useState(false);
    const queryClient = useQueryClient();


    const {mutate} = useMutation({
        mutationFn: deleteComment,
        onSuccess: () => {
            toast.success("Comment deleted successfully", {
            theme: "dark",
            });
            queryClient.invalidateQueries(['profile-posts', comment.post]);
            queryClient.invalidateQueries(['all-posts', comment.post]);
        },
        onError: (error) => {
            console.log(error);
            toast.error("Comment deletion failed", {
            theme: "dark",
            });
        }
    });
    async function deleteComment() {
        return await axios.delete(`${import.meta.env.VITE_API_URL}/comments/${comment._id}`, {
            headers: {
                token: localStorage.getItem('token')
            },
        });
    }


    const {mutate: handleUpdateCommentMutate} = useMutation({
        mutationFn: updateComment,
        onSuccess: () => {
            toast.success("Comment updated successfully", {
            theme: "dark",
            });
            setIsEditing(false);
            queryClient.invalidateQueries(['profile-posts', comment.post]);
            queryClient.invalidateQueries(['all-posts', comment.post]);
        },
        onError: (error) => {
            console.log(error);
            toast.error("Comment update failed", {
            theme: "dark",
            });
        }
    });
    async function updateComment(data) {
        return await axios.put(`${import.meta.env.VITE_API_URL}/comments/${comment._id}`, data, {
            headers: {
                token: localStorage.getItem('token')
            },
        });
    }




  return (
    <>
    <Helmet>
        <title>DoDz - Comment</title>
        <meta name="description" content="View a comment on DoDz" />
    </Helmet>

    <Card>
        <CommentPostHeader user={{...comment.commentCreator, createdAt: comment.createdAt}}
         mediaId={comment._id} isComment={true} setIsEditing={setIsEditing}
         />

         {isEditing ? ( 
            <form onSubmit={handleSubmit(handleUpdateCommentMutate)}>
            <textarea className='w-full p-2 border border-gray-300 rounded-md'
             defaultValue={comment.content} {...register("content", {required: true})}
             ></textarea>
             <div className='flex gap-2'>
                <AppButton type="submit" className="bg-blue-600 hover:bg-blue-700 me-2">
                    Update
                </AppButton>
                <AppButton type='reset' onClick={() => setIsEditing(false)} className="bg-gray-600 hover:bg-gray-700">
                    Cancel
                </AppButton>
             </div>
         </form> 
        ) : ( <h3 className='text-2xl font-bold tracking-tight text=-gray-900 dark:text-white'>
            {comment.content}
         </h3>
        )}

         <AppButton onClick={mutate} className="bg-red-600 hover:bg-red-700">
            Delete Comment
         </AppButton>
      
    </Card>
    </>
)}
