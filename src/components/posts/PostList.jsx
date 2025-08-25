import React, { useContext, useEffect, useState } from 'react'
import { PostItem } from './PostItem'
import axios from 'axios'
import { AuthContext } from '../../context/AuthContext';
import { useQuery } from '@tanstack/react-query';
import Skeleton from 'react-loading-skeleton';
import {Helmet} from "react-helmet";

export default function PostList({ isHome = true }) {
  const {userData} = useContext(AuthContext);

const {data, isLoading, isError, error} = useQuery({
    queryKey: isHome ? ['all-posts']: ['user-posts'],
    queryFn: getPosts,
    enabled: !!userData,
    select: (data) => data.data,
})

  async function getPosts() {

    const apiUrl = isHome ? `${import.meta.env.VITE_BASE_URL}/posts?limit=10&sort=createdAt` 
    : `${import.meta.env.VITE_BASE_URL}/users/${userData?._id}/posts`;

    return axios.get(apiUrl, {
      headers: {
        token: localStorage.getItem("token"),
      }
    }
    );
  }

  return <>
    <Helmet>
        <title>DoDz - {isHome ? "Home" : "My Posts"}</title>
        <meta name="description" content={isHome ? "Welcome to DoDz home page" : "View your posts on DoDz"} />
        <link rel="icon" href="/favicon.ico" />
    </Helmet>
    
  <section className='py-12'>
        <div className='max-w-3xl mx-auto'>
            <div className='flex flex-col gap-6'>
              {isLoading && <Skeleton className='h-96 mb-4' baseColor="#1F2837" highlightColor="#111827" count={5} />}
              {isError && <div className='text-center text-red-500 text-2xl'>{error}</div>}

                {data && data.posts.map((post) => <PostItem key={post._id} post={post} />)}
            </div>
        </div>
      </section>
  </>
}
