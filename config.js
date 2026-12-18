// Paste your Google Apps Script Web App URL here (ends with /exec)
const CONFIG = {
  API: "https://script.google.com/macros/s/AKfycbzr9VUc1gGaCGOQjwcFlTrm-z2-OPVMhAWKSviSE0gSrXDQQUSY6eVmidKCk-HeQ_eg/exec",
  // Business WhatsApp number (country code + number, no + or spaces). Enquiries can be sent here.
  WHATSAPP: "9023147312",
  // Public email shown on the website (optional). Leave "" to hide it.
  // NOTE: the inbox that RECEIVES enquiry alerts is the EMAIL line at the top of Code.gs.
  EMAIL: "priyankshah2231@gmail.com"
};
const TYPES = [["Rental","Monthly rent homes"],["Semi Furnished","Ready with basics"],["Newly Furnished","Move in today"],["Reselling","Resale homes"],["New Property","Fresh projects"]];
const AREAS = ["Gorwa","Alkapuri","Akota","Manjalpur","Vasna","Waghodia Road","Karelibaug","Fatehgunj","Sayajigunj"];
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const inr = n => "₹" + Number(n || 0).toLocaleString("en-IN");
const opts = (a, first) => '<option value="">' + first + '</option>' + a.map(x => '<option>' + x + '</option>').join("");
async function api(d) {
  if (CONFIG.API.startsWith("PASTE")) throw new Error("Website is not connected to Google Sheet yet (set API in config.js).");
  const r = await fetch(CONFIG.API, { method: "POST", body: JSON.stringify(d) });
  const j = await r.json();
  if (!j.ok) throw new Error(j.error || "Something went wrong");
  return j;
}
