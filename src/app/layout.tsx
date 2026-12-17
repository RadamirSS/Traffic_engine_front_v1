import type {Metadata,Viewport} from "next";
import {PwaRegistration} from "../components/pwa";
import "../styles/globals.css";
export const metadata:Metadata={title:"Traffic Engine · Marketing Operations",description:"Commercial frontend showroom for website marketing, content, CRM and campaign operations. Fictional data only.",robots:{index:false,follow:false},applicationName:"Traffic Engine",appleWebApp:{capable:true,title:"Traffic Engine",statusBarStyle:"default"},icons:{apple:[{url:"/pwa-icon/180",sizes:"180x180",type:"image/png"}]}};
export const viewport:Viewport={themeColor:[{media:"(prefers-color-scheme: light)",color:"#f4f6f9"},{media:"(prefers-color-scheme: dark)",color:"#10233b"}],viewportFit:"cover"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body><PwaRegistration/>{children}</body></html>;}
