import "./globals.css";
import Navbar from "../components/Navbar";
import OfflineBanner from "../components/OfflineBanner";

export const metadata = {
  title: "TripSync — Group Trip Planner",
  description: "Plan trips with friends: vote, pay, itinerary, and split expenses in one place.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <OfflineBanner />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
