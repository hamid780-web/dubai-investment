import Image from "next/image";
import Link from "next/link";

const NavBarDesktop = () => {
  return (
    <nav className=" lg:px-16 xl:px-20 py-4 w-full hidden lg:flex fixed bg-black z-50">
      <div className="container ">
        <div className="flex items-center justify-between">
          <div className="w-[250px] lg:w-[365px] h-[60px] flex items-center">
            <Image
              src="/Images/nav-logo.png"
              alt="logo"
              width={364}
              height={64}
            />
          </div>

          <ul className="flex items-center gap-8 text-white font-medium font-dmsans  ">
            <li className="hover:text-primary hover:border-b-2 border-primary text-[16px] leading-[24px] ">
              <Link href="/home">Home</Link>
            </li>
            <li className="hover:text-primary hover:border-b-2 border-primary text-[16px] leading-[24px]  ">
              <Link href="/services">Why Investors</Link>
            </li>
            <li className="hover:text-primary hover:border-b-2 border-primary text-[16px] leading-[24px]  ">
              <Link href="/about us">About Us</Link>
            </li>
            <li className="hover:text-primary hover:border-b-2 border-primary text-[16px] leading-[24px]  ">
              <Link href="/contant">Contact Us</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavBarDesktop;
