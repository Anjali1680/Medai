
import { useState, useEffect, useRef } from "react";
const OPENAI_API_KEY = process.env.REACT_APP_CLAUDE_KEY;

const MEDICINE_DB = [
  { id:1, branded:"Crocin", generic:"Paracetamol", brandedPrice:30, genericPrice:5, composition:"Paracetamol 500mg", usage:"Fever, mild to moderate pain relief", category:"Analgesic / Antipyretic", manufacturer:"GSK Consumer Healthcare", genericManufacturer:"Various", similar:["Calpol","Dolo 650","Metacin","Paracip"], description:"Commonly used OTC medicine for fever and headache relief." },
  { id:2, branded:"Augmentin", generic:"Amoxicillin + Clavulanic Acid", brandedPrice:220, genericPrice:60, composition:"Amoxicillin 500mg + Clavulanic Acid 125mg", usage:"Bacterial infections: respiratory, UTI, skin", category:"Antibiotic", manufacturer:"GSK", genericManufacturer:"Cipla / Sun Pharma", similar:["Moxclav","Clavam","Co-Amoxiclav"], description:"Broad-spectrum antibiotic for various bacterial infections." },
  { id:3, branded:"Allegra", generic:"Fexofenadine", brandedPrice:180, genericPrice:35, composition:"Fexofenadine Hydrochloride 120mg", usage:"Allergic rhinitis, urticaria, hay fever", category:"Antihistamine", manufacturer:"Sanofi India", genericManufacturer:"Dr. Reddy's / Cipla", similar:["Fexova","Telekast-F","Zyrtec"], description:"Non-drowsy antihistamine for seasonal allergies." },
  { id:4, branded:"Pantocid", generic:"Pantoprazole", brandedPrice:110, genericPrice:22, composition:"Pantoprazole Sodium 40mg", usage:"Acid reflux, GERD, peptic ulcer", category:"Proton Pump Inhibitor", manufacturer:"Sun Pharma", genericManufacturer:"Cipla / Torrent", similar:["Omez","Rablet","Nexpro"], description:"Reduces stomach acid production for ulcer and GERD treatment." },
  { id:5, branded:"Metformin SR", generic:"Metformin", brandedPrice:90, genericPrice:18, composition:"Metformin Hydrochloride 500mg SR", usage:"Type 2 Diabetes management", category:"Antidiabetic / Biguanide", manufacturer:"USV Ltd", genericManufacturer:"Cipla / Lupin", similar:["Glycomet","Glucophage","Obimet"], description:"First-line oral medication for type 2 diabetes." },
  { id:6, branded:"Atorva", generic:"Atorvastatin", brandedPrice:130, genericPrice:25, composition:"Atorvastatin Calcium 10mg", usage:"High cholesterol, cardiovascular risk reduction", category:"Statin / Lipid-lowering", manufacturer:"Zydus Cadila", genericManufacturer:"Sun Pharma / Cipla", similar:["Lipitor","Storvas","Aztor"], description:"Cholesterol-lowering medication to reduce heart disease risk." },
  { id:7, branded:"Combiflam", generic:"Ibuprofen + Paracetamol", brandedPrice:28, genericPrice:8, composition:"Ibuprofen 400mg + Paracetamol 325mg", usage:"Pain, inflammation, fever", category:"NSAID + Analgesic Combo", manufacturer:"Sanofi India", genericManufacturer:"Cipla / Ipca", similar:["Brufen","Ibugesic Plus","Febrex Plus"], description:"Combination analgesic for moderate pain and inflammation." },
  { id:8, branded:"Dolo 650", generic:"Paracetamol", brandedPrice:32, genericPrice:5, composition:"Paracetamol 650mg", usage:"Fever, headache, body ache", category:"Analgesic / Antipyretic", manufacturer:"Micro Labs", genericManufacturer:"Various", similar:["Crocin","Calpol","Metacin","Paracip"], description:"Higher strength paracetamol for moderate fever and pain." },
  { id:9, branded:"Azithral", generic:"Azithromycin", brandedPrice:145, genericPrice:40, composition:"Azithromycin 500mg", usage:"Respiratory infections, typhoid, STDs", category:"Macrolide Antibiotic", manufacturer:"Alembic", genericManufacturer:"Cipla / Sun Pharma", similar:["Zithromax","Azicip","Zady"], description:"Broad-spectrum antibiotic used for respiratory and other infections." },
  { id:10, branded:"Telma", generic:"Telmisartan", brandedPrice:160, genericPrice:30, composition:"Telmisartan 40mg", usage:"Hypertension, heart failure prevention", category:"ARB / Antihypertensive", manufacturer:"Glenmark", genericManufacturer:"Sun Pharma / Cipla", similar:["Micardis","Telmikind","Wintelmis"], description:"Angiotensin receptor blocker for blood pressure management." },
  { id:11, branded:"Volini", generic:"Diclofenac Gel", brandedPrice:95, genericPrice:28, composition:"Diclofenac Diethylamine 1.16% w/w", usage:"Muscle pain, joint pain, sports injuries", category:"Topical NSAID", manufacturer:"Ranbaxy / Sun Pharma", genericManufacturer:"Cipla / Intas", similar:["Voveran Emulgel","Dynapar QPS","Relaxyl"], description:"Topical anti-inflammatory gel for localised pain relief." },
  { id:12, branded:"Calpol", generic:"Paracetamol", brandedPrice:35, genericPrice:5, composition:"Paracetamol 500mg", usage:"Fever, mild pain, headache", category:"Analgesic / Antipyretic", manufacturer:"GSK Consumer Healthcare", genericManufacturer:"Various", similar:["Crocin","Dolo 650","Metacin"], description:"Trusted paracetamol brand for fever and pain management." },
];

const PHARMACIES = [
  { name:"Apollo Pharmacy", distance:"0.3 km", phone:"+91-9876543210", open:true, rating:4.5, address:"Shop 12, MG Road" },
  { name:"MedPlus", distance:"0.7 km", phone:"+91-9876543211", open:true, rating:4.3, address:"Near City Mall" },
  { name:"Wellness Forever", distance:"1.1 km", phone:"+91-9876543212", open:false, rating:4.2, address:"Station Road" },
  { name:"1mg Pharmacy", distance:"1.4 km", phone:"+91-9876543213", open:true, rating:4.6, address:"IT Park Area" },
  { name:"Netmeds Store", distance:"2.0 km", phone:"+91-9876543214", open:true, rating:4.1, address:"Koramangala" },
];

const CAT_COLORS = {
  "Analgesic / Antipyretic":{ bg:"#FFF3E0", text:"#E65100" },
  "Antibiotic":{ bg:"#E8F5E9", text:"#2E7D32" },
  "Antihistamine":{ bg:"#E3F2FD", text:"#1565C0" },
  "Proton Pump Inhibitor":{ bg:"#F3E5F5", text:"#6A1B9A" },
  "Antidiabetic / Biguanide":{ bg:"#E0F7FA", text:"#00695C" },
  "Statin / Lipid-lowering":{ bg:"#FCE4EC", text:"#AD1457" },
  "NSAID + Analgesic Combo":{ bg:"#FFF8E1", text:"#F57F17" },
  "Macrolide Antibiotic":{ bg:"#E8F5E9", text:"#1B5E20" },
  "ARB / Antihypertensive":{ bg:"#E8EAF6", text:"#283593" },
  "Topical NSAID":{ bg:"#FBE9E7", text:"#BF360C" },
};

// In-memory user store
let _users = [];

async function callClaude(prompt, system = "You are MedAI. Respond with valid JSON only, no markdown.") {
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method:"POST",
      headers:{ "Content-Type":"application/json", "x-api-key":"process.env.REACT_APP_CLAUDE_KEY", "anthropic-version":"2023-06-01", "anthropic-dangerous-direct-browser-access":"true" },
      body:JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:1000, system, messages:[{ role:"user", content:prompt }] })
    });
    return (await r.json()).content?.[0]?.text || "";
  } catch { return ""; }
}

const Icon = ({ name, size=20, color="currentColor" }) => {
  const icons = {
    search:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
    pill:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>,
    camera:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>,
    map:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>,
    star:<svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="1"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
    close:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M18 6 6 18M6 6l12 12"/></svg>,
    arrow:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
    check:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
    info:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>,
    bot:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="16" x2="8" y2="16"/><line x1="16" y1="16" x2="16" y2="16"/></svg>,
    phone:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 10.91a16 16 0 0 0 5.42 5.42l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 17"/></svg>,
    location:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
    upload:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
    trending:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
    chat:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
    send:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
    heart:<svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="1"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
    shield:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    plus:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    back:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>,
    user:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  };
  return icons[name] || null;
};

// ─── Auth Modal ───────────────────────────────────────────────────────────────
function AuthModal({ onClose, onAuth }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name:"", email:"", password:"", confirm:"" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handle = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = () => {
    setError(""); setSuccess("");
    if (mode === "login") {
      const user = _users.find(u => u.email === form.email && u.password === form.password);
      if (!user) { setError("Invalid email or password."); return; }
      onAuth(user);
    } else {
      if (!form.name.trim()) { setError("Please enter your name."); return; }
      if (!form.email.includes("@")) { setError("Please enter a valid email."); return; }
      if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
      if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
      if (_users.find(u => u.email === form.email)) { setError("Email already registered."); return; }
      const user = { name: form.name, email: form.email, password: form.password };
      _users = [..._users, user];
      setSuccess("Account created! Signing you in...");
      setTimeout(() => onAuth(user), 900);
    }
  };

  return (
    <div
      onClick={onClose}
      style={{ position:"fixed", inset:0, background:"rgba(28,49,72,0.5)", zIndex:999, display:"flex", alignItems:"center", justifyContent:"center", padding:16, backdropFilter:"blur(4px)" }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{ background:"#fff", borderRadius:22, padding:"28px 28px 22px", width:"100%", maxWidth:400, boxShadow:"0 20px 60px rgba(28,94,160,.22)", border:"1px solid #DDE8F2", position:"relative", fontFamily:"'Inter','Segoe UI',sans-serif" }}
      >
        {/* Close button */}
        <button onClick={onClose} style={{ position:"absolute", top:14, right:14, background:"#EEF4FB", border:"1px solid #DDE8F2", borderRadius:8, width:30, height:30, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
          <Icon name="close" size={14} color="#7FA8C0" />
        </button>

        {/* Title */}
        <div style={{ textAlign:"center", marginBottom:22 }}>
          <div style={{ fontFamily:"'Nunito',sans-serif", fontWeight:900, fontSize:21, color:"#1C5EA0" }}>Welcome to MedAI</div>
          <div style={{ fontSize:13, color:"#9BB8CC", marginTop:3 }}>Sign in or create a free account</div>
        </div>

        {/* Tabs */}
        <div style={{ display:"flex", background:"#EEF4FB", borderRadius:12, padding:4, marginBottom:22, border:"1px solid #DDE8F2" }}>
          {["login","register"].map(m => (
            <button key={m} onClick={() => { setMode(m); setError(""); setSuccess(""); }}
              style={{ flex:1, border:"none", background: mode===m ? "#fff" : "transparent", borderRadius:9, padding:"9px 0", fontSize:14, fontWeight:600, color: mode===m ? "#1C5EA0" : "#7FA8C0", cursor:"pointer", boxShadow: mode===m ? "0 2px 8px rgba(28,94,160,.12)" : "none", transition:"all .2s", fontFamily:"'Inter',sans-serif" }}>
              {m === "login" ? "Sign In" : "Sign Up"}
            </button>
          ))}
        </div>

        {/* Fields */}
        <div style={{ display:"flex", flexDirection:"column", gap:13 }}>
          {mode === "register" && (
            <div>
              <label style={{ fontSize:11, fontWeight:700, color:"#9BB8CC", textTransform:"uppercase", letterSpacing:"0.6px", marginBottom:5, display:"block" }}>Full Name</label>
              <input name="name" value={form.name} onChange={handle} placeholder="Enter your full name"
                style={{ width:"100%", padding:"11px 14px", border:"1.5px solid #CBE0EF", borderRadius:11, fontSize:14, fontFamily:"'Inter',sans-serif", outline:"none", color:"#1C3148", background:"#fff" }}
                onFocus={e => { e.target.style.borderColor="#2196D3"; }}
                onBlur={e => { e.target.style.borderColor="#CBE0EF"; }} />
            </div>
          )}
          <div>
            <label style={{ fontSize:11, fontWeight:700, color:"#9BB8CC", textTransform:"uppercase", letterSpacing:"0.6px", marginBottom:5, display:"block" }}>Email</label>
            <input name="email" type="email" value={form.email} onChange={handle} placeholder="Enter your email"
              style={{ width:"100%", padding:"11px 14px", border:"1.5px solid #CBE0EF", borderRadius:11, fontSize:14, fontFamily:"'Inter',sans-serif", outline:"none", color:"#1C3148", background:"#fff" }}
              onFocus={e => { e.target.style.borderColor="#2196D3"; }}
              onBlur={e => { e.target.style.borderColor="#CBE0EF"; }} />
          </div>
          <div>
            <label style={{ fontSize:11, fontWeight:700, color:"#9BB8CC", textTransform:"uppercase", letterSpacing:"0.6px", marginBottom:5, display:"block" }}>Password</label>
            <input name="password" type="password" value={form.password} onChange={handle} placeholder="Enter your password"
              style={{ width:"100%", padding:"11px 14px", border:"1.5px solid #CBE0EF", borderRadius:11, fontSize:14, fontFamily:"'Inter',sans-serif", outline:"none", color:"#1C3148", background:"#fff" }}
              onFocus={e => { e.target.style.borderColor="#2196D3"; }}
              onBlur={e => { e.target.style.borderColor="#CBE0EF"; }}
              onKeyDown={e => e.key==="Enter" && submit()} />
          </div>
          {mode === "register" && (
            <div>
              <label style={{ fontSize:11, fontWeight:700, color:"#9BB8CC", textTransform:"uppercase", letterSpacing:"0.6px", marginBottom:5, display:"block" }}>Confirm Password</label>
              <input name="confirm" type="password" value={form.confirm} onChange={handle} placeholder="Confirm your password"
                style={{ width:"100%", padding:"11px 14px", border:"1.5px solid #CBE0EF", borderRadius:11, fontSize:14, fontFamily:"'Inter',sans-serif", outline:"none", color:"#1C3148", background:"#fff" }}
                onFocus={e => { e.target.style.borderColor="#2196D3"; }}
                onBlur={e => { e.target.style.borderColor="#CBE0EF"; }}
                onKeyDown={e => e.key==="Enter" && submit()} />
            </div>
          )}

          {error && (
            <div style={{ background:"#FEECEC", border:"1px solid #FFCDD2", borderRadius:10, padding:"10px 14px", fontSize:13, color:"#C62828", fontWeight:500 }}>
              ⚠️ {error}
            </div>
          )}
          {success && (
            <div style={{ background:"#E8F5E9", border:"1px solid #C8E6C9", borderRadius:10, padding:"10px 14px", fontSize:13, color:"#2E7D32", fontWeight:500 }}>
              ✅ {success}
            </div>
          )}

          <button onClick={submit}
            style={{ background:"linear-gradient(135deg,#1C5EA0,#2196D3)", color:"#fff", border:"none", borderRadius:12, padding:"13px", fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"'Inter',sans-serif", boxShadow:"0 4px 14px rgba(33,150,211,.30)", marginTop:2, transition:"all .2s" }}
            onMouseEnter={e => e.currentTarget.style.transform="translateY(-1px)"}
            onMouseLeave={e => e.currentTarget.style.transform="translateY(0)"}>
            {mode === "login" ? "Sign In →" : "Create Account →"}
          </button>
        </div>

        <div style={{ textAlign:"center", marginTop:16, fontSize:13, color:"#9BB8CC" }}>
          {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          <button onClick={() => { setMode(mode==="login"?"register":"login"); setError(""); setSuccess(""); }}
            style={{ background:"none", border:"none", color:"#1C5EA0", fontWeight:700, cursor:"pointer", fontSize:13, fontFamily:"'Inter',sans-serif" }}>
            {mode === "login" ? "Sign Up" : "Sign In"}
          </button>
        </div>
        <div style={{ textAlign:"center", marginTop:12, fontSize:11, color:"#C0D4E4" }}>🔒 Your data stays on your device only.</div>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function MedAI() {
  const [activeTab, setActiveTab] = useState("search");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [aiRecs, setAiRecs] = useState([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [prescriptionText, setPrescriptionText] = useState("");
  const [scanResults, setScanResults] = useState([]);
  const [scanLoading, setScanLoading] = useState(false);
  const [locationGranted, setLocationGranted] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const fileRef = useRef();

  // Auth
  const [currentUser, setCurrentUser] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);

  // Chatbot
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role:"assistant", text:"👋 Hello! I'm **MedBot**, your personal health assistant.\n\nI can help you with:\n• Generic medicine alternatives\n• Pricing & savings info\n• Drug usage & side effects\n• General health queries\n\nHow can I assist you today?", ts:Date.now() }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatBottomRef = useRef();

  const MEDBOT_SYSTEM = `You are MedBot, a warm AI health assistant for MedAI. Medicine data: ${JSON.stringify(MEDICINE_DB.map(m=>({branded:m.branded,generic:m.generic,brandedPrice:m.brandedPrice,genericPrice:m.genericPrice,category:m.category,composition:m.composition,usage:m.usage})))}. Be concise and helpful. Recommend consulting a doctor. Use ₹ for prices. Max 150 words. Never diagnose.`;

  const sendChat = async (text) => {
    const msg = text || chatInput.trim();
    if (!msg || chatLoading) return;
    setChatInput("");
    const userMsg = { role:"user", text:msg, ts:Date.now() };
    setChatMessages(prev => [...prev, userMsg]);
    setChatLoading(true);
    try {
      const history = [...chatMessages, userMsg].map(m => ({ role: m.role==="assistant"?"assistant":"user", content:m.text }));
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{ "Content-Type":"application/json", "x-api-key":"process.env.REACT_APP_CLAUDE_KEY", "anthropic-version":"2023-06-01", "anthropic-dangerous-direct-browser-access":"true" },
        body:JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:400, system:MEDBOT_SYSTEM, messages:history })
      });
      const d = await r.json();
      setChatMessages(prev => [...prev, { role:"assistant", text:d.content?.[0]?.text || "Sorry, please try again.", ts:Date.now() }]);
    } catch {
      setChatMessages(prev => [...prev, { role:"assistant", text:"Connection error. Please try again.", ts:Date.now() }]);
    }
    setChatLoading(false);
  };

  useEffect(() => { chatBottomRef.current?.scrollIntoView({ behavior:"smooth" }); }, [chatMessages, chatLoading]);

  const handleSearch = (q) => {
    setSearchQuery(q);
    if (!q.trim()) { setSearchResults([]); return; }
    const l = q.toLowerCase();
    setSearchResults(MEDICINE_DB.filter(m =>
      m.branded.toLowerCase().includes(l) || m.generic.toLowerCase().includes(l) ||
      m.composition.toLowerCase().includes(l) || m.category.toLowerCase().includes(l)
    ));
  };

  const selectMedicine = async (med) => {
    setSelectedMedicine(med); setActiveTab("details"); setAiRecs([]); setAiLoading(true);
    try {
      const res = await callClaude(`For "${med.branded}" (generic: ${med.generic}, category: ${med.category}), suggest 4 similar medicines. Return JSON: [{"name":"...","type":"branded/generic","reason":"...","price":number}]`);
      setAiRecs(JSON.parse(res.replace(/```json|```/g,"").trim()));
    } catch { setAiRecs([]); }
    setAiLoading(false);
  };

  const scanPrescription = async () => {
    if (!prescriptionText.trim() && !imagePreview) return;
    setScanLoading(true); setScanResults([]);
    try {
      const res = await callClaude(`Extract medicines from: "${prescriptionText || 'uploaded image'}". Find generics. Return JSON: {"medicines":[{"branded":"...","generic":"...","brandedPrice":number,"genericPrice":number,"composition":"...","usage":"..."}]}. Use real INR prices.`);
      setScanResults(JSON.parse(res.replace(/```json|```/g,"").trim()).medicines || []);
    } catch { setScanResults([]); }
    setScanLoading(false);
  };

  const sv = (b,g) => b-g;
  const svp = (b,g) => Math.round(((b-g)/b)*100);
  const cc = (cat) => CAT_COLORS[cat] || { bg:"#F5F5F5", text:"#424242" };

  const tabs = [
    { id:"search", label:"Search", icon:"search" },
    { id:"details", label:"Details", icon:"pill" },
    { id:"scanner", label:"Rx Scanner", icon:"camera" },
    { id:"pharmacy", label:"Pharmacy", icon:"map" },
  ];

  return (
    <div style={{ minHeight:"100vh", background:"#EEF4FB", color:"#1C3148", fontFamily:"'Inter','Segoe UI',sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Nunito:wght@600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        ::-webkit-scrollbar{width:5px;} ::-webkit-scrollbar-track{background:#E8F0F8;} ::-webkit-scrollbar-thumb{background:#AECDE8;border-radius:10px;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(14px);}to{opacity:1;transform:translateY(0);}}
        @keyframes spin{to{transform:rotate(360deg);}}
        @keyframes pulse{0%,100%{opacity:1;transform:scale(1);}50%{opacity:0.6;transform:scale(1.2);}}
        @keyframes shimmer{0%{background-position:-500px 0;}100%{background-position:500px 0;}}
        @keyframes bounce3{0%,60%,100%{transform:translateY(0);}30%{transform:translateY(-6px);}}
        .fu{animation:fadeUp 0.35s ease both;}
        .spin{animation:spin 0.85s linear infinite;}
        .pulse{animation:pulse 2s ease infinite;}
        .card{background:#fff;border:1px solid #DDE8F2;border-radius:18px;transition:box-shadow .2s,transform .2s;}
        .card:hover{box-shadow:0 8px 28px rgba(28,94,160,.10);transform:translateY(-2px);}
        .flat{background:#fff;border:1px solid #DDE8F2;border-radius:18px;}
        .btn-blue{background:linear-gradient(135deg,#1C5EA0,#2196D3);color:#fff;border:none;border-radius:12px;font-weight:600;cursor:pointer;transition:all .2s;box-shadow:0 4px 14px rgba(33,150,211,.30);font-family:'Inter',sans-serif;}
        .btn-blue:hover{background:linear-gradient(135deg,#174f87,#1a80b4);transform:translateY(-1px);}
        .btn-blue:disabled{opacity:.5;cursor:not-allowed;transform:none;}
        .btn-outline{background:#fff;border:1.5px solid #2196D3;border-radius:11px;color:#1C5EA0;font-weight:600;cursor:pointer;transition:all .2s;font-family:'Inter',sans-serif;}
        .btn-outline:hover{background:#EBF6FD;}
        .btn-soft{background:#EBF4FB;border:1px solid #C6DFF0;border-radius:10px;color:#1C5EA0;cursor:pointer;transition:all .2s;font-family:'Inter',sans-serif;font-size:13px;font-weight:600;}
        .btn-soft:hover{background:#D9EDF8;border-color:#2196D3;}
        .field{background:#fff;border:1.5px solid #CBE0EF;border-radius:13px;color:#1C3148;outline:none;transition:all .2s;font-family:'Inter',sans-serif;}
        .field:focus{border-color:#2196D3;box-shadow:0 0 0 3px rgba(33,150,211,.12);}
        .field::placeholder{color:#9BB8CC;}
        .tab-b{border:none;background:transparent;font-family:'Inter',sans-serif;font-size:13px;font-weight:500;cursor:pointer;color:#6B93B0;transition:all .2s;border-radius:10px;display:flex;align-items:center;gap:6px;}
        .tab-b.on{background:#fff;color:#1C5EA0;box-shadow:0 2px 10px rgba(28,94,160,.13);}
        .b-red{background:#FEECEC;color:#C62828;border:1px solid #FFCDD2;border-radius:6px;font-size:11px;font-weight:700;padding:2px 8px;}
        .b-green{background:#E8F5E9;color:#2E7D32;border:1px solid #C8E6C9;border-radius:6px;font-size:11px;font-weight:700;padding:2px 8px;}
        .save-tag{background:linear-gradient(135deg,#E8F5E9,#F0FBF1);border:1px solid #A5D6A7;border-radius:20px;color:#2E7D32;font-weight:700;padding:4px 12px;font-size:12px;}
        .shimmer{background:linear-gradient(90deg,#EEF4FB 25%,#E4EEF7 50%,#EEF4FB 75%);background-size:500px 100%;animation:shimmer 1.4s infinite;border-radius:12px;}
        .bot-b{background:#EBF4FB;border:1px solid #C6DFF0;border-radius:18px 18px 18px 4px;color:#1C3148;}
        .user-b{background:linear-gradient(135deg,#1C5EA0,#2196D3);border-radius:18px 18px 4px 18px;color:#fff;}
      `}</style>

      {/* ── HEADER ── */}
      <header style={{ background:"#fff", borderBottom:"1px solid #DDE8F2", padding:"0 24px", position:"sticky", top:0, zIndex:100, boxShadow:"0 2px 12px rgba(28,94,160,.07)" }}>
        <div style={{ maxWidth:960, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", height:70, gap:16 }}>

          {/* Logo */}
          <div style={{ display:"flex", alignItems:"center", gap:10, flexShrink:0 }}>
            <div style={{ width:42, height:42, borderRadius:12, background:"linear-gradient(135deg,#1C5EA0,#2196D3)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 3px 10px rgba(33,150,211,.35)" }}>
              <Icon name="plus" size={20} color="#fff" />
            </div>
            <div>
              <div style={{ fontFamily:"'Nunito'", fontWeight:900, fontSize:20, color:"#1C5EA0", lineHeight:1 }}>MedAI</div>
              <div style={{ fontSize:10, color:"#7FA8C0", letterSpacing:"0.8px", textTransform:"uppercase", fontWeight:500 }}>Generic Comparator</div>
            </div>
          </div>

          {/* Tabs */}
          <nav style={{ display:"flex", gap:4, background:"#EEF4FB", borderRadius:14, padding:5, border:"1px solid #DDE8F2" }}>
            {tabs.map(t => (
              <button key={t.id} className={`tab-b ${activeTab===t.id?"on":""}`} style={{ padding:"7px 14px" }} onClick={() => setActiveTab(t.id)}>
                <Icon name={t.icon} size={14} />{t.label}
              </button>
            ))}
          </nav>

          {/* Auth section */}
          {currentUser ? (
            <div style={{ display:"flex", alignItems:"center", gap:10, flexShrink:0 }}>
              <div style={{ width:36, height:36, borderRadius:10, background:"linear-gradient(135deg,#1C5EA0,#2196D3)", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:800, fontSize:15, fontFamily:"'Nunito'", flexShrink:0 }}>
                {currentUser.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <div style={{ fontSize:13, fontWeight:600, color:"#1C3148", lineHeight:1 }}>{currentUser.name}</div>
                <button onClick={() => setCurrentUser(null)} style={{ fontSize:11, color:"#C62828", background:"none", border:"none", cursor:"pointer", fontWeight:600, padding:0, marginTop:2, fontFamily:"'Inter',sans-serif" }}>Sign Out</button>
              </div>
            </div>
          ) : (
            <button onClick={() => setAuthOpen(true)} className="btn-blue"
              style={{ padding:"9px 18px", fontSize:13, display:"flex", alignItems:"center", gap:7, flexShrink:0, borderRadius:11 }}>
              <Icon name="user" size={14} color="#fff" /> Sign In / Sign Up
            </button>
          )}
        </div>
      </header>

      {/* ── MAIN ── */}
      <main style={{ maxWidth:960, margin:"0 auto", padding:"28px 16px 100px" }}>

        {/* ─── SEARCH ─── */}
        {activeTab==="search" && (
          <div className="fu">
            <div style={{ background:"linear-gradient(135deg,#1C5EA0 0%,#2196D3 55%,#26B8E8 100%)", borderRadius:22, padding:"36px 40px", marginBottom:28, position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", top:-40, right:-40, width:200, height:200, borderRadius:"50%", background:"rgba(255,255,255,.06)" }}/>
              <div style={{ position:"absolute", top:16, right:36, opacity:.10 }}><Icon name="pill" size={110} color="#fff"/></div>
              <div style={{ position:"relative", zIndex:1 }}>
                <div style={{ display:"inline-flex", alignItems:"center", gap:7, background:"rgba(255,255,255,.18)", borderRadius:20, padding:"5px 13px", fontSize:12, color:"#fff", marginBottom:14, fontWeight:600 }}>
                  <Icon name="trending" size={12} color="#fff"/> Save up to 90% on prescription medicines
                </div>
                <h1 style={{ fontFamily:"'Nunito'", fontSize:"clamp(22px,4vw,34px)", fontWeight:900, color:"#fff", lineHeight:1.2, marginBottom:10 }}>
                  Find Affordable<br/>Generic Medicines
                </h1>
                <p style={{ color:"rgba(255,255,255,.82)", fontSize:14, maxWidth:420, marginBottom:24, lineHeight:1.65 }}>
                  Discover WHO-approved generic alternatives to expensive branded medicines. Same efficacy, fraction of the cost.
                </p>
                <div style={{ position:"relative", maxWidth:500 }}>
                  <div style={{ position:"absolute", left:16, top:"50%", transform:"translateY(-50%)", color:"#9BB8CC", zIndex:1 }}><Icon name="search" size={18}/></div>
                  <input className="field" type="text" placeholder="Search brand name, generic, or composition..." value={searchQuery} onChange={e=>handleSearch(e.target.value)}
                    style={{ width:"100%", padding:"14px 44px 14px 48px", borderRadius:14, fontSize:14, boxShadow:"0 4px 18px rgba(0,0,0,.14)" }}/>
                  {searchQuery && <button onClick={()=>handleSearch("")} style={{ position:"absolute", right:14, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", color:"#9BB8CC" }}><Icon name="close" size={15}/></button>}
                </div>
              </div>
            </div>

            {!searchQuery && (
              <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:12, marginBottom:26 }}>
                {[
                  { icon:"pill", label:"Medicines Listed", value:MEDICINE_DB.length+"+", bg:"#EBF4FB", ic:"#1C5EA0", vc:"#1C5EA0" },
                  { icon:"trending", label:"Average Savings", value:Math.round(MEDICINE_DB.reduce((s,m)=>s+svp(m.brandedPrice,m.genericPrice),0)/MEDICINE_DB.length)+"%", bg:"#E8F5E9", ic:"#2E7D32", vc:"#2E7D32" },
                ].map(s=>(
                  <div key={s.label} className="card" style={{ padding:"16px 20px", display:"flex", alignItems:"center", gap:14 }}>
                    <div style={{ width:42, height:42, borderRadius:12, background:s.bg, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                      <Icon name={s.icon} size={19} color={s.ic}/>
                    </div>
                    <div>
                      <div style={{ fontSize:22, fontWeight:900, color:s.vc, fontFamily:"'Nunito'", lineHeight:1 }}>{s.value}</div>
                      <div style={{ fontSize:11, color:"#7FA8C0", fontWeight:500, marginTop:2 }}>{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {searchResults.length>0 ? (
              <div>
                <p style={{ fontSize:13, color:"#7FA8C0", fontWeight:500, marginBottom:12 }}>
                  Showing <strong style={{ color:"#1C5EA0" }}>{searchResults.length}</strong> result{searchResults.length>1?"s":""} for "<em>{searchQuery}</em>"
                </p>
                <div style={{ display:"grid", gap:10 }}>
                  {searchResults.map((med,i)=>{
                    const c=cc(med.category);
                    return (
                      <div key={med.id} className="card fu" style={{ padding:"18px 22px", cursor:"pointer", animationDelay:`${i*.04}s` }} onClick={()=>selectMedicine(med)}>
                        <div style={{ display:"flex", alignItems:"flex-start", gap:16, flexWrap:"wrap" }}>
                          <div style={{ width:48, height:48, borderRadius:13, background:"#EBF4FB", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                            <Icon name="pill" size={22} color="#2196D3"/>
                          </div>
                          <div style={{ flex:1, minWidth:180 }}>
                            <div style={{ display:"flex", flexWrap:"wrap", alignItems:"center", gap:8, marginBottom:6 }}>
                              <span style={{ fontWeight:700, fontSize:16, color:"#1C3148" }}>{med.branded}</span>
                              <span className="b-red">Branded</span>
                              <span style={{ color:"#AECDE8", fontSize:16 }}>→</span>
                              <span style={{ fontWeight:600, fontSize:15, color:"#2E7D32" }}>{med.generic}</span>
                              <span className="b-green">Generic</span>
                            </div>
                            <div style={{ fontSize:12, color:"#7FA8C0", marginBottom:8 }}>{med.composition}</div>
                            <span style={{ fontSize:11, fontWeight:600, padding:"3px 11px", borderRadius:20, background:c.bg, color:c.text }}>{med.category}</span>
                          </div>
                          <div style={{ textAlign:"right", flexShrink:0 }}>
                            <div style={{ display:"flex", gap:18, justifyContent:"flex-end", marginBottom:8 }}>
                              <div><div style={{ fontSize:10, color:"#9BB8CC", fontWeight:600, textTransform:"uppercase", marginBottom:2 }}>Branded</div><div style={{ color:"#C62828", fontWeight:700, fontSize:17, textDecoration:"line-through", opacity:.75 }}>₹{med.brandedPrice}</div></div>
                              <div><div style={{ fontSize:10, color:"#9BB8CC", fontWeight:600, textTransform:"uppercase", marginBottom:2 }}>Generic</div><div style={{ color:"#2E7D32", fontWeight:800, fontSize:17 }}>₹{med.genericPrice}</div></div>
                            </div>
                            <div className="save-tag">Save ₹{sv(med.brandedPrice,med.genericPrice)} ({svp(med.brandedPrice,med.genericPrice)}%)</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : searchQuery ? (
              <div className="card" style={{ padding:"60px 24px", textAlign:"center" }}>
                <div style={{ fontSize:50, marginBottom:12 }}>🔍</div>
                <div style={{ fontWeight:700, fontSize:17, color:"#1C3148", marginBottom:6 }}>No results found</div>
                <div style={{ color:"#7FA8C0", fontSize:14 }}>Try a different name or active ingredient</div>
              </div>
            ) : (
              <div>
                <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
                  <div style={{ width:4, height:20, background:"linear-gradient(135deg,#1C5EA0,#2196D3)", borderRadius:2 }}/>
                  <span style={{ fontFamily:"'Nunito'", fontWeight:800, fontSize:15, color:"#1C3148" }}>Popular Medicines</span>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:10 }}>
                  {MEDICINE_DB.slice(0,8).map((med,i)=>{
                    const c=cc(med.category);
                    return (
                      <div key={med.id} className="card fu" style={{ padding:16, cursor:"pointer", animationDelay:`${i*.04}s` }} onClick={()=>selectMedicine(med)}>
                        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
                          <div style={{ width:36, height:36, borderRadius:10, background:c.bg, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                            <Icon name="pill" size={16} color={c.text}/>
                          </div>
                          <div>
                            <div style={{ fontWeight:700, fontSize:14, color:"#1C3148" }}>{med.branded}</div>
                            <div style={{ fontSize:12, color:"#2E7D32", fontWeight:500 }}>{med.generic}</div>
                          </div>
                        </div>
                        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                          <div style={{ fontSize:12, color:"#9BB8CC" }}>₹{med.brandedPrice} → <span style={{ color:"#2E7D32", fontWeight:700 }}>₹{med.genericPrice}</span></div>
                          <div className="save-tag" style={{ fontSize:11, padding:"3px 9px" }}>-{svp(med.brandedPrice,med.genericPrice)}%</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ─── DETAILS ─── */}
        {activeTab==="details" && (
          <div className="fu">
            {selectedMedicine ? (
              <>
                <button className="btn-soft" style={{ marginBottom:20, padding:"8px 16px", display:"inline-flex", alignItems:"center", gap:7 }} onClick={()=>setActiveTab("search")}>
                  <Icon name="back" size={14}/> Back to Search
                </button>
                <div className="flat" style={{ overflow:"hidden", marginBottom:16 }}>
                  <div style={{ height:5, background:"linear-gradient(90deg,#1C5EA0,#2196D3,#26B8E8)" }}/>
                  <div style={{ padding:"24px 28px" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:18 }}>
                      <div style={{ width:8, height:8, borderRadius:"50%", background:"#2196D3" }}/>
                      <span style={{ fontSize:11, color:"#7FA8C0", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.7px" }}>Price Comparison</span>
                    </div>
                    <div style={{ display:"grid", gridTemplateColumns:"1fr auto 1fr", gap:16, alignItems:"center" }}>
                      <div style={{ background:"#FFF5F5", border:"1px solid #FFCDD2", borderRadius:16, padding:20 }}>
                        <span className="b-red" style={{ marginBottom:10, display:"inline-block" }}>Branded</span>
                        <div style={{ fontSize:19, fontWeight:700, color:"#1C3148", marginBottom:3 }}>{selectedMedicine.branded}</div>
                        <div style={{ fontSize:12, color:"#9BB8CC", marginBottom:14 }}>{selectedMedicine.manufacturer}</div>
                        <div style={{ fontSize:34, fontWeight:900, color:"#C62828", fontFamily:"'Nunito'" }}>₹{selectedMedicine.brandedPrice}</div>
                        <div style={{ fontSize:12, color:"#9BB8CC", marginTop:3 }}>per strip</div>
                      </div>
                      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:10 }}>
                        <div style={{ width:44, height:44, borderRadius:"50%", background:"linear-gradient(135deg,#1C5EA0,#2196D3)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 4px 14px rgba(33,150,211,.35)" }}>
                          <Icon name="arrow" size={18} color="#fff"/>
                        </div>
                        <div className="save-tag" style={{ textAlign:"center", padding:"8px 14px" }}>
                          <div style={{ fontSize:10, color:"#7FA8C0", fontWeight:600 }}>YOU SAVE</div>
                          <div style={{ fontSize:20, fontWeight:900, fontFamily:"'Nunito'" }}>₹{sv(selectedMedicine.brandedPrice,selectedMedicine.genericPrice)}</div>
                          <div style={{ fontSize:12, fontWeight:700 }}>{svp(selectedMedicine.brandedPrice,selectedMedicine.genericPrice)}% off</div>
                        </div>
                      </div>
                      <div style={{ background:"#F0FBF1", border:"1px solid #C8E6C9", borderRadius:16, padding:20 }}>
                        <span className="b-green" style={{ marginBottom:10, display:"inline-block" }}>Generic</span>
                        <div style={{ fontSize:19, fontWeight:700, color:"#1C3148", marginBottom:3 }}>{selectedMedicine.generic}</div>
                        <div style={{ fontSize:12, color:"#9BB8CC", marginBottom:14 }}>{selectedMedicine.genericManufacturer}</div>
                        <div style={{ fontSize:34, fontWeight:900, color:"#2E7D32", fontFamily:"'Nunito'" }}>₹{selectedMedicine.genericPrice}</div>
                        <div style={{ fontSize:12, color:"#9BB8CC", marginTop:3 }}>per strip</div>
                      </div>
                    </div>
                    <div style={{ marginTop:18 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:"#9BB8CC", marginBottom:6 }}>
                        <span>Generic price vs branded</span><span>{Math.round((selectedMedicine.genericPrice/selectedMedicine.brandedPrice)*100)}% of branded</span>
                      </div>
                      <div style={{ height:10, background:"#EEF4FB", borderRadius:5, overflow:"hidden" }}>
                        <div style={{ height:"100%", width:`${(selectedMedicine.genericPrice/selectedMedicine.brandedPrice)*100}%`, background:"linear-gradient(90deg,#1C5EA0,#2196D3)", borderRadius:5, transition:"width .9s ease" }}/>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:14 }}>
                  {[
                    { label:"Composition", val:selectedMedicine.composition, icon:"pill", ic:"#1C5EA0", bg:"#EBF4FB" },
                    { label:"Medical Usage", val:selectedMedicine.usage, icon:"heart", ic:"#C62828", bg:"#FFF5F5" },
                    { label:"Drug Category", val:selectedMedicine.category, icon:"shield", ic:"#7B1FA2", bg:"#F3E5F5" },
                    { label:"About", val:selectedMedicine.description, icon:"info", ic:"#2E7D32", bg:"#E8F5E9" },
                  ].map(x=>(
                    <div key={x.label} className="card" style={{ padding:18 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
                        <div style={{ width:32, height:32, borderRadius:9, background:x.bg, display:"flex", alignItems:"center", justifyContent:"center" }}>
                          <Icon name={x.icon} size={15} color={x.ic}/>
                        </div>
                        <span style={{ fontSize:10, fontWeight:700, color:"#9BB8CC", textTransform:"uppercase", letterSpacing:"0.7px" }}>{x.label}</span>
                      </div>
                      <div style={{ fontSize:14, color:"#1C3148", lineHeight:1.6 }}>{x.val}</div>
                    </div>
                  ))}
                </div>

                <div className="card" style={{ padding:"18px 20px", marginBottom:12 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
                    <div style={{ width:32, height:32, borderRadius:9, background:"#EBF4FB", display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <Icon name="search" size={15} color="#1C5EA0"/>
                    </div>
                    <div>
                      <div style={{ fontFamily:"'Nunito'", fontWeight:800, fontSize:15, color:"#1C3148" }}>Similar Medicines</div>
                      <div style={{ fontSize:12, color:"#9BB8CC" }}>Same active ingredient family</div>
                    </div>
                  </div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                    {selectedMedicine.similar.map(s=>(
                      <button key={s} className="btn-soft" style={{ padding:"7px 16px" }} onClick={()=>{handleSearch(s);setActiveTab("search");}}>{s}</button>
                    ))}
                  </div>
                </div>

                <div className="card" style={{ padding:"18px 20px" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
                    <div style={{ width:32, height:32, borderRadius:9, background:"#F3E5F5", display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <Icon name="bot" size={15} color="#7B1FA2"/>
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontFamily:"'Nunito'", fontWeight:800, fontSize:15, color:"#1C3148" }}>AI Recommendations</div>
                      <div style={{ fontSize:12, color:"#9BB8CC" }}>Powered by Claude AI</div>
                    </div>
                    {aiLoading && <div style={{ width:18, height:18, border:"2.5px solid #E8DEF0", borderTop:"2.5px solid #7B1FA2", borderRadius:"50%" }} className="spin"/>}
                  </div>
                  {aiLoading ? (
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                      {[1,2,3,4].map(i=><div key={i} className="shimmer" style={{ height:84 }}/>)}
                    </div>
                  ) : aiRecs.length>0 ? (
                    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(165px,1fr))", gap:10 }}>
                      {aiRecs.map((r,i)=>(
                        <div key={i} style={{ background:"#FAFCFF", border:"1px solid #DDE8F2", borderRadius:12, padding:14 }}>
                          <div style={{ fontWeight:700, fontSize:14, color:"#1C3148", marginBottom:5 }}>{r.name}</div>
                          <span className={r.type==="generic"?"b-green":"b-red"} style={{ marginBottom:7, display:"inline-block" }}>{r.type}</span>
                          <div style={{ fontSize:12, color:"#7FA8C0", lineHeight:1.45, marginBottom:6 }}>{r.reason}</div>
                          {r.price && <div style={{ fontSize:16, fontWeight:900, color:"#1C5EA0", fontFamily:"'Nunito'" }}>₹{r.price}</div>}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div style={{ color:"#9BB8CC", fontSize:13, textAlign:"center", padding:16 }}>AI recommendations unavailable. Please try again.</div>
                  )}
                </div>
              </>
            ) : (
              <div className="card" style={{ padding:"72px 24px", textAlign:"center" }}>
                <div style={{ width:80, height:80, borderRadius:24, background:"#EBF4FB", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 18px" }}>
                  <Icon name="pill" size={36} color="#2196D3"/>
                </div>
                <div style={{ fontFamily:"'Nunito'", fontWeight:800, fontSize:18, color:"#1C3148", marginBottom:8 }}>No Medicine Selected</div>
                <div style={{ color:"#9BB8CC", marginBottom:22, fontSize:14 }}>Search and tap a medicine to see full details</div>
                <button className="btn-blue" style={{ padding:"11px 28px", fontSize:14 }} onClick={()=>setActiveTab("search")}>Search Medicines</button>
              </div>
            )}
          </div>
        )}

        {/* ─── SCANNER ─── */}
        {activeTab==="scanner" && (
          <div className="fu">
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:5 }}>
              <div style={{ width:42, height:42, borderRadius:12, background:"linear-gradient(135deg,#1C5EA0,#2196D3)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <Icon name="camera" size={20} color="#fff"/>
              </div>
              <h2 style={{ fontFamily:"'Nunito'", fontWeight:900, fontSize:22, color:"#1C3148" }}>Prescription Scanner</h2>
            </div>
            <p style={{ color:"#7FA8C0", fontSize:14, marginBottom:24, paddingLeft:54 }}>Upload or type your prescription to find generic alternatives instantly.</p>
            <div className="flat" style={{ padding:24, marginBottom:16 }}>
              <div onClick={()=>fileRef.current?.click()} style={{ border:"2px dashed #C6DFF0", borderRadius:14, padding:"28px 20px", textAlign:"center", cursor:"pointer", background:imagePreview?"#EBF6FD":"#FAFCFF", transition:"all .2s", marginBottom:18 }}
                onMouseEnter={e=>e.currentTarget.style.borderColor="#2196D3"}
                onMouseLeave={e=>e.currentTarget.style.borderColor="#C6DFF0"}>
                {imagePreview ? (
                  <>
                    <img src={imagePreview} alt="rx" style={{ maxHeight:170, borderRadius:10, marginBottom:10, maxWidth:"100%", objectFit:"contain" }}/>
                    <div style={{ fontSize:13, color:"#2E7D32", fontWeight:600, display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
                      <Icon name="check" size={14} color="#2E7D32"/> Prescription uploaded
                    </div>
                  </>
                ) : (
                  <>
                    <div style={{ width:54, height:54, borderRadius:14, background:"#EBF4FB", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 12px" }}>
                      <Icon name="upload" size={24} color="#2196D3"/>
                    </div>
                    <div style={{ fontWeight:600, fontSize:15, color:"#1C3148", marginBottom:4 }}>Upload Prescription</div>
                    <div style={{ fontSize:13, color:"#9BB8CC" }}>Click to upload a photo or scan (JPG, PNG, PDF)</div>
                  </>
                )}
              </div>
              <input ref={fileRef} type="file" accept="image/*,.pdf" style={{ display:"none" }} onChange={e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>setImagePreview(ev.target.result);r.readAsDataURL(f);}}/>
              <div style={{ display:"flex", alignItems:"center", gap:10, margin:"0 0 16px" }}>
                <div style={{ flex:1, height:1, background:"#DDE8F2" }}/><span style={{ fontSize:11, color:"#9BB8CC", fontWeight:600 }}>OR TYPE BELOW</span><div style={{ flex:1, height:1, background:"#DDE8F2" }}/>
              </div>
              <textarea className="field" value={prescriptionText} onChange={e=>setPrescriptionText(e.target.value)}
                placeholder="Type medicine names, e.g: Crocin 500, Augmentin 625..."
                style={{ width:"100%", minHeight:88, padding:14, fontSize:14, resize:"vertical", marginBottom:14, lineHeight:1.6 }}/>
              <button className="btn-blue" style={{ width:"100%", padding:"14px 0", fontSize:15, justifyContent:"center", display:"flex", alignItems:"center", gap:8 }}
                onClick={scanPrescription} disabled={scanLoading||(!prescriptionText.trim()&&!imagePreview)}>
                {scanLoading ? <><div style={{ width:16, height:16, border:"2px solid rgba(255,255,255,.3)", borderTop:"2px solid #fff", borderRadius:"50%" }} className="spin"/>Analyzing...</> : <><Icon name="camera" size={16} color="#fff"/>Analyze & Find Generics</>}
              </button>
            </div>

            {scanResults.length>0 && (
              <div>
                {(()=>{
                  const tb=scanResults.reduce((s,m)=>s+m.brandedPrice,0);
                  const tg=scanResults.reduce((s,m)=>s+m.genericPrice,0);
                  const ts=tb-tg;
                  return (
                    <div style={{ background:"linear-gradient(135deg,#1C5EA0,#2196D3)", borderRadius:18, padding:"22px 26px", marginBottom:16, color:"#fff" }}>
                      <div style={{ fontSize:11, opacity:.75, marginBottom:10, fontWeight:700, letterSpacing:"0.6px" }}>PRESCRIPTION SAVINGS SUMMARY</div>
                      <div style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:14, alignItems:"center" }}>
                        <div><div style={{ fontSize:12, opacity:.7 }}>Branded total</div><div style={{ fontSize:26, fontWeight:900, fontFamily:"'Nunito'", textDecoration:"line-through", opacity:.7 }}>₹{tb}</div></div>
                        <div style={{ fontSize:24, opacity:.7 }}>→</div>
                        <div><div style={{ fontSize:12, opacity:.7 }}>With generics</div><div style={{ fontSize:26, fontWeight:900, fontFamily:"'Nunito'" }}>₹{tg}</div></div>
                        <div style={{ background:"rgba(255,255,255,.16)", borderRadius:14, padding:"10px 18px", textAlign:"center" }}>
                          <div style={{ fontSize:11, opacity:.8 }}>TOTAL SAVINGS</div>
                          <div style={{ fontSize:24, fontWeight:900, fontFamily:"'Nunito'" }}>₹{ts}</div>
                          <div style={{ fontSize:13, fontWeight:600 }}>{Math.round((ts/tb)*100)}% cheaper</div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
                {scanResults.map((med,i)=>(
                  <div key={i} className="card fu" style={{ padding:"18px 20px", marginBottom:10, animationDelay:`${i*.07}s` }}>
                    <div style={{ display:"flex", flexWrap:"wrap", gap:14, alignItems:"center", justifyContent:"space-between" }}>
                      <div>
                        <div style={{ fontSize:16, fontWeight:700, color:"#1C3148", marginBottom:3 }}>{med.branded}</div>
                        <div style={{ fontSize:12, color:"#9BB8CC", marginBottom:5 }}>{med.composition}</div>
                        <div style={{ fontSize:12, color:"#7FA8C0" }}>{med.usage}</div>
                      </div>
                      <div style={{ display:"flex", gap:14, alignItems:"flex-end" }}>
                        <div><div style={{ fontSize:10, color:"#9BB8CC", fontWeight:600, textTransform:"uppercase" }}>Branded</div><div style={{ color:"#C62828", fontWeight:700, fontSize:16, textDecoration:"line-through", opacity:.75 }}>₹{med.brandedPrice}</div></div>
                        <div><div style={{ fontSize:10, color:"#9BB8CC", fontWeight:600, textTransform:"uppercase" }}>Generic</div><div style={{ color:"#2E7D32", fontWeight:800, fontSize:16 }}>₹{med.genericPrice}</div></div>
                        <div className="save-tag">Save ₹{med.brandedPrice-med.genericPrice}</div>
                      </div>
                    </div>
                    <div style={{ marginTop:12, padding:"8px 14px", background:"#E8F5E9", borderRadius:9, fontSize:13, color:"#2E7D32", fontWeight:500, display:"flex", alignItems:"center", gap:7 }}>
                      <Icon name="pill" size={13} color="#2E7D32"/>Generic: <strong>{med.generic}</strong>
                    </div>
                  </div>
                ))}
                <button className="btn-blue" style={{ width:"100%", padding:"13px 0", marginTop:6, fontSize:14, justifyContent:"center", display:"flex", alignItems:"center", gap:8 }}
                  onClick={()=>{setActiveTab("pharmacy");setLocationGranted(true);}}>
                  <Icon name="map" size={16} color="#fff"/>Find Nearby Pharmacies
                </button>
              </div>
            )}
          </div>
        )}

        {/* ─── PHARMACY ─── */}
        {activeTab==="pharmacy" && (
          <div className="fu">
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:5 }}>
              <div style={{ width:42, height:42, borderRadius:12, background:"linear-gradient(135deg,#1C5EA0,#2196D3)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <Icon name="map" size={20} color="#fff"/>
              </div>
              <h2 style={{ fontFamily:"'Nunito'", fontWeight:900, fontSize:22, color:"#1C3148" }}>Nearest Pharmacies</h2>
            </div>
            <p style={{ color:"#7FA8C0", fontSize:14, marginBottom:24, paddingLeft:54 }}>Find nearby chemists stocking WHO-approved generic medicines.</p>

            {!locationGranted ? (
              <div className="card" style={{ padding:"60px 24px", textAlign:"center" }}>
                <div style={{ width:76, height:76, borderRadius:24, background:"#EBF4FB", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 18px" }}>
                  <Icon name="location" size={34} color="#2196D3"/>
                </div>
                <div style={{ fontFamily:"'Nunito'", fontWeight:800, fontSize:18, color:"#1C3148", marginBottom:8 }}>Allow Location Access</div>
                <div style={{ color:"#9BB8CC", fontSize:14, maxWidth:310, margin:"0 auto 24px", lineHeight:1.65 }}>Share your location to discover pharmacies near you.</div>
                <button className="btn-blue" style={{ padding:"12px 28px", fontSize:15, display:"inline-flex", alignItems:"center", gap:8 }}
                  onClick={()=>{navigator.geolocation?.getCurrentPosition(()=>{},()=>{});setLocationGranted(true);}}>
                  <Icon name="location" size={16} color="#fff"/>Share My Location
                </button>
              </div>
            ) : (
              <>
                <div className="flat" style={{ overflow:"hidden", marginBottom:14 }}>
                  <div style={{ height:220, background:"linear-gradient(135deg,#EBF5FD,#DAEEFF)", position:"relative", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <svg style={{ position:"absolute", inset:0, width:"100%", height:"100%", opacity:.2 }}>
                      {Array.from({length:8}).map((_,i)=><line key={`h${i}`} x1="0" y1={`${i*14}%`} x2="100%" y2={`${i*14}%`} stroke="#2196D3" strokeWidth="1"/>)}
                      {Array.from({length:12}).map((_,i)=><line key={`v${i}`} x1={`${i*9}%`} y1="0" x2={`${i*9}%`} y2="100%" stroke="#2196D3" strokeWidth="1"/>)}
                    </svg>
                    {[{x:45,y:50},{x:62,y:32},{x:28,y:60},{x:73,y:63},{x:56,y:72}].map((p,i)=>(
                      <div key={i} style={{ position:"absolute", left:`${p.x}%`, top:`${p.y}%`, transform:"translate(-50%,-50%)" }}>
                        <div style={{ width:28, height:34, borderRadius:"50% 50% 50% 0", background:i===0?"linear-gradient(135deg,#1C5EA0,#2196D3)":"#fff", border:`2px solid ${i===0?"#2196D3":"#AECDE8"}`, transform:"rotate(-45deg)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 3px 10px rgba(33,150,211,.22)" }}>
                          <span style={{transform:"rotate(45deg)",fontSize:11}}>💊</span>
                        </div>
                      </div>
                    ))}
                    <div style={{ position:"absolute", left:"45%", top:"50%", transform:"translate(-50%,-50%)" }}>
                      <div style={{ width:16, height:16, borderRadius:"50%", background:"#2196D3", boxShadow:"0 0 0 5px rgba(33,150,211,.22),0 0 0 10px rgba(33,150,211,.10)" }} className="pulse"/>
                    </div>
                    <div style={{ background:"rgba(255,255,255,.92)", borderRadius:9, padding:"7px 15px", fontSize:12, color:"#1C5EA0", fontWeight:600, border:"1px solid #C6DFF0" }}>
                      📍 Delhi, India — 5 pharmacies found
                    </div>
                  </div>
                </div>
                <div style={{ display:"grid", gap:10 }}>
                  {PHARMACIES.map((p,i)=>(
                    <div key={i} className="card fu" style={{ padding:"16px 20px", animationDelay:`${i*.07}s` }}>
                      <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                        <div style={{ width:48, height:48, borderRadius:13, background:p.open?"#EBF4FB":"#F5F5F5", border:`1px solid ${p.open?"#C6DFF0":"#E0E0E0"}`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                          <Icon name="pill" size={20} color={p.open?"#2196D3":"#BDBDBD"}/>
                        </div>
                        <div style={{ flex:1 }}>
                          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:3 }}>
                            <span style={{ fontWeight:700, fontSize:15, color:"#1C3148" }}>{p.name}</span>
                            <span style={{ fontSize:10, fontWeight:700, padding:"2px 9px", borderRadius:20, background:p.open?"#E8F5E9":"#FEECEC", color:p.open?"#2E7D32":"#C62828", border:`1px solid ${p.open?"#C8E6C9":"#FFCDD2"}` }}>
                              {p.open?"● OPEN":"● CLOSED"}
                            </span>
                          </div>
                          <div style={{ fontSize:12, color:"#9BB8CC", marginBottom:5 }}>{p.address}</div>
                          <div style={{ display:"flex", gap:14 }}>
                            <span style={{ fontSize:12, color:"#7FA8C0", display:"flex", alignItems:"center", gap:4 }}><Icon name="location" size={11} color="#2196D3"/>{p.distance}</span>
                            <span style={{ fontSize:12, color:"#F59E0B", fontWeight:600, display:"flex", alignItems:"center", gap:3 }}><Icon name="star" size={11} color="#F59E0B"/>{p.rating}</span>
                          </div>
                        </div>
                        <a href={`tel:${p.phone}`} style={{ textDecoration:"none" }}>
                          <button className="btn-outline" style={{ padding:"8px 14px", fontSize:13, display:"flex", alignItems:"center", gap:6 }}><Icon name="phone" size={13} color="#1C5EA0"/>Call</button>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop:14, padding:"12px 16px", background:"#EBF5FD", border:"1px solid #C6DFF0", borderRadius:12, fontSize:13, color:"#1C5EA0", display:"flex", alignItems:"flex-start", gap:8 }}>
                  <Icon name="info" size={15} color="#2196D3"/>All listed pharmacies stock WHO-approved generic medicines. Call ahead to confirm availability.
                </div>
              </>
            )}
          </div>
        )}
      </main>

      {/* ── BOTTOM BAR ── */}
      <div style={{ position:"fixed", bottom:0, left:0, right:0, background:"rgba(255,255,255,.96)", borderTop:"1px solid #DDE8F2", padding:"10px 24px", backdropFilter:"blur(12px)", boxShadow:"0 -2px 16px rgba(28,94,160,.07)" }}>
        <div style={{ maxWidth:960, margin:"0 auto", display:"flex", justifyContent:"center", gap:"clamp(24px,6vw,80px)", alignItems:"center" }}>
          {[
            { label:"Medicines", val:MEDICINE_DB.length+"+", color:"#1C5EA0" },
            { label:"Avg Savings", val:Math.round(MEDICINE_DB.reduce((s,m)=>s+svp(m.brandedPrice,m.genericPrice),0)/MEDICINE_DB.length)+"%", color:"#2E7D32" },
            { label:"AI Powered", val:"✓", color:"#7B1FA2" },
          ].map(s=>(
            <div key={s.label} style={{ textAlign:"center" }}>
              <div style={{ fontFamily:"'Nunito'", fontWeight:900, fontSize:18, color:s.color, lineHeight:1 }}>{s.val}</div>
              <div style={{ fontSize:10, color:"#9BB8CC", textTransform:"uppercase", letterSpacing:"0.5px", fontWeight:600, marginTop:2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── CHATBOT ── */}
      {!chatOpen && (
        <button onClick={()=>setChatOpen(true)} style={{ position:"fixed", bottom:72, right:22, width:58, height:58, borderRadius:"50%", background:"linear-gradient(135deg,#1C5EA0,#2196D3)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 6px 22px rgba(33,150,211,.45)", zIndex:200, transition:"all .2s" }}
          onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.1)";}}
          onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";}}>
          <Icon name="chat" size={22} color="#fff"/>
          <div style={{ position:"absolute", top:2, right:2, width:13, height:13, background:"#22C55E", borderRadius:"50%", border:"2.5px solid #fff" }} className="pulse"/>
        </button>
      )}

      {chatOpen && (
        <div style={{ position:"fixed", bottom:72, right:18, width:"min(370px,calc(100vw - 28px))", height:"min(550px,calc(100vh - 130px))", background:"#fff", border:"1px solid #DDE8F2", borderRadius:22, display:"flex", flexDirection:"column", zIndex:200, boxShadow:"0 24px 80px rgba(28,94,160,.20)", overflow:"hidden", animation:"fadeUp .3s ease" }}>
          <div style={{ background:"linear-gradient(135deg,#1C5EA0,#2196D3)", padding:"14px 16px", display:"flex", alignItems:"center", gap:10, flexShrink:0 }}>
            <div style={{ width:40, height:40, borderRadius:12, background:"rgba(255,255,255,.18)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <Icon name="bot" size={20} color="#fff"/>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontFamily:"'Nunito'", fontWeight:800, fontSize:15, color:"#fff" }}>MedBot</div>
              <div style={{ fontSize:11, color:"rgba(255,255,255,.75)", display:"flex", alignItems:"center", gap:5 }}>
                <div style={{ width:6, height:6, borderRadius:"50%", background:"#4ADE80" }}/> Online · AI Health Assistant
              </div>
            </div>
            <button onClick={()=>setChatOpen(false)} style={{ width:30, height:30, borderRadius:8, background:"rgba(255,255,255,.15)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Icon name="close" size={14} color="#fff"/>
            </button>
          </div>

          <div style={{ flex:1, overflowY:"auto", padding:"14px", display:"flex", flexDirection:"column", gap:10, background:"#F5F9FD" }}>
            {chatMessages.map((msg,i)=>(
              <div key={i} style={{ display:"flex", flexDirection:msg.role==="user"?"row-reverse":"row", gap:8, alignItems:"flex-end" }}>
                {msg.role==="assistant" && (
                  <div style={{ width:28, height:28, borderRadius:8, background:"linear-gradient(135deg,#1C5EA0,#2196D3)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <Icon name="bot" size={13} color="#fff"/>
                  </div>
                )}
                <div className={msg.role==="user"?"user-b":"bot-b"} style={{ maxWidth:"80%", padding:"10px 13px", fontSize:13, lineHeight:1.55, fontWeight:msg.role==="user"?500:400 }}
                  dangerouslySetInnerHTML={{ __html:msg.text.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br/>') }}/>
              </div>
            ))}
            {chatLoading && (
              <div style={{ display:"flex", gap:8, alignItems:"flex-end" }}>
                <div style={{ width:28, height:28, borderRadius:8, background:"linear-gradient(135deg,#1C5EA0,#2196D3)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Icon name="bot" size={13} color="#fff"/>
                </div>
                <div className="bot-b" style={{ padding:"12px 16px", display:"flex", gap:5, alignItems:"center" }}>
                  {[0,1,2].map(d=><div key={d} style={{ width:7, height:7, borderRadius:"50%", background:"#2196D3", animation:`bounce3 1.2s ease ${d*.2}s infinite` }}/>)}
                </div>
              </div>
            )}
            <div ref={chatBottomRef}/>
          </div>

          {chatMessages.length<=1 && (
            <div style={{ padding:"8px 12px 6px", background:"#F5F9FD", borderTop:"1px solid #DDE8F2", display:"flex", flexWrap:"wrap", gap:6, flexShrink:0 }}>
              {["What is a generic medicine?","Are generics as effective?","How much can I save?","Is Paracetamol safe?"].map(q=>(
                <button key={q} onClick={()=>sendChat(q)} style={{ fontSize:11, padding:"5px 12px", background:"#EBF4FB", border:"1px solid #C6DFF0", borderRadius:20, color:"#1C5EA0", cursor:"pointer", fontWeight:600, whiteSpace:"nowrap", fontFamily:"'Inter',sans-serif" }}>
                  {q}
                </button>
              ))}
            </div>
          )}

          <div style={{ padding:"10px 12px 13px", borderTop:"1px solid #DDE8F2", display:"flex", gap:8, flexShrink:0, background:"#fff" }}>
            <input className="field" type="text" placeholder="Ask about any medicine..." value={chatInput} onChange={e=>setChatInput(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&!e.shiftKey&&sendChat()}
              style={{ flex:1, padding:"10px 14px", fontSize:13 }} disabled={chatLoading}/>
            <button className="btn-blue" onClick={()=>sendChat()} disabled={chatLoading||!chatInput.trim()}
              style={{ width:42, height:42, padding:0, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, opacity:(!chatInput.trim()||chatLoading)?.5:1, borderRadius:11 }}>
              <Icon name="send" size={15} color="#fff"/>
            </button>
          </div>
        </div>
      )}

      {/* ── AUTH MODAL ── */}
      {authOpen && (
        <AuthModal onClose={()=>setAuthOpen(false)} onAuth={(u)=>{ setCurrentUser(u); setAuthOpen(false); }}/>
      )}
    </div>
  );
}
