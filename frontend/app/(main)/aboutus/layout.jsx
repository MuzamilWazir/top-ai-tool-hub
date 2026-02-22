import { Children } from "react";

export const metadata = {
  title: "About Us",
  description:
    "Learn more about Top AI Tools Hub, our mission, and how we help you find the best artificial intelligence tools.",
  alternates: {
    canonical: "https://www.topaitoolshub.com/aboutus",
  },
  openGraph: {
    title: "About Us | Top AI Tools Hub",
    description: "Discover the mission behind the ultimate AI tool directory.",
    type: "website",
  },
};

export default function Page({ children }) {
  return <>{children}</>;
}
