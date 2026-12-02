
"use client";

import { useState } from "react";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  Heart,
  Truck,
  ShieldCheck,
  Headphones,
} from "lucide-react";

const products = [
  { id: 1, name: "Premium Honey", bn: "প্রিমিয়াম মধু", price: 850, emoji: "🍯", category: "মধু" },
  { id: 2, name: "Honey Nut", bn: "হানিনাট", price: 650, emoji: "🥜", category: "হানিনাট" },
  { id: 3, name: "Pure Sugar", bn: "বিশুদ্ধ চিনি", price: 120, emoji: "🍚", category: "চিনি" },
  { id: 4, name: "Natural Honey", bn: "প্রাকৃতিক মধু", price: 1200, emoji: "🍯", category: "মধু" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<number[]>([]);

  const filtered = products.filter((p) =>
    (p.name + p.bn).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main>
      <div style={{ background: "#123b75", color: "white", padding: "9px", textAlign: "center" }}>
        🚚 সারা বাংলাদেশে হোম ডেলিভারি | SHOPNEX-এ স্বাগতম
      </div>

      <header style={{ background: "white", padding: "18px 4%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <h1 style={{ color: "#123b75", fontSize: 27, fontWeight: 700 }}>SHOPNEX</h1>
        <div style={{ display: "flex", alignItems: "center", border: "1px solid #ddd", borderRadius: 8, padding: 10, flex: 1, maxWidth: 450 }}>
          <Search size={20} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="পণ্য খুঁজুন..." style={{ border: 0, outline: 0, padding: 5, width: "100%", fontSize: 16 }} />
        </div>
        <div style={{ display: "flex", gap: 15 }}>
          <span><User /> অ্যাকাউন্ট</span>
          <span><ShoppingCart /> ({cart.length})</span>
        </div>
      </header>

      <nav style={{ background: "#123b75", color: "white", padding: 14, display: "flex", justifyContent: "center", gap: 28, flexWrap: "wrap" }}>
        <span><Menu size={16} /> সব ক্যাটাগরি</span>
        <span>হোম</span><span>মধু</span><span>হানিনাট</span><span>চিনি</span><span>যোগাযোগ</span>
      </nav>

      <section style={{ background: "linear-gradient(120deg,#123b75,#2563a6)", color: "white", padding: "55px 7%", textAlign: "center" }}>
        <h2 style={{ fontSize: 34, marginBottom: 12 }}>আপনার বিশ্বস্ত অনলাইন শপিং</h2>
        <p style={{ fontSize: 19, marginBottom: 22 }}>বিশুদ্ধ পণ্য, সেরা মান এবং নির্ভরযোগ্য সেবা</p>
        <a href="#products" style={{ display: "inline-block", background: "#f59e0b", color: "#172033", padding: "12px 28px", borderRadius: 7, fontWeight: 700 }}>এখনই কেনাকাটা করুন</a>
      </section>

      <section style={{ padding: "35px 4%" }}>
        <h2 style={{ textAlign: "center", marginBottom: 25 }}>আমাদের ক্যাটাগরি</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: 18, flexWrap: "wrap" }}>
          {["🍯 মধু", "🥜 হানিনাট", "🍚 চিনি"].map((item) => (
            <div key={item} style={{ background: "white", padding: "20px 30px", borderRadius: 12, boxShadow: "0 2px 12px #ddd", fontSize: 19 }}>{item}</div>
          ))}
        </div>
      </section>

      <section id="products" style={{ padding: "25px 4% 50px" }}>
        <h2 style={{ textAlign: "center", marginBottom: 25 }}>জনপ্রিয় পণ্যসমূহ</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(145px,1fr))", gap: 16 }}>
          {filtered.map((p) => (
            <article key={p.id} style={{ background: "white", borderRadius: 12, padding: 16, boxShadow: "0 2px 12px #ddd", textAlign: "center" }}>
              <div style={{ fontSize: 65, padding: 15, background: "#f8fafc", borderRadius: 10 }}>{p.emoji}</div>
              <h3 style={{ marginTop: 12 }}>{p.bn}</h3>
              <p style={{ color: "#64748b" }}>{p.name}</p>
              <h3 style={{ color: "#123b75", margin: "10px" }}>৳ {p.price}</h3>
              <button onClick={() => setCart([...cart, p.id])} style={{ background: "#123b75", color: "white", border: 0, padding: "10px 15px", borderRadius: 7, width: "100%" }}>
                <ShoppingCart size={15} /> কার্টে যোগ করুন
              </button>
            </article>
          ))}
        </div>
        {filtered.length === 0 && <p style={{ textAlign: "center" }}>কোনো পণ্য পাওয়া যায়নি।</p>}
      </section>

      <section style={{ background: "white", padding: 30, display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: 20, textAlign: "center" }}>
        <div><Truck /><p>সারা দেশে ডেলিভারি</p></div>
        <div><ShieldCheck /><p>নিরাপদ কেনাকাটা</p></div>
        <div><Headphones /><p>কাস্টমার সাপোর্ট</p></div>
        <div><Heart /><p>গ্রাহকের সন্তুষ্টি</p></div>
      </section>

      <footer style={{ background: "#102b50", color: "white", textAlign: "center", padding: 25 }}>
        <h2>SHOPNEX</h2>
        <p>আপনার বিশ্বস্ত অনলাইন শপিং পার্টনার</p>
        <p>© 2026 SHOPNEX. All rights reserved.</p>
      </footer>
    </main>
  );
}
