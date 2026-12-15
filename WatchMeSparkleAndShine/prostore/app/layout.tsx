import type { Metadata } from "next";
import  Inter from "next/font/local";
import "@/assets/styles/globals.css";
import { APP_DESCRIPTION, APP_NAME, SERVER_URL } from '@/lib/constants'
import { themeNames } from '@/lib/themes';
import { ThemeProvider } from 'next-themes';
import {Sonner} from "@/components/ui/sonner"; // TOaster is deprecated now uses sonner

export const greatVibes = Inter({
  src: "../public/fonts/GreatVibes-Regular.ttf",
  display: "swap",
  variable: "--font-great-vibes",
});

// const inter = Inter({subsets: ['latin']});

const inter = Inter({
  src: "../public/fonts/Inter_28pt-Regular.ttf",
  display: "swap",
});
// This template names the homepage's title with metadata on page and whats in the template
export const metadata: Metadata = {
  title: {
    template: `%s | Watch Me Sparkle & Shine`,
    default: APP_NAME
  },
  description: APP_DESCRIPTION,
  metadataBase: new URL(SERVER_URL),
};

export default function RootLayout({ children }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} ${greatVibes.variable} antialiased`} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          themes={themeNames}
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Sonner />
        </ThemeProvider>
      </body>
    </html>
  );
}
