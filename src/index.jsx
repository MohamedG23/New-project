import { create } from "zustand";

export const selectcategory = create((set)=>({
    value: '' ,
    setcategorys : (documentId)=>set(()=> ({value:documentId}))
}))