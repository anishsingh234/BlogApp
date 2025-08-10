"use client"
import React from 'react'
import gqlClient from "@/services/gql";
import { gql } from 'graphql-request';

const DELETE_BLOGS = gql`
  mutation DeleteBlog($deleteBlogId: String) {
    deleteBlog(id: $deleteBlogId)
  }
`;

export default function DeleteButton({ id }: { id: string }) {
  async function handledelete(blogId: string) {
    await gqlClient.request(DELETE_BLOGS, { deleteBlogId: blogId });
  }

  return (
    <div>
      <button onClick={() => handledelete(id)}>DELETE</button>
    </div>
  )
}
