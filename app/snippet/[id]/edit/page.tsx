import EditorSnippet from '@/components/EditorSnippet'
import { prisma } from '@/lib/prisma'
import React from 'react'
import SnippetNotFound from './not-found'

const EditPage = async ({params} : {params : Promise<{id : string}>}) => {
    const id = Number((await params).id)
    const snippet = await prisma.snippet.findUnique({where : {id}})
    if(!snippet)return <SnippetNotFound></SnippetNotFound>
  return (
    <div>
        <EditorSnippet snippet = {snippet} ></EditorSnippet>
    </div>
  )
}

export default EditPage