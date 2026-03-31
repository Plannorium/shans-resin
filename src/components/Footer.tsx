import React from "react";

export const Footer = () => {
  return (
    <footer id="contact" className="w-full border-t border-stone-200/20 bg-stone-100 transition-colors duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 px-12 py-24 w-full max-w-7xl mx-auto">
        <div className="space-y-8">
          <div className="text-2xl font-serif italic text-stone-800 leading-tight">Shaan's Resin</div>
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-stone-500 max-w-xs leading-loose font-bold">
            Curating luxury through handcrafted resin art. Each piece unique, each detail intentional.
          </p>
          <div className="flex gap-6 text-stone-400">
            <a href="#" className="hover:text-primary transition-colors"><span className="material-symbols-outlined text-xl">verified</span></a>
            <a href="#" className="hover:text-primary transition-colors"><span className="material-symbols-outlined text-xl">local_shipping</span></a>
            <a href="#" className="hover:text-primary transition-colors"><span className="material-symbols-outlined text-xl">payments</span></a>
          </div>
        </div>
        
        <div className="space-y-10">
          <h4 className="font-sans text-xs tracking-[0.3em] uppercase text-stone-800 font-black">Contact</h4>
          <ul className="space-y-5">
            <li>
              <a className="font-sans text-sm tracking-widest uppercase text-stone-500 hover:text-primary underline underline-offset-[6px] decoration-stone-200 hover:decoration-primary transition-all duration-500" href="tel:09015868517">
                Call or DM: 09015868517
              </a>
            </li>
            <li>
              <a className="font-sans text-sm tracking-widest uppercase text-stone-500 hover:text-primary underline underline-offset-[6px] decoration-stone-200 hover:decoration-primary transition-all duration-500" href="https://www.instagram.com/shaan_resin">
                Instagram: @shaan_resin
              </a>
            </li>
            <li>
              <a className="font-sans text-sm tracking-widest uppercase text-stone-500 hover:text-primary underline underline-offset-[6px] decoration-stone-200 hover:decoration-primary transition-all duration-500" href="https://snapchat.com/t/z5ugvdQD">
                Snapchat
              </a>
            </li>
          </ul>
        </div>
        
        <div className="space-y-10">
          <h4 className="font-sans text-xs tracking-[0.3em] uppercase text-stone-800 font-black">Newsletter</h4>
          <div className="flex flex-col space-y-6">
            <p className="font-sans text-xs tracking-widest uppercase text-stone-500 font-medium">Join our curator's list for new collections.</p>
            <div className="flex border-b border-stone-300 pb-3 group">
              <input className="bg-transparent border-none focus:ring-0 w-full text-xs tracking-widest uppercase placeholder:text-stone-300 transition-all font-body" placeholder="YOUR EMAIL" type="email" />
              <button className="text-secondary hover:text-primary transition-colors group-hover:translate-x-1 duration-300">
                <span className="material-symbols-outlined text-xl">north_east</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="px-12 py-10 border-t border-stone-200/10 flex flex-col md:flex-row justify-between items-center gap-6 max-w-7xl mx-auto">
        <p className="font-sans text-[10px] tracking-widest uppercase text-stone-400 font-bold">© 2024 Shaan's Resin. All rights reserved.</p>
        <div className="flex gap-10">
          <a className="font-sans text-[10px] tracking-widest uppercase text-stone-400 hover:text-primary transition-colors font-bold" href="#">Privacy Policy</a>
          <a className="font-sans text-[10px] tracking-widest uppercase text-stone-400 hover:text-primary transition-colors font-bold" href="#">Shipping & Returns</a>
        </div>
      </div>
    </footer>
  );
};
