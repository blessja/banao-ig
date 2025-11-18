import { getPageData } from "@/services/stack";
import ClientPage from "./ClientPage";
import {notFound} from "next/navigation"

export async function generateMetadata({ params }: { params: { role: string } }) {
  const response = await getPageData(params.role);
  if (!response) {
    return {
      title: "Not Found",
      description: "Page not found",
    };
  }
  const data = await response.json();
  if (data?.status == "error") {
    notFound();
  }
  const { content } = data;
  return {
    title: content?.metaData?.title,
    description: content?.metaData?.description,
    keywords: content?.metaData?.keywords,
  };
}

export default async function Page({ params }: { params: { role: string } }) {
  const response = await getPageData(params.role);
  if (!response) {
    return <div>Page not found</div>;
  }
  const data = await response.json();
  if (data?.status === "error") {
    return <div>Page not found</div>;
  }

  return <ClientPage initialData={data.content} params={params} />;
}
