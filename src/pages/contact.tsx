// pages/contact.tsx
import React, { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import Select from "react-select";


const cardOptions = [
  {value: "Not Listed", label: "Not Listed"},
  { value: "Axis Bank Flipkart Credit Card", label: "Axis Bank Flipkart Credit Card" },
  { value: "HDFC Millennia Credit Card", label: "HDFC Millennia Credit Card" },
  { value: "HDFC MoneyBack Plus Credit Card", label: "HDFC MoneyBack Plus Credit Card" },
  { value: "Kotak Essentia Platinum Credit Card", label: "Kotak Essentia Platinum Credit Card" },
  { value: "Kotak Royale Signature Credit Card", label: "Kotak Royale Signature Credit Card" },
  { value: "ICICI Coral Credit Card", label: "ICICI Coral Credit Card" },
  { value: "ICICI Platinum Chip Credit Card", label: "ICICI Platinum Chip Credit Card" },
  { value: "SBI SimplyCLICK Credit Card", label: "SBI SimplyCLICK Credit Card" },
  { value: "SBI Card ELITE", label: "SBI Card ELITE" },
  { value: "ICICI Amazon Pay Credit Card", label: "ICICI Amazon Pay Credit Card" },
  { value: "HDFC Diners Club Privilege Credit Card", label: "HDFC Diners Club Privilege Credit Card" },
  { value: "HDFC Regalia First Credit Card", label: "HDFC Regalia First Credit Card" },
  { value: "RBL Bank Platinum Delight Credit Card", label: "RBL Bank Platinum Delight Credit Card" },
  { value: "BoB Easy Credit Card", label: "BoB Easy Credit Card" },
  { value: "YES Prosperity Rewards Plus Credit Card", label: "YES Prosperity Rewards Plus Credit Card" }
];

type CardOption = { value: string; label: string };



export default function ContactPage() {
  const [selectedCard, setSelectedCard] = useState<CardOption | null>(null);
  const [date, setDate] = useState("");
  const [mobile, setMobile] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [newCardName, setNewCardName] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedCard || !date || !mobile) {
      if(selectedCard?.value === "Not Listed" && !newCardName) {
        alert("Please enter the new card name");
        return;
      }
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch("https://formsubmit.co/ajax/lootwithcard@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          Card: selectedCard.label,
          Date: date,
          "New Card Name": newCardName || "N/A",
          "Mobile Number": mobile,

        }),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Network error. Please try again.");
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <h2 className="text-2xl text-green-600 font-bold text-center">
          ✅ We will reach out to you in 10 minutes!
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-blue-700 text-center mb-6">
        Contact Us to Get a Credit Card
      </h1>

      <Card className="max-w-xl mx-auto shadow-md border border-blue-100">
        <CardContent className="p-6 space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 text-sm font-medium text-black">Select Credit Card</label>
              <Select
                className="text-black"
                options={cardOptions}
                value={selectedCard}
                onChange={setSelectedCard}
                placeholder="Search or select a card..."
                isSearchable
                menuPlacement="auto"
                menuPortalTarget={typeof window !== "undefined" ? document.body : null}
                styles={{
                  menu: (base) => ({
                    ...base,
                    zIndex: 9999,
                    maxHeight: "200px",
                    overflowY: "auto",
                  }),
                  menuList: (base) => ({
                    ...base,
                    maxHeight: "200px",
                    overflowY: "auto",
                  }),
                  option: (base, { isFocused, isSelected }) => ({
                    ...base,
                    color: "black",
                    backgroundColor: isSelected
                      ? "#e2e8f0"
                      : isFocused
                        ? "#f1f5f9"
                        : "white",
                    cursor: "pointer",
                  }),
                  singleValue: (base) => ({
                    ...base,
                    color: "black",
                  }),
                  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                }}
              />
            </div>
            {selectedCard?.value === "Not Listed" && (
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-600">New Card Name</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-black focus:ring-2 focus:ring-[#d1ecf5] focus:border-[#42b0d5]"
                  value={newCardName}
                  onChange={(e) => setNewCardName(e.target.value)}
                  placeholder="Enter card name"
                  required
                />
              </div>
            )}

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-600">Preferred Date</label>
              <input
                type="date"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-[#d1ecf5] focus:border-[#42b0d5] text-black"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-600">Mobile Number</label>
              <input
                type="tel"
                pattern="[0-9]{10}"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-black focus:ring-2 focus:ring-[#d1ecf5] focus:border-[#42b0d5]"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="Enter 10-digit number"
                required
              />
            </div>

            <Button type="submit" className="w-full">
              Submit
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
