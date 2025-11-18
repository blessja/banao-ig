import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import samplelogo from "@/assets/default.svg";
import { editWorkSpace } from "@/services/authentication";
import { useToast } from "@/components/ui/use-toast";

interface TabProps {
  data: any;
}

const Tab1: React.FC<TabProps> = ({ data }) => {
  const logoInputRef = useRef<HTMLInputElement>(null);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [workSpaceName, setWorkSpaceName] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("India");
  const [countries, setCountries] = useState<any[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoadingCountries, setIsLoadingCountries] = useState(true);
  const [countrySearch, setCountrySearch] = useState("");
  const [taxInfo, setTaxInfo] = useState("");
  const { toast } = useToast();

  // Fetch countries from REST Countries API
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch('https://restcountries.com/v3.1/all?fields=name');
        const data = await response.json();
        const sortedCountries = data
          .map((country: any) => country.name.common)
          .sort()
          .filter((country: string) => country.length > 0);
        setCountries(sortedCountries);
        setIsLoadingCountries(false);
      } catch (error) {
        console.error('Error fetching countries:', error);
        setIsLoadingCountries(false);
        // Fallback countries list
        setCountries(['India', 'United States', 'United Kingdom', 'Canada', 'Australia']);
      }
    };

    fetchCountries();
  }, []);

  const handleCountrySelect = async (country: string) => {
    setSelectedCountry(country);
    setIsDropdownOpen(false);
    setCountrySearch("");
    try {
      const response = await editWorkSpace({
        workspace_id: data.workspace_id,
        country: country,
      });
      if (response?.status == "success") {
        toast({
          variant: "success",
          description: "Country updated successfully",
        });
      } else {
        toast({
          variant: "destructive",
          description: response?.message || "Failed to update country.",
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        description: "An error occurred while updating the country.",
      });
      console.error("Error updating country:", error);
    }
  };

  const filteredCountries = countries.filter(country =>
    country.toLowerCase().includes(countrySearch.toLowerCase())
  );

  const handleTaxInfoBlur = async () => {
    // console.log('Tax info saved:', taxInfo);
    const response = await editWorkSpace({
      workspace_id: data.workspace_id,
      gst_in: taxInfo,
    })
    if (response?.status == "success") {
      toast({
        variant: "success",
        description: "successfully updated",
      });
    } else {
      toast({
        variant: "destructive",
        description: response?.message,
      });
    }
  };

  const convertToBase64 = (file: File): Promise<string | null> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleLogoUplaod = () => {
    if (logoInputRef.current) {
      logoInputRef.current.click();
    }
  };

  useEffect(() => {
    if (data?.logo) {
      setLogoUrl(data.logo);
    }
  }, [data?.logo]);

  useEffect(() => {
    if (data?.workspace_name) {
      setWorkSpaceName(data?.workspace_name);
    }
    if (data && data?.gst_in) {
      setTaxInfo(data.gst_in)
    }
    if (data && data?.country) {
      setSelectedCountry(data.country)
    }
  }, [data]);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files && e.target.files[0];
    if (file) {
      try {
        const imgUrl = await convertToBase64(file);
        if (imgUrl) {
          const base64Data = imgUrl.replace(/^data:image\/\w+;base64,/, "");
          const response = await editWorkSpace({
            workspace_id: data.workspace_id,
            workspace_logo: base64Data,
          });
          console.log(response);
          if (response?.status == "success") {
            toast({
              variant: "success",
              description: "successfully updated",
            });
            setLogoUrl(imgUrl);
          } else {
            toast({
              variant: "destructive",
              description: response?.message,
            });
          }
        }
      } catch (error) {
        console.error("Error converting file to Base64:", error);
      }
      e.target.value = "";
    }
  }

  async function handleNameChange() {
    if (workSpaceName.trim().length == 0) {
      toast({
        variant: "destructive",
        description: "name can't be empty",
      });
      return;
    }
    if (
      data?.workspace_name != workSpaceName &&
      workSpaceName.trim().length != 0
    ) {
      const response = await editWorkSpace({
        workspace_id: data.workspace_id,
        workspace_name: workSpaceName,
      });
      console.log(response);
      if (response?.status == "success") {
        toast({
          variant: "success",
          description: "successfully updated",
        });
      } else {
        toast({
          variant: "destructive",
          description: response?.message,
        });
      }
    }
  }

  return (
    <div className="min-h-screen bg-[#FAFBFB] flex justify-center items-start mt-3">
      <div className="w-[1168px] inline-flex flex-col justify-start items-start gap-2">
        <div className="self-stretch justify-start text-slate-500 text-xs font-bold font-['Inter'] uppercase leading-none tracking-tight">Workspace basics</div>
        <div className="self-stretch bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-gray-200 flex flex-col justify-start items-start gap-2">
          <div className="self-stretch flex flex-col justify-start items-start">
            <div className="self-stretch h-20 relative">
              <div className="left-0 top-0 absolute outline outline-1 outline-offset-[-1px] outline-zinc-100 inline-flex justify-start items-center">
                <div className="w-96 self-stretch p-4 border-b border-zinc-100 flex justify-start items-start gap-2">
                  <div className="justify-start text-zinc-400 text-xs font-semibold font-['Inter'] leading-none">Company logo</div>
                </div>
                <div className="w-[768px] p-4 border-b border-zinc-100 flex justify-start items-center gap-2">
                  <div className="w-10 h-10 bg-slate-800 rounded-full overflow-hidden">
                    {logoUrl ? (
                      <img src={logoUrl} alt="logo" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Image
                          src={samplelogo}
                          alt="logo"
                          width={20}
                          height={20}
                          className="w-5 h-5"
                        />
                      </div>
                    )}
                  </div>
                  <div className="w-12 h-12" />
                </div>
              </div>
              <div data-property-1="Default" className="px-4 py-1.5 left-[1055px] top-[8px] absolute rounded shadow-[1px_2px_8px_0px_rgba(151,71,255,0.08)] outline outline-1 outline-offset-[-1px] outline-zinc-100 inline-flex justify-end items-center gap-2 cursor-pointer" onClick={handleLogoUplaod}>
                <div className="text-center justify-start text-blue-600 text-xs font-medium font-['Inter'] leading-tight">Update logo</div>
              </div>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                ref={logoInputRef}
                onChange={handleFileChange}
              />
            </div>
            <div className="self-stretch h-12 relative">
              <div className="left-0 top-0 absolute outline outline-1 outline-offset-[-1px] outline-zinc-100 inline-flex justify-start items-center">
                <div className="w-96 p-4 border-b border-gray-200 flex justify-start items-center gap-2">
                  <div className="justify-start text-zinc-400 text-xs font-semibold font-['Inter'] leading-none">Workspace name</div>
                </div>
                <div className="w-[768px] p-4 border-b border-gray-200 flex justify-start items-center gap-2">
                  <input
                    className="justify-start text-slate-800 text-xs font-normal font-['Inter'] leading-none bg-transparent border-none outline-none w-full"
                    placeholder="workspace name"
                    value={workSpaceName}
                    onChange={(e) => setWorkSpaceName(e.target.value)}
                    title={workSpaceName}
                    aria-label="Edit workspace name"
                  />
                </div>
              </div>
              <div data-property-1="Default" className="px-4 py-1.5 left-[1047px] top-[8px] absolute rounded shadow-[1px_2px_8px_0px_rgba(151,71,255,0.08)] outline outline-1 outline-offset-[-1px] outline-zinc-100 inline-flex justify-end items-center gap-2 cursor-pointer" onClick={handleNameChange}>
                <div className="text-center justify-start text-blue-600 text-xs font-medium font-['Inter'] leading-tight">Change name</div>
              </div>
            </div>
            <div className="self-stretch border-b border-zinc-100 inline-flex justify-start items-center">
              <div className="w-96 p-4 border-b border-zinc-100 flex justify-start items-center gap-2">
                <div className="justify-start text-zinc-400 text-xs font-semibold font-['Inter'] leading-none">Country</div>
              </div>
              <div className="relative">
                <div
                  className="px-2 py-1 rounded outline outline-1 outline-offset-[-1px] outline-gray-200 flex justify-center items-center gap-2 cursor-pointer"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                  <div className="justify-start text-black text-[10px] font-normal font-['Inter'] leading-none tracking-tight">
                    {isLoadingCountries ? 'Loading...' : selectedCountry}
                  </div>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                {isDropdownOpen && !isLoadingCountries && (
                  <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded shadow-lg z-50 max-h-60 overflow-y-auto">
                    <div className="p-2 border-b border-gray-100">
                      <input
                        type="text"
                        placeholder="Search countries..."
                        value={countrySearch}
                        onChange={(e) => setCountrySearch(e.target.value)}
                        className="w-full px-2 py-1 text-[10px] font-normal font-['Inter'] text-black border border-gray-200 rounded outline-none focus:border-blue-500"
                        autoFocus
                      />
                    </div>
                    {filteredCountries.map((country) => (
                      <div
                        key={country}
                        className="px-3 py-2 text-[10px] font-normal font-['Inter'] text-black hover:bg-gray-50 cursor-pointer"
                        onClick={() => handleCountrySelect(country)}
                      >
                        {country}
                      </div>
                    ))}
                    {filteredCountries.length === 0 && (
                      <div className="px-3 py-2 text-[10px] font-normal font-['Inter'] text-gray-500">
                        No countries found
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
            <div className="self-stretch inline-flex justify-start items-center">
              <div className="w-96 p-4 border-b border-zinc-100 flex justify-start items-center gap-2">
                <div className="justify-start text-zinc-400 text-xs font-semibold font-['Inter'] leading-none">Tax Information</div>
              </div>
              <div className="w-[768px] p-4 border-b border-zinc-100 flex justify-start items-center gap-2">
                <input
                  className="justify-start text-slate-800 text-xs font-normal font-['Inter'] leading-none bg-transparent border-none outline-none w-full"
                  placeholder="Tax information"
                  value={taxInfo}
                  onChange={(e) => setTaxInfo(e.target.value)}
                  onBlur={handleTaxInfoBlur}
                  title={taxInfo}
                  aria-label="Edit tax information"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tab1;