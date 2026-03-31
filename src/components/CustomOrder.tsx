"use client";
import React, { useState } from "react";
import Image from "next/image";

export const CustomOrder = () => {
  const [activeItem, setActiveItem] = useState("keychain");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    details: ""
  });

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (formData.name.trim().length < 3) newErrors.name = "Please enter your full name.";
    if (!/^\+?[0-9]{10,15}$/.test(formData.whatsapp.trim())) newErrors.whatsapp = "Enter a valid phone number (e.g. +234...).";
    if (formData.details.trim().length < 10) newErrors.details = "Tell us a bit more about your custom request.";
    return newErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = { ...formData, item_type: activeItem };
      // Save to MongoDB
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error('Submission failed');

      // Automate WhatsApp DM with formatted text
      const message = encodeURIComponent(`Hello Shaans Resin,\n\n*New Custom Order Request*\n\n*Name:* ${payload.name}\n*WhatsApp:* ${payload.whatsapp}\n*Item:* ${payload.item_type}\n*Details:* ${payload.details}\n\nPlease let me know the price and timeline. Thank you!`);
      window.open(`https://wa.me/2349015868517?text=${message}`, '_blank');
      
      // Reset form
      setFormData({ name: "", whatsapp: "", details: "" });
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 8000);
    } catch (error) {
      alert("Submission failed. Please check your internet connection.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="custom-order" className="py-24 md:py-40 px-8 md:px-24 bg-surface container-queries relative overflow-hidden transition-all duration-700">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 blur-[150px] bg-linear-to-tr from-primary-container/20 via-transparent to-primary/10 -z-10"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          {/* Form Context Area */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-6">
              <span className="text-primary-container font-label tracking-[0.4em] uppercase text-xs font-black inline-block border-b-2 border-primary-container/20 pb-2">Bespoke Creations</span>
              <h2 className="text-5xl md:text-7xl text-on-surface leading-[1.05] tracking-tight font-black font-headline italic">Your vision, <br/><span className="text-primary-container">my craft.</span></h2>
              <p className="text-xl text-on-surface-variant font-light leading-relaxed max-w-md opacity-80 font-body">
                Every piece of resin is a story waiting to be told. We specialize in bringing your unique ideas to life through artisanal precision and luxury materials.
              </p>
            </div>
            
            <div className="hidden lg:block relative aspect-square rounded-[32px] overflow-hidden shadow-2xl border-2 border-white/50 group cursor-pointer transition-transform duration-700 hover:scale-[1.01]">
              <Image 
                src="/hero-keychain.png" 
                alt="Artisan resin process" 
                fill 
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover opacity-90 transition-opacity duration-700 group-hover:opacity-100" 
              />
            </div>
          </div>

          {/* Upgraded Premium Custom Order Form */}
          <div className="lg:col-span-7 bg-white/60 backdrop-blur-3xl rounded-[40px] p-10 md:p-16 shadow-2xl border border-white/50 relative group">
            <form className="space-y-10 relative z-10" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
                <div className="space-y-3 group">
                  <label className="block font-label text-[10px] tracking-[0.3em] uppercase text-on-surface-variant/60 font-black" htmlFor="name">Full Name</label>
                  <input className={`w-full bg-transparent border-0 border-b-2 ${errors.name ? 'border-red-400' : 'border-outline-variant/20'} focus:ring-0 focus:border-primary-container py-4 text-on-surface text-lg font-bold placeholder:text-on-surface-variant/20 duration-300 h-16`} id="name" name="name" placeholder="John Doe" type="text" value={formData.name} onChange={handleChange} required />
                  {errors.name && <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">{errors.name}</p>}
                </div>
                <div className="space-y-3 group">
                  <label className="block font-label text-[10px] tracking-[0.3em] uppercase text-on-surface-variant/60 font-black" htmlFor="whatsapp">WhatsApp Contact</label>
                  <input className={`w-full bg-transparent border-0 border-b-2 ${errors.whatsapp ? 'border-red-400' : 'border-outline-variant/20'} focus:ring-0 focus:border-primary-container py-4 text-on-surface text-lg font-bold placeholder:text-on-surface-variant/20 duration-300 h-16`} id="whatsapp" name="whatsapp" placeholder="+234..." type="tel" value={formData.whatsapp} onChange={handleChange} required />
                  {errors.whatsapp && <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">{errors.whatsapp}</p>}
                </div>
              </div>

              <div className="space-y-6">
                <label className="block font-label text-[10px] tracking-[0.3em] uppercase text-on-surface-variant/60 font-black">Select Item Type</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {['Keychain', 'Frame', 'Candle', 'Other'].map((item) => (
                    <label key={item} className="cursor-pointer group flex flex-col items-center">
                      <input className="hidden peer" name="item_type" type="radio" value={item.toLowerCase()} checked={activeItem === item.toLowerCase()} onChange={() => setActiveItem(item.toLowerCase())} />
                      <div className="w-full px-4 py-5 rounded-2xl border-2 border-stone-100 text-center text-[10px] lg:text-xs font-black uppercase tracking-[0.2em] peer-checked:bg-on-surface peer-checked:text-white peer-checked:border-on-surface transition-all duration-500 hover:border-primary-container/40">
                        {item}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-3 group">
                <label className="block font-label text-[10px] tracking-[0.3em] uppercase text-on-surface-variant/60 font-black" htmlFor="details">Tell Your Story (Personalization)</label>
                <textarea className={`w-full bg-surface-container-low/30 rounded-2xl border-2 ${errors.details ? 'border-red-400' : 'border-stone-50'} focus:ring-0 focus:border-primary-container p-6 text-on-surface font-body font-medium placeholder:text-on-surface-variant/30 text-base min-h-[160px]`} id="details" name="details" placeholder="Names, initials, color palette..." value={formData.details} onChange={handleChange} required></textarea>
                {errors.details && <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">{errors.details}</p>}
              </div>

              <div className="pt-6">
                <button 
                  className={`w-full group/btn relative overflow-hidden font-black py-8 rounded-2xl font-label tracking-[0.3em] uppercase text-[13px] shadow-2xl transition-all duration-500 disabled:opacity-80 cursor-pointer ${isSuccess ? 'bg-green-500/10 text-[#25D366] border-2 border-[#25D366]/30' : 'bg-primary-container text-on-primary-container'}`} 
                  type="submit" 
                  disabled={isSubmitting || isSuccess}
                >
                  <span className="relative z-10 flex items-center justify-center gap-4">
                    {isSubmitting ? "Processing..." : isSuccess ? "Success!" : "Secure Custom Request"}
                    {!isSubmitting && !isSuccess && <span className="material-symbols-outlined text-[26px]">north_east</span>}
                    {isSuccess && <span className="material-symbols-outlined text-[26px]">check_circle</span>}
                  </span>
                  {!isSuccess && <div className="absolute inset-0 bg-linear-to-r from-primary to-primary-container opacity-0 group-hover/btn:opacity-100 transition-opacity"></div>}
                </button>
                {isSuccess ? (
                  <p className="mt-4 text-center text-[10px] tracking-widest text-[#25D366] uppercase font-black">
                    Your inquiry has been saved and we are opening WhatsApp to complete your request.
                  </p>
                ) : (
                  <p className="mt-4 text-center text-[10px] tracking-widest text-on-surface-variant uppercase font-black opacity-50">
                    Once submitted, you will be redirected to WhatsApp to finalize details.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
