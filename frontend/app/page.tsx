"use client";

import Navbar from "./components/Navbar";
import Breadcrumb from "./components/Breadcrumb";
import Card from "./components/Card";
import { useEffect } from "react";
import axios from "axios";

const cardsData = [
  {
    title: "Premium Course",
    description: "Learn full-stack development from scratch.",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    price: 999,
  },
  {
    title: "System Design",
    description: "Master scalable backend architecture.",
    imageUrl: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f",
    price: 1499,
  }, {
    title: "Next.js Bootcamp",
    description: "Build production-ready apps with Next.js.",
    imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    price: 1999,
  },
];

export default function Page() {

  const loadScript = (src:string)=>{
    return new Promise((resolve)=>{
      const script = document.createElement('script');
        script.src = src;
        script.onload = ()=>{
          resolve(true);
        }
        script.onerror = ()=>{
          resolve(false);
        }
        document.body.appendChild(script);
    })
  }

  const onPayment = async (price:number,itemName:string)=>{
    //create order 
    try{  
      const options ={
        couseId:1,
        amount:price,
      }

      const res = await axios.post("http://localhost:4000/api/v1/createOrder",options);
      const data = res.data;
      console.log(data);

      const paymentObject = new (window as any).Razorpay({
        key:process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        order_id:data.id,
        amount: data.amount,
        currency: data.currency,
        name: "Course Platform",
        description: itemName,
        handler:(response:any)=>{
         
          const options2 = {
            order_id : response.razorpay_order_id,
            payment_id : response.razorpay_payment_id,
            signature : response.razorpay_signature,
          }
          axios.post("http://localhost:4000/api/v1/verifyPayment",options2).then((res)=>{
            console.log("VERIFY RESPONSE", res.data);
            if(res.data.success){
              alert("Payment Successfull- Course has been purchased.");
            }
            else{
              alert("Payment Failed");
            }
          }).catch((err)=>{
            console.log(err);
          })
        }
      })
      paymentObject.open();
    }catch(error){
      console.log(error);
    }
  }
  useEffect(()=>{
    loadScript("https://checkout.razorpay.com/v1/checkout.js")
  },[]);
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-10">
        <Breadcrumb />


        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {cardsData.map((card, index) => (
            <Card
              onPayment = {onPayment}
              key={index}
              title={card.title}
              description={card.description}
              imageUrl={card.imageUrl}
              price={card.price}
            />
          ))}
        </div>
      </main>
    </div>
  );
}