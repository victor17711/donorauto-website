import {JSX} from "react";

type divProps = JSX.IntrinsicElements["div"]

interface Props extends divProps {
  rotate?: number,
  size?: number,
  transparent?: boolean
}

export default function Ellipse({rotate, size, className, transparent, ...props}: Props) {

 return (
  <div
      className={`absolute z-0 rounded-full bg-gradient-to-r from-[#EE4343] to-[#EE4343]/0 ${transparent ? "opacity-50" : ""} ${className}`}
      style={{rotate: `${rotate || 60}deg`, width: size, height: size}}
      {...props}
  >
  </div>
 );
};