"use client";

export default function Navbar() {
    return (
        <nav className="w-full bg-black text-white px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold">My Store</h1>
            <div className="space-x-4 text-sm">
                <span className="cursor-pointer">Home</span>
                <span className="cursor-pointer">Products</span>
                <span className="cursor-pointer">Contact</span>
            </div>
        </nav>
    );
}