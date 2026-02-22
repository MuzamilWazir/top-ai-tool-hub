"use client";
import BasicInfoForm from "@/components/Forms/BasicInfoForm";
import DetailsAndLinksForm from "@/components/Forms/DetailsAndLinksForm";
import ReviewAndSubmitForm from "@/components/Forms/ReviewAndSubmitForm";
import useMultiForm from "@/components/Hook/useMultiForm";
import React, { useState } from "react";
import SmallSwiper from "@/components/Swiper/SmallSwiper";
import { ArrowLeft } from "lucide-react";
import { AiOutlineThunderbolt } from "react-icons/ai";
import Link from "next/link";
import { toast, Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";

const INITIAL_DATA = {
  Tool_Name: "",
  Category: "",
  Description: "",
  Pricing_Model: "",
  Website_URL: "",
  Logo_URL: "",
  Your_Name: "",
  Your_Email: "",
  Company_Name: "",
  Additional_Information: "",
  isAgreed: false,
};

const Page = () => {
  const [data, setData] = useState(INITIAL_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function UpdateFields(fields) {
    setData((prev) => {
      return { ...prev, ...fields };
    });
  }

  const { steps, currentStepIndex, step, isFirstStep, isLastStep, back, next } =
    useMultiForm([
      <BasicInfoForm key="basic" {...data} UpdateFields={UpdateFields} />,
      <DetailsAndLinksForm
        key="details"
        {...data}
        UpdateFields={UpdateFields}
      />,
      <ReviewAndSubmitForm
        key="review"
        {...data}
        UpdateFields={UpdateFields}
      />,
    ]);

  const validateForm = () => {
    const requiredFields = [
      "Tool_Name",
      "Category",
      "Description",
      "Pricing_Model",
      "Website_URL",
      "Logo_URL",
      "Your_Name",
      "Your_Email",
    ];

    const missingFields = requiredFields.filter((field) => !data[field]);

    if (missingFields.length > 0) {
      toast.error(`Please fill in all required fields`);
      return false;
    }

    if (isLastStep && !data.isAgreed) {
      toast.error("Please agree to terms and conditions");
      return false;
    }

    return true;
  };

  const submitToBackend = async () => {
    try {
      setIsSubmitting(true);

      const submissionData = {
        tool_name: data.Tool_Name,
        category: data.Category,
        description: data.Description,
        pricing_model: data.Pricing_Model,
        website_url: data.Website_URL,
        logo_url: data.Logo_URL,
        submitter_name: data.Your_Name,
        submitter_email: data.Your_Email,
        company_name: data.Company_Name || "",
        additional_information: data.Additional_Information || "",
        featured: false,
        Forsales: false,
        rating: 0,
        reviews: 0,
        saves: 0,
      };

      console.log("Submitting data:", submissionData);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tools/AddTools`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify(submissionData),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Server error response:", errorText);
        throw new Error(`Failed to submit: ${response.status}`);
      }

      const result = await response.json();
      console.log("Submission result:", result);

      if (result.success) {
        setData(INITIAL_DATA);
        router.push("/bookmark");
        toast.success("Tool submitted successfully!");
      } else {
        toast.error(result.message || "Failed to submit tool");
      }
    } catch (error) {
      console.error("Submission error:", error);
      toast.error(error.message || "Failed to submit. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  async function onSubmit(e) {
    e.preventDefault();

    if (!isLastStep) {
      if (!validateStep()) return;
      return next();
    } else {
      if (!validateForm()) return;
      await submitToBackend();
    }
  }

  const validateStep = () => {
    if (currentStepIndex === 0) {
      if (
        !data.Tool_Name ||
        !data.Category ||
        !data.Description ||
        !data.Pricing_Model
      ) {
        toast.error("Please fill all required fields in Basic Information");
        return false;
      }
    } else if (currentStepIndex === 1) {
      if (
        !data.Website_URL ||
        !data.Logo_URL ||
        !data.Your_Name ||
        !data.Your_Email
      ) {
        toast.error("Please fill all required fields in Details & Links");
        return false;
      }
    }
    return true;
  };
  const router = useRouter();
  return (
    <div>
      <Toaster position="top-right" />
      <div className="overflow-hidden bg-[#0A0E1A] p-4 md:p-8 w-full">
        <div className="">
          <SmallSwiper />
        </div>

        <div className="my-5">
          <div className="flex flex-col justify-center items-center space-y-3">
            <Link href="/SubmitTools">
              <button className="flex items-center text-xs gap-1 border border-[#9CA3AF] rounded px-2 py-1 md:px-3 md:py-2 md:text-sm hover:bg-[#6D6AFF] hover:text-white transition-colors">
                <ArrowLeft size={16} />
                Back To Plans
              </button>
            </Link>

            <div className="flex justify-center items-center space-x-3">
              <AiOutlineThunderbolt className="text-blue-500" size={40} />
              <h2 className="text-3xl font-bold">Free Listing</h2>
              <p className="text-sm px-1 py-1  ">Free</p>
            </div>

            <div>
              <p className="text-gray-300">
                Complete the form below to submit your AI tool
              </p>
            </div>

            <div className="flex items-center justify-center p-4 gap-8 font-bold">
              {[1, 2, 3].map((stepNum, index) => (
                <div key={stepNum} className="flex flex-col items-center">
                  <div
                    className={`border rounded-full w-12 h-12 flex items-center justify-center transition-all ${
                      currentStepIndex >= index
                        ? "border-[#3B82F6] border-2 bg-[#1E40AF]"
                        : "border-[#9CA3AF] bg-[#111827]"
                    }`}
                  >
                    <p
                      className={`font-semibold ${
                        currentStepIndex >= index
                          ? "text-white"
                          : "text-[#9CA3AF]"
                      }`}
                    >
                      {stepNum}
                    </p>
                  </div>
                  <span
                    className={`text-xs mt-2 ${
                      currentStepIndex >= index ? "text-white" : "text-gray-500"
                    }`}
                  >
                    {index === 0
                      ? "Basic Info"
                      : index === 1
                      ? "Details"
                      : "Review"}
                  </span>
                </div>
              ))}
            </div>

            <div className="w-full max-w-4xl mx-auto">
              <form onSubmit={onSubmit}>
                {step}

                <div className="flex justify-between items-center pt-4 gap-5 mt-8">
                  {!isFirstStep && (
                    <button
                      onClick={back}
                      type="button"
                      disabled={isSubmitting}
                      className="flex items-center gap-2 px-6 py-3 text-gray-400 font-medium hover:text-white hover:bg-gray-800 rounded-lg transition-colors duration-300 disabled:opacity-50"
                    >
                      ← Previous
                    </button>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`px-8 py-3 rounded-lg text-white font-medium text-sm transition-all duration-300 ${
                      isLastStep
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-linear-to-r from-[#6D6AFF] to-[#A855F7] hover:shadow-[0_0_25px_6px_rgba(138,92,246,0.6)]"
                    } shadow-lg ml-auto disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg
                          className="animate-spin h-4 w-4 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                          />
                        </svg>
                        Submitting...
                      </span>
                    ) : isLastStep ? (
                      "Submit Tool"
                    ) : (
                      "Next Step →"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
