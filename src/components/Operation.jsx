import React from "react";
import img1 from "../assets/op2.png";
import img2 from "../assets/op1.png";
import img3 from "../assets/op3.png";
import OperationCard from "../layouts/OperationCard";

const operationSteps = [
  {
    img: img1,
    title: "Easy To Order",
    desc: "You only need a few steps in ordering food.",
  },
  {
    img: img2,
    title: "Fastest Delivery",
    desc: "Delivery that is always on time even faster.",
  },
  {
    img: img3,
    title: "Best Quality",
    desc: "Not only fast for us, quality is also number one.",
  },
];

const Operation = () => {
  return (
    <section className="bg-white text-black dark:text-white py-10 px-5 lg:px-14 transition-colors duration-300">
      <div className="text-center mb-12">
        <p className="text-red-600 font-medium uppercase tracking-wider mb-2">
          Our Service
        </p>
        <h2 className="text-3xl md:text-4xl font-bold">How Does It Work?</h2>
      </div>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 text-center">
        {operationSteps.map((step, index) => (
          <OperationCard key={index} {...step} /> 
        ))}
      </div>
    </section>
  );
};

export default Operation;
