
"use client";

import { useState } from "react";
import {
  Search, ShoppingCart, User, Menu, Truck,
  ShieldCheck, Headphones, Heart, Plus, Minus,
  Trash2, X, PackageCheck
} from "lucide-react";

const products = [
  { id: 1, name: "Premium Honey", bn: "প্রিমিয়াম মধু", price: 850, emoji: "🍯" },
  { id: 2, name: "Honey Nut", bn: "হানিনাট", price: 650, emoji: "🥜" },
  { id: 3, name: "Pure Sugar", bn: "বিশুদ্ধ চিনি", price: 120, emoji: "🍚" },
  { id: 4, name: "Natural Honey", bn: "প্রাকৃতিক মধু", price: 1200, emoji: "🍯" }
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [success, setSuccess] = useState(false);
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: ""
  });

  const filtered = products.filter(p =>
    (p.name + p.bn).toLowerCase().includes(search.toLowerCase())
  );

  const cartItems = products.filter(p => (cart[p.id] || 0) > 0);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = cartItems.reduce(
    (sum, p) => sum + p.price * cart[p.id], 0
  );

  function addToCart(id: number) {
    setCart(old => ({ ...old, [id]: (old[id] || 0) + 1 }));
  }

  function changeQty(id: number, amount: number) {
    setCart(old => {
      const next = { ...old };
      const qty = (next[id] || 0) + amount;
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  }

  function placeOrder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!count) return;
    setSuccess(true);
    setCart({});
    setCheckout(false);
  }

  const btn = {
    background: "#123b75",
    color: "white",
    border: "none",
    padding: "13px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold" as const
  };

  return (
    <main style={{ background: "#f7f8fc", color: "#17233d", minHeight: "100vh" }}>
      <div style={{ background: "#123b75", color: "white", textAlign: "center", padding: "10px" }}>
        🚚 সারা বাংলাদেশে হোম ডেলিভারি | SHOPNEX-এ স্বাগতম
      </div>

      <header style={{ background: "white", padding: "20px 4%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
        <h1 style={{ color: "#123b75", margin: 0 }}>SHOPNEX</h1>

        <div style={{ display: "flex", alignItems: "center", gap: "8px", flex: 1, maxWidth: "350px" }}>
          <Search size={20} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="পণ্য খুঁজুন..."
            style={{ width: "100%", padding: "12px", border: "1px solid #ddd", borderRadius: "8px" }}
          />
        </div>

        <button onClick={() => setCartOpen(true)} style={btn}>
          <ShoppingCart size={18} /> কার্ট ({count})
        </button>
      </header>

      <nav style={{ background: "#123b75", color: "white", padding: "15px", display: "flex", justifyContent: "center", gap: "25px", flexWrap: "wrap" }}>
        <span><Menu size={16} /> সব ক্যাটাগরি</span>
        <a href="#" style={{ color: "white" }}>হোম</a>
        <a href="#products" style={{ color: "white" }}>মধু</a>
        <a href="#products" style={{ color: "white" }}>হানিনাট</a>
        <a href="#products" style={{ color: "white" }}>চিনি</a>
      </nav>

      <section style={{ background: "linear-gradient(120deg,#123b75,#2868a8)", color: "white", textAlign: "center", padding: "65px 15px" }}>
        <h2 style={{ fontSize: "clamp(28px,5vw,45px)" }}>আপনার বিশ্বস্ত অনলাইন শপিং</h2>
        <p style={{ fontSize: "19px" }}>বিশুদ্ধ পণ্য, সেরা মান এবং নির্ভরযোগ্য সেবা</p>
        <a href="#products" style={{ display: "inline-block", background: "#f5a000", color: "#17233d", padding: "15px 30px", borderRadius: "8px", textDecoration: "none", fontWeight: "bold" }}>
          এখনই কেনাকাটা করুন
        </a>
      </section>

      <section style={{ padding: "35px 4%" }}>
        <h2 style={{ textAlign: "center" }}>আমাদের ক্যাটাগরি</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "15px", flexWrap: "wrap" }}>
          {["🍯 মধু", "🥜 হানিনাট", "🍚 চিনি"].map(x => (
            <a key={x} href="#products" style={{ background: "white", padding: "22px 30px", borderRadius: "12px", color: "#17233d", textDecoration: "none", boxShadow: "0 3px 12px #ddd" }}>{x}</a>
          ))}
        </div>
      </section>

      <section id="products" style={{ padding: "20px 4% 45px" }}>
        <h2 style={{ textAlign: "center" }}>জনপ্রিয় পণ্যসমূহ</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: "20px" }}>
          {filtered.map(p => (
            <article key={p.id} style={{ background: "white", borderRadius: "15px", padding: "18px", textAlign: "center", boxShadow: "0 3px 15px #ddd" }}>
              <div style={{ fontSize: "65px", padding: "15px" }}>{p.emoji}</div>
              <h3>{p.bn}</h3>
              <p style={{ color: "#64748b" }}>{p.name}</p>
              <h3 style={{ color: "#123b75" }}>৳ {p.price}</h3>
              <button onClick={() => addToCart(p.id)} style={btn}>
                <ShoppingCart size={16} /> কার্টে যোগ করুন
              </button>
            </article>
          ))}
        </div>
        {filtered.length === 0 && <p style={{ textAlign: "center" }}>কোনো পণ্য পাওয়া যায়নি।</p>}
      </section>

      <section style={{ background: "white", padding: "35px 4%", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: "25px", textAlign: "center" }}>
        <div><Truck /><p>সারা দেশে ডেলিভারি</p></div>
        <div><ShieldCheck /><p>নিরাপদ কেনাকাটা</p></div>
        <div><Headphones /><p>কাস্টমার সাপোর্ট</p></div>
        <div><Heart /><p>গ্রাহকের সন্তুষ্টি</p></div>
      </section>

      <footer style={{ background: "#102b50", color: "white", textAlign: "center", padding: "25px" }}>
        <h2>SHOPNEX</h2>
        <p>আপনার বিশ্বস্ত অনলাইন শপিং পার্টনার</p>
        <p>© 2026 SHOPNEX. All rights reserved.</p>
      </footer>

      {cartOpen && (
        <div style={{ position: "fixed", inset: 0, background: "#0009", zIndex: 20, display: "flex", justifyContent: "flex-end" }}>
          <div style={{ background: "white", width: "min(100%,430px)", height: "100%", padding: "20px", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2>🛒 আপনার শপিং কার্ট</h2>
              <button onClick={() => setCartOpen(false)} style={{ border: 0, background: "white" }}><X /></button>
            </div>

            {cartItems.length === 0 ? <p>আপনার কার্ট খালি।</p> :
              cartItems.map(p => (
                <div key={p.id} style={{ borderBottom: "1px solid #ddd", padding: "15px 0" }}>
                  <h3>{p.bn}</h3>
                  <p>৳ {p.price} × {cart[p.id]} = ৳ {p.price * cart[p.id]}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                    <button onClick={() => changeQty(p.id, -1)}><Minus size={16} /></button>
                    <b>{cart[p.id]}</b>
                    <button onClick={() => changeQty(p.id, 1)}><Plus size={16} /></button>
                    <button onClick={() => changeQty(p.id, -cart[p.id])} style={{ marginLeft: "auto", color: "red" }}><Trash2 size={18} /></button>
                  </div>
                </div>
              ))
            }

            <h2>মোট মূল্য: ৳ {total}</h2>
            {count > 0 && <button onClick={() => { setCheckout(true); setCartOpen(false); }} style={{ ...btn, width: "100%" }}>অর্ডার করতে এগিয়ে যান</button>}
          </div>
        </div>
      )}

      {checkout && (
        <div style={{ position: "fixed", inset: 0, background: "#0009", zIndex: 30, display: "flex", alignItems: "center", justifyContent: "center", padding: "15px" }}>
          <form onSubmit={placeOrder} style={{ background: "white", padding: "25px", borderRadius: "15px", width: "min(100%,430px)", maxHeight: "90vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <h2>অর্ডার সম্পন্ন করুন</h2>
              <button type="button" onClick={() => setCheckout(false)}><X /></button>
            </div>
            <p>মোট মূল্য: ৳ {total}</p>
            <label>আপনার নাম</label>
            <input required value={customer.name} onChange={e => setCustomer({ ...customer, name: e.target.value })} placeholder="সম্পূর্ণ নাম" style={{ width: "100%", padding: "12px", margin: "8px 0 15px", boxSizing: "border-box" }} />
            <label>মোবাইল নম্বর</label>
            <input required type="tel" pattern="[0-9+ -]{10,15}" value={customer.phone} onChange={e => setCustomer({ ...customer, phone: e.target.value })} placeholder="01XXXXXXXXX" style={{ width: "100%", padding: "12px", margin: "8px 0 15px", boxSizing: "border-box" }} />
            <label>সম্পূর্ণ ডেলিভারি ঠিকানা</label>
            <textarea required value={customer.address} onChange={e => setCustomer({ ...customer, address: e.target.value })} placeholder="বাড়ি, রাস্তা, এলাকা, জেলা" style={{ width: "100%", padding: "12px", margin: "8px 0 15px", boxSizing: "border-box", minHeight: "85px" }} />
            <p>পেমেন্ট: ক্যাশ অন ডেলিভারি (প্রাথমিক প্রদর্শনী)</p>
            <button type="submit" style={{ ...btn, width: "100%" }}>অর্ডার নিশ্চিত করুন</button>
          </form>
        </div>
      )}

      {success && (
        <div style={{ position: "fixed", inset: 0, background: "#0009", zIndex: 40, display: "grid", placeItems: "center", padding: "20px" }}>
          <div style={{ background: "white", padding: "30px", borderRadius: "15px", textAlign: "center", maxWidth: "380px" }}>
            <PackageCheck size={45} color="green" />
            <h2>ধন্যবাদ, {customer.name}!</h2>
            <p>ডেমো অর্ডার ফর্ম সফলভাবে সম্পন্ন হয়েছে।</p>
            <p>মোবাইল: {customer.phone}</p>
            <button onClick={() => setSuccess(false)} style={btn}>ঠিক আছে</button>
          </div>
        </div>
      )}
    </main>
  );
}
