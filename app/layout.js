import Header from "@/app/_components/Header";
import { Josefin_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";

import "@/app/_styles/globals.css";
import { ReservationProvider } from "./_components/ReservationContext";

const Josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    template: "%s / YAO SHOOTS ART ",
    default: "I SHOOT ART IN NYC",
  },
  description: "Professional Art Documentation in New York City",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${Josefin.className} anti text-hue1-900 min-h-screen flex flex-col xl:grid xl:grid-cols-[20rem_1fr] relative bg-white`}
      >
        {/* Mobile & iPad: full-width wrapper with header aligned right.
            Desktop: wrapper disappears from the layout. */}
        <div className="w-full flex justify-end xl:contents">
          <Header />
        </div>

        <main className="w-full flex-1 min-h-0 flex justify-center items-center relative">
          <ReservationProvider>{children}</ReservationProvider>
        </main>
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
