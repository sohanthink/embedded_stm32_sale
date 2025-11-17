import Navbar from "@/components/Navbar";
import Banner from "@/components/Banner";
import Why from "@/components/Why";
import WhatThisIs from "@/components/WhatThisIs";
import EightCommands from "@/components/EightCommands";
import WillHave from "@/components/WillHave";
import Decipline from "@/components/Decipline";
import ForWho from "@/components/ForWho";
import WhyThisWorks from "@/components/WhyThisWorks";
import Proof from "@/components/Proof";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import FinalCallToAction from "@/components/FinalCallToAction";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0e1116]">
      <Navbar />
      <div id="banner">
        <Banner />
      </div>
      <Why />
      <WhatThisIs />
      <div id="EightCommands">
        <EightCommands />
      </div>
      <div id="outcomes">
        <WillHave />
      </div>
      <Decipline />
      <ForWho />
      <WhyThisWorks />
      <div id="proof">
        <Proof />
      </div>
      <Pricing />
      <div id="faq">
        <Faq />
      </div>
      <div id="enroll">
        <FinalCallToAction />
      </div>
      <Footer />
    </div>
  );
}
