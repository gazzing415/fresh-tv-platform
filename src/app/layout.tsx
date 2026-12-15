import "./globals.css";
import type { Metadata } from "next";
export const metadata:Metadata={title:"FRESH TV | Reseller Panel",description:"FRESH TV reseller and service management platform"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="sq"><body>{children}</body></html>}