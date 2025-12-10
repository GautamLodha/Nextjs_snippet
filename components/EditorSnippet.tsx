'use client'
import { Editor } from '@monaco-editor/react'
import type { Snippet } from '@/lib/generated/prisma/client'
import React, { useState } from 'react'
import { Button } from './ui/button'
import {saveSnippet} from '../actions/index'

const EditorSnippet = ({snippet} : {snippet : Snippet}) => {
    const [code,setCode]  = useState(snippet.code)
    const saveSnippetAction = saveSnippet.bind(null,snippet.id,code)
  return (
    <div className='w-3xl mx-auto mt-5' >
        <div className='mb-10 ' >
          <form className='flex items-center justify-between' action={saveSnippetAction} >
            <h1>Your code Editor :</h1>
            <Button type='submit' >Save</Button>
          </form>
        </div>
         <Editor onChange={(e:string = "")=>setCode(e)} height="90vh" defaultLanguage='javascript' defaultValue={code} />;
    </div>
  )
}

export default EditorSnippet