import "./globals.css";

export const metadata = {
  title: "Group Trip Planner",
  description: "Plan trips with friends: vote, pay and split in one place.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
