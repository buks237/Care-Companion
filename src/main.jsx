import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const groups = ["Phoenix All Care", "Bluebird Care", "Spire Home Care"];
const clients = [
  { name: "Toby", description: "Complex care support with seizure monitoring and falls prevention.", risks: ["Seizures", "Falls risk"] },
  { name: "Michael T", description: "Diabetes support, medication prompts, and moving and handling guidance.", risks: ["Diabetes", "Moving & handling"] },
  { name: "Michael P", description: "Falls risk support with daily wellbeing and medication prompting.", risks: ["Falls risk", "Medication prompt"] },
  { name: "Aisha", description: "Nutrition support and communication needs for person-centred visits.", risks: ["Nutrition support", "Communication needs"] },
];

const generalDocs = [
  { id: "meds", title: "Medication Policy", category: "Medication", page: 8, text: "If medication is refused, record the refusal, check capacity, contact the office, and follow escalation guidance.", status: "Awaiting" },
  { id: "safe", title: "Safeguarding Procedure", category: "Safeguarding", page: 4, text: "Report safeguarding concerns immediately to the manager on duty and preserve factual notes.", status: "Awaiting" },
  { id: "ppe", title: "PPE Requirements", category: "Health & Safety", page: 2, text: "Use PPE according to the care setting risk assessment and current infection control guidance.", status: "Read" },
  { id: "fire", title: "Fire Evacuation Guidance", category: "Health & Safety", page: 6, text: "Support clients using their personal evacuation plan and call emergency services when required.", status: "Awaiting" },
  { id: "hr", title: "Lone Working and HR Policy", category: "HR", page: 11, text: "Escalate missed calls, late visits, and lone working concerns to coordination immediately.", status: "Read" },
];

const clientDocuments = {
  Toby: [
    { id: "toby-care", client: "Toby", title: "Toby Care Plan", category: "Care Plan", page: 3, text: "Toby requires calm reassurance, seizure observations, and a clear handover after any event.", priority: "Client source", status: "Awaiting" },
    { id: "toby-risk", client: "Toby", title: "Toby Risk Assessment", category: "Risk Assessment", page: 5, text: "Falls risk increases during tiredness; keep walkways clear and supervise transfers.", priority: "Client source", status: "Read" },
    { id: "toby-medication", client: "Toby", title: "Toby Medication Plan", category: "Medication Plan", page: 4, text: "Medication prompts must be calm, recorded immediately, and escalated if Toby refuses prescribed medicines.", priority: "Client source", status: "Awaiting" },
    { id: "toby-communication", client: "Toby", title: "Toby Communication Plan", category: "Communication Plan", page: 2, text: "Use short sentences, reassurance, and familiar routines before any personal care intervention.", priority: "Client source", status: "Read" },
    { id: "toby-nutrition", client: "Toby", title: "Toby Nutrition Plan", category: "Nutrition Plan", page: 1, text: "Offer fluids regularly and record intake where prompted by the care plan.", priority: "Client source", status: "Awaiting" },
    { id: "toby-seizure", client: "Toby", title: "Toby Seizure Plan", category: "Seizure Plan", page: 2, text: "If a seizure lasts over five minutes, follow emergency protocol and contact management.", priority: "Client source", status: "Awaiting" },
    { id: "toby-supporting", client: "Toby", title: "Toby Supporting Documents", category: "Supporting Documents", page: 7, text: "Recent family guidance asks carers to maintain a quiet environment after any seizure activity.", priority: "Client source", status: "Awaiting" },
  ],
  "Michael T": [
    { id: "michael-t-care", client: "Michael T", title: "Michael T Care Plan", category: "Care Plan", page: 3, text: "Michael T needs diabetes-aware support, clear visit notes, and prompts that respect his independence.", priority: "Client source", status: "Awaiting" },
    { id: "michael-t-risk", client: "Michael T", title: "Michael T Risk Assessment", category: "Risk Assessment", page: 6, text: "Moving and handling support must follow the two-carer transfer plan and equipment checks.", priority: "Client source", status: "Awaiting" },
    { id: "michael-t-medication", client: "Michael T", title: "Michael T Medication Plan", category: "Medication Plan", page: 4, text: "Diabetes medication prompts should be recorded with meal timing and any concerns escalated to coordination.", priority: "Client source", status: "Read" },
    { id: "michael-t-communication", client: "Michael T", title: "Michael T Communication Plan", category: "Communication Plan", page: 2, text: "Michael T prefers direct explanations and time to confirm decisions before care tasks begin.", priority: "Client source", status: "Awaiting" },
    { id: "michael-t-nutrition", client: "Michael T", title: "Michael T Nutrition Plan", category: "Nutrition Plan", page: 5, text: "Offer balanced meal choices and report reduced intake because it can affect diabetes management.", priority: "Client source", status: "Awaiting" },
    { id: "michael-t-supporting", client: "Michael T", title: "Michael T Supporting Documents", category: "Supporting Documents", page: 8, text: "Equipment servicing notes confirm the stand aid must be checked before every transfer.", priority: "Client source", status: "Awaiting" },
  ],
  "Michael P": [
    { id: "michael-p-care", client: "Michael P", title: "Michael P Care Plan", category: "Care Plan", page: 3, text: "Michael P benefits from wellbeing checks, medication prompts, and reassurance before leaving the lounge.", priority: "Client source", status: "Awaiting" },
    { id: "michael-p-risk", client: "Michael P", title: "Michael P Risk Assessment", category: "Risk Assessment", page: 5, text: "Falls risk is highest in the evening; keep walkways clear and ensure footwear is secure.", priority: "Client source", status: "Awaiting" },
    { id: "michael-p-medication", client: "Michael P", title: "Michael P Medication Plan", category: "Medication Plan", page: 4, text: "Medication prompts should be offered at the agreed time and refusal must be escalated to the office.", priority: "Client source", status: "Read" },
    { id: "michael-p-communication", client: "Michael P", title: "Michael P Communication Plan", category: "Communication Plan", page: 2, text: "Use a calm tone, repeat choices if needed, and allow extra time for Michael P to respond.", priority: "Client source", status: "Awaiting" },
    { id: "michael-p-nutrition", client: "Michael P", title: "Michael P Nutrition Plan", category: "Nutrition Plan", page: 1, text: "Encourage light meals and fluids during each visit and record any concerns in the daily notes.", priority: "Client source", status: "Awaiting" },
    { id: "michael-p-supporting", client: "Michael P", title: "Michael P Supporting Documents", category: "Supporting Documents", page: 7, text: "Family notes highlight recent unsteadiness after longer walks and ask carers to monitor fatigue.", priority: "Client source", status: "Awaiting" },
  ],
};

function getClientDocs(clientName) {
  return clientDocuments[clientName] || clientDocuments.Toby;
}

const allClientDocs = Object.values(clientDocuments).flat();

const initialUploads = [
  { title: "Toby Seizure Plan v4", by: "Elliot James", type: "Seizure Plan", assign: "Client Library - Toby", changes: "Emergency threshold updated; new acknowledgement required", status: "Pending Manager Approval" },
  { title: "Medication Policy 2026", by: "Nina Patel", type: "Policy", assign: "General Library", changes: "Refusal workflow clarified and escalation owners added", status: "Pending Manager Approval" },
];

function scoreDocForPrompt(doc, prompt) {
  const text = `${doc.title} ${doc.category} ${doc.text}`.toLowerCase();
  const words = prompt.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 2);
  const keywordScore = words.reduce((score, word) => score + (text.includes(word) ? 1 : 0), 0);
  const topicBoosts = [
    [["medication", "medicine", "refusal", "refused", "tablet", "dose"], ["medication", "medicines", "refused"]],
    [["safeguarding", "abuse", "concern", "report"], ["safeguarding", "concerns", "report"]],
    [["ppe", "infection", "gloves", "mask"], ["ppe", "infection"]],
    [["fire", "evacuation", "emergency"], ["fire", "evacuation", "emergency"]],
    [["moving", "handling", "transfer", "equipment", "falls", "fall"], ["moving", "handling", "falls", "transfer"]],
    [["seizure", "seizures"], ["seizure"]],
    [["nutrition", "food", "meal", "fluid", "drink"], ["nutrition", "meal", "fluids", "intake"]],
    [["communication", "communicate", "explain"], ["communication", "tone", "sentences"]],
    [["hr", "late", "missed", "lone"], ["hr", "late", "missed", "lone"]],
  ].reduce((score, [promptWords, docWords]) => {
    const promptMatches = promptWords.some((word) => prompt.toLowerCase().includes(word));
    const docMatches = docWords.some((word) => text.includes(word));
    return score + (promptMatches && docMatches ? 4 : 0);
  }, 0);
  return keywordScore + topicBoosts;
}

function pickDocsForPrompt(mode, prompt) {
  if (mode.type === "client") {
    const clientDocs = getClientDocs(mode.client.name)
      .map((doc) => ({ doc, score: scoreDocForPrompt(doc, prompt) + 2 }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(({ doc }) => doc);
    const supportDocs = generalDocs
      .map((doc) => ({ doc, score: scoreDocForPrompt(doc, prompt) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .map(({ doc }) => doc);
    return [...clientDocs, ...supportDocs];
  }
  return generalDocs
    .map((doc) => ({ doc, score: scoreDocForPrompt(doc, prompt) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ doc }) => doc);
}

function bossyAnswerFor(mode, prompt) {
  const docs = pickDocsForPrompt(mode, prompt);
  const primary = docs[0];
  const secondary = docs[1];
  if (mode.type === "client") {
    return {
      text: `For ${mode.client.name}, I would start with ${primary.title}. ${primary.text} I would then cross-check ${secondary?.title || "the next client document"} before using any general company policy as supporting guidance.`,
      docs,
      clientFirst: true,
    };
  }
  return {
    text: `Based on ${primary.title}, ${primary.text} If the situation changes or there is immediate risk, record the facts clearly and escalate to management using the related company guidance.`,
    docs,
    clientFirst: false,
  };
}

function bossyReplyFor(mode, prompt) {
  return bossyAnswerFor(mode, prompt).text;
}

const initialRecentChats = [
  { id: "recent-medication", title: "Medication refusal process", mode: "general", prompt: "What should I do if medication is refused?" },
  { id: "recent-toby-seizure", title: "Toby seizure protocol", mode: "client", clientName: "Toby", prompt: "What should I do after Toby has a seizure?" },
  { id: "recent-michael-medication", title: "Michael T medication guidance", mode: "client", clientName: "Michael T", prompt: "What medication guidance applies to Michael T?" },
  { id: "recent-safeguarding", title: "Safeguarding concern wording", mode: "general", prompt: "How do I report a safeguarding concern?" },
  { id: "recent-ppe", title: "PPE for a visit", mode: "general", prompt: "What PPE do I need for a visit?" },
  { id: "recent-michael-p-falls", title: "Michael P falls risk", mode: "client", clientName: "Michael P", prompt: "What should I check first for Michael P?" },
  { id: "recent-moving", title: "Moving and handling guidance", mode: "general", prompt: "What is the moving and handling guidance?" },
];

const initialUsers = [
  { id: 1, email: "carer@phoenixallcare.co.uk", name: "Amelia Carter", role: "Carer", groups: ["Phoenix All Care"], status: "Active" },
  { id: 2, email: "coordinator@phoenixallcare.co.uk", name: "Elliot James", role: "Coordinator", groups: ["Phoenix All Care"], status: "Active" },
  { id: 3, email: "manager@phoenixallcare.co.uk", name: "Sarah Mitchell", role: "Manager", groups: ["Phoenix All Care", "Bluebird Care", "Spire Home Care"], status: "Active" },
  { id: 4, email: "carer@bluebirdcare.co.uk", name: "Boaz Makumbe", role: "Carer", groups: ["Bluebird Care"], status: "Active" },
  { id: 5, email: "coordinator@bluebirdcare.co.uk", name: "Nina Patel", role: "Coordinator", groups: ["Bluebird Care"], status: "Active" },
  { id: 6, email: "manager@bluebirdcare.co.uk", name: "Grace Williams", role: "Manager", groups: ["Bluebird Care"], status: "Active" },
];

function App() {
  const [users, setUsers] = useState(initialUsers);
  const [currentUser, setCurrentUser] = useState(null);
  const [page, setPage] = useState("home");
  const [group, setGroup] = useState(groups[0]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [recentOpen, setRecentOpen] = useState(false);
  const [ack, setAck] = useState({});
  const [activeDoc, setActiveDoc] = useState(null);
  const [pendingUploads, setPendingUploads] = useState(initialUploads);
  const [activeKnowledge, setActiveKnowledge] = useState([
    { title: "Medication Policy", type: "Policy", assign: "General Library", activatedBy: "Sarah Mitchell" },
    { title: "Toby Care Plan", type: "Care Plan", assign: "Client Library - Toby", activatedBy: "Sarah Mitchell" },
  ]);
  const [archivedKnowledge] = useState([
    { title: "Medication Policy 2025", type: "Policy", assign: "General Library", archived: "Replaced by 2026 version" },
    { title: "Toby Seizure Plan v3", type: "Seizure Plan", assign: "Client Library - Toby", archived: "Superseded" },
  ]);
  const [selectedClient, setSelectedClient] = useState(clients[0]);

  const role = currentUser?.role || "Carer";
  const canUpload = role === "Coordinator" || role === "Manager";
  const canManage = role === "Manager";
  const availableGroups = currentUser?.groups?.length ? currentUser.groups : [groups[0]];
  const nav = [
    ["home", "Home", "home"],
    ["general-library", "General Library", "book"],
    ["client-library", "Client Library", "folder"],
    ["acknowledgements", "Acknowledgements", "check"],
    ["notifications", "Notifications", "bell"],
    ["profile", "Profile", "profile"],
    ...(canUpload ? [["upload", "Coordinator Upload", "upload"]] : []),
    ...(canManage ? [["manager", "Manager Dashboard", "shield"]] : []),
  ];

  function handleLogin(user) {
    setCurrentUser(user);
    setGroup(user.groups[0]);
    setPage("home");
  }

  function handleLogout() {
    setCurrentUser(null);
    setPage("home");
  }

  if (!currentUser) return <Login users={users} onLogin={handleLogin} />;

  return (
    <div className="shell">
      <Sidebar nav={nav} page={page} setPage={setPage} open={sidebarOpen} close={() => setSidebarOpen(false)} role={role} />
      <main className="main">
        {page !== "home" && page !== "general-ai" && page !== "client-ai" && <button className="global-menu" onClick={() => setSidebarOpen(true)}><Icon name="menu" /></button>}
        {(page === "home" || page === "general-ai" || page === "client-ai") && <Home setPage={setPage} user={currentUser} group={group} setGroup={setGroup} availableGroups={availableGroups} openMenu={() => setSidebarOpen(true)} recentOpen={recentOpen} setRecentOpen={setRecentOpen} activeDoc={activeDoc} setActiveDoc={setActiveDoc} selectedClient={selectedClient} setSelectedClient={setSelectedClient} ack={ack} setAck={setAck} />}
        {page === "general-library" && <Library type="general" docs={generalDocs} ack={ack} setAck={setAck} activeDoc={activeDoc} setActiveDoc={setActiveDoc} />}
        {page === "client-library" && <Library type="client" docs={selectedClientDocs} ack={ack} setAck={setAck} activeDoc={activeDoc} setActiveDoc={setActiveDoc} selectedClient={selectedClient} setSelectedClient={setSelectedClient} />}
        {page === "acknowledgements" && <Acknowledgements ack={ack} setAck={setAck} setActiveDoc={setActiveDoc} activeDoc={activeDoc} />}
        {page === "notifications" && <NotificationsPage />}
        {page === "profile" && <Profile user={currentUser} group={group} setGroup={setGroup} availableGroups={availableGroups} onLogout={handleLogout} ack={ack} />}
        {page === "upload" && <Upload currentUser={currentUser} setPendingUploads={setPendingUploads} />}
        {page === "manager" && canManage && <Manager pendingUploads={pendingUploads} setPendingUploads={setPendingUploads} activeKnowledge={activeKnowledge} setActiveKnowledge={setActiveKnowledge} archivedKnowledge={archivedKnowledge} users={users} setUsers={setUsers} currentUser={currentUser} setCurrentUser={setCurrentUser} setPage={setPage} />}
      </main>
    </div>
  );
}

function Icon({ name }) {
  if (name === "mic") {
    return (
      <span className="icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="mic-icon">
          <path d="M12 14.5a3 3 0 0 0 3-3v-5a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3Z" />
          <path d="M18 10.5v1a6 6 0 0 1-12 0v-1" />
          <path d="M12 17.5V21" />
          <path d="M9 21h6" />
        </svg>
      </span>
    );
  }
  const icons = { home: "⌂", spark: "✦", user: "○", book: "▤", folder: "▥", check: "✓", profile: "◌", upload: "↑", shield: "◇", bell: "!", menu: "☰", send: "→", search: "⌕", back: "←", plus: "+" };
  return <span className="icon" aria-hidden="true">{icons[name] || "•"}</span>;
}

function Login({ users, onLogin }) {
  const [mode, setMode] = useState("password");
  const [email, setEmail] = useState("carer@phoenixallcare.co.uk");
  const [error, setError] = useState("");
  const [sentCode, setSentCode] = useState("");
  const [enteredCode, setEnteredCode] = useState("");
  const [animating, setAnimating] = useState(false);

  function playLoginAnimation(user) {
    setAnimating(true);
    window.setTimeout(() => onLogin(user), 5000);
  }

  function submit() {
    const match = users.find((user) => user.email.toLowerCase() === email.trim().toLowerCase());
    if (!match) {
      setError("No invite found for this email. Please contact your manager.");
      return;
    }
    setError("");
    playLoginAnimation(match);
  }

  function sendCode() {
    const match = users.find((user) => user.email.toLowerCase() === email.trim().toLowerCase());
    if (!email.trim()) {
      setError("Enter your email address to receive a one-time login code.");
      return;
    }
    if (!match) {
      setError("No invite found for this email. Please contact your manager.");
      return;
    }
    const code = Array.from({ length: 6 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join("");
    setError("");
    setSentCode(code);
    setEnteredCode("");
  }

  function submitCode() {
    const match = users.find((user) => user.email.toLowerCase() === email.trim().toLowerCase());
    if (!match) {
      setError("No invite found for this email. Please contact your manager.");
      return;
    }
    if (!sentCode || enteredCode.trim().toUpperCase() !== sentCode) {
      setError("Enter the latest one-time code sent to this email.");
      return;
    }
    setError("");
    playLoginAnimation(match);
  }

  if (mode === "code") {
    return (
      <div className="login-page">
        <section className="login-panel">
          <img className="login-logo" src="/care-companion-logo.png" alt="Care Companion" />
          <h1>One-time code</h1>
          <label>Email<input value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          <button className="primary wide" onClick={sendCode} disabled={animating}>Send code</button>
          {sentCode && (
            <section className="mock-email">
              <span>Email sent</span>
              <strong>{sentCode}</strong>
            </section>
          )}
          {sentCode && <label>One-time code<input value={enteredCode} onChange={(e) => setEnteredCode(e.target.value.toUpperCase())} onKeyDown={(e) => e.key === "Enter" && submitCode()} placeholder="Enter code from email" /></label>}
          {error && <p className="form-error">{error}</p>}
          {sentCode && <button className="primary wide" onClick={submitCode} disabled={animating}>Continue</button>}
          <button className="link" onClick={() => { setMode("password"); setError(""); }}>Back to password login</button>
        </section>
        {animating && <LoginAnimation />}
      </div>
    );
  }

  return (
    <div className="login-page">
      <section className="login-panel">
        <img className="login-logo" src="/care-companion-logo.png" alt="Care Companion" />
        <label>Email<input value={email} onChange={(e) => setEmail(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()} /></label>
        <label>Password<input type="password" defaultValue="password" /></label>
        {error && <p className="form-error">{error}</p>}
        <button className="primary wide" onClick={submit} disabled={animating}>Login</button>
        <button className="link">Forgot password</button>
        <button className="code-card" onClick={() => { setMode("code"); setError(""); }}>
          <div>
            <strong>Get a one-time login code</strong>
          </div>
        </button>
      </section>
      {animating && <LoginAnimation />}
    </div>
  );
}

function LoginAnimation() {
  return (
    <div className="login-animation" aria-hidden="true">
      <div className="saxophone-stage">
        <img className="saxophone-layer" src="/care-companion-logo.png" alt="" />
        <span className="music-wave wave-one" />
        <span className="music-wave wave-two" />
        <span className="music-wave wave-three" />
        <span className="care-note heart">♥</span>
        <span className="care-note pulse">⌁</span>
        <span className="care-note cross">+</span>
        <span className="care-note leaf">◒</span>
        <span className="care-note dot">•</span>
      </div>
    </div>
  );
}

function Sidebar({ nav, page, setPage, open, close, role }) {
  return (
    <>
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-head">
          <img className="sidebar-logo" src="/care-companion-logo.png" alt="Care Companion" />
          <div><strong>Care Companion</strong><span>{role}</span></div>
          <button className="drawer-close" onClick={close} aria-label="Close menu">x</button>
        </div>
        <nav>{nav.map(([id, label, icon]) => <button key={id} className={page === id ? "active" : ""} onClick={() => { setPage(id); close(); }}><Icon name={icon} />{label}</button>)}</nav>
      </aside>
      {open && <button className="scrim" onClick={close} aria-label="Close menu" />}
    </>
  );
}

function Home({ setPage, user, group, setGroup, availableGroups, openMenu, recentOpen, setRecentOpen, activeDoc, setActiveDoc, selectedClient, setSelectedClient, ack, setAck }) {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [listening, setListening] = useState(false);
  const [mode, setMode] = useState({ type: "general", client: null });
  const [modeOpen, setModeOpen] = useState(false);
  const [clientSearchOpen, setClientSearchOpen] = useState(false);
  const [recentClients, setRecentClients] = useState(clients.slice(0, 2));
  const [recentChats, setRecentChats] = useState(initialRecentChats);
  const [answerContext, setAnswerContext] = useState(null);
  const inputRef = useRef(null);
  const voiceTimer = useRef(null);
  const firstName = user.name.split(" ")[0];
  const mostAskedGeneralPrompts = ["What should I do if medication is refused?", "How do I report a safeguarding concern?", "What PPE do I need for a visit?", "How do I record a missed or late visit?", "What is the moving and handling guidance?"];
  const mostAskedClientPrompts = [`What should I check first for ${selectedClient.name}?`, `What medication guidance applies to ${selectedClient.name}?`, `What are ${selectedClient.name}'s key risks?`, `Summarise ${selectedClient.name}'s care plan.`];
  const selectedClientDocs = getClientDocs(selectedClient.name);

  useEffect(() => () => clearTimeout(voiceTimer.current), []);

  function ask(prompt) {
    const cleanPrompt = prompt.trim();
    if (!cleanPrompt) return;
    const chatMode = mode;
    const answer = bossyAnswerFor(chatMode, cleanPrompt);
    setMessages((current) => [
      ...current,
      { from: "user", text: cleanPrompt },
      { from: "bossy", text: answer.text, docs: answer.docs, clientFirst: answer.clientFirst },
    ]);
    setAnswerContext(chatMode);
    setRecentChats((current) => [
      {
        id: `recent-${Date.now()}`,
        title: cleanPrompt.length > 44 ? `${cleanPrompt.slice(0, 44)}...` : cleanPrompt,
        mode: chatMode.type,
        clientName: chatMode.client?.name,
        prompt: cleanPrompt,
      },
      ...current,
    ]);
    setQuery("");
    setRecentOpen(false);
  }

  function toggleVoice() {
    if (listening) {
      clearTimeout(voiceTimer.current);
      setListening(false);
      inputRef.current?.focus();
      return;
    }
    setListening(true);
    setQuery("");
    voiceTimer.current = setTimeout(() => {
      setQuery(mode.type === "client" ? `Please explain ${mode.client.name}'s medication guidance.` : "Please explain the medication refusal procedure.");
      inputRef.current?.focus();
    }, 700);
  }
  const visibleSuggestions = mode.type === "client" ? [mostAskedClientPrompts[0], mostAskedGeneralPrompts[0]] : mostAskedGeneralPrompts.slice(0, 2);
  const modeLabel = mode.type === "client" ? mode.client.name : "General";

  function chooseGeneralMode() {
    setMode({ type: "general", client: null });
    setModeOpen(false);
    setPage("home");
  }

  function chooseClientMode(nextClient) {
    setSelectedClient(nextClient);
    setMode({ type: "client", client: nextClient });
    setRecentClients((current) => [nextClient, ...current.filter((item) => item.name !== nextClient.name)].slice(0, 2));
    setModeOpen(false);
    setPage("home");
  }

  function searchClientMode() {
    setModeOpen(false);
    setClientSearchOpen(true);
  }

  function resetChat() {
    clearTimeout(voiceTimer.current);
    setListening(false);
    setMessages([]);
    setQuery("");
    setActiveDoc(null);
    setAnswerContext(null);
  }

  function openRecentChat(chat) {
    const nextMode = chat.mode === "client"
      ? { type: "client", client: clients.find((client) => client.name === chat.clientName) || selectedClient }
      : { type: "general", client: null };

    if (nextMode.type === "client") {
      setSelectedClient(nextMode.client);
      setRecentClients((current) => [nextMode.client, ...current.filter((item) => item.name !== nextMode.client.name)].slice(0, 2));
    }

    clearTimeout(voiceTimer.current);
    setListening(false);
    setMode(nextMode);
    setModeOpen(false);
    setClientSearchOpen(false);
    setMessages([
      { from: "user", text: chat.prompt },
      { from: "bossy", ...bossyAnswerFor(nextMode, chat.prompt) },
    ]);
    setAnswerContext(nextMode);
    setQuery("");
    setActiveDoc(null);
    setRecentOpen(false);
    setPage("home");
  }

  function deleteRecentChat(chatId) {
    setRecentChats((current) => current.filter((chat) => chat.id !== chatId));
  }

  return (
    <div className={`ai-layout bossy-page home-general ${activeDoc ? "document-open" : ""} ${mode.type === "client" ? "green-theme" : "purple-theme"}`}>
      <section className={`home-page ${messages.length === 0 ? "home-fit" : ""}`}>
        <header className={`home-topbar ${messages.length > 0 ? "chat-active" : ""}`}>
          <div className="home-brand"><img src="/care-companion-logo.png" alt="Care Companion" /></div>
          <div className="home-spacer" />
          {messages.length === 0 && <label className="top-select">
            <select className="group-switch" value={group} onChange={(e) => setGroup(e.target.value)}>{availableGroups.map((g) => <option key={g}>{g}</option>)}</select>
            <span>Current Group</span>
          </label>}
          <button className="icon-button menu-only" onClick={openMenu}><Icon name="menu" /></button>
        </header>
        {messages.length > 0 && <div className="new-chat-row"><button className="ghost new-chat-button icon-only" onClick={resetChat} aria-label="Back"><Icon name="back" /></button><button className="ghost new-chat-button icon-only" onClick={resetChat} aria-label="New chat"><Icon name="plus" /></button></div>}
        {messages.length === 0 ? (
          <section className="bossy-start">
            <h1>{mode.type === "client" ? `Ask Bossy About ${mode.client.name}` : `Hi ${firstName}, I'm Bossy.`}</h1>
            <div className="chatgpt-composer">
              <input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Ask Bossy" placeholder={mode.type === "client" ? `Ask about ${mode.client.name}...` : "Ask Bossy..."} onKeyDown={(e) => e.key === "Enter" && ask(query)} />
              <div className="mode-control">
                <button className={`mode-pill ${mode.type === "client" ? "client-mode" : ""}`} onClick={() => setModeOpen(!modeOpen)}>{modeLabel}</button>
                {modeOpen && <ModeMenu clients={recentClients} onSelect={chooseClientMode} onConfigure={searchClientMode} onGeneral={chooseGeneralMode} />}
              </div>
              <button className={`composer-mic ${listening ? "listening" : ""}`} onClick={toggleVoice} aria-label="Use voice input"><Icon name="mic" /></button>
              <button className="composer-action" onClick={() => ask(query || visibleSuggestions[0])}><Icon name="send" /></button>
            </div>
            <div className="initial-suggestions general-prompts">
              {visibleSuggestions.map((prompt) => {
                const clientSuggestion = mode.type === "client" && prompt.includes(mode.client.name);
                return <button key={prompt} className={`suggestion ${clientSuggestion ? "green-suggestion" : "purple-suggestion"}`} onClick={() => ask(prompt)}><Icon name={clientSuggestion ? "user" : "spark"} /><span>{prompt}</span></button>;
              })}
            </div>
          </section>
        ) : (
          <section className="home-chat">
            <div className="chat-thread">
              {messages.map((message, index) => (
                <React.Fragment key={`${message.from}-${index}`}>
                  <ChatBubble message={message} user={user} />
                  {message.from === "bossy" && message.docs && <SourceCards docs={message.docs} setActiveDoc={setActiveDoc} clientFirst={message.clientFirst} />}
                </React.Fragment>
              ))}
              {answerContext?.type === "client" && <p className="priority-notice">Client-specific guidance is prioritised over general company guidance.</p>}
            </div>
            <div className="chatgpt-composer chat-bottom-composer">
              <input value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Ask Bossy follow up" placeholder={mode.type === "client" ? `Ask about ${mode.client.name}...` : "Ask Bossy..."} onKeyDown={(e) => e.key === "Enter" && ask(query)} />
              <div className="mode-control">
                <button className={`mode-pill ${mode.type === "client" ? "client-mode" : ""}`} onClick={() => setModeOpen(!modeOpen)}>{modeLabel}</button>
                {modeOpen && <ModeMenu clients={recentClients} onSelect={chooseClientMode} onConfigure={searchClientMode} onGeneral={chooseGeneralMode} />}
              </div>
              <button className={`composer-mic ${listening ? "listening" : ""}`} onClick={toggleVoice} aria-label="Use voice input"><Icon name="mic" /></button>
              <button className="composer-action" onClick={() => ask(query)}><Icon name="send" /></button>
            </div>
          </section>
        )}
        <RecentChats open={recentOpen} setOpen={setRecentOpen} chats={recentChats} onOpen={openRecentChat} onDelete={deleteRecentChat} />
        {clientSearchOpen && <ClientSearchModal onClose={() => setClientSearchOpen(false)} onGeneral={chooseGeneralMode} onSelect={(clientFromSearch) => { chooseClientMode(clientFromSearch); setClientSearchOpen(false); }} />}
      </section>
      <DocumentPanel doc={activeDoc} close={() => setActiveDoc(null)} ack={ack} setAck={setAck} />
    </div>
  );
}

function ChatBubble({ message, user }) {
  const isUser = message.from === "user";
  return (
    <article className={`chat-bubble ${isUser ? "you" : "bossy"}`}>
      <div className="chat-avatar">{isUser ? (user?.name?.[0] || "Y") : <img src="/care-companion-logo.png" alt="" />}</div>
      <div>
        <strong>{isUser ? "You" : "Bossy"}</strong>
        <p>{message.text}</p>
      </div>
    </article>
  );
}

function NotificationsPage() {
  return (
    <div className="page narrow">
      <div className="page-head"><span className="eyebrow">Management communication</span><h1>Notifications</h1></div>
      <section className="notification-list">
      {["Please review updated medication policy", "Toby Seizure Plan updated - acknowledgement required"].map((n, i) => (
        <div className="note" key={n}><strong>{n}</strong><button className="link">Open document</button><small>{i ? "Reminder due today" : "Acknowledgement requested"}</small></div>
      ))}
      </section>
    </div>
  );
}

function RecentChats({ open, setOpen, chats = [], onOpen, onDelete }) {
  return (
    <section className="section-block">
      <div className="section-title"><h2>Recent chats</h2><button className="link" onClick={() => setOpen(!open)}>{open ? "Hide" : "View All ->"}</button></div>
      {open && (
        <div className="chat-list recent-chat-list">
          {chats.map((chat) => (
            <article key={chat.id} className="row-card recent-chat-card">
              <button className="recent-chat-open" onClick={() => onOpen(chat)}>
                <strong>{chat.title}</strong>
                <span>{chat.mode === "client" ? chat.clientName : "General"}</span>
              </button>
              <button className="recent-chat-delete" onClick={() => onDelete(chat.id)} aria-label={`Delete ${chat.title}`}>×</button>
            </article>
          ))}
          {chats.length === 0 && <p className="empty-state">No recent chats.</p>}
        </div>
      )}
    </section>
  );
}

function AIPage({ type, setPage, user, group, setGroup, availableGroups, openMenu, activeDoc, setActiveDoc, recentOpen, setRecentOpen, selectedClient, setSelectedClient }) {
  const isClient = type === "client";
  const [recentClients, setRecentClients] = useState(clients.slice(0, 2));
  const [modeOpen, setModeOpen] = useState(false);
  const [clientSearchOpen, setClientSearchOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [query, setQuery] = useState("");
  const [listening, setListening] = useState(false);
  const voiceTimer = useRef(null);
  const client = selectedClient || clients[0];
  const prompts = isClient ? [`What should I check first for ${client.name}?`, `${client.name} medication guidance`, `${client.name} risk assessment`, `${client.name} care plan summary`] : ["Medication refusal procedure", "Fire evacuation guidance", "Safeguarding concern", "PPE requirements"];
  const visibleClientPrompts = prompts.slice(0, 2);

  useEffect(() => () => clearTimeout(voiceTimer.current), []);

  function ask(prompt) {
    const cleanPrompt = prompt.trim();
    if (!cleanPrompt) return;
    const answer = bossyAnswerFor(isClient ? { type: "client", client } : { type: "general", client: null }, cleanPrompt);
    setMessages((m) => [...m, { from: "user", text: cleanPrompt }, { from: "bossy", text: answer.text, docs: answer.docs, clientFirst: answer.clientFirst }]);
    setQuery("");
    setRecentOpen(true);
  }

  function toggleVoice() {
    if (listening) {
      clearTimeout(voiceTimer.current);
      setListening(false);
      return;
    }
    setListening(true);
    setQuery("");
    voiceTimer.current = setTimeout(() => {
      setQuery(isClient ? `Please explain ${client.name}'s medication guidance.` : "Please explain the medication refusal procedure.");
    }, 700);
  }

  function selectClient(nextClient) {
    setSelectedClient(nextClient);
    setRecentClients((current) => [nextClient, ...current.filter((item) => item.name !== nextClient.name)].slice(0, 2));
    setModeOpen(false);
    setClientSearchOpen(false);
  }

  function configureClientSearch() {
    setModeOpen(false);
    setClientSearchOpen(true);
  }

  function chooseGeneralFromClient() {
    setModeOpen(false);
    setPage("home");
  }

  function resetChat() {
    clearTimeout(voiceTimer.current);
    setListening(false);
    setMessages([]);
    setQuery("");
    setActiveDoc(null);
  }

  function backToStart() {
    resetChat();
    setPage("home");
  }

  return (
    <div className={`ai-layout bossy-page home-general ${activeDoc ? "document-open" : ""} ${isClient ? "green-theme" : "purple-theme"}`}>
      <section className={`home-page ${messages.length === 0 ? "home-fit" : ""}`}>
        <header className={`home-topbar ${messages.length > 0 ? "chat-active" : ""}`}>
          <div className="home-brand"><img src="/care-companion-logo.png" alt="Care Companion" /></div>
          <div className="home-spacer" />
          {messages.length === 0 && <label className="top-select">
            <select className="group-switch" value={group} onChange={(e) => setGroup(e.target.value)}>{availableGroups.map((g) => <option key={g}>{g}</option>)}</select>
            <span>Current Group</span>
          </label>}
          <button className="icon-button menu-only" onClick={openMenu}><Icon name="menu" /></button>
        </header>
        {messages.length > 0 && <div className="new-chat-row"><button className="ghost new-chat-button icon-only" onClick={backToStart} aria-label="Back"><Icon name="back" /></button><button className="ghost new-chat-button icon-only" onClick={resetChat} aria-label="New chat"><Icon name="plus" /></button></div>}
        {messages.length === 0 ? (
          <section className="bossy-start">
            <h1>Ask Bossy About {client.name}</h1>
            <div className="risk-strip">{client.risks.map((risk) => <span key={risk}>{risk}</span>)}</div>
            <div className="chatgpt-composer">
              <input value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Ask Bossy" placeholder={`Ask about ${client.name}...`} onKeyDown={(e) => e.key === "Enter" && ask(query)} />
              <div className="mode-control">
                <button className="mode-pill client-mode" onClick={() => setModeOpen(!modeOpen)}>{client.name}</button>
                {modeOpen && <ModeMenu clients={recentClients} onSelect={selectClient} onConfigure={configureClientSearch} onGeneral={chooseGeneralFromClient} />}
              </div>
              <button className={`composer-mic ${listening ? "listening" : ""}`} onClick={toggleVoice} aria-label="Use voice input"><Icon name="mic" /></button>
              <button className="composer-action" onClick={() => ask(query || prompts[0])}><Icon name="send" /></button>
            </div>
            <div className="initial-suggestions">
              {visibleClientPrompts.map((p) => <button key={p} className="suggestion green-suggestion" onClick={() => ask(p)}><Icon name="user" /><span>{p}</span></button>)}
            </div>
          </section>
        ) : (
          <section className="home-chat">
            <div className="chat-thread">
              {messages.map((message, index) => (
                <React.Fragment key={`${message.from}-${index}`}>
                  <ChatBubble message={message} user={user} />
                  {message.from === "bossy" && message.docs && <SourceCards docs={message.docs} setActiveDoc={setActiveDoc} clientFirst={message.clientFirst} />}
                </React.Fragment>
              ))}
              <p className="priority-notice">Client-specific guidance is prioritised over general company guidance.</p>
            </div>
            <div className="chatgpt-composer chat-bottom-composer">
              <input value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Ask Bossy follow up" placeholder={`Ask about ${client.name}...`} onKeyDown={(e) => e.key === "Enter" && ask(query)} />
              <div className="mode-control">
                <button className="mode-pill client-mode" onClick={() => setModeOpen(!modeOpen)}>{client.name}</button>
                {modeOpen && <ModeMenu clients={recentClients} onSelect={selectClient} onConfigure={configureClientSearch} onGeneral={chooseGeneralFromClient} />}
              </div>
              <button className={`composer-mic ${listening ? "listening" : ""}`} onClick={toggleVoice} aria-label="Use voice input"><Icon name="mic" /></button>
              <button className="composer-action" onClick={() => ask(query)}><Icon name="send" /></button>
            </div>
          </section>
        )}
        <RecentChats open={recentOpen} setOpen={setRecentOpen} />
      </section>
      <DocumentPanel doc={activeDoc} close={() => setActiveDoc(null)} />
      {clientSearchOpen && <ClientSearchModal onClose={() => setClientSearchOpen(false)} onGeneral={chooseGeneralFromClient} onSelect={selectClient} />}
    </div>
  );
}

function ModeMenu({ clients, onSelect, onConfigure, onGeneral }) {
  return (
    <div className="mode-menu">
      {onGeneral && <button onClick={onGeneral}><strong>General</strong><span>Company policies and general care guidance</span></button>}
      {clients.map((item) => <button key={item.name} onClick={() => onSelect(item)}><strong>{item.name}</strong><span>{item.description}</span></button>)}
      <button className="configure-option" onClick={onConfigure}>Search</button>
    </div>
  );
}

function ClientSearchModal({ onClose, onSelect, onGeneral }) {
  const [query, setQuery] = useState("");
  const matches = clients.filter((client) => client.name.toLowerCase().includes(query.toLowerCase()) || client.description.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="modal-backdrop">
      <section className="client-search-modal">
        <div className="modal-head">
          <div><span className="eyebrow">Care context</span><h2>Search client</h2></div>
          <button className="drawer-close" onClick={onClose} aria-label="Close client search">x</button>
        </div>
        <input value={query} onChange={(e) => setQuery(e.target.value)} autoFocus placeholder="Search by client name or support need" />
        <div className="client-search-results">
          {matches.map((client) => (
            <button key={client.name} onClick={() => onSelect(client)}>
              <strong>{client.name}</strong>
              <span>{client.description}</span>
              <em>{client.risks.join(" · ")}</em>
            </button>
          ))}
        </div>
        <button className="ghost wide" onClick={() => { onGeneral(); onClose(); }}>Stay on General</button>
      </section>
    </div>
  );
}

function ClientSelector({ client, setClient, inputRef }) {
  const [query, setQuery] = useState("Toby");
  const matches = clients.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()) || (query.toLowerCase() === "michael" && c.name.startsWith("Michael")));
  return (
    <div className="client-box">
      <label>Search/select client<input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try Michael" /></label>
      <div className="client-options">{matches.map((c) => <button key={c.name} className={client?.name === c.name ? "selected" : ""} onClick={() => setClient(c)}><strong>{c.name}</strong><span>{c.description}</span></button>)}</div>
      {client && <div className="risk-strip"><strong>Selected client: {client.name}</strong>{client.risks.map((r) => <span key={r}>{r}</span>)}</div>}
    </div>
  );
}

function SourceCards({ docs, setActiveDoc, clientFirst }) {
  return <div className="sources">{docs.map((doc, index) => <button key={doc.id} className={`source-card ${doc.priority ? "client-source" : ""}`} onClick={() => setActiveDoc(doc)}><strong>{doc.title}</strong><span>{doc.priority || "General policy"} · Page {doc.page}</span>{clientFirst && index === 0 && <em>Highest priority</em>}</button>)}</div>;
}

function DocumentPanel({ doc, close, ack = {}, setAck }) {
  if (!doc) return <aside className="doc-panel hidden"><div className="empty-doc">Click a source to open the document panel.</div></aside>;
  const read = ack[doc.id] || doc.status === "Read";
  return (
    <aside className="doc-panel">
      <div className="doc-top"><div><strong>{doc.title}</strong><span>PDF mock · jumped to page {doc.page}</span></div><button className="icon-button" onClick={close}>x</button></div>
      <div className="doc-tools"><input placeholder="Search within document" defaultValue={doc.text.split(" ")[0]} /><button className="ghost">Find</button></div>
      {setAck && <button className={read ? "read wide" : "primary wide"} onClick={() => setAck((a) => ({ ...a, [doc.id]: true }))}>{read ? "Read ✓" : "Read/Acknowledge"}</button>}
      <div className="pdf-page">
        <div className="pdf-bar">react-pdf style viewer · Page {doc.page}</div>
        <p>Section {doc.page}.2</p>
        <p className="muted-lines">This area represents surrounding PDF content, automatically scrolled near the cited paragraph.</p>
        <mark>{doc.text}</mark>
        <p className="muted-lines">Further policy detail continues below with version control and review ownership.</p>
      </div>
    </aside>
  );
}

function Library({ type, docs, ack, setAck, activeDoc, setActiveDoc, selectedClient, setSelectedClient }) {
  const [query, setQuery] = useState("");
  const cats = type === "general" ? ["Policies", "Medication", "Safeguarding", "Health & Safety", "Moving & Handling", "HR", "Complex Care"] : ["Care Plan", "Risk Assessment", "Medication Plan", "Communication Plan", "Nutrition Plan", "Seizure Plan", "Supporting Documents"];
  const filtered = docs.filter((d) => d.title.toLowerCase().includes(query.toLowerCase()) || d.category.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="ai-layout">
      <section className="chat-pane">
        <div className="page-head"><span className="eyebrow">{type === "client" ? "Client-specific documents" : "Company-wide documents"}</span><h1>{type === "client" ? `${selectedClient?.name || "Client"} Library` : "General Library"}</h1></div>
        {type === "client" && <div className="category-row">{clients.slice(0, 3).map((client) => <button key={client.name} className={selectedClient?.name === client.name ? "selected" : ""} onClick={() => setSelectedClient(client)}>{client.name}</button>)}</div>}
        <div className="search"><Icon name="search" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={type === "client" ? "Search within client documents" : "Search company documents"} /></div>
        <div className="category-row">{cats.map((c) => <button key={c}>{c}</button>)}</div>
        <div className="doc-list">{filtered.map((doc) => <DocumentRow key={doc.id} doc={doc} ack={ack} setAck={setAck} setActiveDoc={setActiveDoc} />)}</div>
      </section>
      <DocumentPanel doc={activeDoc} close={() => setActiveDoc(null)} ack={ack} setAck={setAck} />
    </div>
  );
}

function DocumentRow({ doc, ack, setAck, setActiveDoc }) {
  const read = ack[doc.id] || doc.status === "Read";
  return (
    <article className={`doc-row ${doc.priority ? "client-source" : ""}`}>
      <button onClick={() => setActiveDoc(doc)}><strong>{doc.title}</strong><span>{doc.category} · page {doc.page} · highlighted reference available</span></button>
      <button className={read ? "read" : "primary"} onClick={() => setAck((a) => ({ ...a, [doc.id]: true }))}>{read ? "Read ✓" : "Read/Acknowledge"}</button>
    </article>
  );
}

function Profile({ user, group, setGroup, availableGroups, onLogout, ack }) {
  const awaiting = [...generalDocs, ...allClientDocs].filter((doc) => !(ack[doc.id] || doc.status === "Read"));
  return (
    <div className="page narrow">
      <section className="profile-card">
        <img className="profile-logo" src="/care-companion-logo.png" alt="Care Companion" />
        <h1>{user.name}</h1>
        <div className="readonly-field"><span>Email</span><strong>{user.email}</strong></div>
        <div className="readonly-field"><span>Role assigned by manager invite</span><strong>{user.role}</strong></div>
        <label>Current Group<select value={group} onChange={(e) => setGroup(e.target.value)}>{availableGroups.map((g) => <option key={g}>{g}</option>)}</select></label>
      </section>
      <InfoColumns awaiting={awaiting} />
      <button className="danger wide" onClick={onLogout}>Logout</button>
    </div>
  );
}

function Acknowledgements({ ack, setAck, setActiveDoc, activeDoc }) {
  const awaiting = [...generalDocs, ...allClientDocs].filter((doc) => !(ack[doc.id] || doc.status === "Read"));
  return (
    <div className="ai-layout">
      <section className="chat-pane">
        <div className="page-head"><span className="eyebrow">Required reading</span><h1>Acknowledgements</h1></div>
        <p className="intro">Documents awaiting acknowledgement from management and client care updates.</p>
        <div className="doc-list">{awaiting.map((doc) => <DocumentRow key={doc.id} doc={doc} ack={ack} setAck={setAck} setActiveDoc={setActiveDoc} />)}</div>
      </section>
      <DocumentPanel doc={activeDoc} close={() => setActiveDoc(null)} ack={ack} setAck={setAck} />
    </div>
  );
}

function InfoColumns({ awaiting }) {
  const awaitingTitles = awaiting.slice(0, 3).map((doc) => doc.title).join(", ") || "All required documents are read.";
  return <section className="card-grid"><div className="soft-card"><h2>Messages from management</h2><p>Please review the medication update before Friday.</p></div><div className="soft-card"><h2>Documents awaiting acknowledgement</h2><p>{awaitingTitles}</p></div><div className="soft-card"><h2>Recent activity</h2><p>Asked Bossy about seizure escalation and opened source page 2.</p></div></section>;
}

function Upload({ currentUser, setPendingUploads }) {
  const [form, setForm] = useState({ type: "Care Plan", file: "", assignTo: "General Library", client: "Toby", notes: "" });
  const [submitted, setSubmitted] = useState(null);

  function submitUpload() {
    const item = {
      title: form.file || `${form.client} ${form.type} draft`,
      by: currentUser.name,
      type: form.type,
      assign: form.assignTo === "Client Library" ? `Client Library - ${form.client}` : "General Library",
      client: form.assignTo === "Client Library" ? form.client : "",
      changes: form.notes || "New coordinator upload awaiting manager review.",
      status: "Pending Manager Approval",
    };
    setPendingUploads((current) => [item, ...current]);
    setSubmitted(item);
  }

  return (
    <div className="page narrow">
      <div className="page-head"><span className="eyebrow">Coordinator workflow</span><h1>Upload document for approval</h1></div>
      <section className="form-card">
        <label>Document type<select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option>Care Plan</option><option>Risk Assessment</option><option>Medication Plan</option><option>Communication Plan</option><option>Nutrition Plan</option><option>Seizure Plan</option><option>Policy</option><option>Supporting Documents</option></select></label>
        <label>Upload file<input value={form.file} onChange={(e) => setForm({ ...form, file: e.target.value })} placeholder="Choose file..." /></label>
        <label>Assign to<select value={form.assignTo} onChange={(e) => setForm({ ...form, assignTo: e.target.value })}><option>General Library</option><option>Client Library</option></select></label>
        {form.assignTo === "Client Library" && <label>Select client<select value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })}>{clients.slice(0, 3).map((client) => <option key={client.name}>{client.name}</option>)}</select></label>}
        <label>Notes<input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Detected changes or review notes" /></label>
        <button className="primary wide" onClick={submitUpload}>Submit for approval</button>
        {submitted && <p className="status-pill">Pending Manager Approval: {submitted.title}</p>}
      </section>
    </div>
  );
}

function Manager({ pendingUploads, setPendingUploads, activeKnowledge, setActiveKnowledge, archivedKnowledge, users, setUsers, currentUser, setCurrentUser, setPage }) {
  function pushToKnowledge(item) {
    setPendingUploads((current) => current.filter((upload) => upload.title !== item.title));
    setActiveKnowledge((current) => [{ ...item, status: "Active", activatedBy: currentUser.name }, ...current]);
  }

  function rejectUpload(item) {
    setPendingUploads((current) => current.filter((upload) => upload.title !== item.title));
  }

  return (
    <div className="page">
      <div className="page-head"><span className="eyebrow">Manager-only interface</span><h1>Manager Dashboard</h1></div>
      <section className="metric-grid">{["Upload document", "Pending approvals", "AI Knowledge Base", "User management", "Audit logs"].map((m) => <button key={m} className="metric">{m}</button>)}</section>
      <UserManagement users={users} setUsers={setUsers} currentUser={currentUser} setCurrentUser={setCurrentUser} setPage={setPage} />
      <section className="workflow"><h2>Approval workflow</h2><p>Coordinator uploads document &gt; Pending Manager Approval &gt; Manager reviews document &gt; Push to AI Knowledge Base &gt; Active Knowledge &gt; Bossy can use it in responses</p></section>
      <div className="card-grid two">{pendingUploads.map((u) => <article className="approval-card" key={u.title}><h2>{u.title}</h2><p>Uploaded by {u.by}</p><p>{u.type} · {u.assign}</p>{u.client && <p>Client: {u.client}</p>}<strong>Detected changes</strong><p>{u.changes}</p><div className="actions"><button className="ghost">Preview</button><button className="danger" onClick={() => rejectUpload(u)}>Reject</button><button className="primary" onClick={() => pushToKnowledge(u)}>Push to AI Knowledge Base</button></div></article>)}</div>
      <section className="knowledge-lanes">
        <div><h2>Pending documents</h2><p>{pendingUploads.length ? pendingUploads.map((item) => item.title).join(", ") : "No pending approvals."}</p></div>
        <div><h2>Active AI Knowledge</h2>{activeKnowledge.map((item) => <p key={`${item.title}-${item.activatedBy}`}>{item.title} <span className="active-status">Active — Bossy can now use this document</span></p>)}</div>
        <div><h2>Archived versions</h2>{archivedKnowledge.map((item) => <p key={item.title}>{item.title} · {item.archived}</p>)}</div>
      </section>
      <section className="workflow"><h2>Audit logs</h2><p>Latest mock event: {activeKnowledge[0]?.title || "No active knowledge"} reviewed by {activeKnowledge[0]?.activatedBy || currentUser.name}.</p></section>
    </div>
  );
}

function UserManagement({ users, setUsers, currentUser, setCurrentUser, setPage }) {
  const [invite, setInvite] = useState({ email: "", name: "", role: "Carer", group: groups[0] });
  const [message, setMessage] = useState("");

  function sendInvite() {
    if (!invite.email.trim() || !invite.name.trim()) {
      setMessage("Add a name and email before sending an invite.");
      return;
    }

    const normalizedEmail = invite.email.trim().toLowerCase();
    const invitedUser = {
      id: Date.now(),
      email: normalizedEmail,
      name: invite.name.trim(),
      role: invite.role,
      groups: [invite.group],
      status: "Invited",
    };

    setUsers((existing) => {
      const withoutDuplicate = existing.filter((user) => user.email.toLowerCase() !== normalizedEmail);
      return [...withoutDuplicate, invitedUser];
    });
    setMessage(`Invite sent. This email will login as ${invite.role}.`);
    setInvite({ email: "", name: "", role: "Carer", group: groups[0] });
  }

  function updateRole(email, role) {
    setUsers((existing) => existing.map((user) => user.email === email ? { ...user, role } : user));
    if (currentUser.email === email) {
      const updatedUser = { ...currentUser, role };
      setCurrentUser(updatedUser);
      if (role !== "Manager") setPage("home");
    }
    setMessage(`${email} will now login as ${role}.`);
  }

  function resendInvite(email, role) {
    setMessage(`Invite resent. ${email} will login as ${role}.`);
  }

  return (
    <section className="user-management">
      <div className="section-title"><div><span className="eyebrow">User management</span><h2>Invite and edit users</h2></div></div>
      <div className="invite-form">
        <label>Name<input value={invite.name} onChange={(e) => setInvite({ ...invite, name: e.target.value })} placeholder="New user name" /></label>
        <label>Email address<input value={invite.email} onChange={(e) => setInvite({ ...invite, email: e.target.value })} placeholder="new.user@company.co.uk" /></label>
        <label>Role<select value={invite.role} onChange={(e) => setInvite({ ...invite, role: e.target.value })}><option>Carer</option><option>Coordinator</option><option>Manager</option></select></label>
        <label>Company/group<select value={invite.group} onChange={(e) => setInvite({ ...invite, group: e.target.value })}>{groups.map((g) => <option key={g}>{g}</option>)}</select></label>
        <button className="primary wide" onClick={sendInvite}>Send invite</button>
      </div>
      {message && <p className="active-status">{message}</p>}
      <div className="user-list">
        {users.map((user) => (
          <article className="user-row" key={user.email}>
            <div><strong>{user.name}</strong><span>{user.email}</span></div>
            <div><span>Group</span><strong>{user.groups.join(", ")}</strong></div>
            <label>Role<select value={user.role} onChange={(e) => updateRole(user.email, e.target.value)}><option>Carer</option><option>Coordinator</option><option>Manager</option></select></label>
            <div><span>Status</span><strong>{user.status}</strong></div>
            <button className="ghost" onClick={() => resendInvite(user.email, user.role)}>Resend invite</button>
          </article>
        ))}
      </div>
    </section>
  );
}

createRoot(document.getElementById("root")).render(<App />);
