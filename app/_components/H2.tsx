import {JSX} from "react";

type Props = JSX.IntrinsicElements["h2"];

export default function H2({children, className, ...props}: Props) {

  return (
      <h2 className={`text-[40px] font-semibold leading-tight text-center sm:text-left ${className}`} {...props}>
        {children}
      </h2>
  );
};