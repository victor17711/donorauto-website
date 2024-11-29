import SectionWrapper from "@/app/_components/SectionWrapper";
import H2 from "@/app/_components/H2";
import {Button} from "@nextui-org/react";
import ApplicationsList from "@/app/(pages)/services/careers/_components/ApplicationsList";
import {plusJakartaSansFont} from "@/app/lib/fonts";
import {Metadata} from "next";
import {seoMetaData} from "@/app/lib/seo/metadata";

export const metadata: Metadata = seoMetaData?.careers;

const applicationsList = [
  {
    id: 'dsdfh232',
    title: "Şofer Evacuator",
    description: "DESPRE JOB:\n" +
        "Suntem în căutare de un lider , care va gestiona magazinul nostrum din or. Cahul. În calitate de manager a magazinului vei fi responsabil de toate procesele magazinului, vei gestiona echipa de lucru cu care vei realiza planul de vânzări.\n" +
        "\n" +
        "BENEFICII: - Salariu și premii, transparente achitate în termen; - Premii de performanță; - Bonus pentru fidelitate; - Mediu interesant de lucru ; - Cadouri de sarbatori; - Concediu 2 ori pe an; - Training de inițiere;\n" +
        "-Traininguri de dezvoltare personală și profesională;"
  },
  {
    id: 'fosduf8sd',
    title: "Muncitor spălătorie auto",
    description: "DESPRE JOB:\n" +
        "Suntem în căutare de un lider , care va gestiona magazinul nostrum din or. Cahul. În calitate de manager a magazinului vei fi responsabil de toate procesele magazinului, vei gestiona echipa de lucru cu care vei realiza planul de vânzări.\n" +
        "\n" +
        "BENEFICII: - Salariu și premii, transparente achitate în termen; - Premii de performanță; - Bonus pentru fidelitate; - Mediu interesant de lucru ; - Cadouri de sarbatori; - Concediu 2 ori pe an; - Training de inițiere;\n" +
        "-Traininguri de dezvoltare personală și profesională;"
  },
  {
    id: 'sdff98sfdj',
    title: "Mecanic auto",
    description: "DESPRE JOB:\n" +
        "Suntem în căutare de un lider , care va gestiona magazinul nostrum din or. Cahul. În calitate de manager a magazinului vei fi responsabil de toate procesele magazinului, vei gestiona echipa de lucru cu care vei realiza planul de vânzări.\n" +
        "\n" +
        "BENEFICII: - Salariu și premii, transparente achitate în termen; - Premii de performanță; - Bonus pentru fidelitate; - Mediu interesant de lucru ; - Cadouri de sarbatori; - Concediu 2 ori pe an; - Training de inițiere;\n" +
        "-Traininguri de dezvoltare personală și profesională;"
  },
  {
    id: 'kl0s0df8',
    title: "Manager asigurări",
    description: "DESPRE JOB:\n" +
        "Suntem în căutare de un lider , care va gestiona magazinul nostrum din or. Cahul. În calitate de manager a magazinului vei fi responsabil de toate procesele magazinului, vei gestiona echipa de lucru cu care vei realiza planul de vânzări.\n" +
        "\n" +
        "BENEFICII: - Salariu și premii, transparente achitate în termen; - Premii de performanță; - Bonus pentru fidelitate; - Mediu interesant de lucru ; - Cadouri de sarbatori; - Concediu 2 ori pe an; - Training de inițiere;\n" +
        "-Traininguri de dezvoltare personală și profesională;"
  },
  {
    id: 'sdlkf89fs',
    title: "Contabil șef",
    description: "DESPRE JOB:\n" +
        "Suntem în căutare de un lider , care va gestiona magazinul nostrum din or. Cahul. În calitate de manager a magazinului vei fi responsabil de toate procesele magazinului, vei gestiona echipa de lucru cu care vei realiza planul de vânzări.\n" +
        "\n" +
        "BENEFICII: - Salariu și premii, transparente achitate în termen; - Premii de performanță; - Bonus pentru fidelitate; - Mediu interesant de lucru ; - Cadouri de sarbatori; - Concediu 2 ori pe an; - Training de inițiere;\n" +
        "-Traininguri de dezvoltare personală și profesională;"
  },
]

export default async function Page() {

 return (
  <SectionWrapper className="mt-16 mb-8">
    <H2 className="text-center">
      Cariera ta la Donor Auto
    </H2>
    <div className="rounded-default relative flex justify-end items-center p-6 md:p-8 bg-primary bg-[url(/careers-background.png)] bg-no-repeat min-h-[360px] mt-20">
      <div className="absolute left-0 top-0 z-10 h-full w-full bg-black/60 lg:bg-transparent"></div>
      <div className={`${plusJakartaSansFont.className} relative z-20 flex flex-col gap-3 max-w-[460px]`}>
        <h3 className={`font-semibold text-[32px]`}>
          Crează o carieră de succes impreună cu Donor Auto !
        </h3>
        <p className="w-[70%]">
          Aplică la job-urile vacante sau sună-ne chiar acum si fă parte din familia noastră !
        </p>
        <Button
          radius="full"
          className="bg-white text-primary self-start px-10 font-semibold"
        >
          060 960 960
        </Button>
      </div>
    </div>
    <ApplicationsList className="mt-10" applications={applicationsList} />
  </SectionWrapper>
 );
};