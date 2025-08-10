"use client";
import React, { FormEvent, useState } from "react";
import { gql } from "graphql-request";
import gqlClient from "@/services/gql";
import { Blog } from "../../../generated/prisma";
const CREATE_BLOG=gql`
mutation Mutation($title: String, $content: String, $imageUrl: String) {
  createBlog(title: $title, content: $content, imageUrl: $imageUrl){
    id
    title
    content
    imageUrl
  }
}

`

export default function AddBlogPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  async function handleSubmit(e:FormEvent) {
    e.preventDefault();
  
    try{
        const blogdata:{
            createBlog:Blog
        }=await gqlClient.request(CREATE_BLOG,{
            title,
            content,
            imageUrl
        })
       if(blogdata?.createBlog){
          alert("created")
          console.log(blogdata);
       }
       else{
          alert("failed")
       }
       setTitle("");
       setContent("");
       setImageUrl("");
    }catch(error){
        console.log(error)
    }
  }

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow-md rounded-xl mt-10">
      <h1 className="text-2xl font-bold mb-5 text-center">Add Blog</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Title */}
        <label className="block">
          <span className="block font-medium mb-1">Title</span>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="Enter blog title"
            required
          />
        </label>

        {/* Content */}
        <label className="block">
          <span className="block font-medium mb-1">Content</span>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="Write your blog content..."
            rows={5}
            required
          />
        </label>

        {/* Image URL */}
        <label className="block">
          <span className="block font-medium mb-1">Image URL</span>
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="Enter image URL"
            required
          />
        </label>

        {/* Image Preview */}
        {imageUrl && (
          <div className="mt-3">
            <img
              src={imageUrl}
              alt="Preview"
              className="w-full h-48 object-cover rounded border"
            />
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Submit Blog
        </button>
      </form>
    </div>
  );
}
