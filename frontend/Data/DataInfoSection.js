import { Plus, Bookmark, TrendingUp, Sparkles, Link } from "lucide-react";
export const Data = [
  {
    id: "1",
    title: "Submit AI Tools",
    description:
      "Share your favorite AI tools with our community. Help others discover amazing tools and grow the ecosystem.",
    cta: "Submit Tool ",
    icon: Plus,
    iconColor: "text-orange-500",
    Link: "/SubmitTools",
  },
  {
    id: "2",
    title: "Bookmark Instantly",
    description:
      "Save your favorite AI tools without creating an account. Quick, easy, and hassle-free bookmarking.",
    cta: "View Bookmarks ",
    icon: Bookmark,
    iconColor: "text-purple-500",
    Link: "/bookmark",
  },
  {
    id: "3",
    title: "Live Analytics",
    description:
      "See real-time views, ratings, and popularity metrics for every AI tool. Make informed decisions.",
    cta: "Explore Tools ",
    icon: TrendingUp,
    iconColor: "text-blue-400",
    Link: "/browser",
  },
  {
    id: "4",
    title: "Free AI Generator",
    description:
      "Create stunning images with our free AI image generator. Multiple models, advanced settings, unlimited use.",
    cta: "Generate Images ",
    icon: Sparkles,
    iconColor: "text-green-300",
    Link: "/",
  },
];

export const statsData = [
  {
    value: "350",
    sign: "k+",
    description: "Highly-Curated AI Tools",
    color: "text-orange-500",
  },
  {
    value: "150",
    sign: "k+",
    description: "Monthly Visitors",
    color: "text-purple-500",
  },
  {
    value: "10",
    sign: "+",
    description: "Images Generated",
    color: "text-yellow-400",
  },
  {
    value: "100",
    sign: "%",
    description: "Free to Use",
    color: "text-green-500",
  },
];
