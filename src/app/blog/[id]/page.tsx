// @ts-nocheck
import React from "react";
import gql from "graphql-tag";
import gqlClient from "@/services/gql";
import Image from "next/image";

const GET_BLOGS = gql`
  query Blogs($blogId: String) {
    blog(id: $blogId) {
      id
      title
      imageUrl
      content
    }
  }
`;

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const p = await params;
  const id = p.id;

  const { blog } = await gqlClient.request(GET_BLOGS, { blogId: id });

  if (!blog) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-500 text-lg">
        Blog not found
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Title */}
      <h1 className="text-4xl font-bold mb-6 text-gray-900">{blog.title}</h1>

      {/* Blog Image */}
      {blog.imageUrl && (
        <div className="w-full mb-8 overflow-hidden rounded-2xl shadow-md">
          <Image
            src={blog.imageUrl}
            alt={blog.title}
            width={1000}
            height={600}
            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      {/* Blog Content */}
      <div
        className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />
    </div>
  );
}
