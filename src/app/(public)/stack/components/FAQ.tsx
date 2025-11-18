import { FC } from "react";
import GradientTextComponent from "@/components/Text/GradientText";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface PageProps {}

const Page: FC<PageProps> = () => {
  const questionArr = [
    {
      id: 1,
      question: "Can the assessments be customized for my organization's needs?",
      answer: "Absolutely! Our platform allows you to customize assessments to align with your specific requirements, such as role-based skill sets, company values, and evaluation metrics.",
    },
    {
      id: 2,
      question: "How secure is the assessment process?",
      answer: "Absolutely! Our platform allows you to customize assessments to align with your specific requirements, such as role-based skill sets, company values, and evaluation metrics.",
    },
    {
      id: 3,
      question: "How accurate is the AI evaluation?",
      answer: "Absolutely! Our platform allows you to customize assessments to align with your specific requirements, such as role-based skill sets, company values, and evaluation metrics.",
    },
    {
      id: 4,
      question: "How are the assessments conducted?",
      answer: "Absolutely! Our platform allows you to customize assessments to align with your specific requirements, such as role-based skill sets, company values, and evaluation metrics.",
    }
  ];

  return (
    <div className="w-full h-[560px] flex flex-col gap-2 my-20">
      <p className="text-center text-[40px] font-bold mb-16">
        <GradientTextComponent text="Frequently asked questions" />
      </p>

      <Accordion type="single" collapsible className="w-[829px] mx-auto">
        {questionArr.map((question) => (
          <AccordionItem
            key={question.id}
            value={`item-${question.id}`}
            className="p-6 border border-[#8F949F] mb-1 rounded-xl"
          >
            <AccordionTrigger className="font-bold text-[18px] hover:no-underline">
              {question.question}
            </AccordionTrigger>
            <AccordionContent>
              {question.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

export default Page;