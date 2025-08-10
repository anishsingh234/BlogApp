//@ts-nocheck
import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { ApolloServer } from "@apollo/server";
import { NextRequest } from "next/server";
import { gql } from "graphql-request";
import { getBlogbySearch, getElementbyId, updateBlog } from "./resolver/blog";
import prismaClient from "@/services/prisma";

const blog = {
  id: "101",
  title: "Title 1",
  content: "lorem Ipsum",
  createdAt: "1000-02-11",
};

const typeDefs = gql`
  type Query {
    hello: String
    blog(id: String): Blog
    blogs(q: String): [Blog]
    blogseo(q: String): [Blog]
  }
  type Mutation {
    createBlog(title: String, content: String, imageUrl: String): Blog!
    deleteBlog(id: String): Boolean
    updateBlog(
      id: String
      title: String
      content: String
      imageUrl: String
    ): Blog,
    signUpUser(name:String! ,email:String!,password:String!):Boolean
    loginUser(email:String!,password:String!):Boolean
  }
  type Blog {
    id: String
    title: String
    content: String
    imageUrl: String
  }
  type User{
    id:String,
    name:String,
    email:String,
    password:String
  }`;

const resolvers = {
  Query: {
    hello: () => "Hello World",
    blog: getElementbyId,
    blogs: async () => {
      const data = await prismaClient.blog.findMany();
      return data;
    },
    blogseo: getBlogbySearch,
  },
  Mutation: {
    createBlog: async (x: any, args: any) => {
      const blogToSave = {
        title: args.title,
        content: args.content,
        imageUrl: args.imageUrl,
      };
      try {
        const blog = await prismaClient.blog.create({
          data: blogToSave,
        });
        return blog;
      } catch (error) {
        return false;
      }
    },
    deleteBlog: async (x: any, args: any) => {
      const id = args.id;
      try {
        const blog = await prismaClient.blog.delete({
          where: {
            id: id,
          },
        });
        return true;
      } catch (error: any) {
        return false;
      }
    },
    updateBlog
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});
const handler = startServerAndCreateNextHandler<NextRequest>(server, {
  context: async (req) => ({ req }),
});

export { handler as GET, handler as POST };
