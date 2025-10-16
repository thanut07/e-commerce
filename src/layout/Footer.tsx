import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <div className="w-full bg-[#f8cd42]">
      <div className="flex flex-wrap md:flex-nowrap justify-between p-8 gap-8 bg-primary text-black">
        <section className="w-full md:w-4/12 flex flex-col text-md">
          <p className="text-lg font-bold">about us</p>
          <div className="mt-2">
            <p className="">Detail</p>
          </div>
        </section>

        <section className="w-full md:w-3/12 flex flex-col text-md">
          <p className="text-lg font-bold">contat</p>
          <div className="mt-2 ">
            <Link target="blank" to="https://maps.app.goo.gl/zyrm3ksMroMCk9tJA">
              <div className="flex">
                <i className="fa-solid fa-location-dot mt-2"></i>
                <p className="ml-2">address</p>
              </div>
            </Link>
            <div>
              <Link
                target="blank"
                to="https://www.facebook.com/share/19atjEbM5m/"
              >
                <i className="fa-brands fa-facebook"></i>
                <span className="ml-2">Hugcodena Ja</span>
              </Link>
            </div>
            <div>
              <i className="fa-solid fa-phone "></i>
              <span className="ml-2">094 5700 9907</span>
            </div>
            <div>
              <i className="fa-solid fa-envelope"></i>
              <span className="ml-2">info@hugcode.co.th</span>{" "}
            </div>
          </div>
        </section>

        <section className="w-full md:w-3/12 flex flex-col">
          <p className="font-bold">work</p>
          <div className="mt-2 flex">
            <i className="fa-solid fa-clock mt-2"></i>
            <p className="ml-2">work</p>
          </div>
        </section>
      </div>
    </div>
  );
}
