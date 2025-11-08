import React from "react";
import {assets,testimonialsData } from "../assets/assets.js";
const Testimonials = () => {
  return (
    <div
      className="container w-full overflow-hidden py-10 lg:px-32"
      id="Testimonials">
      <h1 className="text-2xl sm:text-4xl text-center  font-bold mb-2">
        Customers
        <span className="underline underline-offset-4 decoration-1 under font-light">
          Testimonials
        </span>
      </h1>
      <p className="text-center text-gray-500 mb-12 max-w-80 mx-auto">
        Real Stories from Those Who Found Home <br /> with Us
      </p>
      <div className="flex flex-wrap justify-center gap-8 ">
    {testimonialsData.map((testimonial,index)=>(
            <div key={index} className="max-w-[340px] border-white shadow-lg rounded px-8 py-12 text-center">
                <img className="w-20 h-20 rounded-full mx-auto mb-4" src={testimonial.image} alt={testimonial.alt} />
                <h2 className="text-xl font-medium">{testimonial.name}</h2>
                <p className="text-gray-500">{testimonial.title}</p>
                <div className="flex justify-center p-4">
                    {Array.from({length:testimonial.rating},(item,index)=>
                        <img key={index} src={assets.star_icon} alt="" />
                    )}
                </div>
                <p className="text-gray-600">{testimonial.text}</p>
            </div>
    ))}
      </div>
    </div>
  );
};

export default Testimonials;
