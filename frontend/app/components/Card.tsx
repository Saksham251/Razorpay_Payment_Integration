"use client";
import Image from "next/image";

interface CardProps {
    title: string;
    description: string;
    imageUrl: string;
    price: number;
    onPayment?:(price:number,itemName:string)=>void;
}

export default function Card({ title, description, imageUrl, price, onPayment}: CardProps) {
    return (
        <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col">
            <div className="relative w-full h-48">
                <Image src={imageUrl} alt={title} fill className="object-cover" />
            </div>


            <div className="p-4 flex flex-col flex-grow">
                <h2 className="text-lg font-semibold mb-2">{title}</h2>
                <p className="text-gray-600 text-sm mb-4 flex-grow">{description}</p>


                <div className="flex items-center justify-between mt-auto">
                    <span className="text-lg font-bold">₹{price}</span>
                    <button className="bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition"
                        onClick={()=>{onPayment && onPayment(price,title)}}
                    >
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    );
}