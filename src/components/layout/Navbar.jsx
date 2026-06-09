"use client";

import Logo from "@/components/common/Logo";
import NavMenu from "./NavMenu";
import MobileNav from "@/components/layout/MobileNav";
import SwitchLang from "@/components/SwitchLang";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
  <header className="w-full flex justify-center pt-5 px-5 ">
      <div className="w-full flex items-center justify-between lg:hidden">
        <div className="flex items-center">
          <Logo width={45} height={45} />
        </div>
        <MobileNav />
      </div>

      <div className="hidden lg:flex w-full max-w-[1150px] items-center justify-between rounded-[100px] border border-[#DEE5ED] bg-white pl-[24px] pr-[16px] py-[8px] shadow-sm">
        <div className="flex-shrink-0 flex items-center"><Logo width={45} height={45} /></div>
        <div className="flex-grow flex justify-center"><NavMenu /></div>
        <div className="flex-shrink-0 flex items-center"><SwitchLang /></div>
      </div>
    </header>
  );
}