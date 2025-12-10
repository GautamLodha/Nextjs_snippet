"use server"

import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"

export async function saveSnippet(id:number,code : string) {
    await prisma.snippet.update({where : {id},data : {code}})
    redirect(`/snippet/${id}`)
}
export async function deleteSnippet(id:number) {
    await prisma.snippet.delete({where : {id}})
    redirect('/');
}
export async function createSnippet(prevState : {message : string},formData : FormData){
        const title = formData.get('title') as string ;
        const code = formData.get('code') as string ;
        if(typeof title !== 'string' || title.length < 4){
            return {message : "Title is required"}
        }
        if(typeof code !== 'string' || code.length <= 4){
            return {message : "code is required"}
        }
        const snippet = await prisma.snippet.create({data :{
          title,code
        }})
        console.log("created snipppet : ",snippet);
        redirect('/')
        
    }