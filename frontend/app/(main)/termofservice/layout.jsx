import { Children } from "react";

export const metadata = {
  title: "Terms of Service",
  description:
    "Read the Terms of Service for Top AI Tools Hub. Understand our rules, guidelines, and user agreements for using our platform.",
  alternates: {
    canonical: "https://www.topaitoolshub.com/termofservice",
  },
  openGraph: {
    title: "Terms of Service | Top AI Tools Hub",
    description: "Review our user agreements and platform rules.",
    type: "website",
  },
};

export default function Page({ children }) {
  return <>{children}</>;
}
