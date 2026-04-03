"use client";
import ChatWidget from "./components/ChatWidget";
import "./globals.css";

type Props = Readonly<{
  children: React.ReactNode;
}>;
export default function RootLayout({ children }: Props) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white dark:bg-black text-black dark:text-white">
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
