import type { Metadata } from "next";
import "@/styles/index.css";
import { cookies } from "next/headers";
import RootLayout from "@/components/layouts/RootLayout";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Script from "next/script";
import ClientLayout from "./components/clientLayout";
import UserIdTracker from "./userIdtracker";
import * as Sentry from '@sentry/nextjs';



export function generateMetadata(): Metadata {
  return {
    title: "InterviewGod",
    description: "SaaS AI platform to automate F2F real interviews for big tech",
    openGraph: {
      images: [
        {
          url: "/logo.png",
          width: 600,
          height: 600,
          alt: "InterviewGod Preview Image",
        },
      ],
    },
    other: {
      ...Sentry.getTraceData()
    }
  }
}

const inter = Inter({ subsets: ["latin"] });

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = cookies();
  const token = cookieStore.get("authToken")?.value || null;

  return (
    <html lang="en">
      <head>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-5JLPSL73');
    `}
        </Script>

        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-3ZVE705WPR"
        />

        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-16786134343"
        />
        <Script id="google-analytics">
          {`
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      // GA4 Configuration
      gtag('config', 'G-3ZVE705WPR');

      // Google Ads Conversion Tracking
      gtag('config', 'AW-16786134343');

      // Hotjar Tracking
      (function(h,o,t,j,a,r){
        h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
        h._hjSettings={hjid:5254088,hjsv:6};
        a=o.getElementsByTagName('head')[0];
        r=o.createElement('script');r.async=1;
        r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
        a.appendChild(r);
      })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
    `}
        </Script>
      </head>

      <body className={inter.className}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5JLPSL73"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <UserIdTracker />
        <RootLayout>
          <ClientLayout token={token}>{children}</ClientLayout>
        </RootLayout>
        <Toaster />
        <ToastContainer />
      </body>
    </html>
  );
}