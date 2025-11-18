import Button from "@/components/Button/Button";
import SecondaryDropdown from "@/components/Dropdown/SecondaryDropdown";
import SliderComponent from "@/components/Slider/SliderComponent";
import { Topic } from "@/lib/interfaces";
import { ChartBarIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import Codinground from "../../components/CodingRound2";
import { CustomSpinner } from "@/svg";
import { useParams } from "next/navigation";

interface Tab2Props {
  topics: Topic[];

  assessmentDetails: {
    id: number;
    difficulty_level: number;
    no_of_questions: number;
  }[];
  onAssessmentDetailChange: (id: number, field: string, value: number) => void;
  createAssessment: any;
  // loading: any;
}

const integrateTopicsAndDetails = (
  topics: Topic[],
  assessmentDetails: {
    id: number;
    difficulty_level: number;
    no_of_questions: number;
  }[]
) => {
  return assessmentDetails.map((detail) => {
    const topic = topics.find((t) => t.id === detail.id);
    return {
      ...detail,
      topic_name: topic ? topic.topic_name : "Unknown Topic",
      role_id: topic ? topic.role_id : -1,
      total_no_of_questions: topic ? topic?.questions?.length : 0,
    };
  });
};

const Tab2: React.FC<Tab2Props> = ({
  topics,
  assessmentDetails,
  onAssessmentDetailChange,
  createAssessment,
  // loading,
}) => {
  const integratedDetails = integrateTopicsAndDetails(
    topics,
    assessmentDetails
  );

  const [codingRoundEnabled, setCodingRoundEnabled] = useState<boolean>(false);
  const [codingRoundQuestions, setCodingRoundQuestions] = useState<string>("1");
  const [codingRoundTopics, setCodingRoundTopics] = useState<string[]>([]);
  const [codingRoundDifficulty, setCodingRoundDifficulty] = useState<number>(1);
  const [IsTechnicalRole, setIsTechnicalRole] = useState(false);
  const [loading, setLoading] = useState(false);
  const params = useParams();
  const { groupId } = params;

  const handleCreate = async () => {
    setLoading(true);

    let coding_detail = {};

    if (codingRoundEnabled) {
      let topics: any = [...codingRoundTopics];
      topics = topics.map((topic: any) => {
        return { id: topic.value, topic_name: topic.label };
      });

      coding_detail = {
        topic: codingRoundTopics.length > 0 ? topics : [],
        difficulty_level: codingRoundDifficulty,
        no_of_questions: codingRoundQuestions,
      };
    }

    await createAssessment(coding_detail);

    setLoading(false);
  };

  return (
    <>
      <div className="w-full flex flex-col gap-6 bg-white rounded-lg shadow-md border p-6">
        <section className="p-4 shadow-sm border rounded-md">
          <p className="font-bold text-lg mb-4">Number of Questions</p>
          {integratedDetails.map((detail) => (
            <div key={detail.id} className="mb-4">
              <SecondaryDropdown
                title={detail?.topic_name || ""}
                options={Array(detail?.total_no_of_questions)
                  .fill("")
                  .map((e: any, i) => {
                    if (i > 0) {
                      return { value: `${i + 1}`, label: `${i + 1} Questions` };
                    } else {
                      return { value: `${i + 1}`, label: `${i + 1} Question` };
                    }
                  })}
                selectedValue={String(detail.no_of_questions)}
                Icon={ChartBarIcon}
                handleSelection={(value) =>
                  onAssessmentDetailChange(
                    detail.id,
                    "no_of_questions",
                    Number(value)
                  )
                }
              />
            </div>
          ))}
        </section>
      </div>
      {IsTechnicalRole && (
        <Codinground
          value={codingRoundEnabled}
          settingDataFunction={setCodingRoundEnabled}
          setSelectedQuestions={setCodingRoundQuestions}
          setSelectedTopics={setCodingRoundTopics}
          setDifficultyLevel={setCodingRoundDifficulty}
        />
      )}
      <div className="w-full flex flex-col gap-6 bg-white rounded-lg shadow-md border p-6">
        {/* Difficulty Level Section */}
        <section className="p-4 shadow-sm border rounded-md">
          <p className="font-bold text-lg mb-4">Difficulty Level</p>
          {integratedDetails.map((detail) => (
            <div key={detail.id} className="my-8">
              <SliderComponent
                title={detail?.topic_name || ""}
                value={detail.difficulty_level}
                onChange={(value) =>
                  onAssessmentDetailChange(detail.id, "difficulty_level", value)
                }
                min={1}
                max={10}
                step={1}
              />
            </div>
          ))}
        </section>

        <div className="p-4">
          <div className="w-full inline-block relative group">
            <Button
              variant="cubic"
              onClick={handleCreate}
              disabled={loading}
              className=" relative z-10 active:bg-[#5F6B7A] active:left-[0.18rem] active:top-[0.18rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-160 text-sm font-medium w-full bg-black text-white border border-slate-800 py-2 rounded-md "
            >
              {/* {

						loading
						? <div className="h-[19px] flex justify-center items-center">
							<CustomSpinner/>
						</div>
					))} */}

              {loading ? (
                <div className="h-[18px] flex justify-center items-center">
                  <CustomSpinner />
                </div>
              ) : (
                <p>Create Assessment</p>
              )}
            </Button>
            <button
              className="absolute inset-0 h-9 w-full bg-white border border-slate-800 z-5 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
              id="shadow-button"
            ></button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Tab2;
