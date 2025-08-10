import prismaClient from "@/services/prisma";



export async function  createBlog(x: any, args: any) {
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
}

export async function getElementbyId(x:any ,args:any){
      const  id =args.id
      const blog=await prismaClient.blog.findUnique({
        where:{
            id:id
        }
      })
    return blog;
}

export async function getBlogbySearch(x:any ,args:any){
      const q  =args?.q || " " ; 
      const blog=await prismaClient.blog.findMany({
        where:{
             title:{
                contains:q,
                mode:'insensitive'
             }
        }
      })
    return blog;
}
export async function updateBlog(x: any, args: {
  id: string,
  title: string,
  content: string,
  imageUrl: string,
}) {
  const dataToSave = {
    title: args.title,
    content: args.content,
    imageUrl: args.imageUrl,
  };

  try {
    const updatedBlog = await prismaClient.blog.update({
      where: { id: args.id },
      data: dataToSave,
    });

    return updatedBlog;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to update blog");
  }
}
