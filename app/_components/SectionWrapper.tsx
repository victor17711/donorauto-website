import {JSX} from "react";

type SectionProps = JSX.IntrinsicElements["section"];

interface Props extends SectionProps {
  extended?: boolean,
}

export default function SectionWrapper({className, children, extended}: Props) {

 return (
  <section className={`px-3 relative overflow-hidden z-10 ${extended ? "md:px-8 xl:px-28 2xl:px-36" : "md:px-5 xl:px-20 2xl:px28"} ${className}`}>
    {children}
  </section>
 );
};