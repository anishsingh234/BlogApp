"use client";

import React, { FormEvent, useState } from "react";
import { gql } from "graphql-request";
import gqlClient from "@/services/gql";
import { Blog } from "../../../generated/prisma";
import * as Dialog from "@radix-ui/react-dialog";
import { Button, Flex, Text, TextField } from "@radix-ui/themes";
import { redirect } from "next/navigation";

const UPDATE_BLOG = gql`
  mutation UpdateBlog($id: String!, $title: String, $content: String, $imageUrl: String) {
    updateBlog(id: $id, title: $title, content: $content, imageUrl: $imageUrl) {
      id
      title
      content
      imageUrl
    }
  }
`;

export default function EditBlogDialog({ blog }: { blog: Blog }) {
  const [title, setTitle] = useState(blog?.title || "");
  const [content, setContent] = useState(blog?.content || "");
  const [imageUrl, setImageUrl] = useState(blog?.imageUrl || "");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      const updated: { updateBlog: Blog } = await gqlClient.request(UPDATE_BLOG, {
        id: blog.id,
        title,
        content,
        imageUrl,
      });

      if (updated?.updateBlog) {
        alert("Blog updated successfully!");
        console.log(updated);
        
      } else {
        alert("Update failed!");
      }
    } catch (error) {
      console.error(error);
      alert("Error updating blog");
    }
  }

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button>Edit Blog</Button>
      </Dialog.Trigger>

      <Dialog.Portal>
        {/* Full-Screen Overlay */}
        <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50" />

        {/* Full-Screen Content */}
        <Dialog.Content className="fixed inset-0 z-50 bg-white flex flex-col overflow-auto">
          {/* Header */}
          <div className="flex justify-between items-center p-4 border-b bg-gray-100">
            <Dialog.Title className="text-xl font-bold">Edit Blog</Dialog.Title>
            <Dialog.Close asChild>
              <button className="text-gray-600 hover:text-black text-2xl">&times;</button>
            </Dialog.Close>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex-1 p-6 space-y-4 max-w-3xl mx-auto w-full">
            {/* Title */}
            <label>
              <Text as="div" size="2" mb="1" weight="bold">
                Title
              </Text>
              <TextField.Root
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter blog title"
                required
                className="w-full"
              />
            </label>

            {/* Content */}
            <label>
              <Text as="div" size="2" mb="1" weight="bold">
                Content
              </Text>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your blog content..."
                rows={8}
                className="w-full border p-2 rounded"
                required
              />
            </label>

            {/* Image URL */}
            <label>
              <Text as="div" size="2" mb="1" weight="bold">
                Image URL
              </Text>
              <TextField.Root
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Enter image URL"
                className="w-full"
              />
            </label>

            {/* Image Preview */}
            {imageUrl && (
              <div className="mt-3">
                <img
                  src={imageUrl}
                  alt="Preview"
                  className="w-full h-64 object-cover rounded border"
                />
              </div>
            )}

            {/* Actions */}
            <Flex gap="3" mt="6" justify="end">
              <Dialog.Close asChild>
                <Button variant="soft" color="gray" type="button">
                  Cancel
                </Button>
              </Dialog.Close>
              <Button type="submit">Save</Button>
            </Flex>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
