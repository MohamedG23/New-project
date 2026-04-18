import axios from "axios";
import { div, label, map } from "motion/react-client";
import { useEffect, useState } from "react";
import Categories from "../Components/Categories";
import Proudects from "../Components/Proudects";
import { selectcategory } from "..";

export default function Home() {
  const [category, setcategory] = useState([]);
  const [search, setsearch] = useState("");
  const [view, setview] = useState([]);
  const [proudect, setproudect] = useState([]);
  const { value , setcategorys} = selectcategory();

  useEffect(() => {
    let final = category.filter((el) =>
      el.name.toLowerCase().includes(search.toLowerCase()),
    );
    setview(final);
  }, [search]);

  useEffect(() => {
    //this for api nameofcategory
    let domain = "http://localhost:1337";
    let endpoint = "/api/nameofcategories";
    let url1 = domain + endpoint;
    axios.get(url1, { params: { populate: "*" } }).then((res) => {
      setcategory(res.data.data);
      setview(res.data.data);
    });

    //this for api category
    let domain2 = "http://localhost:1337";
    let endpoint2 = "/api/categories";
    let url2 = domain2 + endpoint2;
    axios.get(url2, { params: { populate: "*" } }).then((res) => {
      setproudect(res.data.data);
    });
  }, []);

  useEffect(() => {
    if (value) {
      let domain = "http://localhost:1337";
      let endpoint = "/api/nameofcategories/";
      let url = domain + endpoint + value;
      axios
        .get(url, {
          params: {
            populate: {
              categories: {
                populate: "*",
              },
            },
          },
        })
        .then((res) => {
          setproudect(res.data.data.categories);
          console.log(res.data.data.categories);
        });
    } else {
      let domain2 = "http://localhost:1337";
      let endpoint2 = "/api/categories";
      let url2 = domain2 + endpoint2;
      axios.get(url2, { params: { populate: "*" } }).then((res) => {
        setproudect(res.data.data);
      });
    }
  }, [value]);
  return (
    <div className="flex flex-col md:flex-row items-center md:items-start py-5 ">
      <details
        className="collapse bg-base-100 border border-base-300 w-[256px]"
        name="my-accordion-det-1"
        open
      >
        <summary className="collapse-title font-semibold">Categories</summary>
        <div className="collapse-content text-sm flex flex-col gap-4">
          <label className="input">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input
              onKeyUp={(event) => setsearch(event.target.value)}
              type="search"
              required
              placeholder="Search"
            />
          </label>

          <div className="w-full">
            <label className="flex gap-3 items-center w-full">
              <input
                onChange={() => setcategorys()}
                type="radio"
                name="filter"
              />
              All Categories
            </label>
          </div>

          {view?.map((el) => (
            <Categories key={el.documentId} categorys={el} />
          ))}
        </div>
      </details>

      <div className=" p-4 grow">
        <h1 className="pb-4">Available Products:</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {proudect?.map((el) => (
            <Proudects key={el.documentId} Prodect={el} />
          ))}
        </div>
      </div>
    </div>
  );
}
