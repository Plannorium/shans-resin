"use client";
import React from "react";
import Link from "next/link";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 glass-nav shadow-sm transition-colors duration-300 border-b border-stone-200/10">
      <div className="flex justify-between items-center px-8 md:px-12 py-6 max-w-full mx-auto">
        <Link href="/" className="leading-tight tracking-tight">
          <Logo />
        </Link>
        
        <div className="hidden md:flex items-center space-x-10">
          <Link href="#home" className="font-serif text-lg tracking-wide text-primary border-b border-primary/30 pb-0.5 hover:text-primary transition-colors duration-300">
            Home
          </Link>
          <Link href="#shop" className="font-serif text-lg tracking-wide text-tertiary hover:text-primary transition-all duration-300">
            Shop
          </Link>
          <Link href="#gallery" className="font-serif text-lg tracking-wide text-tertiary hover:text-primary transition-all duration-300">
            Gallery
          </Link>
          <Link href="#custom-order" className="font-serif text-lg tracking-wide text-tertiary hover:text-primary transition-all duration-300">
            Custom Order
          </Link>
          <Link href="#contact" className="font-serif text-lg tracking-wide text-tertiary hover:text-primary transition-all duration-300">
            Contact
          </Link>
        </div>

        <div className="flex items-center space-x-6 text-primary">
          <button className="flex items-center justify-center p-2 rounded-full hover:bg-stone-500/5 transition-colors">
            <span className="material-symbols-outlined text-2xl font-light">shopping_bag</span>
          </button>
          <button className="md:hidden flex items-center justify-center p-2">
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>
        </div>
      </div>
    </nav>
  );
};
