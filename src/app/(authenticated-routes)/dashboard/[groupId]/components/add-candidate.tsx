import { XMarkIcon } from "@heroicons/react/24/outline";
import { FC, FormEventHandler, useCallback, useState } from "react";

import Button from "@/components/Button/Button";
import { Input } from "@/components/ui/input";
import { validateEmail } from "@/utils/validations";
import { cn } from "@/lib/utils";
import { Candidate } from "@/lib/interfaces";
import { CustomSpinner } from "@/svg";
import { useSelector } from "react-redux";
import { MainState } from "@/store/store";

interface AddCandidateProps {
  cancelAddingCandidate: () => void;
  addCandidateFunc: (obj: Omit<Candidate, 'id'>) => void | Promise<void>;
}

const AddCandidate: FC<AddCandidateProps> = ({
  cancelAddingCandidate,
  addCandidateFunc,
}) => {
  const [loading, setLoading] = useState(false);
  const { selectedRound } = useSelector((state: MainState) => state.siteSlice);

  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = useState<Record<keyof typeof data, string>>({
    name: "",
    email: "",
    phone: "",
  });

  const inputs: {
    name: keyof typeof data;
    label: string;
    required?: boolean;
    placeholder?: string;
  }[] = [
      {
        name: "name",
        label: "Candidate name",
        required: true,
        placeholder: "Full name",
      },
      {
        name: "email",
        label: "Email address",
        required: true,
        placeholder: "Candidate Email address",
      },
      {
        name: "phone",
        label: "Phone number",
        placeholder: "Candidate Phone number",
      },
    ];

  const updateForm = (value: string, name: keyof typeof data) => {
    setData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const selectedRoundType = useSelector((state: MainState) => state.siteSlice.selectedRound?.round_type)
  const submitForm: FormEventHandler = useCallback(async (e) => {
    e.preventDefault();
    setLoading(true);

    // Local errors object to track validation state
    const localErrors: Record<keyof typeof data, string> = {
      name: "",
      email: "",
      phone: "",
    };

    let hasErrors = false;

    // Validate email
    if (!data.email) {
      localErrors.email = "No address entered";
      hasErrors = true;
    } else if (!validateEmail(data.email)) {
      localErrors.email = "Invalid email address";
      hasErrors = true;
    }

    // Validate name
    if (data.name.length < 2) {
      localErrors.name = "Name is required and should be at least 2 characters long";
      hasErrors = true;
    }

    // Set the errors state with the accumulated errors
    setErrors(localErrors);

    // If there are errors, do not proceed
    if (hasErrors) {
      setLoading(false);
      return;
    }

    const currentDateTime = new Date().toISOString().slice(0, -1) + "0";
    const candidate: Omit<Candidate, 'id'> = {
      ...data,
      checked: false,
      status: "Not Sent",
      created_at: currentDateTime,
    };

    await addCandidateFunc(candidate);
    setLoading(false);
  }, [addCandidateFunc, data]);

  return (
    <form onSubmit={submitForm} className="flex flex-col w-full md:w-[45rem] mb-10">
      <div className="justify-start items-start gap-2 inline-flex mt-8 mb-6">
        <button onClick={cancelAddingCandidate} type="button">
          <XMarkIcon className="w-8 h-8 relative text-gray-300" />
        </button>
        <p className="text-black heading-3-bold">Add candidate</p>
      </div>
      <div className="w-full flex flex-col gap-8 bg-white border border-gray-200 rounded-lg relative z-0 p-6 pb-8">
        {inputs.map((obj, i) => (
          <div key={i} className="flex flex-col w-full gap-2">
            <p className="text-slate-800 text-sm font-normal font-inter leading-tight">
              {obj.label}{" "}
              {obj.required && <span className="text-red-600">*</span>}
            </p>
            <Input
              onChange={(e) => {
                updateForm(e.target.value, obj.name);
              }}
              value={data[obj.name]}
              placeholder={obj.placeholder}
              className={cn("w-full", errors[obj.name] && "border-red-600")}
              disabled={loading}
              required={
                obj.name === "phone" &&
                (selectedRoundType === "Call Screening" || selectedRoundType === "CallScreening")
              }

            />
            {errors[obj.name] && (
              <p className="text-red-600 text-sm mt-1">{errors[obj.name]}</p>
            )}
          </div>
        ))}
        <div className="relative inline-block group">
          <Button
            variant="cubic"
            type="submit"
            disabled={loading}
            className="relative h-9 peer active:bg-[#F8F8F8] active:left-[0.18rem]  active:top-[0.18rem]  overflow-visible  border-slate-800 text-sm font-medium font-helvetica-neue leading-tight bg-white  border text-slate-800  "
          >
            <span className="absolute inset-0 overflow-hidden">
              <span className="block h-full w-full before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-12 before:rotate-6 before:bg-gray-400 before:opacity-10 before:duration-500 hover:before:translate-x-160"></span>
            </span>
            {
              loading ? (
                <div className="h-[18px] flex justify-center items-center">
                  <CustomSpinner />
                </div>
              ) : (
                <p>Add candidate</p>
              )
            }
          </Button>
          <button
            className="absolute peer-active:bg-white inset-0 h-9 w-full bg-black border border-slate-800 -z-10 rounded-lg shadow-lg top-[0.25rem] left-[0.25rem] group-hover:top-[0.313rem] group-hover:left-[0.313rem]"
            id="shadow-button"
          ></button>
        </div>
      </div>
    </form>
  );
};

export default AddCandidate;

