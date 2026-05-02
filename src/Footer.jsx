import { FaTwitter } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";

export default function Footer() {
  return (
    <div className="bg-black mt-4 py-10 text-center" >

        <div className=" text-gray-500 font-myfont flex flex-col md:flex-row items-center gap-5 justify-around ">
        <div className=" flex flex-col gap-4 md:w-[384px]">
            <img className=" text-centr w-[65px]" src="Logo2.png" alt="img" />
            <p>We are a residential interior design firm located in Portland. Our boutique-studio offers more than</p>
        </div>
        <div className="flex flex-col gap-3">
            <h1 className="text-white">Services</h1>
            <a href="#">Bonus program</a>
            <a href="#">Gift cards</a>
            <a href="#">Credit and payment</a>
            <a href="#">Service contracts</a>
            <a href="#">Non-cash account</a>
            <a href="#">Payment</a>
        </div>
        <div className="flex flex-col gap-3">
            <h1 className="text-white">Assistance to the buyer</h1>
            <a href="#">Find an order</a>
            <a href="#">Terms of delivery</a>
            <a href="#">Exchange and return of goods</a>
            <a href="#">Guarantee</a>
            <a href="#">Frequently asked questions</a>
            <a href="#">Terms of use of the site</a>
        </div>
        </div>

        <div className="text-white flex gap-5 py-10 px-25">
            <FaTwitter className="w-4" />
            <FaFacebookF className="w-4" />
            <FaTiktok className="w-4" />
            <FaInstagram className="w-4" />

        </div>
    </div>
  )
}
