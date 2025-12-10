'use client'
import { Button } from "@/components/ui/button";
import { Input, } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {createSnippet} from '@/actions/index'
import React, { useActionState } from "react";

const CreatePageSnippet = () => {
    const [formStateData,action] = useActionState(createSnippet,{message : ""})
  return (
    <form className="w-3xl mx-auto"  action={action} >
      <div>
        <Label className=" mt-4 " >Title</Label>
        <Input className=" mt-2 "
          type="text"
          name="title"
          id="title"
          placeholder="Enter the Title"
        ></Input>
      </div>
      <div>
        <Label className=" mt-2 " >Code</Label>
        <Input className=" mt-2 "
          type="text"
          name="code"
          id="code"
          placeholder="Enter the code here"
        ></Input>
      </div>
      <Button className="mt-2"  type="submit" >Add</Button>
      <div className="mt-5" >
        {formStateData.message && <h1 className="bg-red-500 rounded-md p-2 text-zinc "  >{formStateData.message}</h1> }
      </div>
    </form>
  );
};

export default CreatePageSnippet;
