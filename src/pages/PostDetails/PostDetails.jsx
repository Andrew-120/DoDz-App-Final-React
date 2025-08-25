import React, { useState } from 'react'
import { useParams } from 'react-router-dom';
import { PostItem } from '../../components/posts/PostItem';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import {Helmet} from "react-helmet";

export default function PostDetails() {
    const { id } = useParams();
    
    const {data, isLoading, isError, error} = useQuery({
        queryKey: ['details-post', id],
        queryFn: getPostDetails,
    })

    async function getPostDetails() {
        const apiUrl = `${import.meta.env.VITE_BASE_URL}/posts/${id}`;
        return axios.get(apiUrl, {
          headers: {
            token: localStorage.getItem("token"),
          }
        }
        );
    }



  return (
    <>
    <Helmet>
        <title>DoDz - Post Details</title>
        <meta name="description" content="View detailed post on DoDz" />
    </Helmet>

    
    <section className='py-12'>
        <div className="max-w-3xl mx-auto">
            <div className='flex flex-col gap-6'>

                {isLoading && <div className='text-center text-4xl'>Loading...</div>}
                {isError && <div className='text-center text-red-500 text-2xl'>{error}</div>}

                {data && <PostItem post={data.data.post} showAllComments = {true}/>}
            </div>
        </div>
    </section>
    </>
  )
}
