"use client";
import { useEffect, useState } from "react";
import Button from "@/components/Button/Button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Tab3 from "./components/tab3";
import Tab1 from "./components/tab1";
import Tab2 from "./components/tab2";
import Tab4 from "./components/tab4";
import { detail } from "@/services/authentication";
import { useToast } from "@/components/ui/use-toast";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RippleLoader } from "@/svg";

function Page() {
  const [activeTab, setActiveTab] = useState("details");
  const [data, setdata] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const searchParam = useSearchParams();
  // const addMins = searchParam.get("add-min") || 0;
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);

    // If no query in search, but hash contains query part
    if (!urlParams.size && window.location.hash.includes("?")) {
      const [, queryString] = window.location.hash.split("?");
      const hashParams = new URLSearchParams(queryString);
      hashParams.forEach((value, key) => {
        urlParams.append(key, value);
      });
    }

    const addMins = urlParams.get("add-min") || 0;
    setdata((prev: any) => ({ ...prev, addMins }));
  }, []);

  const updateTabFromHash = () => {
    let currentHash = window.location.hash.replace("#", "");

    // currentHash = currentHash.split("?")[0];
    if (currentHash !== "billing") {
      const url = new URL(window.location.href);
      if (url.search) {
        url.search = ""; // remove all query params
        window.history.replaceState({}, "", url.toString());
        setdata((prev: any) => {
          const newData = { ...prev };
          delete newData.addMins; // remove the key completely
          return newData;
        });
      }
    }
    console.log(currentHash);
    if (currentHash) {
      setActiveTab(currentHash);
    }
  };

  useEffect(() => {
    updateTabFromHash();
  }, []);

  useEffect(() => {
    window.location.hash = activeTab;
  }, [activeTab]);

  useEffect(() => {
    window.addEventListener("hashchange", updateTabFromHash);
    return () => {
      window.removeEventListener("hashchange", updateTabFromHash);
    };
  }, []);

  useEffect(() => {
    const getworkspaceData = async () => {
      setLoading(true);
      const getdata = await detail();
      if (getdata.status === "success") {
        setdata((prev: any) => ({ ...prev, ...getdata?.workspace_detail }));

        setLoading(false);
      } else {
        setLoading(false);
        toast({
          description: "Something went wrong",
          variant: "success",
        });
      }
    };
    getworkspaceData();
  }, []);

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab}>
      <header className="flex gap-3 flex-col shadow-sm rounded-b-lg border  pt-2  px-6 m-0 2xl:px-[calc(50vw-720px+1.5rem)] bg-white w-full z-[2]">
        {loading && <RippleLoader />}
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href={`/dashboard/workspacepreferences#details`}>
                Workspace Preferences
              </BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="font-bold text-2xl ">Workspace Preferences</div>
        <div className="mt-[5.3px] flex justify-between items-center relative z-0">
          <div>
            <header>
              <TabsList className="grid w-full bg-transparent grid-cols-4">
                <TabsTrigger
                  value="details"
                  className="data-[state=active]:border-b-4 rounded-none border-blue-600"
                >
                  Basic Details
                </TabsTrigger>
                <TabsTrigger
                  value="team"
                  className="data-[state=active]:border-b-4 rounded-none border-blue-600"
                >
                  Team
                </TabsTrigger>
                <TabsTrigger
                  value="billing"
                  className="data-[state=active]:border-b-4 rounded-none border-blue-600"
                >
                  Plan & Billing
                </TabsTrigger>
                {/* <TabsTrigger
                  value="credit-usage"
                  className="data-[state=active]:border-b-4 rounded-none border-blue-600"
                >
                  Credit Usage Overview
                </TabsTrigger> */}
              </TabsList>
            </header>
          </div>
        </div>
      </header>

      <main className="">
        <TabsContent value="details">
          <Tab1 data={data} />
        </TabsContent>
        <TabsContent value="team">
          <Tab2 />
        </TabsContent>
        <TabsContent value="billing">
          <Tab3 data={data} />
        </TabsContent>
        {/* <TabsContent value="credit-usage">
          <Tab4 />
        </TabsContent> */}
      </main>
    </Tabs>
  );
}

export default Page;
