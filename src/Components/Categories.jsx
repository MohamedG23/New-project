import { selectcategory } from "..";

export default function Categories({ categorys }) {
  const {setcategorys} = selectcategory()
  return (
    <div className="w-full">
      <label className="flex gap-3 items-center w-full">
        <input onChange={()=>setcategorys(categorys.documentId)} type="radio" name="filter" />
        {categorys?.name}
      </label>
    </div>
  );
}
