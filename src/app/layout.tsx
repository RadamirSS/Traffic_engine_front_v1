import type {Metadata} from "next";
import "../styles/globals.css";
export const metadata:Metadata={title:"Traffic Engine · Marketing Operations",description:"Commercial frontend showroom for website marketing, content, CRM and campaign operations. Fictional data only.",robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;}
