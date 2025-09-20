import { Facebook, Github, Instagram, Twitter } from "lucide-react";
import Logo from "@/assets/images/logoIcon.png";
import { Link } from "react-router";

const Footer = () => {
  const footerNavs = [
    {
      href: "/",
      name: "Home",
    },
    {
      href: "/about",
      name: "About",
    },
    {
      href: "/products",
      name: "Products",
    },
  ];
  return (
    <footer className="container px-4 py-5 mx-auto md:px-8">
      <div className="max-w-lg sm:mx-auto sm:text-center">
        <Link to="/">
          {" "}
          <img src={Logo} className="w-32 mx-auto" />
        </Link>
        <p className="leading-relaxed text-[15px]">
          Your trusted online store for quality products at the best prices.
          Enjoy secure payments, fast delivery, and a smooth shopping
          experience—anytime, anywhere.
        </p>
      </div>
      <ul className="items-center justify-center mt-8 space-y-5 sm:flex sm:space-x-4 sm:space-y-0">
        {footerNavs.map((item, idx) => (
          <li key={idx} className=" hover:text-red-400">
            <Link to={item.href}> {item.name}</Link>
          </li>
        ))}
      </ul>
      <div className="mt-8 items-center justify-between sm:flex">
        <div className="mt-4 sm:mt-0 text-center">
          &copy; {new Date().getFullYear()} Ecommerce-Web All rights reserved.
        </div>
        <div className="mt-6 sm:mt-0">
          <ul className="flex items-center justify-center space-x-4">
            <li className="w-10 h-10 border rounded-full flex items-center justify-center">
              <Github />
            </li>

            <li className="w-10 h-10 border rounded-full flex items-center justify-center">
              <Twitter />
            </li>

            <li className="w-10 h-10 border rounded-full flex items-center justify-center">
              <Instagram />
            </li>

            <li className="w-10 h-10 border rounded-full flex items-center justify-center">
              <Facebook />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
