import { IoIosMail, IoLogoLinkedin, IoLogoFacebook } from "react-icons/io";
import { FaXTwitter } from "react-icons/fa6";
import Logo from "../logo/Logo";

const Footer = () => {
  return (
    <div className="bg-[#403d39]">
      <section className="container mx-auto px-4 py-20 grid xl:grid-cols-5 gap-12">
        <div className="col-span-2">
          <div className="w-max bg-white mb-4 px-4 rounded-2xl">
            <Logo></Logo>
          </div>
          <p className="text-sm font-normal tracking-normal text-gray-300 mb-8">
            Toyzzz is your one-stop online marketplace for toys that spark joy
            and creativity! From classic favorites to the latest trends, we
            bring you a wide range of high-quality toys for kids of all ages.
            Shop securely, enjoy great deals, and let the fun begin — only at
            Toyzzz.
          </p>

          <div>
            <h4 className="text-base font-medium text-white mb-2">
              Email & Social Links
            </h4>
            <div className="flex items-center gap-6">
              <a href="https://workspace.google.com/gmail/">
                <IoIosMail color="white" size={32}></IoIosMail>
              </a>
              <a href="https://www.linkedin.com">
                <IoLogoLinkedin color="white" size={26}></IoLogoLinkedin>
              </a>
              <a href="https://x.com">
                <FaXTwitter color="white" size={24}></FaXTwitter>
              </a>
              <a href="https://www.facebook.com">
                <IoLogoFacebook color="white" size={26}></IoLogoFacebook>
              </a>
            </div>
          </div>
        </div>
        <div className="col-span-3 flex flex-wrap justify-between gap-6">
          <div>
            <h4 className="text-base font-medium text-white mb-4">Explore</h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a className="text-sm font-normal text-gray-300" href="">
                  Toys
                </a>
              </li>
              <li>
                <a className="text-sm font-normal text-gray-300" href="">
                  Newsletters
                </a>
              </li>
              <li>
                <a className="text-sm font-normal text-gray-300" href="">
                  Events
                </a>
              </li>
              <li>
                <a className="text-sm font-normal text-gray-300" href="">
                  Gallery
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-base font-medium text-white mb-4">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a className="text-sm font-normal text-gray-300" href="">
                  Terms and Conditions
                </a>
              </li>
              <li>
                <a className="text-sm font-normal text-gray-300" href="">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a className="text-sm font-normal text-gray-300" href="">
                  FAQ
                </a>
              </li>
              <li>
                <a className="text-sm font-normal text-gray-300" href="">
                  Blog
                </a>
              </li>
              <li>
                <a className="text-sm font-normal text-gray-300" href="">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-base font-medium text-white mb-4">About</h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a className="text-sm font-normal text-gray-300" href="">
                  Community
                </a>
              </li>
              <li>
                <a className="text-sm font-normal text-gray-300" href="">
                  Sellers
                </a>
              </li>
              <li>
                <a className="text-sm font-normal text-gray-300" href="">
                  Support
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <hr className="container mx-auto border-gray-50" />
      <section className="container mx-auto p-4">
        <p className="text-xs text-center text-white">
          Copyrights &copy; 2025 - All rights reserved.
        </p>
      </section>
    </div>
  );
};

export default Footer;
