"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Search } from "lucide-react";

// https://development.d2eau5x2ip1t36.amplifyapp.com/images/pages/header-bg.png

const KnowledgeHub = () => {
  const [activeTab, setActiveTab] = useState("USAGE & ANALYTICS");
  const [searchTerm, setSearchTerm] = useState("");

  const tabs = [
    "USAGE & ANALYTICS",
    "BILLING & PAYMENT",
    "ACCOUNT MANAGEMENT",
    "PROFILE & SECURITY",
  ];

  const faqData = {
    "USAGE & ANALYTICS": [
      {
        question:
          "How can I see how much water I have used this month and year?",
        answer:
          "Navigate to the 'Home' section to view your usage in liters and compare it with the previous month.",
      },
      {
        question: "Where can I check my water usage stats?",
        answer:
          "Head to the 'Analytics' section. There, you'll find your water consumption stats in a calendar view, with options to filter by month, year, or custom dates. Graphs show usage trends across buildings and tenants, both monthly and yearly.",
      },
    ],

    "BILLING & PAYMENT": [
      {
        question: "Where can I check my bill?",
        answer:
          "Go to “Invoice” section to view your invoice, including the amount due and the time it was generated.",
      },
      {
        question:
          "Where can I confirm the payment status for the tenant's bill?",
        answer:
          "Visit 'Invoice' to access information to check the status of the bill.",
      },
      {
        question: "How do I get my invoice?",
        answer:
          "Go to “Invoice”. Click on the 'Action' column. Select 'Download'.",
      },
    ],

    "ACCOUNT MANAGEMENT": [
      {
        question: "How can I set up accounts for my family members?",
        answer:
          "Go to 'Family Management.' Select '+Add Member.' Enter the required information. Finally, click on 'Submit.'",
      },
      {
        question: "Can I activate or deactivate family member's accounts?",
        answer:
          "Navigate to “Family Management”. Locate the “Status” section. Here, you can activate or deactivate.",
      },
    ],

    "PROFILE & SECURITY": [
      {
        question: "How do I update my profile information?",
        answer: "Click on the 'Profile Picture'. Choose 'My Profile.'",
      },
      {
        question: "How can I see my login history?",
        answer: "Click on the 'Profile Picture'. Then select 'Login History.'",
      },
      {
        question:
          "I want to suggest this platform to a friend. What's the next step?",
        answer: "Go to your 'Profile Picture'. Then click on 'Refer a Friend.'",
      },
      {
        question: "How can I change my password?",
        answer:
          "Go to your profile and click 'My Profile.' Find 'Reset Password' in the Security section. Enter your old and new passwords. Save your changes by clicking 'Save.'",
      },
      {
        question: "How do I log out one device?",
        answer:
          "Go to your profile, select 'My Profile.' Find 'Recent Devices' in Security. Choose the device. Click the bin icon to log out.",
      },
    ],
  };

  const usage = faqData["USAGE & ANALYTICS"].filter((faq) =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const billing = faqData["BILLING & PAYMENT"].filter((faq) =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const account = faqData["ACCOUNT MANAGEMENT"].filter((faq) =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const profile = faqData["PROFILE & SECURITY"].filter((faq) =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="mt-6">
      <div className="relative w-full max-w-7xl mx-auto">
        <Image
          src="https://development.d2eau5x2ip1t36.amplifyapp.com/images/pages/header-bg.png"
          width={200}
          height={200}
          alt="image"
          className="w-full h-80 rounded-md"
        />
        <div className="absolute top-20 px-7 w-full flex flex-col items-center gap-4">
          <p className="text-center text-2xl">How can we assist you today?</p>
          <div className="w-full flex justify-center relative lg:w-1/2 mx-auto">
            <Input
              className="bg-white text-md px-8 py-4 focus:outline-0 focus:ring-2 focus:ring-cyan-500"
              placeholder="Search your queries here"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search
              className="absolute top-5 lg:top-4.5 left-2 text-gray-400"
              size={18}
            />
          </div>

          <p className="text-gray-500 text-center text-sm">
            Select a category to quickly find the assistance you need.
          </p>
        </div>
      </div>

      <div className="mt-5 lg:flex gap-10 relative max-w-7xl mx-auto">
        <div>
          {tabs.map((item, i) => (
            <div key={i} onClick={() => setActiveTab(item)}>
              <Button
                className={`mt-3 w-full rounded-md hover:cursor-pointer ${
                  activeTab === item
                    ? "bg-cyan-400 hover:bg-cyan-500 text-white"
                    : "bg-white dark:bg-black/50 dark:text-white text-black hover:bg-gray-100"
                }`}
              >
                {item}
              </Button>
            </div>
          ))}
          <Image
            src="https://development.d2eau5x2ip1t36.amplifyapp.com/images/pages/faq-illustration.png"
            width={200}
            height={200}
            alt="image"
            className="w-60 mt-5 hidden lg:block"
          />
        </div>

        {/* {activetab} */}
        {activeTab === "USAGE & ANALYTICS" && (
          <div className="w-full mt-5 lg:mt-0">
            <div className="flex gap-4">
              <div className="p-2 bg-cyan-50  rounded-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  role="img"
                  fontSize="2.25rem"
                  className="iconify iconify--ic"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="#00fff9"
                    d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2M8 17c-.55 0-1-.45-1-1v-3c0-.55.45-1 1-1s1 .45 1 1v3c0 .55-.45 1-1 1m4 0c-.55 0-1-.45-1-1v-1c0-.55.45-1 1-1s1 .45 1 1v1c0 .55-.45 1-1 1m0-5c-.55 0-1-.45-1-1s.45-1 1-1s1 .45 1 1s-.45 1-1 1m4 5c-.55 0-1-.45-1-1V8c0-.55.45-1 1-1s1 .45 1 1v8c0 .55-.45 1-1 1"
                  />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-xl lg:text-2xl">
                  Usage & Analytics
                </p>
                <p className="text-gray-400">
                  Get help with Tracking and Analysis
                </p>
              </div>
            </div>
            <div className="w-full mt-5">
              {usage.length > 0 ? (
                usage.map((faq, index) => (
                  <Accordion
                    key={index}
                    type="single"
                    collapsible
                    className="w-full border rounded-md border-gray-200 px-4 mt-2"
                  >
                    <AccordionItem value="item-1">
                      <AccordionTrigger>{faq.question}</AccordionTrigger>
                      <AccordionContent className="text-gray-600">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                ))
              ) : (
                <p className="text-gray-500 mt-4">
                  No matching questions found.
                </p>
              )}
            </div>
          </div>
        )}

        {activeTab === "BILLING & PAYMENT" && (
          <div className="w-full mt-5 lg:mt-0">
            <div className="flex gap-4">
              <div className="p-2 bg-cyan-50  rounded-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  role="img"
                  fontSize="2.25rem"
                  className="iconify iconify--ic"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="#00fff9"
                    d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2M8 17c-.55 0-1-.45-1-1v-3c0-.55.45-1 1-1s1 .45 1 1v3c0 .55-.45 1-1 1m4 0c-.55 0-1-.45-1-1v-1c0-.55.45-1 1-1s1 .45 1 1v1c0 .55-.45 1-1 1m0-5c-.55 0-1-.45-1-1s.45-1 1-1s1 .45 1 1s-.45 1-1 1m4 5c-.55 0-1-.45-1-1V8c0-.55.45-1 1-1s1 .45 1 1v8c0 .55-.45 1-1 1"
                  />
                </svg>
              </div>
              <div>
                <p className="font-semibold  text-xl lg:text-2xl">
                  Billing & Payment
                </p>
                <p className="text-gray-500">
                  Get help with Financial Transactions
                </p>
              </div>
            </div>

            <div className="w-full mt-5">
              {billing.length > 0 ? (
                billing.map((faq, index) => (
                  <Accordion
                    key={index}
                    type="single"
                    collapsible
                    className="w-full border rounded-md border-gray-200 px-4 mt-2"
                  >
                    <AccordionItem value="item-1">
                      <AccordionTrigger>{faq.question}</AccordionTrigger>
                      <AccordionContent className="text-gray-600">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                ))
              ) : (
                <p className="text-gray-500 mt-4">
                  No matching questions found.
                </p>
              )}
            </div>
          </div>
        )}

        {activeTab === "ACCOUNT MANAGEMENT" && (
          <div className="w-full mt-5 lg:mt-0">
            <div className="flex gap-4">
              <div className="p-2 bg-cyan-50  rounded-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  role="img"
                  fontSize="2.25rem"
                  className="iconify iconify--ic"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="#00fff9"
                    d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2M8 17c-.55 0-1-.45-1-1v-3c0-.55.45-1 1-1s1 .45 1 1v3c0 .55-.45 1-1 1m4 0c-.55 0-1-.45-1-1v-1c0-.55.45-1 1-1s1 .45 1 1v1c0 .55-.45 1-1 1m0-5c-.55 0-1-.45-1-1s.45-1 1-1s1 .45 1 1s-.45 1-1 1m4 5c-.55 0-1-.45-1-1V8c0-.55.45-1 1-1s1 .45 1 1v8c0 .55-.45 1-1 1"
                  />
                </svg>
              </div>
              <div>
                <p className="font-semibold  text-xl lg:text-2xl">
                  Account Management
                </p>
                <p className="text-gray-500">Get help with Managing Accounts</p>
              </div>
            </div>

            <div className="w-full mt-5">
              {account.length > 0 ? (
                account.map((faq, index) => (
                  <Accordion
                    key={index}
                    type="single"
                    collapsible
                    className="w-full border rounded-md border-gray-200 px-4 mt-2"
                  >
                    <AccordionItem value="item-1">
                      <AccordionTrigger>{faq.question}</AccordionTrigger>
                      <AccordionContent className="text-gray-600">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                ))
              ) : (
                <p className="text-gray-500 mt-4">
                  No matching questions found.
                </p>
              )}
            </div>
          </div>
        )}

        {activeTab === "PROFILE & SECURITY" && (
          <div className="w-full mt-5 lg:mt-0">
            <div className="flex gap-4">
              <div className="p-2 bg-cyan-50  rounded-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  role="img"
                  fontSize="2.25rem"
                  className="iconify iconify--ic"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="#00fff9"
                    d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2M8 17c-.55 0-1-.45-1-1v-3c0-.55.45-1 1-1s1 .45 1 1v3c0 .55-.45 1-1 1m4 0c-.55 0-1-.45-1-1v-1c0-.55.45-1 1-1s1 .45 1 1v1c0 .55-.45 1-1 1m0-5c-.55 0-1-.45-1-1s.45-1 1-1s1 .45 1 1s-.45 1-1 1m4 5c-.55 0-1-.45-1-1V8c0-.55.45-1 1-1s1 .45 1 1v8c0 .55-.45 1-1 1"
                  />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-xl lg:text-2xl">
                  Profile & Security
                </p>
                <p className="text-gray-500">
                  Get help with Personal Information and Safety
                </p>
              </div>
            </div>

            <div className="w-full mt-5">
              {profile.length > 0 ? (
                profile.map((faq, index) => (
                  <Accordion
                    key={index}
                    type="single"
                    collapsible
                    className="w-full border rounded-md border-gray-200 px-4 mt-2"
                  >
                    <AccordionItem value="item-1">
                      <AccordionTrigger>{faq.question}</AccordionTrigger>
                      <AccordionContent className="text-gray-600">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                ))
              ) : (
                <p className="text-gray-500 mt-4">
                  No matching questions found.
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="bg-gray-50 dark:bg-black/30 mt-5 text-center py-25">
          <p className="text-2xl font-bold">Still Need Help?</p>
          <p className="text-gray-500 mt-5">
            Our specialists are available to assist you at all times.
          </p>
          <p className="text-gray-500">
            Reach out to us during regular business hours or email us around the
            clock, and we'll swoop in to help!
          </p>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeHub;
