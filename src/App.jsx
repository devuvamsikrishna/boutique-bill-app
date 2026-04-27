import React, { useMemo, useRef, useState } from "react";
import html2canvas from "html2canvas";
import { motion } from "framer-motion";
import signature from "./assets/signature.png";

export default function BoutiqueBillApp() {
  const [form, setForm] = useState({
    customer: "",
    mobile: "",
    dress: "Blouse Stitching",
    amount: "",
    advance: "",
    notes: "",
  });

  const billRef = useRef(null);

  const today = new Date().toLocaleDateString();

  const billNo = useMemo(
    () => `DSK-${Date.now().toString().slice(-6)}`,
    []
  );

  const amount = Number(form.amount || 0);
  const adv = Number(form.advance || 0);
  const bal = Math.max(amount - adv, 0);

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const download = async () => {
    const canvas = await html2canvas(billRef.current, {
      scale: 2,
      backgroundColor: "#ffffff",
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
      transition={{ duration: 0.6 }}
      style={pageStyle}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h1 style={titleStyle}>DSK Boutique Bill Generator</h1>

        <div style={gridStyle}>
          {/* LEFT FORM */}
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -4 }}
            style={cardStyle}
          >
            <h2 style={subTitle}>Enter Bill Details</h2>

            <div style={{ display: "grid", gap: "14px" }}>
            
              <input
                placeholder="Customer Name"
                style={inp}
                onChange={(e) => update("customer", e.target.value)}
              />

              <input
                placeholder="Mobile Number"
                style={inp}
                onChange={(e) => update("mobile", e.target.value)}
              />

              <select
                style={inp}
                onChange={(e) => update("dress", e.target.value)}
              >
                <option>Blouse Stitching</option>
                <option>Lehenga Stitching</option>
                <option>Chudidar</option>
                <option>Saree Fall Pico</option>
                <option>Alteration</option>
                <option>Custom Dress</option>
              </select>

              <input
                placeholder="Amount"
                type="number"
                style={inp}
                onChange={(e) => update("amount", e.target.value)}
              />

              <input
                placeholder="Advance Paid"
                type="number"
                style={inp}
                onChange={(e) => update("advance", e.target.value)}
              />

              

              <textarea
                rows="3"
                placeholder="Notes"
                style={inp}
                onChange={(e) => update("notes", e.target.value)}
              />

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={download}
                style={btn}
              >
                Download Bill PNG
              </motion.button>
            </div>
          </motion.div>

          {/* RIGHT BILL */}
          <motion.div
            ref={billRef}
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            whileHover={{ scale: 1.01 }}
            style={cardStyle}
          >
            <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "start",
                  borderBottom: "2px solid #f8bbd0",
                  paddingBottom: "16px",
                }}
              >
                <div>
                  <h2 style={{ fontSize: "36px", color: "#c2185b", margin: 0 }}>
                    DSK Boutique
                  </h2>
                  <p style={{ margin: "8px 0" }}>Ladies Designer Boutique</p>
                  <p style={{ marginTop: "8px", textAlign: "left" }}>
                    Bill No: {billNo}
                  </p>
                </div>

                <div
                  style={{
                    fontSize: "16px",
                    fontWeight: "600",
                    color: "#555",
                    marginTop: "8px",
                  }}
                >
                  Date: {today}
                </div>
              </div>

            <div
                style={{
                  marginTop: "18px",
                  lineHeight: "2",
                  textAlign: "left",
                  fontSize: "20px",
                  color: "#555",
                }}
              >
                <div>Customer: {form.customer || "-"}</div>
                <div>Mobile: {form.mobile || "-"}</div>
              </div>

            <table style={table}>
              <thead>
                <tr style={{ background: "#fce4ec" }}>
                  <th style={th}>Item</th>
                  <th style={th}>Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={td}>{form.dress}</td>
                  <td style={td}>₹{amount}</td>
                </tr>
              </tbody>
            </table>

            <div style={{ textAlign: "right", marginTop: "20px" }}>
              <div>Advance: ₹{adv}</div>
              <div style={balanceText}>Total: ₹{bal}</div>
            </div>
            {/*-------------------footer-------------------*/}
            <div
              style={{
                marginTop: "30px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "end",
                borderTop: "2px solid #f8bbd0",
                paddingTop: "18px",
              }}
            >
            <div style={{ textAlign: "left" }}>

              <img
                src={signature}
                alt="signature"
                style={{
                  width: "150px",
                  marginTop: "50px",
                }}
              />

              <div style={{ fontSize: "15px", color: "#555" }}>
                Authorized Signature
              </div>
            </div>

              <div style={{ textAlign: "right", fontSize: "16px" }}>
                ✨ Thank You Visit Again ✨
                <br />
                {form.notes}
              </div>
          </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}


/* styles */

const pageStyle = {
  minHeight: "100vh",
  background: "linear-gradient(135deg,#fff1f7,#ffe4ef)",
  padding: "30px",
  fontFamily: "Arial, sans-serif",
};

const titleStyle = {
  textAlign: "center",
  fontSize: "48px",
  marginBottom: "30px",
  color: "#c2185b",
  fontWeight: "700",
  fontFamily: "'Cinzel', serif",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "28px",
};

const cardStyle = {
  background: "#fff",
  padding: "28px",
  borderRadius: "24px",
  boxShadow: "0 10px 30px rgba(0,0,0,.08)",
};

const subTitle = {
  marginBottom: "20px",
  color: "#c2185b",
};

const inp = {
  padding: "12px 14px",
  border: "1px solid #ddd",
  borderRadius: "12px",
  fontSize: "15px",
  width: "100%",
  boxSizing: "border-box",
};

const btn = {
  padding: "14px",
  border: "none",
  borderRadius: "14px",
  background: "#c2185b",
  color: "#fff",
  fontSize: "16px",
  fontWeight: "700",
  cursor: "pointer",
};

const billHeader = {
  textAlign: "center",
  borderBottom: "2px solid #f8bbd0",
  paddingBottom: "16px",
};

const table = {
  width: "100%",
  marginTop: "20px",
  borderCollapse: "collapse",
};

const th = {
  padding: "12px",
  textAlign: "left",
};

const td = {
  padding: "12px",
  borderBottom: "1px solid #eee",
};

const balanceText = {
  fontSize: "26px",
  fontWeight: "700",
  color: "#c2185b",
};

const footer = {
  marginTop: "24px",
  paddingTop: "16px",
  borderTop: "2px solid #f8bbd0",
  textAlign: "center",
};