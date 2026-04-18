
export default function Categories({categorys}) {
  return (
    <div className="w-full">
        <label className="flex gap-3 items-center w-full">
            <input type="radio" name="filter" />
            {categorys?.name}
        </label>
    </div>
  )
}
