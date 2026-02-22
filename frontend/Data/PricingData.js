import { AiFillThunderbolt } from "react-icons/ai";
import { FiStar } from "react-icons/fi";
import { FaCrown } from "react-icons/fa";
export const pricingData = [
  {
    id: "1",
    icon: AiFillThunderbolt,
    icon_color: "#60a5fa",
    name: "Free Listing",
    price: "Free",
    tagline: "Perfect for getting started",
    most_popular: false,
    features: [
      "Listed within 30 days",
      "Standard description",
      "Listed indefinitely",
    ],
    button_text: "Submit for Free",
  },
  {
    id: "2",
    icon: FiStar,
    icon_color: "#f97316",
    name: "Featured 30 Days",
    price: "$25",
    tagline: "Perfect for one-time promotion",
    features: [
      "Listed within 24 hours",
      "SEO-Optimized description",
      "Listing & Traffic forever",
      "Trusted backlink",
      "Verified badge",
      "Increased visibility",
    ],
    most_popular: true,
    button_text: "Get Started",
  },
  {
    id: "3",
    icon: FaCrown,
    icon_color: "#8243fd",
    name: "Featured Monthly",
    price: "$50/mo",
    tagline: "Perfect for ongoing marketing",
    most_popular: false,
    features: [
      "Listed within 24 hours",
      "SEO-Optimized description",
      "Listing & Traffic forever",
      "Trusted backlink",
      "Verified badge",
      "Increased visibility",
    ],
    button_text: "Get Started",
  },
];
