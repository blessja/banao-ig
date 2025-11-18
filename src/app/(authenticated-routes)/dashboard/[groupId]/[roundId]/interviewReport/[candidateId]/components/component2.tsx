import React, { useEffect, useRef, useState } from "react";
import Card from "./Card";
import performance from "@/assets/report/performance.svg";
import Tabel from "./tabel";
import { useOnScreen } from "@/hooks/useOnScreen";
import { SkillsData } from "../page";
import { getSkillsReviews } from "@/services/report";

const Component2 = ({
  candidateId,
  roundId,
}: {
  candidateId: number;
  roundId: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref, true);
  const [skillsData, setSkillsData] = useState<SkillsData[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    console.log(isVisible, skillsData);
    if (isVisible && skillsData.length === 0 && !loading && !hasFetched) {
      (async () => {
        try {
          setLoading(true);
          setHasError(false);
          const skillsApiData = await getSkillsReviews(candidateId, roundId);

          if (skillsApiData && skillsApiData.skills_based_reviews) {
            setSkillsData(skillsApiData.skills_based_reviews);
          } else {
            // No data or unexpected format
            setHasError(true);
            setSkillsData([]);
          }
        } catch (error) {
          console.error("Error fetching skills data:", error);
          setHasError(true);
          setSkillsData([]);
        } finally {
          setLoading(false);
          setHasFetched(true);
        }
      })();
    }
  }, [isVisible, candidateId, roundId]);
  return (
    <div ref={ref}>
      <Card
        heading="Performance Analysis"
        icon={performance}
        loading={loading || !hasFetched}
      >
        {hasError ? (
          <div className="w-full text-center py-8">
            <p className="text-gray-500 text-sm">Processing...</p>
          </div>
        ) : (
          <Tabel data={skillsData} headings={["No", "Skill", "Percentage"]} />
        )}
      </Card>
    </div>
  );
};

export default Component2;
