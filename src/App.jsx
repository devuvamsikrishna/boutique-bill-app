import React, { useRef, useState, useCallback } from "react";
import html2canvas from "html2canvas";
import { motion, AnimatePresence } from "framer-motion";
import signature from "./assets/signature.png";

const DRESS_OPTIONS = [
  "Blouse Stitching",
  "Lehenga Stitching",
  "Chudidar",
  "Saree Fall Pico",
  "Alteration",
  "Custom Dress",
];

const genBillNo = () => `DSK-${Date.now().toString().slice(-6)}`;

const blankForm = () => ({
  customer: "",
  mobile: "",
  notes: "",
});

const blankItem = () => ({
  id: Date.now() + Math.random(),
  dress: "Blouse Stitching",
  amount: "",
});

export default function BoutiqueBillApp() {
  const [form, setForm] = useState(blankForm());
  const [items, setItems] = useState([blankItem()]);
  const [billNo, setBillNo] = useState(genBillNo());
  const billRef = useRef(null);
  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const totalAmount = items.reduce((s, i) => s + Number(i.amount || 0), 0);
  const adv = Number(form.advance || 0);
  const bal = Math.max(totalAmount - adv, 0);

  const updateForm = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  // Items CRUD
  const updateItem = (id, key, value) =>
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, [key]: value } : it))
    );
  const addItem = () => setItems((prev) => [...prev, blankItem()]);
  const removeItem = (id) =>
    setItems((prev) => (prev.length > 1 ? prev.filter((it) => it.id !== id) : prev));

  // Reset
  const reset = useCallback(() => {
    setForm(blankForm());
    setItems([blankItem()]);
    setBillNo(genBillNo());
  }, []);

  // Download
  const download = async () => {
    const canvas = await html2canvas(billRef.current, {
      scale: 2,
      backgroundColor: "#ffffff",
      useCORS: true,
    });
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `${form.customer || "customer"}_bill.png`;
    link.click();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={styles.page}
    >
      <div style={styles.container}>
        <h1 style={styles.title}>DSK Boutique Bill Generator</h1>

        {/* Responsive grid: side-by-side on desktop, stacked on mobile */}
        <div style={styles.grid}>

          {/* ───── LEFT: FORM ───── */}
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.55 }}
            style={styles.card}
          >
            <h2 style={styles.subTitle}>Enter Bill Details</h2>

            <div style={styles.fieldGroup}>
              <input
                placeholder="Customer Name"
                style={styles.inp}
                value={form.customer}
                onChange={(e) => updateForm("customer", e.target.value)}
              />
              <input
                placeholder="Mobile Number"
                style={styles.inp}
                value={form.mobile}
                onChange={(e) => updateForm("mobile", e.target.value)}
              />
              <input
                placeholder="Advance Paid (₹)"
                type="number"
                style={styles.inp}
                value={form.advance || ""}
                onChange={(e) => updateForm("advance", e.target.value)}
              />
              <textarea
                rows="2"
                placeholder="Notes (optional)"
                style={styles.inp}
                value={form.notes}
                onChange={(e) => updateForm("notes", e.target.value)}
              />
            </div>

            {/* ── Items ── */}
            <div style={{ marginTop: 18 }}>
              <p style={styles.sectionLabel}>Items / Services</p>

              <AnimatePresence>
                {items.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    style={styles.itemRow}
                  >
                    <span style={styles.itemIndex}>{idx + 1}</span>

                    <select
                      style={{ ...styles.inp, flex: 2, marginBottom: 0 }}
                      value={item.dress}
                      onChange={(e) => updateItem(item.id, "dress", e.target.value)}
                    >
                      {DRESS_OPTIONS.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>

                    <input
                      placeholder="₹ Amount"
                      type="number"
                      style={{ ...styles.inp, flex: 1, marginBottom: 0 }}
                      value={item.amount}
                      onChange={(e) => updateItem(item.id, "amount", e.target.value)}
                    />

                    <button
                      onClick={() => removeItem(item.id)}
                      style={styles.removeBtn}
                      title="Remove item"
                    >
                      ×
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>

              <button onClick={addItem} style={styles.addBtn}>
                + Add Item
              </button>
            </div>

            {/* ── Action buttons ── */}
            <div style={styles.actionRow}>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={reset}
                style={styles.resetBtn}
              >
                ↺ Reset
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={download}
                style={styles.downloadBtn}
              >
                ⬇ Download Bill
              </motion.button>
            </div>
          </motion.div>

          {/* ───── RIGHT: BILL PREVIEW ───── */}
          <motion.div
            ref={billRef}
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            style={{ ...styles.card, background: "#fff" }}
          >
            {/* Header */}
            <div style={styles.billHeader}>
              <div>
                <h2 style={styles.shopName}>DSK Boutique</h2>
                <p style={styles.shopSub}>Ladies Designer Boutique</p>
                <p style={styles.billNoText}>Bill No: {billNo}</p>
              </div>
              <div style={styles.dateBox}>Date: {today}</div>
            </div>

            {/* Customer info */}
            <div style={styles.customerInfo}>
              <p><strong>Customer:</strong> {form.customer || "—"}</p>
              <p><strong>Mobile:</strong> {form.mobile || "—"}</p>
            </div>

            {/* Items table */}
            <table style={styles.table}>
              <thead>
                <tr style={{ background: "#fce4ec" }}>
                  <th style={styles.th}>#</th>
                  <th style={styles.th}>Item / Service</th>
                  <th style={{ ...styles.th, textAlign: "right" }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, idx) => (
                  <tr key={item.id}>
                    <td style={{ ...styles.td, color: "#aaa", fontSize: 13 }}>{idx + 1}</td>
                    <td style={styles.td}>{item.dress}</td>
                    <td style={{ ...styles.td, textAlign: "right" }}>
                      ₹{Number(item.amount || 0).toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div style={styles.totals}>
              <div style={styles.totalRow}>
                <span>Subtotal</span>
                <span>₹{totalAmount.toLocaleString("en-IN")}</span>
              </div>
              <div style={styles.totalRow}>
                <span>Advance Paid</span>
                <span>₹{adv.toLocaleString("en-IN")}</span>
              </div>
              <div style={{ ...styles.totalRow, ...styles.balanceRow }}>
                <span>Balance Due</span>
                <span>₹{bal.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {/* Footer */}
            <div style={styles.billFooter}>
              <div>
                <img
                  src={signature}
                  alt="Authorized Signature"
                  style={{ width: 130, marginBottom: 4 }}
                />
                <div style={{ fontSize: 13, color: "#888" }}>Authorized Signature</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 15, color: "#c2185b", fontWeight: 600 }}>
                  ✨ Thank You, Visit Again ✨
                </div>
                {form.notes && (
                  <div style={{ fontSize: 13, color: "#888", marginTop: 6 }}>
                    {form.notes}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Styles ─── */
const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#fff1f7,#ffe4ef)",
    padding: "20px 16px 40px",
    fontFamily: "'Segoe UI', sans-serif",
    boxSizing: "border-box",
  },
  container: {
    maxWidth: 1200,
    margin: "0 auto",
  },
  title: {
    textAlign: "center",
    fontSize: "clamp(22px, 5vw, 42px)",
    marginBottom: 24,
    color: "#c2185b",
    fontWeight: 700,
    fontFamily: "'Cinzel', serif",
  },
  // KEY FIX: column on mobile, side-by-side on desktop
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
    gap: 24,
    alignItems: "start",
  },
  card: {
    background: "#fff",
    padding: "clamp(16px, 4vw, 28px)",
    borderRadius: 20,
    boxShadow: "0 8px 24px rgba(0,0,0,.08)",
    boxSizing: "border-box",
    width: "100%",
  },
  subTitle: {
    marginBottom: 16,
    color: "#c2185b",
    fontSize: "clamp(16px, 3vw, 20px)",
  },
  fieldGroup: {
    display: "grid",
    gap: 12,
  },
  inp: {
    padding: "10px 12px",
    border: "1px solid #ddd",
    borderRadius: 10,
    fontSize: 14,
    width: "100%",
    boxSizing: "border-box",
    fontFamily: "inherit",
    outline: "none",
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: 600,
    color: "#888",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    marginBottom: 10,
  },
  itemRow: {
    display: "flex",
    gap: 8,
    alignItems: "center",
    marginBottom: 10,
    flexWrap: "wrap",
  },
  itemIndex: {
    fontSize: 13,
    color: "#bbb",
    minWidth: 18,
    textAlign: "center",
    fontWeight: 600,
  },
  removeBtn: {
    background: "none",
    border: "1px solid #fbb",
    borderRadius: 8,
    color: "#e57373",
    fontSize: 18,
    cursor: "pointer",
    width: 32,
    height: 32,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    padding: 0,
  },
  addBtn: {
    marginTop: 6,
    background: "none",
    border: "1.5px dashed #f48fb1",
    borderRadius: 10,
    color: "#c2185b",
    fontSize: 14,
    fontWeight: 600,
    padding: "8px 18px",
    cursor: "pointer",
    width: "100%",
  },
  actionRow: {
    display: "flex",
    gap: 12,
    marginTop: 20,
  },
  resetBtn: {
    flex: 1,
    padding: "12px 0",
    border: "1.5px solid #c2185b",
    borderRadius: 12,
    background: "#fff",
    color: "#c2185b",
    fontSize: 14,
    fontWeight: 700,
    cursor: "pointer",
  },
  downloadBtn: {
    flex: 2,
    padding: "12px 0",
    border: "none",
    borderRadius: 12,
    background: "#c2185b",
    color: "#fff",
    fontSize: 14,
    fontWeight: 700,
    cursor: "pointer",
  },

  // Bill preview styles
  billHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    borderBottom: "2px solid #f8bbd0",
    paddingBottom: 14,
    marginBottom: 14,
    flexWrap: "wrap",
    gap: 8,
  },
  shopName: {
    fontSize: "clamp(22px, 5vw, 34px)",
    color: "#c2185b",
    margin: 0,
    fontFamily: "'Cinzel', serif",
  },
  shopSub: {
    margin: "4px 0",
    fontSize: 13,
    color: "#888",
  },
  billNoText: {
    margin: 0,
    fontSize: 12,
    color: "#aaa",
  },
  dateBox: {
    fontSize: 14,
    fontWeight: 600,
    color: "#555",
    marginTop: 4,
    whiteSpace: "nowrap",
  },
  customerInfo: {
    fontSize: 15,
    lineHeight: 1.8,
    color: "#444",
    marginBottom: 14,
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: 14,
  },
  th: {
    padding: "9px 10px",
    textAlign: "left",
    fontSize: 13,
    color: "#880e4f",
  },
  td: {
    padding: "9px 10px",
    borderBottom: "1px solid #eee",
  },
  totals: {
    marginTop: 16,
    borderTop: "1px solid #f8bbd0",
    paddingTop: 12,
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 14,
    color: "#555",
    padding: "3px 0",
  },
  balanceRow: {
    fontSize: 20,
    fontWeight: 700,
    color: "#c2185b",
    marginTop: 6,
    borderTop: "1px solid #f8bbd0",
    paddingTop: 8,
  },
  billFooter: {
    marginTop: 24,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    borderTop: "2px solid #f8bbd0",
    paddingTop: 16,
    flexWrap: "wrap",
    gap: 12,
  },
};