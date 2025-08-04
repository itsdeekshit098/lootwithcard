import React, { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { CheckCircle } from "lucide-react";
import Navbar from "../components/ui/navbar"; // Adjust the import path as necessary

const cards = [
  {
    bank: "Axis Bank",
    cardName: "Axis Bank Flipkart Credit Card",
    offer: "5% unlimited cashback on Flipkart & Myntra, extra 5–10% discount during sales",
    validity: "Ongoing",
    action: "Use this card during Flipkart checkout",
    image: "/creditCards/axis_flipkart.png"
  },
  {
    bank: "HDFC Bank",
    cardName: "HDFC Millennia Credit Card",
    offer: "10% instant discount during Flipkart & Amazon sale events",
    validity: "Valid till 10 Aug 2025",
    action: "Use this card at checkout",
    image: "/creditCards/hdfc_millennia.png"
  },
  {
    bank: "HDFC Bank",
    cardName: "HDFC MoneyBack Plus Credit Card",
    offer: "10% instant discount during Flipkart sales",
    validity: "Varies by event",
    action: "Use this card during Flipkart checkout",
    image: "/creditCards/hdfc_moneyback_plus.png"
  },
  {
    bank: "Kotak Mahindra Bank",
    cardName: "Kotak Essentia Platinum Credit Card",
    offer: "Seasonal 10% off during Big Saving Days",
    validity: "During select Flipkart events",
    action: "Use during promotional sales",
    image: "/creditCards/ikotak_essentia.png"
  },
  {
    bank: "Kotak Mahindra Bank",
    cardName: "Kotak Royale Signature Credit Card",
    offer: "Seasonal discounts during Flipkart events",
    validity: "Check during sale time",
    action: "Use during Flipkart checkout",
    image: "/creditCards/kotak_royale.png"
  },
  {
    bank: "ICICI Bank",
    cardName: "ICICI Coral Credit Card",
    offer: "Instant discount offers during Flipkart sales",
    validity: "As per Flipkart event",
    action: "Use at checkout",
    image: "/creditCards/icici_coral.png"
  },
  {
    bank: "ICICI Bank",
    cardName: "ICICI Platinum Chip Credit Card",
    offer: "Discounts during Flipkart sale events",
    validity: "Seasonal",
    action: "Use at Flipkart checkout",
    image: "/creditCards/icici_platinum.png"
  },
  {
    bank: "SBI Bank",
    cardName: "SBI SimplyCLICK Credit Card",
    offer: "10% instant discount during Amazon Great Indian Festival",
    validity: "During Amazon sale",
    action: "Use this card on Amazon",
    image: "/creditCards/sbi_simplyclick.png"
  },
  {
    bank: "SBI Bank",
    cardName: "SBI Card ELITE",
    offer: "10% instant discount during Amazon sales",
    validity: "Sale duration",
    action: "Use on Amazon",
    image: "/creditCards/sbi_elite.png"
  },
  {
    bank: "ICICI Bank",
    cardName: "ICICI Amazon Pay Credit Card",
    offer: "5% cashback (Prime), 3% (non-Prime) on all Amazon purchases",
    validity: "Ongoing",
    action: "Use for Amazon orders",
    image: "/creditCards/icici_amazon_pay.png"
  },
  {
    bank: "HDFC Bank",
    cardName: "HDFC Diners Club Privilege Credit Card",
    offer: "10% discount during Amazon sales",
    validity: "Sale time only",
    action: "Use during Amazon events",
    image: "/creditCards/hdfc_diners_club.png"
  },
  {
    bank: "HDFC Bank",
    cardName: "HDFC Regalia First Credit Card",
    offer: "10% discount during Amazon sales",
    validity: "Event-specific",
    action: "Use at checkout",
    image: "/creditCards/hdfc_regalia.png"
  },
  {
    bank: "RBL Bank",
    cardName: "RBL Bank Platinum Delight Credit Card",
    offer: "Occasional offers during Amazon festive sales",
    validity: "Festive sales only",
    action: "Use at Amazon",
    image: "/creditCards/rbl_platinum_delight.png"
  },
  {
    bank: "Bank of Baroda",
    cardName: "BoB Easy Credit Card",
    offer: "Occasional discounts during Amazon sales",
    validity: "Event-based",
    action: "Use on Amazon",
    image: "/creditCards/bob_easy.png"
  },
  {
    bank: "YES Bank",
    cardName: "YES Prosperity Rewards Plus Credit Card",
    offer: "Occasional Amazon sale discounts",
    validity: "Depends on event",
    action: "Use during Amazon checkout",
    image: "/creditCards/yes_prosperity_rewards_plus.png"
  }
];


export default function CreditCardOffers() {
  const [search, setSearch] = useState("");

  const filteredCards = cards.filter(card =>
    card.cardName.toLowerCase().includes(search.toLowerCase()) ||
    card.bank.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-4 text-center text-blue-700">
        Don’t Have the Credit Card to Claim the Offer?
      </h1>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-4">
        Found a great deal but missing out because you dont have the required credit card?
      </p>
      <p className="text-center text-blue-600 font-medium max-w-2xl mx-auto mb-10">
        Tell us which card you need — we’ll help you get it, so you don’t miss out on the savings.
      </p>


      {/* 🔍 Search Input */}
      <div className="max-w-md mx-auto mb-10 flex items-center gap-2">
        <input
          type="text"
          placeholder="Search by card or bank name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2 text-black border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#42b0d5] focus:ring-2 focus:ring-[#d1ecf5]"
        />
        <Button onClick={() => setSearch("")}>
          Clear
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {filteredCards.length > 0 ? (
          filteredCards.map((card, index) => (
            <Card key={index} className="shadow-md border border-blue-100">
              <CardContent className="p-5">
                <img
                  src={card.image}
                  alt={card.cardName}
                  className="w-full h-40 object-contain rounded-md mb-4 bg-white"
                />


                <h2 className="text-xl font-semibold text-blue-800 mb-1">{card.cardName}</h2>
                <p className="text-sm text-gray-500 mb-2">Issued by {card.bank}</p>
                <p className="text-md text-green-700 font-medium mb-2 flex items-center gap-2">
                  <CheckCircle size={16} /> {card.offer}
                </p>
                <p className="text-sm text-gray-400 mb-4">{card.validity}</p>
                <Button className="w-full">
                  {card.action}
                </Button>
              </CardContent>
            </Card>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">No cards match your search.</p>
        )}
      </div>
    </div>
  );
}
