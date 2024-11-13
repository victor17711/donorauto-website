"use client"

import {JSX, useState} from "react";
import {Accordion, AccordionItem, Divider} from "@nextui-org/react";
import {FaMinus, FaPlus} from "react-icons/fa";

type Question = {
  title: string,
  text: string
}
type DivProps = JSX.IntrinsicElements["div"];
interface Props extends DivProps {
  questions: Question[]
}

export default function FaqAccordion({questions}: Props) {
  const [selected, setSelected] = useState<number>();

 return (
  <div>
    <Accordion
        variant="splitted"
        className="gap-4 flex"
        showDivider
        onSelectionChange={(value) => {
          if (value === "all") return;
          const key = Array.from(value.keys())[0];

          if (key === undefined) {
            setSelected(undefined);
          } else {
            setSelected(parseInt(key.toString()));
          }
        }}
    >
      {questions.map(({title, text}, index) =>
        <AccordionItem
            key={index}
            title={title}
            indicator={index === selected ? <FaMinus color="white" className="rotate-90" size={14}/> : <FaPlus color="white" size={14}/>}
            classNames={{
              base: `rounded-default ${index === selected ? "bg-primary" : "bg-[#252525]"}`,
              trigger: `${index === selected && "pb-0"}`
            }}
        >
          <Divider />
          <p className="py-5">
            {text}
          </p>
        </AccordionItem>
      )}
    </Accordion>
  </div>
 );
};