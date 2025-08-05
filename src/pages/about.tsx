import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="min-h-screen min-w-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">About LootWithCard</h1>

        <Card className="shadow-lg border border-blue-100">
          <CardContent className="space-y-6 p-6 text-gray-700 text-lg">
            <p>
              Don’t have a credit card? No worries! At <strong>LootWithCard</strong>, we help you grab exclusive credit card offers
              from Amazon and Flipkart or any other — even if you don’t own one.
            </p>

            <p>
              Just connect with us and we’ll place the order for you using our cards, directly through <strong>your</strong> Amazon or Flipkart account.
              That means: <br /> <div className="text-cyan-500">
                <b>you shop, we pay with offers, and you save money — it’s that simple.</b>
              </div>
            </p>

            <p>
              We ensure secure handling, fast processing, and 100% transparency. Ready to grab your loot?
            </p>

            <div className="text-center">
              <Link href="../contact">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 text-lg rounded-md">
                  Contact Us to Get Started
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
