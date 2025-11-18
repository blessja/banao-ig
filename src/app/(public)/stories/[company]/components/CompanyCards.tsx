import Image from "next/image";
import { FC } from "react";
import fairmatic_logo from "@/assets/stories/fairmatic_logo.png";
import privado_logo from "@/assets/stories/privado_logo.png";
import vymo_logo from "@/assets/stories/vymo_logo.png";
import sigmoid_logo from "@/assets/stories/sigmoid_logo.png";
import billdesk_logo from "@/assets/stories/billdesk_logo.webp";
import postman_logo from "@/assets/stories/postman_logo.png";
import Link from "next/link";

interface pageProps {
  isSidebar: boolean;
  companyName?: any;
}

const page: FC<pageProps> = ({ isSidebar, companyName }) => {
  const current_name =
    companyName?.headline?.split(" ")[0]?.toLowerCase() || "";

  const storiesCards = [
    {
      company: "fairmatic",
      img: fairmatic_logo,
      title:
        "Fairmatic scales hiring with AI, filling specialized roles 50% faster",
      desription:
        "InterviewGod enabled Fairmatic to recruit top talent with a process as forward-thinking as their approach to commercial auto insurance. By ensuring unbiased, scalable, and efficient hiring, InterviewGod helped Fairmatic build a high-performing team to drive its mission of making roads safer.",
    },
    {
      company: "privado",
      img: privado_logo,
      title:
        "Privado accelerates recruitment, doubling hiring efficiency for niche tech roles",
      desription:
        "For Privado, InterviewGod wasn’t just a hiring tool but a strategic enabler of growth. By automating and optimizing their recruitment process, InterviewGod empowered Privado to focus on its core mission: building a safer, more private digital ecosystem.",
    },
    {
      company: "sigmoid",
      img: sigmoid_logo,
      title:
        "Sigmoid scales hiring with AI, filling specialized roles 50% faster",
      desription:
        "With InterviewGod, Sigmoid was able to scale its team of experts efficiently, enabling the company to deliver innovative, data-driven solutions for some of the world’s largest companies. The partnership set the foundation for Sigmoid’s continued success in turning data complexities into actionable strategies.",
    },
    {
      company: "vymo",
      img: vymo_logo,
      title: "Vymo scales hiring with AI, filling specialized roles 50% faster",
      desription:
        "With InterviewGod, Vymo streamlined its hiring process, enabling it to focus on building world-class sales automation tools. As Vymo continues to transform sales outcomes for leading financial institutions, its partnership with InterviewGod ensures it has the talent to scale its impact globally.",
    },
    {
      company: "billdesk",
      img: billdesk_logo,
      title:
        "Billdesk accelerates recruitment, doubling hiring efficiency for niche tech roles",
      desription:
        "InterviewGod empowered BillDesk to focus on driving FinTech innovation while efficiently scaling its team. With faster and more effective hiring, BillDesk continues to simplify digital payments for millions, maintaining its leadership in the industry.",
    },
    {
      company: "postman",
      img: postman_logo,
      title:
        "Postman scales hiring with AI, filling specialized roles 50% faster",
      desription:
        "InterviewGod’s AI-powered platform provided the precision, speed, and scalability Postman needed to support its mission of transforming API development. With a stronger, globally distributed team, Postman continues to lead the way in building better APIs, faster.",
    },
  ];

  return (
    <>
      {isSidebar
        ? storiesCards
            .filter((e) => e.company.toLowerCase() !== current_name)
            .map((e, index) => (
              <Link
                key={index}
                href={`/stories/${e.company}`}
                className="w-full h-[284px] border-b-[2px] flex flex-col justify-between"
              >
                <div className="w-full h-[244px] flex flex-col gap-3">
                  <div className="w-full h-[184px] flex justify-center items-center border border-[#E8F0FE] rounded-[16px]">
                    <Image
                      className="w-[237px] object-cover"
                      src={e.img}
                      alt=""
                    />
                  </div>

                  <p className="font-[600] text-[#3F495B] pl-2">{e.title}</p>
                </div>

                <p className="bg-gradient-to-r from-[#6F0CD3] to-[#39B4BF]"></p>
              </Link>
            ))
        : storiesCards.map((story, index) => (
            <Link
              key={index}
              href={`/stories/${story.company}`}
              className="w-[438px] h-fit flex flex-col gap-3"
            >
              <div className="w-full h-[200px] bg-[#EBEFF5] flex justify-center items-center">
                <div className="">
                  <Image
                    className="w-[247px] object-cover"
                    src={story.img}
                    alt="Description of the image"
                  />
                </div>
              </div>

              <div className="text-[20px] font-[500] pt-2">{story.title}</div>

              <div>{story.desription}</div>
            </Link>
          ))}
    </>
  );
};

export default page;
