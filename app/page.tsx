import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";

export default async function Home() {
  const snippets = await prisma.snippet.findMany();
  return (
    <div className=" " >
      <div className=" flex items-center mx-auto justify-between w-3xl " >
      <h1>Snippets</h1>
      <Link href={'/snippet/new'} ><Button>New</Button></Link>
      </div>
      <div className=" mt-10 " >
        {
          snippets.map((snippet)=>(
            <div key={snippet.id} className="flex items-center mx-auto justify-between w-3xl bg-zinc-400 rounded-md  p-2" >
              <h1>{snippet.title}</h1>
              <Link href={`/snippet/${snippet.id}`} ><Button variant={'link'} >View</Button></Link> 
            </div>
          ))
        }
      </div>
    </div>
  );
}
