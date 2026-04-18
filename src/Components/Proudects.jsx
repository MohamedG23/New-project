export default function Proudects({Prodect}) {
  return (
    <div>
      <div className="w-[266.33px] bg-[#F6F6F6] rounded p-4 flex flex-col gap-3">
        <img height={200} src={'http://localhost:1337'+ Prodect?.coverimg.url} className="w-[234.33px]"  />
        <h1>{Prodect.name}</h1>
        <p>
          $<del>{Prodect.originalprice}</del> {Prodect.discoundprice}
        </p>
        <button className="btn bg-black text-white w-full">Add To Card</button>
      </div>
    </div>
  );
}
