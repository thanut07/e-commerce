import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

interface IData {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export default function Detail() {
  const { id } = useParams(); // ดึง id จาก URL /detail/5
  const [item, setItem] = useState<IData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (!id) return; // ถ้าไม่มี id ใน URL ให้ return

    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setItem(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch detail error:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <i className="fa-solid fa-spinner text-xl text-yellow-400 animate-spin"></i>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p>Product not found</p>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col py-10 px-6">
      <div className="w-full mt-8 flex flex-col justify-center">
        <p className="w-fit text-sm bg-yellow-400 px-3 py-1 rounded-full mb-3">{item.category}</p>
        <div className="flex flex-wrap justify-center mt-10">
          <img src={item.image} className="w-6/12 md:w-3/12 xl:w-2/12 object-contain mb-6" />
          <div className="w-full md:w-6/12 flex flex-col justify-center md:ml-20">
            <h1 className="text-xl md:text-2xl font-bold mb-2 text-start">{item.title}</h1>
            <p className="text-gray-600 text-sm mb-2 text-start">{item.description}</p>
            <p className="text-lg md:text-xl font-semibold text-green-600">${item.price}</p>
          </div>
        </div>

        <Link to="/" className="w-full flex justify-end">
          <button className="btn-base w-fit bg-yellow-400"> Back </button>
        </Link>
      </div>
    </div>
  );
}
