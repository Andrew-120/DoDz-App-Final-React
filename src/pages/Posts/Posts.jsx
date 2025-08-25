import React from 'react'
import PostList from '../../components/posts/PostList'
import Add from '../../components/posts/Add'
import {Helmet} from "react-helmet";

export default function Posts() {
  return (
    <>
    <Helmet>
        <title>DoDz - Posts</title>
        <meta name="description" content="View and share posts on DoDz" />
    </Helmet>
    
      <Add/>
      <PostList/>
    </>
  )
}
