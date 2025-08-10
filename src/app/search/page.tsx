// @ts-nocheck
import gqlClient from "@/services/gql";
import gql from "graphql-tag";
import Image from "next/image";
import Link from "next/link";

const GET_BLOGS = gql`
  query Blogs($q: String) {
    blogseo(q: $q) {
      id
      title
      content
      imageUrl
    }
  }
`;



export default async function Page({ searchParams }) {
  const qu = searchParams?.q || "";
  const { blogseo } = await gqlClient.request(GET_BLOGS, { q: qu });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Page Header */}
      <h1 className="text-4xl font-bold mb-8 text-center">Our Blogs</h1>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogseo?.length > 0 ? (
          blogseo.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Blog Image */}
              <div className="relative w-full h-56">
                <Image
                  src={blog.imageUrl || "/placeholder.jpg"}
                  alt={blog.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Blog Content */}
              <div className="p-5">
                <h2 className="text-xl font-semibold mb-3">{blog.title}</h2>
                <p className="text-gray-600 text-sm line-clamp-3">
                  {blog.content}
                </p>

                {/* Read More */}
                <Link
                  href={`/blog/${blog.id}`}
                  className="inline-block mt-4 text-indigo-600 font-medium hover:underline"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">
            No blogs found.
          </p>
        )}
      </div>
    </div>
  );
}
