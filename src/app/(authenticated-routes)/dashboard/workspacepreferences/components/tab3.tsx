import Button from "@/components/Button/Button";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import vector from "../../../../../assets/Vector.png";
import checkcircle from "../../../../../assets/check-circle.png";
import CreditModal from "./modals/CreditModal";
import TimeModal from "./modals/TimeModal";
import AssessmentModal from "./modals/AssessmentModal";
import ConfirmPaymentModal from "./modals/ConfirmPaymentModal";
import AddMinutesModalDemo from "./modals/AddMinute";
import { CreditCard } from "lucide-react";
import { detail } from "@/services/authentication";
interface TabProps {
  data: any;
}
const Tab3: React.FC<TabProps> = ({ data }) => {
  const [modals, setModals] = useState({
    creditModal: false,
    assessmentModal: false,
    timeModal: false,
    confirmPaymentModal: false,
  });
  const [orderPayment, setOrderPayment] = useState("");
  const [addType, setAddType] = useState("");
  const [isFreeCandidate, setIsFreeCandidate] = useState(false);

  const openCreditModal = () =>
    setModals((prev) => ({ ...prev, creditModal: true }));
  const openAssessmentModal = () =>
    setModals((prev) => ({ ...prev, assessmentModal: true }));
  const openTimeModal = () =>
    setModals((prev) => ({ ...prev, timeModal: true }));
  const openConfirmPaymentModal = () =>
    setModals((prev) => ({ ...prev, confirmPaymentModal: true }));

  const closeCreditModal = () =>
    setModals((prev) => ({ ...prev, creditModal: false }));
  const closeAssessmentModal = () =>
    setModals((prev) => ({ ...prev, assessmentModal: false }));
  const closeTimeModal = () =>
    setModals((prev) => ({ ...prev, timeModal: false }));
  const closeConfirmPaymentModal = () =>
    setModals((prev) => ({ ...prev, confirmPaymentModal: false }));
  const [showAddMinuteModal, setShowAddMinuteModal] = useState(false);
  const handleAddClick = (category: string) => {
    if (category == "time") {
      openTimeModal();
      setAddType("time");
    } else if (category == "assessment") {
      openAssessmentModal();
      setAddType("assessment");
    } else {
      openCreditModal();
      setAddType("credit");
    }
  };
  const usageData = {
    currentBalance: 119.5,
    totalMinutes: 5000,
    usedMinutes: 4400,
    interviewMins: 2200,
    assessmentMins: 1320,
    callScreeningMins: 880,
    avgInterviewDuration: 37,
    avgAssessmentDuration: 28,
    avgScreeningDuration: 12,
  };

  const interviewPercentage =
    (data?.usage?.interview_minutes?.minutes_deducted /
      data?.credit_minutes_left) *
    100;
  const assessmentPercentage =
    (data?.usage?.assignment_minutes?.minutes_deducted /
      data?.credit_minutes_left) *
    100;
  const callScreeningPercentage =
    (data?.usage?.call_screening_minutes?.minutes_deducted /
      data?.credit_minutes_left) *
    100;

  useEffect(() => {
    console.log(data?.addMins);

    if (data?.addMins) {
      setShowAddMinuteModal(true);
      setOrderPayment(data?.addMins);
    }
  }, []);
  useEffect(() => {
    const fetchDetails = async () => {
      const data = await detail();
      setIsFreeCandidate(
        data?.workspace_detail?.plan?.toLowerCase() === "free"
      );
    };

    fetchDetails();
  }, []);
  return (
    <>
      <div className="flex flex-col gap-4 items-center justify-center bg-gray-50 py-16">
        {isFreeCandidate ? (
          <div className="bg-[#E8F0FE] text-center   w-[931px] py-[10px] px-[8px]  border-[1px] border-[#CCCCCC] rounded-[8px] ">
            <p className="text-center text-[16px]">
              Welcome! You have
              <span className="text-[#4283F9] font-semibold">
                150 complimentary
              </span>
              minutes this month—get started by <br /> scheduling your first
              interview, assessment, or call screening.
            </p>
          </div>
        ) : (
          <></>
        )}
        <div className="bg-white rounded-lg border border-gray-200 p-6 w-[931px] h-[416px]">
          {/* Header Section */}
          <div className="flex items-center justify-between mb-8 ">
            <div className="flex items-center space-x-3">
              <div className="w-[40px] h-[40px] rounded-full bg-[#E8F0FE]  flex items-center justify-center">
                <span className="w-[20px] h-[20px] flex items-center justify-center  ">
                  <CreditCard className="text-[#1B69F8]" />
                </span>
              </div>
              <div>
                <div className="text-sm text-[#152137] mb-1">
                  Current Balance
                </div>
                <div className="text-2xl font-semibold text-gray-900">
                  {data?.credit_minutes_left} Minutes
                </div>
              </div>
            </div>
            <button
              className="bg-blue-500 h-[44px] hover:bg-blue-600 text-white px-6 py-3 rounded-md text-sm font-medium"
              onClick={() => setShowAddMinuteModal(true)}
            >
              Add Minutes
            </button>
          </div>
          {/* border line 2px */}
          <div className="border-b-2 border-[#B6BAC1] mb-8"></div>

          {/* Action Buttons Section */}
          {/* Usage Overview Section */}
          <div className="mb-8  ">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[20px] font-bold text-[#4E6D7D]">
                Usage Overview
              </h3>
              <span className="text-sm text-black font-semibold">
                {Number(data?.usage?.interview_minutes?.minutes_deducted || 0) +
                  Number(
                    data?.usage?.assignment_minutes?.minutes_deducted || 0
                  ) +
                  Number(
                    data?.usage?.call_screening_minutes?.minutes_deducted || 0
                  )}{" "}
                / {data?.credit_minutes_left} mins used
              </span>
            </div>

            {/* Multi-segment Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-3 mb-6 overflow-hidden">
              <div className="flex h-full">
                <div
                  className="h-full bg-[#2564EC]"
                  style={{
                    width: `${interviewPercentage}%`,
                  }}
                ></div>
                <div
                  className="h-full bg-[#A2C2FC]"
                  style={{
                    width: `${assessmentPercentage}%`,
                  }}
                ></div>
                <div
                  className="h-full bg-[#134AAE]"
                  style={{
                    width: `${callScreeningPercentage}%`,
                  }}
                ></div>
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center space-x-8 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 rounded-full bg-[#2564EC]"></div>
                <span className="text-black">Interview mins</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 rounded-full bg-[#A2C2FC]"></div>
                <span className="text-black">Assessment mins</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 rounded-full bg-[#134AAE]"></div>
                <span className="text-black">Call Screening mins</span>
              </div>
            </div>
          </div>

          {/* Stats Cards Section */}
          <div className="flex space-x-4">
            <div className="bg-white rounded-lg border border-[#CCCCCC] py-6 text-center w-[278px] h-[104px]">
              <div className="text-sm text-[#000000] pb-2">
                Avg. Interview Duration
              </div>
              <div className="text-xl font-semibold text-gray-900">
                {data?.usage?.interview_minutes?.minutes_deducted || 0} min
              </div>
            </div>

            <div className="bg-white rounded-lg border border-[#CCCCCC] p-6 text-center w-[278px] h-[104px]">
              <div className="text-sm text-[#000000] pb-2">
                Avg. Assessment Duration
              </div>
              <div className="text-xl font-semibold text-gray-900">
                {data?.usage?.assignment_minutes?.minutes_deducted || 0} min
              </div>
            </div>

            <div className="bg-white rounded-lg border border-[#CCCCCC] p-6 text-center w-[278px] h-[104px]">
              <div className="text-sm text-[#000000] pb-2">
                Avg. Screening Duration
              </div>
              <div className="text-xl font-semibold text-gray-900">
                {data?.usage?.call_screening_minutes?.minutes_deducted || 0} min
              </div>
            </div>
          </div>
        </div>
      </div>
      {showAddMinuteModal && (
        <AddMinutesModalDemo
          setShowAddMinuteModal={setShowAddMinuteModal}
          initialMins={orderPayment}
        />
      )}
    </>
  );
};

export default Tab3;
