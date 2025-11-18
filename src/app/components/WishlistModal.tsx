"use client";
import Button from "@/components/Button/Button";
import { Input } from "@/components/ui/input";
import { FC, useState } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useToast } from "@/components/ui/use-toast";
import { joinWishilistAPI } from "@/services/general";
import { CustomSpinner } from "@/svg";

interface WishlistModalProps {
  closeFunc: () => void;
}

const WishlistModal: FC<WishlistModalProps> = ({ closeFunc }) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const validate = () => {
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      toast({ variant: "destructive", description: "Invalid email address" });
      return false;
    } else {
      return true;
    }
  };
  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (validate()) {
      try {
        const response = await joinWishilistAPI(email);
        console.log("Response:", response.data);
        toast({
          variant: "success",
          description: "Congrats, You have been added to wishlist",
        });
        setEmail("");
        closeFunc();
      } catch (error) {
        console.error("Error:", error);
        toast({
          variant: "destructive",
          description: "Unfortunate error occurred during form submission",
        });
      }
    }
    setLoading(false);
  };
  return (
    <div className=" inset-0 fixed z-50 bg-black/20 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className=" w-[96vw] md:w-[35rem] px-6 pt-6 pb-10 bg-white rounded-2xl flex-col justify-start items-start gap-10 inline-flex relative"
      >
        <div className="self-stretch justify-between items-start inline-flex">
          <p className="text-gray-800 text-2xl font-bold font-inter leading-loose">
            Join wishlist
          </p>
          <div className="w-8 h-8 bg-white rounded-lg border border-zinc-100 absolute top-6 right-6 flex justify-center items-center">
            <XMarkIcon
              onClick={closeFunc}
              className="w-6 h-6 cursor-pointer hover:rotate-90 transition-all duration-300"
            />
          </div>
        </div>
        <div className="self-stretch flex-col justify-start items-start gap-10 flex">
          <div className="self-stretch flex-col justify-start items-start gap-6 flex">
            <div className="self-stretch flex-col justify-start items-start gap-2 flex">
              <p className="text-slate-800 text-sm font-normal font-inter leading-tight">
                Your email
              </p>
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email here"
                className="py-3.5 px-4 min-h-12 placeholder:text-gray-400 text-sm font-normal text-slate-800"
              />
            </div>
            <div className="relative z-0 w-full">
              <div className="relative w-full inline-block group">
              <Button disabled={loading} type="submit" variant="cubic" className="h-9 relative active:bg-[#5F6B7A] active:left-[0.18rem]  active:top-[0.18rem] before:absolute before:left-0 before:top-0 before:h-12 before:w-6 before:-translate-x-6 before:rotate-6 before:bg-white before:opacity-30 before:duration-500  hover:before:translate-x-[32rem]">
                {loading ? (
                  <CustomSpinner />
                ) : (
                  <p className=" text-white text-base font-medium leading-tight font-inter">
                    Join Wishlist
                  </p>
                )}
              </Button>
              <button
        className="absolute inset-0 h-9 w-full bg-white border border-black -z-10 rounded-lg shadow-lg group-hover:top-[0.313rem] group-hover:left-[0.313rem] top-[0.25rem] left-[0.25rem]"
        id="shadow-button"
      ></button>
      
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default WishlistModal;
