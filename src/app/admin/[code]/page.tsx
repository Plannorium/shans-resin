import React from "react";
import { notFound } from "next/navigation";
import clientPromise from "@/lib/mongodb";

// Prevent this page from being statically generated at build time
export const dynamic = "force-dynamic";

export default async function AdminDashboard({
  params,
}: {
  params: Promise<{ code: string }> | { code: string };
}) {
  // Await params to support both Next.js 14 and 15+ patterns
  const resolvedParams = await Promise.resolve(params);
  const { code } = resolvedParams;

  // Validate the secret URL code against the environment variable
  if (!process.env.BACKOFFICE_CODE || code !== process.env.BACKOFFICE_CODE) {
    return notFound(); // Show a standard 404 page if unauthorized
  }

  let inquiries: any[] = [];
  try {
    const client = await clientPromise;
    const db = client.db("shans-resin");
    const collection = db.collection("inquiries");

    const rawInquiries = await collection.find({}).sort({ createdAt: -1 }).toArray();
    // Serialize MongoDB objects for the Next.js client
    inquiries = rawInquiries.map((doc) => ({
      id: doc._id.toString(),
      name: doc.name || "Unknown",
      whatsapp: doc.whatsapp || "N/A",
      item_type: doc.item_type || "N/A",
      details: doc.details || "",
      status: doc.status || "pending",
      createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : new Date().toISOString(),
    }));
  } catch (error) {
    console.error("Failed to load inquiries", error);
  }

  return (
    <div className="min-h-screen bg-stone-50 py-12 px-6 sm:px-12 md:px-24">
      <div className="max-w-7xl mx-auto space-y-12">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-stone-200 pb-8">
          <div className="space-y-2">
            <span className="text-[10px] font-black tracking-[0.4em] uppercase text-primary-container">
              Shans Resin Backoffice
            </span>
            <h1 className="text-4xl md:text-5xl font-headline font-black italic text-stone-900">
              Orders <span className="text-stone-400 not-italic">&</span> Inquiries
            </h1>
          </div>
          <div className="bg-white border border-stone-200 px-6 py-4 rounded-2xl shadow-sm flex items-center gap-4">
            <div className="p-2 bg-primary-container/10 rounded-full text-primary-container">
              <span className="material-symbols-outlined">receipt_long</span>
            </div>
            <div>
              <p className="text-[10px] tracking-widest uppercase text-stone-500 font-bold">Total Requests</p>
              <p className="text-3xl font-black font-headline text-stone-900">{inquiries.length}</p>
            </div>
          </div>
        </header>

        <div className="bg-white rounded-[32px] border border-stone-200 shadow-xl overflow-hidden">
          {inquiries.length === 0 ? (
            <div className="p-20 text-center flex flex-col items-center justify-center space-y-4">
              <span className="material-symbols-outlined text-6xl text-stone-200">inbox</span>
              <h3 className="text-2xl font-headline text-stone-400 italic">No orders yet.</h3>
              <p className="text-sm font-body text-stone-400">When customers submit the custom order form, they will appear here.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-stone-50 border-b border-stone-200">
                    <th className="p-6 text-[10px] uppercase tracking-widest font-black text-stone-500 w-1/5 whitespace-nowrap">Customer</th>
                    <th className="p-6 text-[10px] uppercase tracking-widest font-black text-stone-500 w-1/6 whitespace-nowrap">Item Type</th>
                    <th className="p-6 text-[10px] uppercase tracking-widest font-black text-stone-500 w-2/5">Personalization Details</th>
                    <th className="p-6 text-[10px] uppercase tracking-widest font-black text-stone-500 w-1/6 text-right whitespace-nowrap">Date / Contact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 bg-white">
                  {inquiries.map((inq) => (
                    <tr key={inq.id} className="hover:bg-stone-50/50 transition-colors group">
                      <td className="p-6 align-top">
                        <div className="font-bold text-stone-900 capitalize">{inq.name}</div>
                        <div className="text-xs text-stone-500 mt-1 flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                          <span className="w-2 h-2 rounded-full bg-amber-400"></span> 
                          {inq.status}
                        </div>
                      </td>
                      <td className="p-6 align-top">
                        <span className="inline-block px-3 py-1.5 bg-stone-100 text-stone-700 text-[10px] tracking-widest uppercase font-black rounded-lg border border-stone-200">
                          {inq.item_type}
                        </span>
                      </td>
                      <td className="p-6 align-top space-y-2">
                        <p className="text-sm font-body text-stone-600 leading-relaxed max-w-xl">
                          {inq.details}
                        </p>
                      </td>
                      <td className="p-6 align-top text-right">
                        <div className="text-xs font-medium text-stone-500 mb-3 whitespace-nowrap">
                          {new Date(inq.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                        <a
                          href={`https://wa.me/${inq.whatsapp.replace(/[^0-9]/g, "")}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-[#25D366]/10 text-[#075E54] hover:bg-[#25D366]/20 transition-colors rounded-xl text-[10px] font-black tracking-widest uppercase"
                        >
                          <span className="material-symbols-outlined text-[16px]">chat</span>
                          WhatsApp
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
