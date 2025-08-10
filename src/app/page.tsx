//@ts-nocheck
import Link from "next/link";
import gqlClient from "@/services/gql";
import { gql } from "graphql-request";
import Header from "./_components/Header";
import DeleteButton from "./_components/deletbutton";
import EditBlogDialog from "./_components/editBlog";

const GET_BLOGS = gql`
  query Blogs {
    blogs {
      content
      id
      imageUrl
      title
    }
  }
`;

export default async function Home() {
  const blogs = await gqlClient.request(GET_BLOGS);
  const data = blogs?.blogs;

  return (
    <>
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Latest Blogs</h1>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data?.map((elem) => (
            <div
              key={elem.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              <img
                src={elem.imageUrl}
                alt={elem.title}
                className="w-full h-48 object-cover"
              />

              <div className="p-4">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  {elem.title}
                </h2>
                <p className="text-gray-600 text-sm line-clamp-3">
                  {elem.content}
                </p>
              </div>

              <div className="px-4 pb-4 flex gap-2">
                <Link
                  href={`/blog/${elem.id}`}
                  className="mt-2 w-full bg-indigo-500 hover:bg-indigo-600 text-white py-2 px-4 rounded-lg transition text-center"
                >
                  Read More
                </Link>
                <EditBlogDialog blog={elem}/>
                <DeleteButton id={elem.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
