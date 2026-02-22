import { Children } from "react";

export const metadata = {
  title: "Submit Your AI Tool",
  description:
    "Add your artificial intelligence software to the Top AI Tools Hub directory.",
  alternates: {
    canonical: "https://www.topaitoolshub.com/SubmitTools",
  },
  openGraph: {
    title: "Submit Your AI Tool | Top AI Tools Hub",
    description: "Discover the mission behind the ultimate AI tool directory.",
    type: "website",
  },
};

export default function Page({ children }) {
  return <>{children}</>;
}
