import Image from "next/image";
import { FC } from "react";
import bullseye from "@/assets/stack/icons/bullseye.svg";
import note from "@/assets/stack/icons/note.svg";
import layer from "@/assets/stack/icons/layer.svg";
import bolt from "@/assets/stack/icons/bolt.svg";
import GradientTextComponent from "@/components/Text/GradientText";

type Why = {
  title: string;
  subTitle: string;
};

type pageProps = {
  pageData: {
    whyTitle: string;
    why: Why[];
  };
};

const page: FC<pageProps> = ({ pageData }) => {
  // 1. Define your card data as an array of objects
  // const cardData = [
  //   {
  //     id: 1,
  //     icon: bullseye,
  //     alt: "sale-revenue",
  //     title: "Increases Sales & Revenue",
  //     content: "Creates new revenue streams and expands the customer base",
  //   },
  //   {
  //     id: 2,
  //     icon: note,
  //     alt: "note-icon",
  //     title: "Enhances Brand Presence",
  //     content: "Positions your business as a market leader",
  //   },
  //   {
  //     id: 3,
  //     icon: layer,
  //     alt: "Drives Innovation & Market Expansion",
  //     title: "Drives Innovation & Market Expansion",
  //     content: "Helps enter new industries, regions, and customer segments",
  //   },
  //   {
  //     id: 4,
  //     icon: bolt,
  //     alt: "Builds Long-Term Relationships",
  //     title: "Builds Long-Term Relationships",
  //     content:
  //       "Strengthens partnerships with clients, investors, and stakeholders",
  //   },
  // ];

  return (
    <div className="flex flex-col w-[1064px] mt-48 font-inter mx-auto justify-center">
      {/* Heading */}
      <div className="w-full h-13">
        <h1 className="font-bold tracking-[-2%] text-center text-[40px]">
          <GradientTextComponent text={pageData?.whyTitle} />
        </h1>
      </div>

      {/* Cards container with flex */}
      <div className="w-full flex flex-wrap justify-center gap-6 mt-[calc(108px-52px)]">
        {pageData?.why?.map((item, index) => {
          // Calculate if this is the last item and there's an odd count
          const isLastItemInOddCount =
            index === pageData?.why?.length - 1 &&
            pageData?.why?.length % 2 !== 0;

          return (
            <div
              key={index}
              className={`
            w-[520px] min-h-[146px] border border-[#9DA2AB] rounded-2xl flex gap-1
            ${isLastItemInOddCount ? "mx-auto" : ""}
          `}
            >
              <div className="mt-8 ml-6 mr-4">
                <div style={{ width: "48px", height: "48px" }}>
                  <Image
                    src={
                      index == 0
                        ? bullseye
                        : index == 1
                        ? note
                        : index == 2
                        ? layer
                        : index == 3
                        ? bolt
                        : bullseye
                    }
                    alt={item?.title}
                    width={48}
                    height={48}
                  />
                </div>
              </div>
              <div className="mt-8 mb-6 flex flex-col">
                <div className="mb-2">
                  <span className="font-bold tracking-[-1%] text-gray-800 text-[20px] leading-[30px] block">
                    {item?.title}
                  </span>
                </div>
                <div>
                  <span className="text-[16px] leading-[24px] tracking-[-1%] block">
                    {item?.subTitle}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default page;
