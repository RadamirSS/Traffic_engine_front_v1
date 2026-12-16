import type {Metadata} from "next";
import "../styles/globals.css";
export const metadata:Metadata={title:"Traffic Engine · Foundation",description:"Interactive fictional frontend workspace"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;}
