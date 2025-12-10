import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { Label } from "@radix-ui/react-label";
// import {deleteSnippet} from '../../../actions/index'
import * as actions from '@/actions/index'
import Link from "next/link";
import React from "react";
import SnippetNotFound from "./edit/not-found";
import { notFound } from "next/navigation";
type snippetDetailProps = {
  params: Promise<{ id: string }>;
};
const SnippetDetailPage = async ({ params }: snippetDetailProps) => {
  const id = Number((await params).id);
  console.log(id);
  
  const snippet = await prisma.snippet.findUnique({ where: { id } });
  const deleteSnippetActions = actions.deleteSnippet.bind(null,id)

  // await new Promise((r)=>setTimeout(r,2000));

  return <div className="w-3xl mx-auto mt-10">
    {snippet ? 
      <div>
        <div className=" flex items-center justify-between mb-5 " >
            <h1>{snippet.title}</h1>
            <div className=" flex items-center gap-4 " >
                <Link href={`/snippet/${id}/edit`} ><Button variant={'link'} >Edit</Button></Link>
                <Button onClick={deleteSnippetActions} variant={'destructive'} >Delete</Button>
            </div>
        </div>
        
        <p className=" bg-zinc-400 rounded-md p-2 " >{snippet.code}</p>
      </div>
      : notFound() }
  </div>;
};

export default SnippetDetailPage;
