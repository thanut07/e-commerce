import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
interface IData {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export default function Home() {
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<IData[]>([]);
  const [fav, setFav] = useState<number[]>([]);
  const toggleFav = (id: number) => {
    setFav((prev) =>
      prev.includes(id)
        ? prev.filter((itemId) => itemId !== id)
        : [...prev, id]
    );
  };

  useEffect(() => {
    setLoading(true);
    fetch('https://fakestoreapi.com/products')
      .then((res) => {
        setLoading(false);
        return res.json();
      })
      .then((res) => {
        setData(res);
        console.log(res);
        setLoading(false);
      })
      .catch((err) => {
        console.log("fetch error", err);
      });
  }, [])

  return (
    <div className="w-full grid-cols-4 items-center">
      {loading ? (
        <div className="">
          <i className="fa-solid fa-spinner text-xl text-yellow-400 animate-spin"></i>
        </div>
      ) : (
        <section className="w-full px-2 lg:px-10">
          <h1 className="font-bold">Browse All Products</h1>
          <div className="w-full flex flex-wrap items-stretch my-8 gap-y-10">
            {data.map((item) => (
              <div key={item.id} className="p-2 w-6/12 lg:w-4/12 flex justify-center relative" >
                <Link to={`detail/${item.id}`} className="w-full rounded-lg flex flex-col items-center justify-center px-4 lg:px-12">
                  <img src={item.image} className="w-24 h-28" />
                  <div className="w-full flex flex-col items-start gap-y-2">
                    <p className="text-start text-xs lg:text-base font-bold w-full truncate">{item.title}</p>
                    <div className="w-full flex flex-wrap justify-between">
                      <p className="w-full lg:w-8/12 text-black/70 text-xs lg:text-base truncate">{item.description}</p>
                      <p className="text-end text-xs lg:text-base w-full lg:w-4/12 truncate"> ${item.price} </p>
                    </div>
                    <p className="w-fit bg-orange-300 text-center py-1 px-2 rounded-full truncate text-xs lg:text-base">{item.category}</p>
                  </div>
                </Link>
                <i
                  className={`absolute top-0 right-0 z-30 cursor-pointer ${fav.includes(item.id) ? "fa-solid fa-heart text-rose-400" : "fa-regular fa-heart text-black"}`}
                  onClick={() => toggleFav(item.id)}
                >
                </i>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
