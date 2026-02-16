import Header from "@/app/_components/Header";

import { Josefin_Sans } from "next/font/google";

//Add fonts to your local system
const Josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});

import "@/app/_styles/globals.css";
import { ReservationProvider } from "./_components/ReservationContext";

export const metadata = {
  // title: "The Wild Oasis",
  title: {
    template: "%s / I SHOOT ART NYC",
    default: "I SHOOT ART NYC",
  },
  description: "Professional Art Documentation in New York City",
};

// export const experimental_ppr = true;

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${Josefin.className} anti text-hue1-900 min-h-screen grid grid-cols-[20rem_1fr] relative bg-white`}
      >
        <Header />

        {/* <div className="flex-1 px-8 py-12 grid"></div> */}

        <main className="w-full flex justify-center items-center relative">
          {/* <main className="w-full aspect[3/4] flex justify-center items-center relative bg-amber-950"></main> */}
          {/*This is the only way the context api works since the children of
            the server already rendered*/}
          <ReservationProvider>{children}</ReservationProvider>
        </main>
      </body>
    </html>
  );
}
