import {HiOutlinePhone} from "react-icons/hi";
import {IoLocationOutline} from "react-icons/io5";
import {MdOutlineEmail} from "react-icons/md";

export default function TopContactBox() {

  return (
      <div className="bg-primary w-full h-10 flex justify-between px-2 md:px-12 xl:px-36 2xl:px-44 items-center text-[10px] sm:text-sm">
        <div className="flex gap-1 md:gap-2 items-center">
          <IoLocationOutline size={16}/>
          Str. Petru Rareș 77/1, Chișinău
        </div>
        <div className="flex gap-1 sm:gap-4 items-center">
          <div className="flex items-center gap-2">
            <HiOutlinePhone size={16}/>
            +373 206-214-2298
          </div>
          <div className="flex items-center gap-2">
            <MdOutlineEmail size={16}/>
            support@donorauto.md
          </div>
        </div>
      </div>
  );
};