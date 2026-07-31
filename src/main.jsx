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

const clientLibraryClients = [
  { name: "Toby", description: "Seizure monitoring, calm routines, and falls prevention.", risks: ["Seizures", "Falls risk"] },
  { name: "Michael T", description: "Diabetes support, medication prompts, and transfer guidance.", risks: ["Diabetes", "Moving & handling"] },
  { name: "Michael P", description: "Falls prevention, wellbeing checks, and medication prompting.", risks: ["Falls risk", "Medication prompt"] },
  { name: "Jonathan", description: "Personal care support with mobility and nutrition monitoring.", risks: ["Mobility support", "Nutrition"] },
  { name: "Tony", description: "Daily care routines, communication support, and appointment notes.", risks: ["Communication", "Personal care"] },
  { name: "Matthew", description: "Mental wellbeing support, medication checks, and incident follow-up.", risks: ["Mental health", "Medication"] },
  { name: "Pat", description: "Hydration prompts, hospital correspondence, and mobility checks.", risks: ["Hydration", "Hospital follow-up"] },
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
  return clientDocuments[clientName] || [
    { id: `${clientName.toLowerCase().replaceAll(" ", "-")}-care`, client: clientName, title: `${clientName} Care Plan`, category: "Care Plan", page: 3, text: `${clientName}'s care plan should be checked before general company guidance, with current risks and daily support needs reviewed first.`, priority: "Client source", status: "Awaiting" },
    { id: `${clientName.toLowerCase().replaceAll(" ", "-")}-risk`, client: clientName, title: `${clientName} Risk Assessment`, category: "Risk Assessment", page: 5, text: `${clientName}'s risk assessment highlights individual safety checks, escalation routes, and environmental considerations.`, priority: "Client source", status: "Awaiting" },
    { id: `${clientName.toLowerCase().replaceAll(" ", "-")}-medication`, client: clientName, title: `${clientName} Medication Plan`, category: "Medication Plan", page: 4, text: `${clientName}'s medication guidance should be followed before general medication policy, with refusals recorded and escalated.`, priority: "Client source", status: "Awaiting" },
  ];
}

const allClientDocs = Object.values(clientDocuments).flat();

const clientLibraryFolderTemplates = [
  { name: "Care Plan", icon: "carer", status: "Updated", files: ["Main Care Plan.pdf", "Daily Support Plan.pdf", "Personal Preferences.pdf"] },
  { name: "Risk Assessments", icon: "risk", status: "Pending", files: ["Falls Risk Assessment.pdf", "Moving and Handling Risk Assessment.pdf", "Home Environment Risk Assessment.pdf", "Medication Risk Assessment.pdf"] },
  { name: "Medication", icon: "medication", status: "Read ✓", files: ["Medication Administration Guidance.pdf", "PRN Medication Protocol.pdf", "Medication Refusal Procedure.pdf"] },
  { name: "Communication", icon: "family", status: "Read ✓", files: ["Communication Plan.pdf", "Family Contact Notes.pdf", "Professional Contact Notes.pdf"] },
  { name: "Nutrition & Hydration", icon: "nutrition", status: "Pending", files: ["Nutrition Plan.pdf", "Fluid Intake Guidance.pdf", "Dietary Preferences.pdf"] },
  { name: "Mobility & Moving Handling", icon: "mobility-person", status: "Updated", files: ["Mobility Support Plan.pdf", "Hoist Transfer Guide.pdf", "Equipment Checklist.pdf"] },
  { name: "Personal Care", icon: "carer", status: "Read ✓", files: ["Personal Care Routine.pdf", "Continence Support Plan.pdf", "Skin Integrity Guidance.pdf"] },
  { name: "Behaviour & Mental Health", icon: "wellbeing", status: "Pending", files: ["Behaviour Support Plan.pdf", "Mood and Wellbeing Notes.pdf", "De-escalation Guidance.pdf"] },
  { name: "Seizure Plan", icon: "seizure", status: "Updated", files: ["Seizure Care Plan.pdf", "Rescue Medication Protocol.pdf", "Post-Seizure Monitoring Guidance.pdf"] },
  { name: "Incident Records", icon: "risk", status: "Pending", files: ["Recent Incident Summary.pdf", "Seizure Incident Record.pdf", "Falls Incident Record.pdf"] },
  { name: "Hospital / GP Letters", icon: "clinician", status: "Read ✓", files: ["Hospital Discharge Summary.pdf", "GP Letter.pdf", "Appointment Notes.pdf"] },
  { name: "Supporting Documents", icon: "book", status: "Pending", files: ["Consent Form.pdf", "Family Instructions.pdf", "Additional Notes.pdf"] },
];

const generalLibraryFolderTemplates = [
  { name: "All Documents", icon: "documents" },
  { name: "Business Management", icon: "business" },
  { name: "Care", icon: "carer" },
  { name: "Children & Young People", icon: "family" },
  { name: "Complex & Clinical Guidance", icon: "clinician" },
  { name: "Health & Safety", icon: "safety" },
  { name: "Human Resources", icon: "wellbeing" },
  { name: "Paediatric Guidance", icon: "paediatric" },
  { name: "Safeguarding", icon: "safeguarding" },
  { name: "Supporting Documents", icon: "book" },
];

function generalFolderMatches(folderName, doc) {
  if (folderName === "All Documents") return true;
  if (folderName === "Business Management") return ["Policies", "HR"].includes(doc.category) || doc.title.toLowerCase().includes("policy");
  if (folderName === "Care") return ["Moving & Handling", "Medication", "Care Plan"].includes(doc.category);
  if (folderName === "Children & Young People") return doc.category?.includes("Children");
  if (folderName === "Complex & Clinical Guidance") return ["Medication", "Complex Care", "Moving & Handling"].includes(doc.category);
  if (folderName === "Health & Safety") return doc.category === "Health & Safety";
  if (folderName === "Human Resources") return doc.category === "HR";
  if (folderName === "Paediatric Guidance") return doc.category?.includes("Paediatric");
  if (folderName === "Safeguarding") return doc.category === "Safeguarding";
  if (folderName === "Supporting Documents") return doc.category === "Supporting Documents";
  return doc.category === folderName;
}

function clientSlug(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function documentVersion(doc) {
  return doc.version || doc.updatedAt || doc.title.match(/\bv\d+(?:\.\d+)?\b/i)?.[0]?.toLowerCase() || "v1";
}

function documentIdentity(doc) {
  const owner = doc.client ? clientSlug(doc.client) : "general";
  const title = doc.title
    .replace(/\.pdf$/i, "")
    .replace(/\bv\d+(?:\.\d+)?\b/gi, "")
    .trim();
  return `${owner}:${clientSlug(title || doc.id || "document")}`;
}

function documentAckKey(doc) {
  return `${documentIdentity(doc)}:${documentVersion(doc)}`;
}

function iconForFolderName(name, offset = 0) {
  const text = name.toLowerCase();
  const matches = [
    [["medication", "medicine", "mar"], "medication"],
    [["safeguarding", "protect", "safety"], "safeguarding"],
    [["fire", "evacuation", "emergency"], "safety"],
    [["nutrition", "hydration", "food", "fluid"], "nutrition"],
    [["mobility", "moving", "handling", "transfer", "hoist"], "mobility-person"],
    [["communication", "speech", "message", "contact"], "communication"],
    [["care plan", "personal care", "support plan"], "carer"],
    [["risk", "incident", "falls", "warning"], "risk"],
    [["hr", "human resources", "staff", "people"], "hr"],
    [["clinical", "complex", "hospital", "gp"], "clinician"],
  ];
  const match = matches.find(([words]) => words.some((word) => text.includes(word)));
  if (match) return match[1];
  const generated = ["documents", "book", "business", "wellbeing", "family", "clinical"];
  return generated[offset % generated.length];
}

function isDocumentAcknowledged(ack, doc) {
  return Boolean(ack[documentAckKey(doc)] || ack[doc.id]) || doc.status === "Read";
}

function acknowledgeDocument(setAck, doc) {
  setAck((current) => ({ ...current, [documentAckKey(doc)]: true, [doc.id]: true }));
}

function createClientLibraryDocs(clientName) {
  const client = clientLibraryClients.find((item) => item.name === clientName) || { name: clientName, risks: [] };
  return clientLibraryFolderTemplates.flatMap((folder, folderIndex) => folder.files.map((title, fileIndex) => ({
    id: `${clientSlug(clientName)}-${clientSlug(folder.name)}-${fileIndex}`,
    client: clientName,
    title,
    category: folder.name,
    page: fileIndex + 1 + folderIndex,
    text: `${title.replace(".pdf", "")} for ${clientName} highlights ${client.risks?.[0]?.toLowerCase() || "current care needs"} and should be reviewed before using general company guidance.`,
    priority: "Client source",
    status: folder.status === "Read ✓" ? "Read" : "Awaiting",
    folderStatus: folder.status,
  })));
}

const initialUploads = [
  { title: "Toby Seizure Plan v4", by: "Elliot James", type: "Seizure Plan", assign: "Client Library - Toby", changes: "Emergency threshold updated; new acknowledgement required", status: "Pending Manager Approval" },
  { title: "Medication Policy 2026", by: "Nina Patel", type: "Policy", assign: "General Library", changes: "Refusal workflow clarified and escalation owners added", status: "Pending Manager Approval" },
];

const initialDocuments = [
  ...generalDocs.map((doc, index) => ({
    ...doc,
    status: "Active",
    readStatus: doc.status,
    scope: "general",
    library: "General Library",
    type: doc.category === "Medication" ? "Policy" : "Guidance",
    version: "v1",
    updated: `${16 - index} May 2024`,
  })),
  ...Object.values(clientDocuments).flat().map((doc, index) => ({
    ...doc,
    status: "Active",
    readStatus: doc.status,
    scope: "client",
    library: "Client Library",
    type: "Client Document",
    version: "v1",
    updated: `${15 - (index % 8)} May 2024`,
  })),
  ...clientLibraryClients.flatMap((client) => createClientLibraryDocs(client.name).map((doc, index) => ({
    ...doc,
    id: `client-library-${doc.id}`,
    status: "Active",
    readStatus: doc.status,
    scope: "client",
    library: "Client Library",
    type: "Client Document",
    version: "v1",
    updated: `${12 - (index % 6)} May 2024`,
  }))),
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

function activeDocuments(documents) {
  return documents.filter((doc) => doc.status === "Active");
}

function activeGeneralDocuments(documents) {
  return activeDocuments(documents).filter((doc) => doc.scope === "general" || doc.library === "General Library");
}

function activeClientDocuments(documents, clientName) {
  return activeDocuments(documents).filter((doc) => doc.client === clientName);
}

function pickDocsForPrompt(mode, prompt, documents = initialDocuments) {
  const activeDocs = activeDocuments(documents);
  if (mode.type === "client") {
    const clientDocs = activeDocs
      .filter((doc) => doc.client === mode.client.name)
      .map((doc) => ({ doc, score: scoreDocForPrompt(doc, prompt) }))
      .filter(({ score }) => score > 0)
      .map(({ doc, score }) => ({ doc, score: score + 2 }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(({ doc }) => doc);
    const supportDocs = activeDocs
      .filter((doc) => doc.scope === "general" || doc.library === "General Library")
      .map((doc) => ({ doc, score: scoreDocForPrompt(doc, prompt) }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .map(({ doc }) => doc);
    return [...clientDocs, ...supportDocs];
  }
  return activeDocs
    .filter((doc) => doc.scope === "general" || doc.library === "General Library")
    .map((doc) => ({ doc, score: scoreDocForPrompt(doc, prompt) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ doc }) => doc);
}

function bossyAnswerFor(mode, prompt, documents = initialDocuments) {
  const docs = pickDocsForPrompt(mode, prompt, documents);
  const primary = docs[0];
  const secondary = docs[1];
  if (!primary) {
    return {
      text: "I cannot find an active approved document for that guidance. Please check with management or the office.",
      docs: [],
      clientFirst: mode.type === "client",
    };
  }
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

function bossyReplyFor(mode, prompt, documents = initialDocuments) {
  return bossyAnswerFor(mode, prompt, documents).text;
}

function promptTopic(text) {
  const lower = text.toLowerCase();
  const clientName = clients.find((client) => lower.includes(client.name.toLowerCase()))?.name;
  if (clientName) {
    if (lower.includes("check first") || lower.includes("first check") || lower.includes("check")) return `${clientName} first checks`;
    if (lower.includes("seizure")) return `${clientName} seizure response`;
    if ((lower.includes("medication") || lower.includes("medicine")) && lower.includes("refus")) return `${clientName} medication refusal`;
    if (lower.includes("medication") || lower.includes("medicine")) return `${clientName} medication guidance`;
    if (lower.includes("risk") || lower.includes("fall")) return `${clientName} risk guidance`;
    if (lower.includes("care plan")) return `${clientName} care plan`;
    if (lower.includes("moving") || lower.includes("handling") || lower.includes("transfer")) return `${clientName} moving and handling`;
    return `${clientName} care guidance`;
  }
  if ((lower.includes("medication") || lower.includes("medicine")) && lower.includes("refus")) return "Medication refusal steps";
  if (lower.includes("medication") || lower.includes("medicine")) return "Medication guidance";
  if (lower.includes("safeguarding") || lower.includes("concern")) return "Safeguarding reporting";
  if (lower.includes("seizure")) return "Seizure response";
  if (lower.includes("ppe")) return "PPE requirements";
  if (lower.includes("moving") || lower.includes("handling") || lower.includes("transfer")) return "Moving and handling";
  if (lower.includes("fall")) return "Falls risk support";
  if (lower.includes("care plan")) return "Care plan guidance";
  if (lower.includes("risk")) return "Risk assessment guidance";
  if (lower.includes("fire") || lower.includes("evacuation")) return "Fire evacuation guidance";
  if (lower.includes("hr") || lower.includes("absence") || lower.includes("policy")) return "Company policy guidance";
  return text.replace(/[?.!]+$/, "").slice(0, 32);
}

function chatSummaryTitle(messages) {
  const firstQuestion = messages.find((message) => message.from === "user")?.text;
  return firstQuestion ? promptTopic(firstQuestion) : "New Bossy chat";
}

function chatContextLabel(chat) {
  const labels = chat.contexts || [chat.mode === "client" ? chat.clientName : "General"];
  return labels.filter(Boolean).join(" / ");
}

function createRecentChat({ id, mode, prompt, documents = initialDocuments }) {
  const answer = bossyAnswerFor(mode, prompt, documents);
  const messages = [
    { from: "user", text: prompt },
    { from: "bossy", text: answer.text, docs: answer.docs, clientFirst: answer.clientFirst },
  ];
  return {
    id,
    title: chatSummaryTitle(messages),
    mode: mode.type,
    clientName: mode.client?.name,
    contexts: [mode.type === "client" ? mode.client.name : "General"],
    messages,
  };
}

const initialRecentChats = [
  createRecentChat({ id: "recent-medication", mode: { type: "general", client: null }, prompt: "What should I do if medication is refused?" }),
  createRecentChat({ id: "recent-toby-seizure", mode: { type: "client", client: clients[0] }, prompt: "What should I do after Toby has a seizure?" }),
  createRecentChat({ id: "recent-michael-medication", mode: { type: "client", client: clients[1] }, prompt: "What medication guidance applies to Michael T?" }),
  createRecentChat({ id: "recent-safeguarding", mode: { type: "general", client: null }, prompt: "How do I report a safeguarding concern?" }),
  createRecentChat({ id: "recent-ppe", mode: { type: "general", client: null }, prompt: "What PPE do I need for a visit?" }),
  createRecentChat({ id: "recent-michael-p-falls", mode: { type: "client", client: clients[2] }, prompt: "What should I check first for Michael P?" }),
  createRecentChat({ id: "recent-moving", mode: { type: "general", client: null }, prompt: "What is the moving and handling guidance?" }),
];

const initialNotifications = [
  { subject: "Please review updated medication policy", recipients: "All Staff", sentBy: "Sarah Mitchell", date: "16 May 2024, 10:30", status: "Delivered", documentTitle: "Medication Policy", reminder: "Acknowledgement requested" },
  { subject: "Toby Seizure Plan updated - acknowledgement required", recipients: "Assigned client staff", sentBy: "Sarah Mitchell", date: "14 May 2024, 14:22", status: "Delivered", documentTitle: "Toby Seizure Plan", reminder: "Reminder due today" },
];

const initialUsers = [
  { id: 1, email: "carer@phoenixallcare.co.uk", name: "Amelia Carter", role: "Carer", groups: ["Phoenix All Care"], status: "Active" },
  { id: 2, email: "coordinator@phoenixallcare.co.uk", name: "Elliot James", role: "Coordinator", groups: ["Phoenix All Care"], status: "Active" },
  { id: 3, email: "manager@phoenixallcare.co.uk", name: "Sarah Mitchell", role: "Manager", groups: ["Phoenix All Care"], status: "Active" },
  { id: 4, email: "carer@bluebirdcare.co.uk", name: "Boaz Makumbe", role: "Carer", groups: ["Bluebird Care"], status: "Active" },
  { id: 5, email: "coordinator@bluebirdcare.co.uk", name: "Nina Patel", role: "Coordinator", groups: ["Bluebird Care"], status: "Active" },
  { id: 6, email: "manager@bluebirdcare.co.uk", name: "Grace Williams", role: "Manager", groups: ["Bluebird Care"], status: "Active" },
];

const managerNavItems = [
  ["overview", "Overview", "home"],
  ["bossy", "Bossy (Ask AI)", "spark"],
  ["knowledge", "Knowledge Base", "book"],
  ["approvals", "Approvals", "check"],
  ["acknowledgements", "Acknowledgements", "documents"],
  ["staff", "Staff", "user"],
  ["clients", "Clients", "folder"],
  ["training", "Bossy Training", "shield"],
  ["notifications", "Notifications", "bell"],
  ["audit", "Audit Logs", "documents"],
  ["settings", "Settings", "profile"],
];

const STORE_PREFIX = "care-companion:";

function loadStoredState(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(`${STORE_PREFIX}${key}`);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function usePersistentState(key, fallback) {
  const [value, setValue] = useState(() => loadStoredState(key, fallback));
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(`${STORE_PREFIX}${key}`, JSON.stringify(value));
    } catch {
      // This is a frontend mock; storage failures should not break the UI.
    }
  }, [key, value]);
  return [value, setValue];
}

function App() {
  const [users, setUsers] = usePersistentState("users", initialUsers);
  const [currentUser, setCurrentUser] = useState(null);
  const [page, setPage] = useState("home");
  const [group, setGroup] = useState(groups[0]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [recentOpen, setRecentOpen] = useState(false);
  const [ack, setAck] = usePersistentState("acknowledgements", {});
  const [activeDoc, setActiveDoc] = useState(null);
  const [managerSection, setManagerSection] = useState("overview");
  const [documents, setDocuments] = usePersistentState("documents", initialDocuments);
  const [notifications, setNotifications] = usePersistentState("notifications", initialNotifications);
  const [pendingUploads, setPendingUploads] = usePersistentState("pending-uploads", initialUploads);
  const [activeKnowledge, setActiveKnowledge] = usePersistentState("active-knowledge", [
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

  useEffect(() => {
    setUsers((existing) => existing.map((user) => {
      if (user.email === "manager@phoenixallcare.co.uk") return { ...user, groups: ["Phoenix All Care"] };
      if (user.email === "manager@bluebirdcare.co.uk") return { ...user, groups: ["Bluebird Care"] };
      return user;
    }));
  }, [setUsers]);

  function handleLogin(user) {
    setCurrentUser(user);
    setGroup(user.groups[0]);
    setSidebarOpen(false);
    if (user.role === "Manager") setManagerSection("overview");
    setPage(user.role === "Manager" ? "manager" : "home");
  }

  function handleLogout() {
    setCurrentUser(null);
    setPage("home");
  }

  if (!currentUser) return <Login users={users} onLogin={handleLogin} />;

  return (
    <div className="shell">
      {page !== "manager" && (canManage
        ? <ManagerDrawer page={page} managerSection={managerSection} setManagerSection={setManagerSection} setPage={setPage} open={sidebarOpen} close={() => setSidebarOpen(false)} role={role} />
        : <Sidebar nav={nav} page={page} setPage={setPage} open={sidebarOpen} close={() => setSidebarOpen(false)} role={role} />)}
      <main className="main">
        {page !== "home" && page !== "general-ai" && page !== "client-ai" && page !== "general-library" && page !== "client-library" && page !== "manager" && <button className="global-menu" onClick={() => setSidebarOpen(true)}><Icon name="menu" /></button>}
        {(page === "home" || page === "general-ai" || page === "client-ai") && <Home documents={documents} setPage={setPage} user={currentUser} group={group} setGroup={setGroup} availableGroups={availableGroups} openMenu={() => setSidebarOpen(true)} recentOpen={recentOpen} setRecentOpen={setRecentOpen} activeDoc={activeDoc} setActiveDoc={setActiveDoc} selectedClient={selectedClient} setSelectedClient={setSelectedClient} ack={ack} setAck={setAck} />}
        {page === "general-library" && <Library type="general" docs={activeGeneralDocuments(documents)} ack={ack} setAck={setAck} activeDoc={activeDoc} setActiveDoc={setActiveDoc} group={group} setGroup={setGroup} availableGroups={availableGroups} openMenu={() => setSidebarOpen(true)} setPage={setPage} />}
        {page === "client-library" && <ClientLibrary documents={documents} ack={ack} setAck={setAck} activeDoc={activeDoc} setActiveDoc={setActiveDoc} selectedClient={selectedClient} setSelectedClient={setSelectedClient} openMenu={() => setSidebarOpen(true)} setPage={setPage} />}
        {page === "acknowledgements" && <Acknowledgements documents={documents} ack={ack} setAck={setAck} setActiveDoc={setActiveDoc} activeDoc={activeDoc} />}
        {page === "notifications" && <NotificationsPage documents={documents} notifications={notifications} activeDoc={activeDoc} setActiveDoc={setActiveDoc} ack={ack} setAck={setAck} />}
        {page === "profile" && <Profile documents={documents} user={currentUser} group={group} setGroup={setGroup} availableGroups={availableGroups} onLogout={handleLogout} ack={ack} />}
        {page === "upload" && <Upload currentUser={currentUser} setPendingUploads={setPendingUploads} />}
        {page === "manager" && canManage && <Manager documents={documents} setDocuments={setDocuments} notifications={notifications} setNotifications={setNotifications} pendingUploads={pendingUploads} setPendingUploads={setPendingUploads} activeKnowledge={activeKnowledge} setActiveKnowledge={setActiveKnowledge} archivedKnowledge={archivedKnowledge} users={users} setUsers={setUsers} currentUser={currentUser} setCurrentUser={setCurrentUser} setPage={setPage} setSelectedClient={setSelectedClient} managerView={managerSection} setManagerView={setManagerSection} menuOpen={sidebarOpen} openMenu={() => setSidebarOpen(true)} closeMenu={() => setSidebarOpen(false)} />}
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
  const icons = { home: "⌂", spark: "✦", user: "○", book: "▤", folder: "▥", check: "✓", profile: "◌", upload: "↑", shield: "◇", bell: "!", menu: "☰", send: "→", search: "⌕", back: "←", plus: "+", documents: "▦" };
  return <span className="icon" aria-hidden="true">{icons[name] || "•"}</span>;
}

function LibraryFolderArt({ tone = "general", icon = "documents" }) {
  const purple = "#5f3dc4";
  const green = "#2f9e74";
  const navy = "#10254f";
  const accent = tone === "client" ? green : purple;
  const soft = tone === "client" ? "#e8f8f1" : "#f2edff";
  const renderIcon = () => {
    if (icon === "business") {
      return (
        <>
          <rect x="28" y="29" width="40" height="30" rx="7" fill="#fff" stroke={navy} strokeWidth="3" />
          <path d="M34 51V40M46 51V34M58 51V43" stroke={green} strokeWidth="4" strokeLinecap="round" />
          <path d="M31 25h34M38 22h20" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <path d="M35 36h6M53 36h8" stroke={navy} strokeWidth="2.5" strokeLinecap="round" />
        </>
      );
    }
    if (icon === "care") {
      return (
        <>
          <path d="M48 52s-16-9-16-21a9 9 0 0 1 16-5 9 9 0 0 1 16 5c0 12-16 21-16 21Z" fill="#fff" stroke={accent} strokeWidth="3" />
          <path d="M24 55c8-8 18-7 25-1M72 55c-8-8-18-7-25-1" fill="none" stroke={green} strokeWidth="4" strokeLinecap="round" />
          <path d="M48 31v13M41.5 37.5h13" stroke={green} strokeWidth="3.5" strokeLinecap="round" />
        </>
      );
    }
    if (icon === "carer") {
      return (
        <>
          <circle cx="38" cy="30" r="7" fill="#fff" stroke={navy} strokeWidth="3" />
          <circle cx="58" cy="32" r="6" fill="#fff" stroke={accent} strokeWidth="3" />
          <path d="M25 61c3-13 23-15 29-4M49 61c3-10 18-11 23-2" fill="none" stroke={navy} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M43 43c5 6 11 6 16 0" fill="none" stroke={green} strokeWidth="4" strokeLinecap="round" />
          <path d="M33 45c3 4 7 6 12 7" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <path d="M66 21v10M61 26h10" stroke={green} strokeWidth="3" strokeLinecap="round" />
        </>
      );
    }
    if (icon === "family") {
      return (
        <>
          <path d="M25 47c0-7 5-12 12-12s12 5 12 12" fill="#fff" stroke={navy} strokeWidth="3" strokeLinecap="round" />
          <path d="M47 49c0-8 6-14 14-14s14 6 14 14" fill="#fff" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <circle cx="37" cy="28" r="6" fill="#fff" stroke={navy} strokeWidth="3" />
          <circle cx="61" cy="27" r="7" fill="#fff" stroke={green} strokeWidth="3" />
          <path d="M35 59h29M43 53c4 4 11 4 15 0" stroke={green} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M72 22c5 3 7 8 6 13" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        </>
      );
    }
    if (icon === "mobility-person") {
      return (
        <>
          <circle cx="39" cy="24" r="6" fill="#fff" stroke={navy} strokeWidth="3" />
          <path d="M38 31v17l14 8" fill="none" stroke={navy} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="41" cy="57" r="9" fill="#fff" stroke={accent} strokeWidth="3" />
          <path d="M52 56h13l6-12" fill="none" stroke={green} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M37 41h18M63 34v25" stroke={green} strokeWidth="3" strokeLinecap="round" />
        </>
      );
    }
    if (icon === "wellbeing") {
      return (
        <>
          <circle cx="48" cy="32" r="12" fill="#fff" stroke={navy} strokeWidth="3" />
          <path d="M37 60c4-13 18-17 28-7" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <path d="M42 33c3 5 9 5 12 0" fill="none" stroke={green} strokeWidth="3" strokeLinecap="round" />
          <path d="M33 25c-4-6 3-11 9-6M63 25c4-6-3-11-9-6" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <path d="M48 14v6M28 40h7M61 40h7" stroke={green} strokeWidth="3" strokeLinecap="round" />
        </>
      );
    }
    if (icon === "clinician") {
      return (
        <>
          <circle cx="37" cy="29" r="7" fill="#fff" stroke={navy} strokeWidth="3" />
          <path d="M25 61c3-14 22-15 27 0" fill="#fff" stroke={navy} strokeWidth="3" strokeLinecap="round" />
          <rect x="52" y="24" width="20" height="30" rx="4" fill="#fff" stroke={accent} strokeWidth="3" />
          <path d="M58 34h8M58 42h8" stroke={green} strokeWidth="3" strokeLinecap="round" />
          <path d="M37 47v8M33 51h8" stroke={green} strokeWidth="3" strokeLinecap="round" />
          <path d="M54 59h18" stroke={navy} strokeWidth="3" strokeLinecap="round" />
        </>
      );
    }
    if (icon === "children") {
      return (
        <>
          <circle cx="38" cy="35" r="7" fill="#fff" stroke={navy} strokeWidth="3" />
          <circle cx="59" cy="35" r="6" fill="#fff" stroke={green} strokeWidth="3" />
          <path d="M27 58c4-11 21-11 25 0M50 58c3-9 18-9 21 0" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M48 20 51 26 58 27 53 32 54 39 48 35 42 39 43 32 38 27 45 26Z" fill="#fff" stroke={green} strokeWidth="2.5" strokeLinejoin="round" />
        </>
      );
    }
    if (icon === "clinical") {
      return (
        <>
          <path d="M48 23 68 31v12c0 12-8 20-20 25-12-5-20-13-20-25V31l20-8Z" fill="#fff" stroke={navy} strokeWidth="3" />
          <path d="M48 36v16M40 44h16" stroke={green} strokeWidth="4" strokeLinecap="round" />
          <path d="M29 23c5-5 12-7 19-7s14 2 19 7" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        </>
      );
    }
    if (icon === "safety") {
      return (
        <>
          <rect x="31" y="23" width="34" height="41" rx="6" fill="#fff" stroke={navy} strokeWidth="3" />
          <path d="M41 23a7 7 0 0 1 14 0" fill="none" stroke={accent} strokeWidth="3" />
          <path d="M40 42h16M40 51h11" stroke={green} strokeWidth="3" strokeLinecap="round" />
          <path d="m38 33 5 5 13-14" fill="none" stroke={green} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M66 30h7M70 26v8" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        </>
      );
    }
    if (icon === "hr") {
      return (
        <>
          <rect x="28" y="22" width="40" height="42" rx="12" fill="#fff" stroke={navy} strokeWidth="3" />
          <circle cx="48" cy="38" r="8" fill="none" stroke={green} strokeWidth="3" />
          <path d="M34 58c4-12 24-12 28 0" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M25 37h8M63 37h8M48 16v8" stroke={green} strokeWidth="3" strokeLinecap="round" />
        </>
      );
    }
    if (icon === "paediatric") {
      return (
        <>
          <path d="M28 47c0-14 10-24 20-24s20 10 20 24H28Z" fill="#fff" stroke={navy} strokeWidth="3" />
          <path d="M33 47c2 11 28 11 30 0" fill="none" stroke={green} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="43" cy="37" r="2.5" fill={accent} />
          <circle cx="53" cy="37" r="2.5" fill={accent} />
          <path d="M42 24c-3-7 9-9 12-2" fill="none" stroke={green} strokeWidth="3" strokeLinecap="round" />
        </>
      );
    }
    if (icon === "safeguarding") {
      return (
        <>
          <path d="M25 44 48 24l23 20v20H31V44" fill="#fff" stroke={navy} strokeWidth="3" strokeLinejoin="round" />
          <path d="M48 37 60 42v7c0 8-5 13-12 16-7-3-12-8-12-16v-7l12-5Z" fill={soft} stroke={accent} strokeWidth="3" />
          <path d="m43 50 4 4 8-10" fill="none" stroke={green} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    }
    if (icon === "nutrition") {
      return (
        <>
          <path d="M30 47h36c-1 10-8 17-18 17s-17-7-18-17Z" fill="#fff" stroke={navy} strokeWidth="3" />
          <path d="M34 47c2-9 10-16 20-15 8 1 14 6 16 15" fill="none" stroke={green} strokeWidth="3" strokeLinecap="round" />
          <path d="M40 33c-4-7 3-12 10-11 0 8-4 12-10 11ZM57 31c4-8 12-8 15-2-5 5-10 6-15 2Z" fill="#fff" stroke={accent} strokeWidth="2.5" strokeLinejoin="round" />
        </>
      );
    }
    if (icon === "seizure") {
      return (
        <>
          <path d="M48 52s-16-9-16-21a9 9 0 0 1 16-5 9 9 0 0 1 16 5c0 12-16 21-16 21Z" fill="#fff" stroke={accent} strokeWidth="3" />
          <path d="M27 42h12l5-10 8 22 5-12h12" fill="none" stroke={green} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M66 21 62 29M74 30l-8 3" stroke={navy} strokeWidth="3" strokeLinecap="round" />
        </>
      );
    }
    if (icon === "communication") {
      return (
        <>
          <path d="M27 26h42a7 7 0 0 1 7 7v16a7 7 0 0 1-7 7H50L38 64v-8H27a7 7 0 0 1-7-7V33a7 7 0 0 1 7-7Z" fill="#fff" stroke={navy} strokeWidth="3" />
          <path d="M34 39h25M34 48h16" stroke={green} strokeWidth="3" strokeLinecap="round" />
          <circle cx="66" cy="40" r="4" fill={accent} />
        </>
      );
    }
    if (icon === "risk") {
      return (
        <>
          <path d="M48 20 74 63H22L48 20Z" fill="#fff" stroke={navy} strokeWidth="3" strokeLinejoin="round" />
          <path d="M48 36v13" stroke={green} strokeWidth="4" strokeLinecap="round" />
          <circle cx="48" cy="56" r="2.8" fill={accent} />
          <path d="M26 24c5-4 10-6 16-7M70 24c-5-4-10-6-16-7" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        </>
      );
    }
    if (icon === "medication") {
      return (
        <>
          <rect x="28" y="34" width="41" height="18" rx="9" transform="rotate(-28 48.5 43)" fill="#fff" stroke={navy} strokeWidth="3" />
          <path d="M47 33 55 48" stroke={green} strokeWidth="3" strokeLinecap="round" />
          <rect x="34" y="48" width="26" height="15" rx="7.5" fill="#fff" stroke={accent} strokeWidth="3" />
          <path d="M47 52v7M43.5 55.5h7" stroke={green} strokeWidth="2.8" strokeLinecap="round" />
        </>
      );
    }
    if (icon === "documents") {
      return (
        <>
          <path d="M35 24h23l9 10v29H35V24Z" fill="#fff" stroke={navy} strokeWidth="3" strokeLinejoin="round" />
          <path d="M58 24v11h9M43 44h15M43 53h15" stroke={green} strokeWidth="3" strokeLinecap="round" />
          <path d="M27 32h8v31h23" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        </>
      );
    }
    return (
      <>
        <path d="M24 28h20c5 0 8 3 8 8v25c-2-3-5-5-9-5H24V28Z" fill="#fff" stroke={navy} strokeWidth="3" />
        <path d="M72 28H52c-5 0-8 3-8 8v25c2-3 5-5 9-5h19V28Z" fill="#fff" stroke={green} strokeWidth="3" />
      </>
    );
  };
  return (
    <svg className="folder-art" viewBox="0 0 96 72" role="img" aria-hidden="true">
      <circle cx="48" cy="40" r="31" fill={soft} />
      <path d="M19 59c10-8 48-8 58 0" stroke={accent} strokeWidth="2.5" strokeLinecap="round" opacity="0.22" />
      <path d="M25 17h8M29 13v8M70 20h6M73 17v6" stroke={accent} strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
      {renderIcon()}
    </svg>
  );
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

  if (animating) return <LoginAnimation />;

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
    </div>
  );
}

function LoginAnimation() {
  return (
    <div className="login-animation" aria-hidden="true">
      <div className="saxophone-stage">
        <img className="saxophone-layer" src="/care-companion-saxophone-3d.png" alt="" />
        <span className="care-note first-aid"><MedicalIcon type="first-aid" /></span>
        <span className="care-note plus"><MedicalIcon type="plus" /></span>
        <span className="care-note dumbbell"><MedicalIcon type="dumbbell" /></span>
        <span className="care-note broken-heart"><MedicalIcon type="broken-heart" /></span>
      </div>
    </div>
  );
}

function MedicalIcon({ type }) {
  if (type === "first-aid") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="8" y="15" width="32" height="25" rx="7" />
        <path d="M18 15v-4a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v4" />
        <path d="M24 21v12M18 27h12" />
      </svg>
    );
  }
  if (type === "dumbbell") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M16 19v10M32 19v10M12 16v16M36 16v16M6 20v8M42 20v8M16 24h16" />
      </svg>
    );
  }
  if (type === "broken-heart") {
    return (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 39S8 29 8 17.5C8 11.5 15.5 8 21 14l3 4 3-4c5.5-6 13-2.5 13 3.5C40 29 24 39 24 39Z" />
        <path d="M24 18l-4 6 6 3-4 7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 9v30M9 24h30" />
    </svg>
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

function ManagerDrawer({ page, managerSection, setManagerSection, setPage, open, close, role }) {
  function chooseManagerItem(id) {
    if (id === "bossy") {
      setPage("home");
    } else {
      setManagerSection(id);
      setPage("manager");
    }
    close();
  }

  return (
    <>
      <aside className={`sidebar manager-drawer ${open ? "open" : ""}`}>
        <div className="sidebar-head">
          <img className="sidebar-logo" src="/care-companion-logo.png" alt="Care Companion" />
          <div><strong>Care Companion</strong><span>{role}</span></div>
          <button className="drawer-close" onClick={close} aria-label="Close menu">x</button>
        </div>
        <nav>{managerNavItems.map(([id, label, icon]) => <button key={id} className={(id === "bossy" && page === "home") || (page === "manager" && managerSection === id) ? "active" : ""} onClick={() => chooseManagerItem(id)}><Icon name={icon} />{label}</button>)}</nav>
      </aside>
      {open && <button className="scrim" onClick={close} aria-label="Close menu" />}
    </>
  );
}

function Home({ documents, setPage, user, group, setGroup, availableGroups, openMenu, recentOpen, setRecentOpen, activeDoc, setActiveDoc, selectedClient, setSelectedClient, ack, setAck }) {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [listening, setListening] = useState(false);
  const [mode, setMode] = useState({ type: "general", client: null });
  const [modeOpen, setModeOpen] = useState(false);
  const [clientSearchOpen, setClientSearchOpen] = useState(false);
  const [recentClients, setRecentClients] = useState(clients.slice(0, 2));
  const [recentChats, setRecentChats] = useState(initialRecentChats);
  const [activeChatId, setActiveChatId] = useState(null);
  const [answerContext, setAnswerContext] = useState(null);
  const inputRef = useRef(null);
  const chatThreadRef = useRef(null);
  const voiceTimer = useRef(null);
  const answerTimer = useRef(null);
  const firstName = user.name.split(" ")[0];
  const mostAskedGeneralPrompts = ["What should I do if medication is refused?", "How do I report a safeguarding concern?", "What PPE do I need for a visit?", "How do I record a missed or late visit?", "What is the moving and handling guidance?"];
  const mostAskedClientPrompts = [`What should I check first for ${selectedClient.name}?`, `What medication guidance applies to ${selectedClient.name}?`, `What are ${selectedClient.name}'s key risks?`, `Summarise ${selectedClient.name}'s care plan.`];
  const selectedClientDocs = activeClientDocuments(documents, selectedClient.name);

  useEffect(() => () => {
    clearTimeout(voiceTimer.current);
    clearTimeout(answerTimer.current);
  }, []);

  useEffect(() => {
    if (!messages.length || !chatThreadRef.current) return;
    const scrollFrame = window.requestAnimationFrame(() => {
      chatThreadRef.current?.scrollTo({ top: chatThreadRef.current.scrollHeight, behavior: "smooth" });
    });
    return () => window.cancelAnimationFrame(scrollFrame);
  }, [messages]);

  function ask(prompt) {
    const cleanPrompt = prompt.trim();
    if (!cleanPrompt) return;
    const chatMode = mode;
    const answer = bossyAnswerFor(chatMode, cleanPrompt, documents);
    const chatId = activeChatId || `recent-${Date.now()}`;
    const userMessage = { from: "user", text: cleanPrompt };
    const contextLabel = chatMode.type === "client" ? chatMode.client.name : "General";
    clearTimeout(answerTimer.current);
    setActiveChatId(chatId);
    setMessages((current) => [...current, userMessage]);
    setRecentChats((current) => {
      const existing = current.find((chat) => chat.id === chatId);
      const baseMessages = existing?.messages || messages;
      const nextMessages = [...baseMessages, userMessage];
      const nextChat = {
        id: chatId,
        title: chatSummaryTitle(nextMessages),
        mode: chatMode.type,
        clientName: chatMode.client?.name,
        contexts: [...new Set([...(existing?.contexts || []), contextLabel])],
        messages: nextMessages,
      };
      return [nextChat, ...current.filter((chat) => chat.id !== chatId)];
    });
    answerTimer.current = window.setTimeout(() => {
      const bossyMessage = { from: "bossy", text: answer.text, docs: answer.docs, clientFirst: answer.clientFirst };
      setMessages((current) => [...current, bossyMessage]);
      setRecentChats((current) => current.map((chat) => {
        if (chat.id !== chatId) return chat;
        const nextMessages = [...chat.messages, bossyMessage];
        return { ...chat, title: chatSummaryTitle(nextMessages), messages: nextMessages };
      }));
    }, 420);
    setAnswerContext(chatMode);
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
    clearTimeout(answerTimer.current);
    setListening(false);
    setMessages([]);
    setActiveChatId(null);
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
    clearTimeout(answerTimer.current);
    setListening(false);
    setMode(nextMode);
    setModeOpen(false);
    setClientSearchOpen(false);
    setMessages(chat.messages || []);
    setActiveChatId(chat.id);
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
      <section className={`home-page ${messages.length === 0 ? "home-fit" : "chat-live"}`}>
        {messages.length === 0 && <header className="home-topbar">
          <div className="home-brand"><img src="/care-companion-logo.png" alt="Care Companion" /></div>
          <div className="home-spacer" />
          <label className="top-select">
            <select className="group-switch" value={group} onChange={(e) => setGroup(e.target.value)}>{availableGroups.map((g) => <option key={g}>{g}</option>)}</select>
            <span>Current Group</span>
          </label>
          <button className="icon-button menu-only" onClick={openMenu}><Icon name="menu" /></button>
        </header>}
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
            <div className="chat-thread" ref={chatThreadRef}>
              {messages.map((message, index) => <ChatBubble key={`${message.from}-${index}`} message={message} user={user} setActiveDoc={setActiveDoc} />)}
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

function ChatBubble({ message, user, setActiveDoc }) {
  const isUser = message.from === "user";
  return (
    <article className={`chat-bubble ${isUser ? "you" : "bossy"}`}>
      <div className="chat-avatar">{isUser ? (user?.name?.[0] || "Y") : <img src="/care-companion-logo.png" alt="" />}</div>
      <div>
        <strong>{isUser ? "You" : "Bossy"}</strong>
        <p>{message.text}</p>
        {!isUser && message.docs && <SourceChips docs={message.docs} setActiveDoc={setActiveDoc} clientFirst={message.clientFirst} />}
      </div>
    </article>
  );
}

function NotificationsPage({ documents, notifications, activeDoc, setActiveDoc, ack, setAck }) {
  const activeDocs = activeDocuments(documents);
  const notificationDocs = notifications.map((notification) => ({
    note: notification.subject,
    doc: activeDocs.find((doc) => doc.title === notification.documentTitle || doc.title.toLowerCase().includes((notification.documentTitle || "").toLowerCase())),
    reminder: notification.reminder || `${notification.status} · ${notification.date}`,
  })).filter((item) => item.doc);
  return (
    <div className="ai-layout library-layout">
      <section className="page narrow">
        <div className="page-head"><span className="eyebrow">Management communication</span><h1>Notifications</h1></div>
        <section className="notification-list">
        {notificationDocs.map((item) => (
          <div className="note" key={item.note}><strong>{item.note}</strong><button className="link" onClick={() => setActiveDoc(item.doc)}>Open document</button><small>{item.reminder}</small></div>
        ))}
        </section>
      </section>
      <DocumentPanel doc={activeDoc} close={() => setActiveDoc(null)} ack={ack} setAck={setAck} fullPage />
    </div>
  );
}

function RecentChats({ open, setOpen, chats = [], onOpen, onDelete }) {
  return (
    <section className="section-block">
      <div className="section-title"><h2>Recent chats</h2><button className="link" onClick={() => setOpen(!open)}>{open ? "Hide" : "View All ->"}</button></div>
      {open && (
        <div className="recent-sheet-layer" role="dialog" aria-modal="true" aria-label="Recent chats">
          <button className="recent-sheet-backdrop" onClick={() => setOpen(false)} aria-label="Close recent chats" />
          <div className="recent-sheet">
            <div className="recent-sheet-handle" />
            <div className="recent-sheet-head">
              <h3>Recent chats</h3>
              <button className="icon-button" onClick={() => setOpen(false)} aria-label="Close recent chats">×</button>
            </div>
            <div className="chat-list recent-chat-list">
              {chats.map((chat) => (
                <article key={chat.id} className="row-card recent-chat-card">
                  <button className="recent-chat-open" onClick={() => onOpen(chat)}>
                    <strong>{chat.title}</strong>
                    <span>{chatContextLabel(chat)}</span>
                  </button>
                  <button className="recent-chat-delete" onClick={() => onDelete(chat.id)} aria-label={`Delete ${chat.title}`}>×</button>
                </article>
              ))}
              {chats.length === 0 && <p className="empty-state">No recent chats.</p>}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function AIPage({ type, setPage, user, group, setGroup, availableGroups, openMenu, activeDoc, setActiveDoc, recentOpen, setRecentOpen, selectedClient, setSelectedClient, ack, setAck }) {
  const isClient = type === "client";
  const [recentClients, setRecentClients] = useState(clients.slice(0, 2));
  const [modeOpen, setModeOpen] = useState(false);
  const [clientSearchOpen, setClientSearchOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [query, setQuery] = useState("");
  const [listening, setListening] = useState(false);
  const chatThreadRef = useRef(null);
  const voiceTimer = useRef(null);
  const answerTimer = useRef(null);
  const client = selectedClient || clients[0];
  const prompts = isClient ? [`What should I check first for ${client.name}?`, `${client.name} medication guidance`, `${client.name} risk assessment`, `${client.name} care plan summary`] : ["Medication refusal procedure", "Fire evacuation guidance", "Safeguarding concern", "PPE requirements"];
  const visibleClientPrompts = prompts.slice(0, 2);

  useEffect(() => () => {
    clearTimeout(voiceTimer.current);
    clearTimeout(answerTimer.current);
  }, []);

  useEffect(() => {
    if (!messages.length || !chatThreadRef.current) return;
    const scrollFrame = window.requestAnimationFrame(() => {
      chatThreadRef.current?.scrollTo({ top: chatThreadRef.current.scrollHeight, behavior: "smooth" });
    });
    return () => window.cancelAnimationFrame(scrollFrame);
  }, [messages]);

  function ask(prompt) {
    const cleanPrompt = prompt.trim();
    if (!cleanPrompt) return;
    const answer = bossyAnswerFor(isClient ? { type: "client", client } : { type: "general", client: null }, cleanPrompt);
    clearTimeout(answerTimer.current);
    setMessages((m) => [...m, { from: "user", text: cleanPrompt }]);
    answerTimer.current = window.setTimeout(() => {
      setMessages((m) => [...m, { from: "bossy", text: answer.text, docs: answer.docs, clientFirst: answer.clientFirst }]);
    }, 420);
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
    clearTimeout(answerTimer.current);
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
      <section className={`home-page ${messages.length === 0 ? "home-fit" : "chat-live"}`}>
        {messages.length === 0 && <header className="home-topbar">
          <div className="home-brand"><img src="/care-companion-logo.png" alt="Care Companion" /></div>
          <div className="home-spacer" />
          <label className="top-select">
            <select className="group-switch" value={group} onChange={(e) => setGroup(e.target.value)}>{availableGroups.map((g) => <option key={g}>{g}</option>)}</select>
            <span>Current Group</span>
          </label>
          <button className="icon-button menu-only" onClick={openMenu}><Icon name="menu" /></button>
        </header>}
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
            <div className="chat-thread" ref={chatThreadRef}>
              {messages.map((message, index) => <ChatBubble key={`${message.from}-${index}`} message={message} user={user} setActiveDoc={setActiveDoc} />)}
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
      <DocumentPanel doc={activeDoc} close={() => setActiveDoc(null)} ack={ack} setAck={setAck} />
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

function SourceChips({ docs, setActiveDoc, clientFirst }) {
  const [openDocId, setOpenDocId] = useState(null);
  const activeDoc = docs.find((doc) => doc.id === openDocId);

  return (
    <div className="source-chip-row">
      {docs.map((doc, index) => (
        <span className="source-chip-wrap" key={doc.id}>
          <button className={`source-chip ${doc.priority ? "client-source" : ""}`} onClick={() => setOpenDocId(openDocId === doc.id ? null : doc.id)}>
            <Icon name="documents" />
            <span>{doc.title}</span>
          </button>
          {activeDoc?.id === doc.id && (
            <div className={`source-popover ${doc.priority ? "client-source" : ""}`}>
              <Icon name="documents" />
              <div>
                <strong>{doc.title}</strong>
                <span>{doc.priority || "General policy"} · Page {doc.page}</span>
                {clientFirst && index === 0 && <em>Highest priority source</em>}
              </div>
              <button onClick={() => setActiveDoc(doc)}>Open document</button>
            </div>
          )}
        </span>
      ))}
    </div>
  );
}

function DocumentPanel({ doc, close, ack = {}, setAck, emptyTitle = "Click a source to open the document panel.", emptySubtitle = "", fullPage = false, actionLabel = "", actionDoneLabel = "", actionDone = false, onAction }) {
  if (!doc) return <aside className="doc-panel hidden"><div className="empty-doc"><strong>{emptyTitle}</strong>{emptySubtitle && <span>{emptySubtitle}</span>}</div></aside>;
  const read = isDocumentAcknowledged(ack, doc);
  return (
    <aside className={`doc-panel ${doc.priority ? "client-doc-panel" : ""} ${fullPage ? "doc-panel-full-page" : ""}`}>
      <div className="doc-top">
        <div><strong>{doc.title}</strong><span>{doc.client ? `${doc.client} · ${doc.category} · ` : ""}PDF mock · jumped to page {doc.page}</span></div>
        <div className="doc-top-actions">
          {setAck && <button className={read ? "doc-ack read" : "doc-ack primary"} disabled={read} onClick={() => acknowledgeDocument(setAck, doc)}>{read ? "Read ✓" : "Acknowledge"}</button>}
          {onAction && <button className={actionDone ? "doc-ack read" : "doc-ack primary manager-doc-action"} disabled={actionDone} onClick={onAction}>{actionDone ? actionDoneLabel : actionLabel}</button>}
          <button className="icon-button" onClick={close}>x</button>
        </div>
      </div>
      <div className="doc-tools"><input placeholder="Search within document" defaultValue={doc.text.split(" ")[0]} /><button className="ghost">Find</button></div>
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

function ClientLibrary({ documents, ack, setAck, activeDoc, setActiveDoc, selectedClient, setSelectedClient, openMenu, setPage }) {
  const initialClient = selectedClient && clientLibraryClients.some((client) => client.name === selectedClient.name) ? selectedClient : null;
  const [query, setQuery] = useState("");
  const [libraryClient, setLibraryClient] = useState(initialClient);
  const [activeFolder, setActiveFolder] = useState(clientLibraryFolderTemplates[0].name);
  const [folderOpen, setFolderOpen] = useState(false);

  const activeClientDocs = libraryClient ? activeClientDocuments(documents, libraryClient.name) : [];
  const selectedFolder = clientLibraryFolderTemplates.find((folder) => folder.name === activeFolder) || clientLibraryFolderTemplates[0];
  const folderDocs = activeClientDocs.filter((doc) => doc.category === selectedFolder.name);
  const filteredDocs = folderDocs.filter((doc) => doc.title.toLowerCase().includes(query.toLowerCase()) || doc.category.toLowerCase().includes(query.toLowerCase()));
  const clientMatches = clientLibraryClients.filter((client) => client.name.toLowerCase().includes(query.toLowerCase()) || client.description.toLowerCase().includes(query.toLowerCase()));
  const visibleFolders = clientLibraryFolderTemplates.filter((folder) => {
    const folderMatches = folder.name.toLowerCase().includes(query.toLowerCase());
    const documentMatches = activeClientDocs.some((doc) => doc.category === folder.name && doc.title.toLowerCase().includes(query.toLowerCase()));
    return !query || folderMatches || documentMatches;
  });

  function chooseLibraryClient(client) {
    setLibraryClient(client);
    setSelectedClient?.(client);
    setActiveFolder(clientLibraryFolderTemplates[0].name);
    setFolderOpen(false);
    setQuery("");
    setActiveDoc(null);
  }

  function changeLibraryClient() {
    setLibraryClient(null);
    setFolderOpen(false);
    setQuery("");
    setActiveDoc(null);
  }

  function openFolder(folderName) {
    setActiveFolder(folderName);
    setFolderOpen(true);
    setActiveDoc(null);
  }

  return (
    <div className={`ai-layout library-layout ${activeDoc ? "document-open" : ""}`}>
      <section className="chat-pane library-pane">
        <header className="library-topbar">
          <button className="ask-bossy-chip library-primary-bossy" onClick={() => setPage?.("home")}><img src="/care-companion-logo.png" alt="" />Ask Bossy</button>
          <div className="library-actions">
            <button className="icon-button menu-only" onClick={openMenu} aria-label="Open menu"><Icon name="menu" /></button>
          </div>
          <div className="search library-top-search"><Icon name="search" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={libraryClient ? "Search within client documents" : "Search client name..."} /></div>
        </header>

        {!libraryClient ? (
          <>
            <div className="library-title-row client-search-title">
              <LibraryFolderArt tone="client" icon="documents" />
              <div><span className="eyebrow">Client-specific documents</span><h1>Client Library</h1><p>Search and select a client to view their approved care documents.</p></div>
            </div>
            <div className="client-library-search-list">
              {clientMatches.map((client) => (
                <button key={client.name} className="client-library-option" onClick={() => chooseLibraryClient(client)}>
                  <strong>{client.name}</strong>
                  <span>{client.description}</span>
                  <em>{client.risks.join(" · ")}</em>
                </button>
              ))}
              {clientMatches.length === 0 && <p className="empty-state">No clients match your search.</p>}
            </div>
          </>
        ) : (
          <>
            {!folderOpen ? (
              <>
                <div className="library-title-row">
                  <LibraryFolderArt tone="client" icon="documents" />
                  <div>
                    <span className="eyebrow">Client-specific documents</span>
                    <h1>{libraryClient.name}'s Client Library</h1>
                    <button className="link change-client-link" onClick={changeLibraryClient}>Change client</button>
                  </div>
                </div>
                <div className="library-folder-grid client-folders">
                  {visibleFolders.map((folder) => {
                    const count = activeClientDocs.filter((doc) => doc.category === folder.name).length;
                    return (
                      <button key={folder.name} className="library-folder-card" onClick={() => openFolder(folder.name)}>
                        <LibraryFolderArt tone="client" icon={folder.icon} />
                        <strong>{folder.name}</strong>
                        <span>{count} {count === 1 ? "document" : "documents"}</span>
                        <em className={`folder-status ${folder.status === "Read ✓" ? "read-status" : folder.status === "Updated" ? "updated-status" : ""}`}>{folder.status}</em>
                      </button>
                    );
                  })}
                  {visibleFolders.length === 0 && <p className="empty-state">No folders match your search.</p>}
                </div>
              </>
            ) : (
              <>
                <div className="library-folder-head">
                  <button className="ghost folder-back" onClick={() => setFolderOpen(false)}><Icon name="back" /> Folders</button>
                  <div>
                    <span className="eyebrow">{libraryClient.name}</span>
                    <h2>{selectedFolder.name}</h2>
                  </div>
                  <span>{filteredDocs.length} {filteredDocs.length === 1 ? "document" : "documents"}</span>
                </div>
                <div className="doc-list">
                  {filteredDocs.map((doc) => <DocumentRow key={doc.id} doc={doc} ack={ack} setAck={setAck} setActiveDoc={setActiveDoc} />)}
                  {filteredDocs.length === 0 && <p className="empty-state">No documents in this folder yet.</p>}
                </div>
              </>
            )}
          </>
        )}
      </section>
      <DocumentPanel doc={activeDoc} close={() => setActiveDoc(null)} ack={ack} setAck={setAck} emptyTitle="No client document selected" emptySubtitle="Select a client document to preview, search, and acknowledge." fullPage />
    </div>
  );
}

function Library({ type, docs, ack, setAck, activeDoc, setActiveDoc, selectedClient, setSelectedClient, group, setGroup, availableGroups = groups, openMenu, setPage }) {
  const [query, setQuery] = useState("");
  const [libraryClient, setLibraryClient] = useState(null);
  const generalFolders = [
    { name: "All Documents", icon: "documents", match: () => true },
    { name: "Business Management", icon: "business", match: (doc) => ["Policies", "HR"].includes(doc.category) || doc.title.toLowerCase().includes("policy") },
    { name: "Care", icon: "carer", match: (doc) => ["Moving & Handling", "Medication"].includes(doc.category) },
    { name: "Children & Young People", icon: "family", match: (doc) => doc.category.includes("Children") },
    { name: "Complex & Clinical Guidance", icon: "clinician", match: (doc) => ["Medication", "Complex Care", "Moving & Handling"].includes(doc.category) },
    { name: "Health & Safety", icon: "safety", match: (doc) => doc.category === "Health & Safety" },
    { name: "Human Resources", icon: "wellbeing", match: (doc) => doc.category === "HR" },
    { name: "Paediatric Guidance", icon: "paediatric", match: (doc) => doc.category.includes("Paediatric") },
    { name: "Safeguarding", icon: "safeguarding", match: (doc) => doc.category === "Safeguarding" },
    { name: "Supporting Documents", icon: "book", match: (doc) => doc.category === "Supporting Documents" },
  ];
  const clientFolders = [
    ...clientLibraryFolderTemplates.map((folder) => ({ ...folder, match: (doc) => doc.category === folder.name })),
  ];
  const folders = type === "general" ? generalFolders : clientFolders;
  const [activeFolder, setActiveFolder] = useState(folders[0].name);
  const [folderOpen, setFolderOpen] = useState(false);
  const selectedFolder = folders.find((folder) => folder.name === activeFolder) || folders[0];
  const isClientLibrary = type === "client";
  useEffect(() => {
    if (isClientLibrary && !libraryClient) setActiveDoc(null);
  }, [isClientLibrary, libraryClient, setActiveDoc]);
  const activeClientDocs = isClientLibrary && libraryClient ? createClientLibraryDocs(libraryClient.name) : docs;
  const folderDocs = activeClientDocs.filter((doc) => selectedFolder.match(doc));
  const filtered = folderDocs.filter((d) => d.title.toLowerCase().includes(query.toLowerCase()) || d.category.toLowerCase().includes(query.toLowerCase()));
  const visibleFolders = folders.filter((folder) => {
    const folderMatches = folder.name.toLowerCase().includes(query.toLowerCase());
    const documentMatches = activeClientDocs.some((doc) => folder.match(doc) && (doc.title.toLowerCase().includes(query.toLowerCase()) || doc.category.toLowerCase().includes(query.toLowerCase())));
    return !query || folderMatches || documentMatches;
  });
  const clientMatches = clientLibraryClients.filter((client) => client.name.toLowerCase().includes(query.toLowerCase()) || client.description.toLowerCase().includes(query.toLowerCase()));
  function openFolder(folderName) {
    setActiveFolder(folderName);
    setFolderOpen(true);
  }
  function chooseLibraryClient(client) {
    setLibraryClient(client);
    setSelectedClient?.(client);
    setActiveFolder(clientFolders[0].name);
    setFolderOpen(false);
    setQuery("");
    setActiveDoc(null);
  }
  function changeLibraryClient() {
    setLibraryClient(null);
    setFolderOpen(false);
    setQuery("");
    setActiveDoc(null);
  }
  return (
    <div className={`ai-layout library-layout ${activeDoc ? "document-open" : ""}`}>
      <section className="chat-pane library-pane">
        <header className="library-topbar">
          <button className="ask-bossy-chip library-primary-bossy" onClick={() => setPage?.("home")}><img src="/care-companion-logo.png" alt="" />Ask Bossy</button>
          <div className="library-actions">
            <button className="icon-button menu-only" onClick={openMenu} aria-label="Open menu"><Icon name="menu" /></button>
          </div>
          <div className="search library-top-search"><Icon name="search" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={type === "client" && !libraryClient ? "Search client name…" : type === "client" ? "Search within client documents" : "Search company documents"} /></div>
        </header>
        {isClientLibrary && !libraryClient ? (
          <>
            <div className="library-title-row client-search-title">
              <LibraryFolderArt tone="client" icon="documents" />
              <div><span className="eyebrow">Client-specific documents</span><h1>Client Library</h1><p>Search and select a client to view their approved care documents.</p></div>
            </div>
            <div className="client-library-search-list">
              {clientMatches.map((client) => (
                <button key={client.name} className="client-library-option" onClick={() => chooseLibraryClient(client)}>
                  <strong>{client.name}</strong>
                  <span>{client.description}</span>
                  <em>{client.risks.join(" · ")}</em>
                </button>
              ))}
              {clientMatches.length === 0 && <p className="empty-state">No clients match your search.</p>}
            </div>
          </>
        ) : <>
          {!folderOpen ? (
          <>
            <div className="library-title-row">
              <LibraryFolderArt tone={type === "client" ? "client" : "general"} icon={type === "client" ? "documents" : "book"} />
              <div>
                <span className="eyebrow">{type === "client" ? "Client-specific documents" : "Company-wide documents"}</span>
                <h1>{type === "client" ? `${libraryClient.name}'s Client Library` : "General Library"}</h1>
                {type === "client" && <button className="link change-client-link" onClick={changeLibraryClient}>Change client</button>}
              </div>
            </div>
            <div className={`library-folder-grid ${type === "client" ? "client-folders" : ""}`}>
              {visibleFolders.map((folder) => {
                const count = activeClientDocs.filter((doc) => folder.match(doc)).length;
                return (
                  <button key={folder.name} className="library-folder-card" onClick={() => openFolder(folder.name)}>
                    <LibraryFolderArt tone={type === "client" ? "client" : "general"} icon={folder.icon} />
                    <strong>{folder.name}</strong>
                    <span>{count} {count === 1 ? "document" : "documents"}</span>
                    {type === "client" && <em className={`folder-status ${folder.status === "Read ✓" ? "read-status" : folder.status === "Updated" ? "updated-status" : ""}`}>{folder.status}</em>}
                  </button>
                );
              })}
              {visibleFolders.length === 0 && <p className="empty-state">No folders match your search.</p>}
            </div>
          </>
          ) : (
          <>
            <div className="library-folder-head">
              <button className="ghost folder-back" onClick={() => setFolderOpen(false)}><Icon name="back" /> Folders</button>
              <div>
                <span className="eyebrow">{type === "client" ? "Client folder" : "Company-wide documents"}</span>
                <h2>{selectedFolder.name}</h2>
              </div>
              <span>{filtered.length} {filtered.length === 1 ? "document" : "documents"}</span>
            </div>
            <div className="doc-list">
              {filtered.map((doc) => <DocumentRow key={doc.id} doc={doc} ack={ack} setAck={setAck} setActiveDoc={setActiveDoc} />)}
              {filtered.length === 0 && <p className="empty-state">No documents in this folder yet.</p>}
            </div>
          </>
          )}
        </>}
      </section>
      <DocumentPanel doc={activeDoc} close={() => setActiveDoc(null)} ack={ack} setAck={setAck} emptyTitle={isClientLibrary ? "No client document selected" : undefined} emptySubtitle={isClientLibrary ? "Select a client document to preview, search, and acknowledge." : undefined} fullPage />
    </div>
  );
}

function DocumentRow({ doc, ack, setAck, setActiveDoc }) {
  const read = isDocumentAcknowledged(ack, doc);
  return (
    <article className={`doc-row ${doc.priority ? "client-source" : ""}`}>
      <button onClick={() => setActiveDoc(doc)}>
        <span className="doc-row-title"><strong>{doc.title}</strong><em className={read ? "doc-status read-status" : "doc-status"}>{read ? "Read ✓" : "Acknowledge"}</em></span>
        <span>{doc.category} · page {doc.page} · highlighted reference available</span>
      </button>
    </article>
  );
}

function Profile({ documents, user, group, setGroup, availableGroups, onLogout, ack }) {
  const awaiting = activeDocuments(documents).filter((doc) => !isDocumentAcknowledged(ack, doc));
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

function Acknowledgements({ documents, ack, setAck, setActiveDoc, activeDoc }) {
  const awaiting = activeDocuments(documents).filter((doc) => !isDocumentAcknowledged(ack, doc));
  return (
    <div className="ai-layout">
      <section className="chat-pane">
        <div className="page-head"><span className="eyebrow">Required reading</span><h1>Acknowledgements</h1></div>
        <p className="intro">Documents awaiting acknowledgement from management and client care updates.</p>
        <div className="doc-list">{awaiting.map((doc) => <DocumentRow key={doc.id} doc={doc} ack={ack} setAck={setAck} setActiveDoc={setActiveDoc} />)}</div>
      </section>
      <DocumentPanel doc={activeDoc} close={() => setActiveDoc(null)} ack={ack} setAck={setAck} fullPage />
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

function Manager({ documents, setDocuments, notifications, setNotifications, pendingUploads, setPendingUploads, activeKnowledge, setActiveKnowledge, archivedKnowledge, users, setUsers, currentUser, setPage, setSelectedClient, managerView, setManagerView, menuOpen, openMenu, closeMenu }) {
  const managedGroups = currentUser.groups?.length ? currentUser.groups : [groups[0]];
  const [kbTab, setKbTab] = useState("general");
  const [modal, setModal] = useState("");
  const [managerPreview, setManagerPreview] = useState(null);
  const [managerMessage, setManagerMessage] = useState("");
  const [selectedAck, setSelectedAck] = useState(null);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [selectedAudit, setSelectedAudit] = useState(null);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [editingStaff, setEditingStaff] = useState(null);
  const [editingClient, setEditingClient] = useState(null);
  const [staffForm, setStaffForm] = useState({ first: "", last: "", email: "", role: "Carer", group: managedGroups[0], sendInvite: true });
  const [clientForm, setClientForm] = useState({ name: "", description: "", risks: "", group: managedGroups[0] });
  const [uploadForm, setUploadForm] = useState({ title: "", fileName: "", category: "Medication", type: "Policy", library: "General Library", client: "Toby", changes: "" });
  const [folderForm, setFolderForm] = useState({ name: "", description: "", library: "General Library", client: "Toby" });
  const [folderUploadForm, setFolderUploadForm] = useState({ name: "", fileName: "", version: "v1", notes: "", requireAck: true, recipients: "All Staff", folderName: "", library: "General Library", client: "" });
  const [rejectForm, setRejectForm] = useState({ reason: "", item: null });
  const [noticeForm, setNoticeForm] = useState({ subject: "", message: "", recipients: "All Staff", document: "Medication Policy" });
  const [training, setTraining] = useState({ question: "What should I do if Toby has a seizure lasting more than 5 minutes?", mode: "Client", client: "Toby", result: null });
  const [lifecycleResult, setLifecycleResult] = useState("");
  const [managerQuery, setManagerQuery] = useState("");
  const [staffQuery, setStaffQuery] = useState("");
  const [clientQuery, setClientQuery] = useState("");
  const [auditQuery, setAuditQuery] = useState("");
  const [managerFolderOpen, setManagerFolderOpen] = useState(false);
  const [managerActiveFolder, setManagerActiveFolder] = useState("All Documents");
  const [managerLibraryClient, setManagerLibraryClient] = useState(null);
  const [customGeneralFolders, setCustomGeneralFolders] = usePersistentState("manager-custom-general-folders", []);
  const [customClientFolders, setCustomClientFolders] = usePersistentState("manager-custom-client-folders", []);
  const [folderOverrides, setFolderOverrides] = usePersistentState("manager-folder-overrides", {});
  const [managedClients, setManagedClients] = usePersistentState("manager-clients", clientLibraryClients.slice(0, 5).map((client, index) => ({
    ...client,
    group: managedGroups[0],
    documents: 37 - index * 5,
    carers: 3 + (index % 3),
    lastUpdated: `Today, 0${index + 8}:42`,
  })));
  const [ackRows, setAckRows] = usePersistentState("manager-ack-rows", [
    { document: "Medication Policy v3", required: 12, acknowledged: 8 },
    { document: "Toby Seizure Plan updated", required: 6, acknowledged: 2 },
  ]);
  const [auditRows, setAuditRows] = usePersistentState("manager-audit-rows", [
    { date: "16 May 2024, 10:32", user: currentUser.name, action: "Approved Document", target: "Medication Policy v3", details: "Pushed to Bossy knowledge base" },
    { date: "15 May 2024, 09:00", user: "Sarah Mitchell", action: "Sent Notification", target: "Fire Drill Reminder", details: "All staff notified" },
  ]);

  const companyUsers = users.filter((user) => user.groups.some((groupName) => managedGroups.includes(groupName)));
  const staffRows = companyUsers
    .filter((user) => user.role !== "Manager" || user.email === currentUser.email)
    .filter((user) => !staffQuery || `${user.name} ${user.email} ${user.role}`.toLowerCase().includes(staffQuery.toLowerCase()));
  const activeCompanyUsers = companyUsers.filter((user) => user.status === "Active");
  const activeStaff = staffRows.filter((user) => user.status === "Active").length;
  const visibleManagedClients = managedClients.filter((client) => !clientQuery || `${client.name} ${client.description} ${client.risks.join(" ")}`.toLowerCase().includes(clientQuery.toLowerCase()));
  const activeClients = managedClients.length;
  const pendingAck = ackRows.reduce((total, row) => total + row.required - row.acknowledged, 0);
  const managerDocs = documents.filter((doc) => !doc.group || managedGroups.includes(doc.group));
  const activeDocs = managerDocs.filter((doc) => doc.status === "Active");
  const pendingDocumentRows = managerDocs.filter((doc) => doc.status === "Pending Approval" || doc.status === "Pending");
  const pendingDocs = [...pendingUploads, ...pendingDocumentRows];
  const archivedDocs = managerDocs.filter((doc) => doc.status === "Archived");
  const deletedDocs = managerDocs.filter((doc) => doc.status === "Deleted");
  const rejectedDocs = managerDocs.filter((doc) => doc.status === "Rejected");
  const managerGeneralFolders = [...generalLibraryFolderTemplates, ...customGeneralFolders];
  const managerClientFolders = [...clientLibraryFolderTemplates, ...customClientFolders];
  const visibleAuditRows = auditRows.filter((row) => !auditQuery || `${row.date} ${row.user} ${row.action} ${row.target} ${row.details}`.toLowerCase().includes(auditQuery.toLowerCase()));

  function log(action, target, details) {
    setAuditRows((rows) => [{ date: "Today, 10:42", user: currentUser.name, action, target, details }, ...rows]);
  }

  function openModal(name) {
    setModal(name);
  }

  function closeModal() {
    setModal("");
    setEditingStaff(null);
    setEditingClient(null);
    setSelectedAck(null);
    setSelectedNotification(null);
    setSelectedAudit(null);
    setSelectedStaff(null);
    setRejectForm({ reason: "", item: null });
  }

  function openCreateFolderModal() {
    setFolderForm({
      name: "",
      description: "",
      library: kbTab === "client" ? "Client Library" : "General Library",
      client: managerLibraryClient?.name || managedClients[0]?.name || "Toby",
    });
    openModal("folder");
  }

  function openFolderUploadModal(folderName, clientName = "") {
    setFolderUploadForm({
      name: "",
      fileName: "",
      version: "v1",
      notes: "",
      requireAck: true,
      recipients: clientName ? "Assigned client staff" : "All Staff",
      folderName,
      library: clientName ? "Client Library" : "General Library",
      client: clientName,
    });
    openModal("folder-upload");
  }

  function addStaff() {
    if (!staffForm.email.trim() || !staffForm.first.trim()) return;
    const name = `${staffForm.first.trim()} ${staffForm.last.trim()}`.trim();
    const email = staffForm.email.trim().toLowerCase();
    const status = editingStaff?.status || "Invited";
    setUsers((existing) => [...existing.filter((user) => user.email !== email), { id: editingStaff?.id || Date.now(), email, name, role: staffForm.role, groups: [staffForm.group], status }]);
    setManagerMessage(editingStaff ? `${name} updated.` : `Invite sent to ${name}.`);
    log(editingStaff ? "Staff updated" : "Invite sent", name, `${staffForm.role} ${editingStaff ? "updated" : "invited"} in ${staffForm.group}`);
    setStaffForm({ first: "", last: "", email: "", role: "Carer", group: managedGroups[0], sendInvite: true });
    closeModal();
  }

  function editStaff(user) {
    setEditingStaff(user);
    const [first, ...last] = user.name.split(" ");
    setStaffForm({ first, last: last.join(" "), email: user.email, role: user.role, group: user.groups[0] || managedGroups[0], sendInvite: false });
    openModal("staff");
  }

  function deactivateStaff(user) {
    setUsers((existing) => existing.map((item) => item.email === user.email ? { ...item, status: item.status === "Inactive" ? "Active" : "Inactive" } : item));
    log(user.status === "Inactive" ? "Staff reactivated" : "Staff deactivated", user.name, `${user.email} status changed`);
  }

  function resendStaffInvite(user) {
    setManagerMessage(`Invite email resent to ${user.email}.`);
    log("Invite sent", user.name, `Invite resent to ${user.email}`);
  }

  function addClient() {
    if (!clientForm.name.trim()) return;
    const risks = clientForm.risks.split(",").map((risk) => risk.trim()).filter(Boolean);
    const nextClient = { name: clientForm.name.trim(), description: clientForm.description || "New client record", risks: risks.length ? risks : ["Care review"], group: clientForm.group, documents: editingClient?.documents || 0, carers: editingClient?.carers || 0, lastUpdated: "Today" };
    setManagedClients((current) => editingClient
      ? current.map((client) => client.name === editingClient.name ? nextClient : client)
      : [nextClient, ...current]);
    setManagerMessage(editingClient ? `${nextClient.name} updated.` : `${nextClient.name} added to ${clientForm.group}.`);
    log(editingClient ? "Client updated" : "Client added", nextClient.name, editingClient ? "Client details changed" : "New client record created");
    setClientForm({ name: "", description: "", risks: "", group: managedGroups[0] });
    closeModal();
  }

  function editClient(client) {
    setEditingClient(client);
    setClientForm({ name: client.name, description: client.description, risks: client.risks.join(", "), group: client.group || managedGroups[0] });
    openModal("client");
  }

  function openClientLibrary(client) {
    setSelectedClient(client);
    setPage("client-library");
  }

  function assignClientStaff(client) {
    setManagerView("staff");
    setManagerMessage(`Select carers or coordinators to assign to ${client.name}.`);
    log("Client staffing opened", client.name, "Manager opened staff assignment workflow");
  }

  function openStaffProfile(user) {
    setSelectedStaff(user);
    openModal("staff-profile");
    log("Staff profile viewed", user.name, "Manager opened staff profile");
  }

  function showAckStaff(row) {
    setSelectedAck(row);
    openModal("ack-staff");
  }

  function sendAckReminder(row) {
    if (!row) return;
    setNotifications((items) => [{ subject: `${row.document} acknowledgement reminder`, recipients: "Outstanding staff", sentBy: currentUser.name, date: "Today, 10:55", status: "Delivered", documentTitle: row.document, reminder: "Acknowledgement reminder sent" }, ...items]);
    setManagerMessage(`Reminder sent for ${row.document}.`);
    log("Notification sent", row.document, "Acknowledgement reminder sent to outstanding staff");
  }

  function createAutoAcknowledgement(doc, details = "Automatic acknowledgement request created") {
    const recipientLabel = doc.recipients || "Every active company user";
    const required = Math.max(
      recipientLabel === "Carers" ? activeCompanyUsers.filter((user) => user.role === "Carer").length
        : recipientLabel === "Coordinators" ? activeCompanyUsers.filter((user) => user.role === "Coordinator").length
          : recipientLabel === "Managers" ? activeCompanyUsers.filter((user) => user.role === "Manager").length
            : activeCompanyUsers.length,
      1,
    );
    setAckRows((rows) => [{ document: doc.title, required, acknowledged: 0 }, ...rows.filter((row) => row.document !== doc.title)]);
    setNotifications((items) => [{
      subject: `${doc.title} acknowledgement required`,
      recipients: recipientLabel,
      sentBy: currentUser.name,
      date: "Today, 10:45",
      status: "Delivered",
      documentTitle: doc.title,
      reminder: "Acknowledgement requested automatically",
    }, ...items]);
    log("Acknowledgement requested", doc.title, `${details}; sent to ${recipientLabel}`);
  }

  function uploadDocument() {
    const title = uploadForm.title.trim() || uploadForm.fileName;
    if (!title) return;
    const upload = { title, by: currentUser.name, category: uploadForm.category, type: uploadForm.type, assign: uploadForm.library, client: uploadForm.library === "Client Library" ? uploadForm.client : "", changes: uploadForm.changes || "New uploaded document pending manager review.", status: "Pending Manager Approval", date: "Today" };
    setPendingUploads((current) => [upload, ...current]);
    setManagerMessage(`${upload.title} added to Upload Queue. Approval will automatically request acknowledgement from every active company user.`);
    log("Document uploaded", upload.title, "Status set to pending approval");
    closeModal();
  }

  function approveUpload(item) {
    setPendingUploads((current) => current.filter((upload) => upload.title !== item.title));
    const library = item.client ? "Client Library" : item.assign || "General Library";
    const activeDoc = {
      id: `active-${clientSlug(item.title)}-${Date.now()}`,
      title: item.title,
      category: item.category || item.type,
      type: item.type,
      library,
      scope: item.client ? "client" : "general",
      client: item.client,
      status: "Active",
      version: item.version || item.title.match(/\bv\d+\b/i)?.[0] || "v1",
      updated: "Today",
      page: 1,
      text: item.changes || "Approved care document is now available to Bossy.",
      priority: item.client ? "Client source" : "",
      requireAck: item.requireAck !== false,
      recipients: item.recipients || "All Staff",
      group: managedGroups[0],
    };
    setDocuments((docs) => [
      activeDoc,
      ...docs.map((doc) => item.replacesId && doc.id === item.replacesId ? { ...doc, status: "Archived", archived: `Replaced by ${item.title}` } : doc),
    ]);
    setActiveKnowledge((current) => [{ ...item, status: "Active", activatedBy: currentUser.name }, ...current]);
    if (item.requireAck !== false) createAutoAcknowledgement(activeDoc, item.replacesId ? "Updated document approved" : "New document approved");
    setManagerMessage(`${item.title} is active. In-app and mock email notifications were created.`);
    log("Document approved", item.title, "Activated, notification sent, acknowledgement required");
    log("Document pushed to AI Knowledge Base", item.title, "Bossy can now use this approved document");
    setManagerPreview(null);
  }

  function openRejectUpload(item) {
    setRejectForm({ reason: "", item });
    openModal("reject");
  }

  function rejectUpload(item, reason = rejectForm.reason) {
    const rejectedItem = item || rejectForm.item;
    const rejectReason = reason.trim();
    if (!rejectedItem || !rejectReason) {
      setManagerMessage("Add a rejection reason before rejecting the document.");
      return;
    }
    setPendingUploads((current) => current.filter((upload) => upload.title !== rejectedItem.title));
    setDocuments((docs) => [{ id: `rejected-${clientSlug(rejectedItem.title)}-${Date.now()}`, title: rejectedItem.title, category: rejectedItem.category || rejectedItem.type, type: rejectedItem.type, library: rejectedItem.assign, client: rejectedItem.client, scope: rejectedItem.client ? "client" : "general", status: "Rejected", updated: "Today", page: 1, text: rejectedItem.changes || "Rejected document.", rejectionReason: rejectReason, group: managedGroups[0] }, ...docs]);
    setManagerMessage(`${rejectedItem.title} rejected: ${rejectReason}`);
    log("Document rejected", rejectedItem.title, rejectReason);
    closeModal();
  }

  function previewApproval(item) {
    setManagerPreview({ ...item, id: `manager-preview-${clientSlug(item.title)}`, category: item.type, page: 1, text: item.changes || "Manager review document content before pushing it to Bossy's AI knowledge base.", priority: item.client ? "Client source" : "" });
  }

  function updateDocument(doc) {
    const pending = { title: `${doc.title.replace(/\bv\d+\b/i, "").trim()} v2`, by: currentUser.name, category: doc.category, type: doc.type || doc.category, assign: doc.library, client: doc.client || "", changes: "Updated version uploaded. Requires manager approval before Bossy can use it.", status: "Pending Manager Approval", date: "Today", replacesId: doc.id };
    setPendingUploads((current) => [pending, ...current]);
    setKbTab("queue");
    setManagerMessage(`${pending.title} created as a pending version. Approval will automatically request acknowledgement from every active company user.`);
    log("Document uploaded", pending.title, `${doc.title} remains active until the new version is approved`);
  }

  function archiveDocument(doc) {
    setDocuments((docs) => docs.map((item) => item.id === doc.id ? { ...item, status: "Archived", archived: "Manually archived by manager" } : item));
    setAckRows((rows) => rows.filter((row) => row.document !== doc.title));
    setManagerMessage(`${doc.title} archived. Bossy will no longer use it.`);
    log("Document archived", doc.title, "Removed from active Bossy knowledge");
  }

  function deleteDocument(doc) {
    setDocuments((docs) => docs.map((item) => item.id === doc.id ? { ...item, status: "Deleted", deleted: "Removed by manager" } : item));
    setAckRows((rows) => rows.filter((row) => row.document !== doc.title));
    setManagerMessage(`${doc.title} deleted. Staff libraries and Bossy sources were updated.`);
    log("Document deleted", doc.title, "Removed from staff libraries and Bossy active knowledge");
  }

  function restoreDocument(doc) {
    setDocuments((docs) => docs.map((item) => item.id === doc.id ? { ...item, status: "Active", restored: "Restored by manager", updated: "Today" } : item));
    setManagerMessage(`${doc.title} restored to Active Knowledge.`);
    log("Document restored", doc.title, "Restored to active library and Bossy can use it again");
  }

  function sendNotification() {
    if (!noticeForm.subject.trim()) return;
    setNotifications((items) => [{ subject: noticeForm.subject, recipients: noticeForm.recipients, sentBy: currentUser.name, date: "Today, 10:50", status: "Delivered", documentTitle: noticeForm.document, reminder: "Mock email preview sent" }, ...items]);
    setManagerMessage("Notification sent.");
    log("Notification sent", noticeForm.subject, `${noticeForm.recipients} notified`);
    setNoticeForm({ subject: "", message: "", recipients: "All Staff", document: "Medication Policy" });
    closeModal();
  }

  function viewNotification(item) {
    setSelectedNotification(item);
    setNotifications((items) => items.map((notice) => notice.subject === item.subject && notice.date === item.date ? { ...notice, read: true, status: notice.status === "Delivered" ? "Read" : notice.status } : notice));
    openModal("notification-view");
    log("Notification viewed", item.subject, "Manager opened notification detail");
  }

  function viewAudit(row) {
    setSelectedAudit(row);
    openModal("audit-detail");
  }

  function runBossyTest() {
    setTraining({ ...training, result: bossyAnswerFor(training.mode === "Client" ? { type: "client", client: clients.find((client) => client.name === training.client) || clients[0] } : { type: "general", client: null }, training.question, documents) });
  }

  function deleteMedicationPolicyExample() {
    const target = activeGeneralDocuments(documents).find((doc) => doc.title.toLowerCase().includes("medication policy"));
    if (!target) {
      setLifecycleResult("No active Medication Policy was found to delete.");
      return;
    }
    const nextDocs = documents.map((doc) => doc.id === target.id ? { ...doc, status: "Deleted", deleted: "Lifecycle test delete" } : doc);
    setDocuments(nextDocs);
    setAckRows((rows) => rows.filter((row) => row.document !== target.title));
    const result = bossyAnswerFor({ type: "general", client: null }, "What should I do if medication is refused?", nextDocs);
    setLifecycleResult(`Deleted ${target.title}. Bossy now says: ${result.text}`);
    log("Document deleted", target.title, "Lifecycle test removed Medication Policy from Bossy active sources");
  }

  function approveMedicationPolicyV3Example() {
    const nextDoc = {
      id: `medication-policy-v3-${Date.now()}`,
      title: "Medication Policy v3",
      category: "Medication",
      type: "Policy",
      library: "General Library",
      scope: "general",
      status: "Active",
      version: "v3",
      updated: "Today",
      page: 8,
      text: "If medication is refused, record the refusal, check capacity, contact the office, and follow the updated escalation pathway.",
      group: managedGroups[0],
    };
    const nextDocs = [nextDoc, ...documents.map((doc) => doc.title.toLowerCase().includes("medication policy") && doc.status === "Active" ? { ...doc, status: "Archived", archived: "Replaced by Medication Policy v3" } : doc)];
    setDocuments(nextDocs);
    createAutoAcknowledgement(nextDoc, "Medication Policy v3 approved");
    const result = bossyAnswerFor({ type: "general", client: null }, "What should I do if medication is refused?", nextDocs);
    setLifecycleResult(`Approved Medication Policy v3. Bossy now cites: ${result.docs.map((doc) => doc.title).join(", ") || "no documents"}.`);
    log("Document pushed to AI Knowledge Base", nextDoc.title, "Lifecycle test made Medication Policy v3 active");
  }

  function testMedicationPolicyExample() {
    const result = bossyAnswerFor({ type: "general", client: null }, "What should I do if medication is refused?", documents);
    setLifecycleResult(result.text);
  }

  function addManagerFolder() {
    const name = folderForm.name.trim();
    if (!name) return;
    const isClient = folderForm.library === "Client Library";
    const existingCount = (isClient ? customClientFolders : customGeneralFolders).filter((folder) => folder.name.toLowerCase().includes(name.toLowerCase())).length;
    const folder = {
      name,
      description: folderForm.description.trim(),
      icon: iconForFolderName(name, existingCount),
      status: "Empty",
      files: [],
      client: isClient ? folderForm.client : "",
      createdAt: "Today",
    };
    if (isClient) setCustomClientFolders((folders) => [folder, ...folders]);
    else setCustomGeneralFolders((folders) => [folder, ...folders]);
    setManagerMessage(`${name} created.`);
    setKbTab(isClient ? "client" : "general");
    if (isClient) setManagerLibraryClient(managedClients.find((client) => client.name === folderForm.client) || managerLibraryClient);
    setManagerFolderOpen(false);
    log("Folder created by manager", name, `${folderForm.library}${isClient ? ` - ${folderForm.client}` : ""}`);
    closeModal();
  }

  function renameManagerFolder() {
    const isClient = kbTab === "client";
    const renameList = (folders) => folders.map((folder) => folder.name === managerActiveFolder ? { ...folder, name: `${folder.name} Updated` } : folder);
    if (isClient) setCustomClientFolders(renameList);
    else setCustomGeneralFolders(renameList);
    const nextName = `${managerActiveFolder} Updated`;
    setManagerActiveFolder(nextName);
    setManagerMessage(`${managerActiveFolder} renamed.`);
    log("Folder renamed", managerActiveFolder, `Renamed to ${nextName}`);
  }

  function documentBelongsToManagerFolder(doc) {
    if (kbTab === "client") {
      return doc.library === "Client Library" && doc.client === managerLibraryClient?.name && (doc.category === managerActiveFolder || doc.type === managerActiveFolder);
    }
    return doc.library !== "Client Library" && generalFolderMatches(managerActiveFolder, doc);
  }

  function affectedFolderDocuments() {
    return managerDocs.filter((doc) => documentBelongsToManagerFolder(doc) && !["Deleted", "Rejected"].includes(doc.status));
  }

  function archiveManagerFolder() {
    const key = `${kbTab}:${managerActiveFolder}`;
    const affected = affectedFolderDocuments();
    if (affected.length && !window.confirm(`Archive ${managerActiveFolder}? ${affected.length} document${affected.length === 1 ? "" : "s"} will leave staff libraries and Bossy active knowledge.`)) return;
    setFolderOverrides((current) => ({ ...current, [key]: "Archived" }));
    setDocuments((docs) => docs.map((doc) => documentBelongsToManagerFolder(doc) && doc.status === "Active" ? { ...doc, status: "Archived", archived: `Archived with ${managerActiveFolder}` } : doc));
    setAckRows((rows) => rows.filter((row) => !affected.some((doc) => doc.title === row.document)));
    setManagerMessage(`${managerActiveFolder} archived.`);
    log("Folder archived", managerActiveFolder, `${affected.length} documents removed from staff libraries and Bossy active knowledge`);
  }

  function deleteManagerFolder() {
    const key = `${kbTab}:${managerActiveFolder}`;
    const affected = affectedFolderDocuments();
    if (affected.length && !window.confirm(`Delete ${managerActiveFolder}? ${affected.length} document${affected.length === 1 ? "" : "s"} will be removed from staff libraries and Bossy active knowledge.`)) return;
    setFolderOverrides((current) => ({ ...current, [key]: "Deleted" }));
    setDocuments((docs) => docs.map((doc) => documentBelongsToManagerFolder(doc) && doc.status !== "Rejected" ? { ...doc, status: "Deleted", deleted: `Deleted with ${managerActiveFolder}` } : doc));
    setAckRows((rows) => rows.filter((row) => !affected.some((doc) => doc.title === row.document)));
    setManagerFolderOpen(false);
    setManagerMessage(`${managerActiveFolder} deleted.`);
    log("Folder deleted", managerActiveFolder, `${affected.length} documents removed from staff libraries and Bossy active knowledge`);
  }

  function restoreManagerFolder() {
    const key = `${kbTab}:${managerActiveFolder}`;
    setFolderOverrides((current) => ({ ...current, [key]: "Active" }));
    setDocuments((docs) => docs.map((doc) => documentBelongsToManagerFolder(doc) && ["Archived", "Deleted"].includes(doc.status) ? { ...doc, status: "Active", restored: `Restored with ${managerActiveFolder}` } : doc));
    setManagerMessage(`${managerActiveFolder} restored.`);
    log("Folder restored", managerActiveFolder, "Folder and permitted documents restored to Active");
  }

  function uploadToManagerFolder() {
    const title = folderUploadForm.name.trim() || folderUploadForm.fileName;
    if (!title) return;
    const upload = {
      title,
      by: currentUser.name,
      category: folderUploadForm.folderName,
      type: folderUploadForm.folderName.includes("Policy") ? "Policy" : "Guidance",
      assign: folderUploadForm.library,
      client: folderUploadForm.client,
      version: folderUploadForm.version || "v1",
      changes: folderUploadForm.notes || "Uploaded from Manager Knowledge Base folder view. Pending approval before Bossy can use it.",
      requireAck: folderUploadForm.requireAck,
      recipients: folderUploadForm.recipients,
      new: true,
      status: "Pending Manager Approval",
      date: "Today",
    };
    setPendingUploads((current) => [upload, ...current]);
    setManagerMessage(`Document added to ${folderUploadForm.folderName}.`);
    log("Document uploaded", title, `Added to ${folderUploadForm.folderName}; pending approval`);
    closeModal();
  }

  function requestDocumentAcknowledgement(doc) {
    createAutoAcknowledgement(doc, "Manual acknowledgement request refreshed");
    setManagerMessage(`Acknowledgement request sent for ${doc.title}.`);
  }

  function chooseManagerNav(id) {
    if (id === "bossy") {
      setPage("home");
    } else {
      setManagerView(id);
    }
    closeMenu();
  }

  const pageTitle = {
    overview: "Overview Dashboard",
    knowledge: "Knowledge Base",
    approvals: "Approvals",
    acknowledgements: "Acknowledgements",
    staff: "Staff",
    clients: "Clients",
    training: "Bossy Training & Validation",
    notifications: "Notifications",
    audit: "Audit Logs",
    settings: "Settings",
  }[managerView];

  return (
    <div className="manager-shell">
      <aside className={`manager-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="manager-logo"><img src="/care-companion-logo.png" alt="Care Companion" /><strong>Care Companion</strong></div>
        {managerNavItems.map(([id, label, icon]) => <button key={id} className={managerView === id ? "active" : ""} onClick={() => chooseManagerNav(id)}><Icon name={icon} />{label}{id === "approvals" && pendingUploads.length > 0 && <em>{pendingUploads.length}</em>}</button>)}
        <div className="manager-person"><strong>{currentUser.name}</strong><span>Care Manager</span></div>
      </aside>
      {menuOpen && <button className="scrim manager-scrim" onClick={closeMenu} aria-label="Close menu" />}
      <main className="manager-main">
        <header className="manager-page-head">
          <button className="icon-button manager-menu-button" onClick={openMenu} aria-label="Open menu"><Icon name="menu" /></button>
          <div><h1>{pageTitle}</h1><p>{managerView === "overview" ? `Welcome back, ${currentUser.name.split(" ")[0]}.` : `Managing ${managedGroups.join(", ")}`}</p></div>
          <button className="primary" onClick={() => openModal(managerView === "clients" ? "client" : managerView === "staff" ? "staff" : managerView === "notifications" ? "notification" : "upload")}>+ Quick Action</button>
        </header>
        {managerMessage && <p className="active-status manager-message">{managerMessage}</p>}

        {managerView === "overview" && (
          <>
            <section className="manager-stat-grid">
              <button onClick={() => setManagerView("approvals")}><strong>{pendingUploads.length}</strong><span>Pending Approvals</span><small>Documents</small></button>
              <button onClick={() => setManagerView("acknowledgements")}><strong>{pendingAck}</strong><span>Pending Acknowledgements</span><small>From staff</small></button>
              <button onClick={() => setManagerView("staff")}><strong>{activeStaff}</strong><span>Active Staff</span><small>Across {managedGroups[0]}</small></button>
              <button onClick={() => setManagerView("clients")}><strong>{activeClients}</strong><span>Active Clients</span><small>Receiving care</small></button>
            </section>
            <section className="manager-dashboard-grid">
              <div className="manager-card"><h2>Recent Activity</h2>{auditRows.slice(0, 4).map((row) => <p key={`${row.date}-${row.action}`}><strong>{row.action}</strong><span>{row.target} · {row.date}</span></p>)}</div>
              <div className="manager-card"><h2>Knowledge Base Status</h2><div className="knowledge-ring"><strong>{managerDocs.length}</strong><span>Total Documents</span></div><p><span className="dot green" />{activeDocs.length} Active</p><p><span className="dot amber" />{pendingDocs.length} Pending</p><button className="link" onClick={() => setManagerView("knowledge")}>Go to Knowledge Base</button></div>
              <div className="manager-card quick-actions"><h2>Quick Actions</h2><button onClick={() => openModal("upload")}>Upload Document</button><button onClick={() => openModal("staff")}>Add Carer</button><button onClick={() => openModal("client")}>Add Client</button><button onClick={() => openModal("notification")}>Send Notification</button></div>
            </section>
          </>
        )}

        {managerView === "knowledge" && (
          <section className="manager-card manager-library-card">
            <ManagerTabs tabs={[["general", "General Library"], ["client", "Client Library"], ["queue", "Upload Queue"], ["active", "Active Knowledge"], ["archived", "Archived Versions"], ["deleted", "Deleted / Removed"], ["rejected", "Rejected"]]} value={kbTab} setValue={(tab) => { setKbTab(tab); setManagerFolderOpen(false); setManagerActiveFolder(tab === "client" ? clientLibraryFolderTemplates[0].name : "All Documents"); }} />
            {(kbTab === "general" || kbTab === "client") ? (
              <ManagerKnowledgeLibrary
                mode={kbTab}
                query={managerQuery}
                setQuery={setManagerQuery}
                folders={kbTab === "client" ? managerClientFolders : managerGeneralFolders}
                folderOverrides={folderOverrides}
                folderOpen={managerFolderOpen}
                setFolderOpen={setManagerFolderOpen}
                activeFolder={managerActiveFolder}
                setActiveFolder={setManagerActiveFolder}
                documents={managerDocs}
                pendingUploads={pendingUploads}
                managedClients={managedClients}
                selectedClient={managerLibraryClient}
                setSelectedClient={setManagerLibraryClient}
                ackRows={ackRows}
                addFolder={openCreateFolderModal}
                uploadToFolder={openFolderUploadModal}
                renameFolder={renameManagerFolder}
                archiveFolder={archiveManagerFolder}
                deleteFolder={deleteManagerFolder}
                restoreFolder={restoreManagerFolder}
                previewDocument={(doc) => setManagerPreview({ ...doc, page: 1, text: doc.text || doc.changes || "Document preview." })}
                approveUpload={approveUpload}
                rejectUpload={openRejectUpload}
                updateDocument={updateDocument}
                archiveDocument={archiveDocument}
                deleteDocument={deleteDocument}
                restoreDocument={restoreDocument}
                requestAck={requestDocumentAcknowledgement}
              />
            ) : (
              <ManagerTable columns={["Document name", "Category", "Type", "Library", "Status", "Last updated", "Actions"]}>
                {(kbTab === "queue" ? [...pendingUploads, ...pendingDocumentRows] : kbTab === "archived" ? archivedDocs : kbTab === "deleted" ? deletedDocs : kbTab === "rejected" ? rejectedDocs : activeDocs).map((doc) => (
                  <tr key={`${doc.id || doc.title}-${doc.updated || doc.date || doc.archived || doc.deleted}`}>
                    <td>{doc.title}</td>
                    <td>{doc.category || doc.type}</td>
                    <td>{doc.type || "Guidance"}</td>
                    <td>{doc.library || doc.assign}</td>
                    <td><span className={`manager-status ${doc.status === "Active" ? "green" : doc.status === "Archived" ? "grey" : doc.status === "Deleted" || doc.status === "Rejected" ? "red" : "amber"}`}>{doc.status || "Archived"}</span></td>
                    <td>{doc.updated || doc.date || doc.archived || doc.deleted || "Today"}</td>
                    <td><button onClick={() => setManagerPreview({ ...doc, page: 1, text: doc.text || doc.changes || "Document preview." })}>Preview</button>{kbTab === "queue" && doc.status === "Pending Manager Approval" && <button onClick={() => approveUpload(doc)}>Approve</button>}{kbTab === "queue" && doc.status === "Pending Manager Approval" && <button onClick={() => openRejectUpload(doc)}>Reject</button>}{["Archived", "Deleted"].includes(doc.status) && <button onClick={() => restoreDocument(doc)}>Restore</button>}{doc.status !== "Deleted" && doc.status !== "Rejected" && <button onClick={() => updateDocument(doc)}>Update</button>}{doc.status === "Active" && <button onClick={() => archiveDocument(doc)}>Archive</button>}{doc.status !== "Deleted" && <button onClick={() => deleteDocument(doc)}>Delete</button>}</td>
                  </tr>
                ))}
              </ManagerTable>
            )}
            <div className="manager-card subtle lifecycle-tests">
              <h3>Visible lifecycle test</h3>
              <p>Use these to check Bossy only answers from Active documents.</p>
              <div className="lifecycle-actions">
                <button onClick={deleteMedicationPolicyExample}>Delete Medication Policy</button>
                <button onClick={testMedicationPolicyExample}>Ask Bossy medication refusal</button>
                <button className="primary" onClick={approveMedicationPolicyV3Example}>Approve Medication Policy v3</button>
              </div>
              {lifecycleResult && <p className="active-status">{lifecycleResult}</p>}
            </div>
          </section>
        )}

        {managerView === "approvals" && (
          <section className="manager-card">
            <ManagerTable columns={["Document", "Uploaded by", "Library", "Client", "Detected changes", "Date uploaded", "Status", "Actions"]}>
              {pendingUploads.map((item) => <tr key={item.title}><td>{item.title}</td><td>{item.by}</td><td>{item.assign}</td><td>{item.client || "General"}</td><td>{item.changes}</td><td>{item.date || "Today"}</td><td><span className="manager-status amber">Pending</span></td><td><button onClick={() => previewApproval(item)}>Review</button><button onClick={() => approveUpload(item)}>Approve</button><button onClick={() => openRejectUpload(item)}>Reject</button></td></tr>)}
            </ManagerTable>
          </section>
        )}

        {managerView === "staff" && (
          <section className="manager-card">
            <div className="manager-card-head"><h2>Staff (Carers & Coordinators)</h2><button className="primary" onClick={() => openModal("staff")}>+ Add Staff</button></div>
            <div className="search manager-inline-search"><Icon name="search" /><input value={staffQuery} onChange={(e) => setStaffQuery(e.target.value)} placeholder="Search any person in this company" /></div>
            <ManagerTable columns={["Name", "Email", "Role", "Group", "Status", "Last active", "Actions"]}>
              {staffRows.map((user, index) => <tr key={user.email}><td>{user.name}</td><td>{user.email}</td><td>{user.role}</td><td>{user.groups.join(", ")}</td><td><span className={`manager-status ${user.status === "Inactive" ? "grey" : "green"}`}>{user.status}</span></td><td>{index ? "Yesterday, 19:30" : "Today, 09:15"}</td><td><button onClick={() => openStaffProfile(user)}>View</button><button onClick={() => editStaff(user)}>Edit</button><button onClick={() => deactivateStaff(user)}>{user.status === "Inactive" ? "Reactivate" : "Deactivate"}</button><button onClick={() => resendStaffInvite(user)}>Resend Invite</button></td></tr>)}
            </ManagerTable>
          </section>
        )}

        {managerView === "acknowledgements" && (
          <section className="manager-card">
            <div className="manager-card-head"><h2>Acknowledgement Tracking</h2><button className="primary" onClick={() => sendAckReminder(ackRows[0])}>Send Reminder</button></div>
            <ManagerTable columns={["Document", "Required staff", "Acknowledged", "Outstanding", "Progress", "Actions"]}>
              {ackRows.map((row) => {
                const outstanding = Math.max(row.required - row.acknowledged, 0);
                const progress = Math.round((row.acknowledged / row.required) * 100);
                return <tr key={row.document}><td>{row.document}</td><td>{row.required}</td><td>{row.acknowledged}</td><td>{outstanding}</td><td><div className="manager-progress"><span style={{ width: `${progress}%` }} />{progress}%</div></td><td><button onClick={() => showAckStaff(row)}>View Staff</button><button onClick={() => sendAckReminder(row)}>Send Reminder</button></td></tr>;
              })}
            </ManagerTable>
          </section>
        )}

        {managerView === "clients" && (
          <section className="manager-card">
            <div className="manager-card-head"><h2>Clients</h2><button className="primary" onClick={() => openModal("client")}>+ Add Client</button></div>
            <div className="search manager-inline-search"><Icon name="search" /><input value={clientQuery} onChange={(e) => setClientQuery(e.target.value)} placeholder="Search clients in this company" /></div>
            <div className="manager-client-grid">{visibleManagedClients.map((client) => <article key={client.name}><strong>{client.name}</strong><span>Group: {client.group}</span><span>Risk: {client.risks.join(", ")}</span><span>{client.documents} documents · {client.carers} carers</span><small>Last updated: {client.lastUpdated}</small><div><button onClick={() => openClientLibrary(client)}>View Client</button><button onClick={() => openClientLibrary(client)}>Manage Documents</button><button onClick={() => editClient(client)}>Edit</button><button onClick={() => assignClientStaff(client)}>Assign Staff</button></div></article>)}</div>
          </section>
        )}

        {managerView === "training" && (
          <section className="manager-card">
            <div className="manager-card-head"><h2>Test Bossy</h2><button className="primary" onClick={runBossyTest}>Run Test</button></div>
            <div className="manager-form-grid"><label>Question<input value={training.question} onChange={(e) => setTraining({ ...training, question: e.target.value })} /></label><label>Mode<select value={training.mode} onChange={(e) => setTraining({ ...training, mode: e.target.value })}><option>General</option><option>Client</option></select></label><label>Client<select value={training.client} onChange={(e) => setTraining({ ...training, client: e.target.value })}>{clients.map((client) => <option key={client.name}>{client.name}</option>)}</select></label></div>
            {training.result && <div className="training-result"><h3>Bossy Response Preview</h3><p>{training.result.text}</p><SourceCards docs={training.result.docs} setActiveDoc={setManagerPreview} clientFirst={training.result.clientFirst} /><p><strong>Confidence:</strong> High</p><p><strong>Knowledge priority path:</strong> Client plan → Risk assessment → Medication guidance → General policy</p><div className="actions"><button className="primary">Correct</button><button className="ghost">Needs Improvement</button><button className="danger">Incorrect</button></div></div>}
            <div className="manager-card subtle"><h3>Knowledge Gaps</h3>{["PEG feed flushing procedure", "New hoist model guidance", "Diabetes protocol update"].map((gap) => <p key={gap}>{gap}</p>)}</div>
          </section>
        )}

        {managerView === "notifications" && (
          <section className="manager-card">
            <div className="manager-card-head"><h2>Notifications</h2><button className="primary" onClick={() => openModal("notification")}>+ New Notification</button></div>
            <ManagerTable columns={["Subject", "Recipients", "Sent by", "Date", "Status", "Actions"]}>{notifications.map((item) => <tr key={`${item.subject}-${item.date}`}><td>{item.subject}</td><td>{item.recipients}</td><td>{item.sentBy}</td><td>{item.date}</td><td><span className="manager-status green">{item.read ? "Read" : item.status}</span></td><td><button onClick={() => viewNotification(item)}>View</button></td></tr>)}</ManagerTable>
          </section>
        )}

        {managerView === "audit" && (
          <section className="manager-card"><div className="search manager-inline-search"><Icon name="search" /><input value={auditQuery} onChange={(e) => setAuditQuery(e.target.value)} placeholder="Search audit logs" /></div><ManagerTable columns={["Date/time", "User", "Action", "Affected", "Details", "Actions"]}>{visibleAuditRows.map((row) => <tr key={`${row.date}-${row.action}-${row.target}`}><td>{row.date}</td><td>{row.user}</td><td>{row.action}</td><td>{row.target}</td><td>{row.details}</td><td><button onClick={() => viewAudit(row)}>View</button></td></tr>)}</ManagerTable></section>
        )}

        {managerView === "settings" && <section className="manager-card"><h2>Settings</h2><p>Company settings and manager preferences will live here in the production app.</p></section>}
      </main>

      {modal && <ManagerModal title={{ staff: editingStaff ? "Edit Staff" : "Add Staff", "staff-profile": selectedStaff?.name || "Staff profile", client: editingClient ? "Edit Client" : "Add Client", upload: "Upload Document", folder: "Create new folder", "folder-upload": "Upload document", notification: "New Notification", "notification-view": selectedNotification?.subject || "Notification", reject: "Reject document", "audit-detail": "Audit detail", "ack-staff": selectedAck ? `${selectedAck.document} Staff` : "Acknowledgement Staff" }[modal]} close={closeModal}>
        {modal === "staff" && <><div className="manager-form-grid"><label>First name<input value={staffForm.first} onChange={(e) => setStaffForm({ ...staffForm, first: e.target.value })} /></label><label>Last name<input value={staffForm.last} onChange={(e) => setStaffForm({ ...staffForm, last: e.target.value })} /></label><label>Email<input value={staffForm.email} onChange={(e) => setStaffForm({ ...staffForm, email: e.target.value })} /></label><label>Role<select value={staffForm.role} onChange={(e) => setStaffForm({ ...staffForm, role: e.target.value })}><option>Carer</option><option>Coordinator</option><option>Manager</option></select></label><label>Group<select value={staffForm.group} onChange={(e) => setStaffForm({ ...staffForm, group: e.target.value })}>{managedGroups.map((groupName) => <option key={groupName}>{groupName}</option>)}</select></label><label className="checkbox-row"><input type="checkbox" checked={staffForm.sendInvite} onChange={(e) => setStaffForm({ ...staffForm, sendInvite: e.target.checked })} /> Send invite email</label></div><button className="primary wide" onClick={addStaff}>{editingStaff ? "Save Staff" : "Send Invite"}</button></>}
        {modal === "staff-profile" && selectedStaff && <div className="manager-detail-list"><p><strong>Email</strong><span>{selectedStaff.email}</span></p><p><strong>Role</strong><span>{selectedStaff.role}</span></p><p><strong>Company</strong><span>{selectedStaff.groups.join(", ")}</span></p><p><strong>Status</strong><span>{selectedStaff.status}</span></p><p><strong>Access</strong><span>{selectedStaff.role === "Manager" ? "Manager tools and all company records" : selectedStaff.role === "Coordinator" ? "Bossy, libraries, acknowledgements and upload queue" : "Bossy, libraries and acknowledgements"}</span></p></div>}
        {modal === "client" && <><div className="manager-form-grid"><label>Client full name<input value={clientForm.name} onChange={(e) => setClientForm({ ...clientForm, name: e.target.value })} /></label><label>Brief description<input value={clientForm.description} onChange={(e) => setClientForm({ ...clientForm, description: e.target.value })} /></label><label>Key risks<input value={clientForm.risks} onChange={(e) => setClientForm({ ...clientForm, risks: e.target.value })} /></label><label>Group<select value={clientForm.group} onChange={(e) => setClientForm({ ...clientForm, group: e.target.value })}>{managedGroups.map((groupName) => <option key={groupName}>{groupName}</option>)}</select></label></div><button className="primary wide" onClick={addClient}>{editingClient ? "Save Client" : "Create Client"}</button></>}
        {modal === "folder" && <><div className="manager-form-grid"><label>Folder name<input value={folderForm.name} onChange={(e) => setFolderForm({ ...folderForm, name: e.target.value })} placeholder="e.g. Medication updates" /></label><label>Folder description optional<input value={folderForm.description} onChange={(e) => setFolderForm({ ...folderForm, description: e.target.value })} placeholder="Short purpose of this folder" /></label><label>Library type<select value={folderForm.library} onChange={(e) => setFolderForm({ ...folderForm, library: e.target.value })}><option>General Library</option><option>Client Library</option></select></label>{folderForm.library === "Client Library" && <label>Select client<select value={folderForm.client} onChange={(e) => setFolderForm({ ...folderForm, client: e.target.value })}>{managedClients.map((client) => <option key={client.name}>{client.name}</option>)}</select></label>}</div><button className="primary wide" onClick={addManagerFolder}>Create Folder</button></>}
        {modal === "folder-upload" && <>
          <div className="upload-modal-stack">
            <section className="upload-primary-panel">
              <label>Document name<input value={folderUploadForm.name} onChange={(e) => setFolderUploadForm({ ...folderUploadForm, name: e.target.value })} placeholder="Name the document before submitting" /></label>
              <label>Upload file<input type="file" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg" onChange={(e) => setFolderUploadForm({ ...folderUploadForm, fileName: e.target.files?.[0]?.name || "", name: folderUploadForm.name || e.target.files?.[0]?.name || "" })} /></label>
            </section>
            <section className="upload-secondary-panel">
              <label>Version<input value={folderUploadForm.version} onChange={(e) => setFolderUploadForm({ ...folderUploadForm, version: e.target.value })} placeholder="v1" /></label>
              <label>Recipients<select value={folderUploadForm.recipients} onChange={(e) => setFolderUploadForm({ ...folderUploadForm, recipients: e.target.value })}><option>All Staff</option><option>Carers</option><option>Coordinators</option><option>Managers</option><option>Assigned client staff</option><option>Custom selection</option></select></label>
            </section>
            <label className="checkbox-row upload-checkbox"><input type="checkbox" checked={folderUploadForm.requireAck} onChange={(e) => setFolderUploadForm({ ...folderUploadForm, requireAck: e.target.checked })} /> Require acknowledgement</label>
            <label>Notes / detected changes<input value={folderUploadForm.notes} onChange={(e) => setFolderUploadForm({ ...folderUploadForm, notes: e.target.value })} placeholder="What changed or needs review" /></label>
          </div>
          <button className="primary wide" onClick={uploadToManagerFolder}>Submit for Approval</button>
        </>}
        {modal === "upload" && <>
          <div className="upload-modal-stack">
            <section className="upload-primary-panel">
              <label>Choose file<input type="file" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg" onChange={(e) => setUploadForm({ ...uploadForm, fileName: e.target.files?.[0]?.name || "", title: e.target.files?.[0]?.name || uploadForm.title })} /></label>
              <label>Document name<input value={uploadForm.title} onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })} placeholder={uploadForm.fileName || "Selected file name appears here"} /></label>
            </section>
            <section className="upload-secondary-panel">
              <label>Category<input value={uploadForm.category} onChange={(e) => setUploadForm({ ...uploadForm, category: e.target.value })} /></label>
              <label>Type<select value={uploadForm.type} onChange={(e) => setUploadForm({ ...uploadForm, type: e.target.value })}><option>Policy</option><option>Guidance</option><option>Care Plan</option><option>Procedure</option></select></label>
            </section>
            <section className="upload-secondary-panel">
              <label>Library<select value={uploadForm.library} onChange={(e) => setUploadForm({ ...uploadForm, library: e.target.value })}><option>General Library</option><option>Client Library</option></select></label>
              {uploadForm.library === "Client Library" && <label>Client<select value={uploadForm.client} onChange={(e) => setUploadForm({ ...uploadForm, client: e.target.value })}>{managedClients.map((client) => <option key={client.name}>{client.name}</option>)}</select></label>}
            </section>
            <label>Detected changes<input value={uploadForm.changes} onChange={(e) => setUploadForm({ ...uploadForm, changes: e.target.value })} /></label>
          </div>
          <button className="primary wide" onClick={uploadDocument}>Upload Document</button>
        </>}
        {modal === "notification" && <><div className="manager-form-grid"><label>Subject<input value={noticeForm.subject} onChange={(e) => setNoticeForm({ ...noticeForm, subject: e.target.value })} /></label><label>Recipients<select value={noticeForm.recipients} onChange={(e) => setNoticeForm({ ...noticeForm, recipients: e.target.value })}><option>All Staff</option><option>Carers</option><option>Coordinators</option><option>Managers</option><option>Assigned client staff</option><option>Custom selection</option></select></label><label>Link document optional<input value={noticeForm.document} onChange={(e) => setNoticeForm({ ...noticeForm, document: e.target.value })} /></label><label>Message<input value={noticeForm.message} onChange={(e) => setNoticeForm({ ...noticeForm, message: e.target.value })} /></label></div><button className="primary wide" onClick={sendNotification}>Send notification</button></>}
        {modal === "notification-view" && selectedNotification && <div className="manager-detail-list"><p><strong>Subject</strong><span>{selectedNotification.subject}</span></p><p><strong>Recipients</strong><span>{selectedNotification.recipients}</span></p><p><strong>Document</strong><span>{selectedNotification.documentTitle || "No document linked"}</span></p><p><strong>Status</strong><span>Read in app · mock email sent</span></p><p><strong>Message</strong><span>{selectedNotification.reminder || "Management communication"}</span></p></div>}
        {modal === "reject" && rejectForm.item && <><div className="manager-detail-list"><p><strong>Document</strong><span>{rejectForm.item.title}</span></p><p><strong>Uploaded by</strong><span>{rejectForm.item.by || "Manager"}</span></p></div><label>Rejection reason<input value={rejectForm.reason} onChange={(e) => setRejectForm({ ...rejectForm, reason: e.target.value })} placeholder="Explain what needs correcting" /></label><button className="danger wide" onClick={() => rejectUpload()}>Reject document</button></>}
        {modal === "audit-detail" && selectedAudit && <div className="manager-detail-list"><p><strong>Date/time</strong><span>{selectedAudit.date}</span></p><p><strong>User</strong><span>{selectedAudit.user}</span></p><p><strong>Action</strong><span>{selectedAudit.action}</span></p><p><strong>Affected record</strong><span>{selectedAudit.target}</span></p><p><strong>Details</strong><span>{selectedAudit.details}</span></p></div>}
        {modal === "ack-staff" && selectedAck && <div className="ack-staff-list">{staffRows.slice(0, selectedAck.required).map((user, index) => <p key={user.email}><strong>{user.name}</strong><span>{user.role}</span><em className={index < selectedAck.acknowledged ? "read-status" : ""}>{index < selectedAck.acknowledged ? "Acknowledged" : "Pending"}</em><small>{index < selectedAck.acknowledged ? "Today, 09:20" : "Awaiting acknowledgement"}</small></p>)}</div>}
      </ManagerModal>}

      <DocumentPanel doc={managerPreview} close={() => setManagerPreview(null)} fullPage actionLabel="Push to AI Knowledge Base" actionDoneLabel="Active Knowledge" actionDone={managerPreview ? !pendingUploads.some((upload) => upload.title === managerPreview.title) : false} onAction={managerPreview && managerPreview.status !== "Active" ? () => approveUpload(managerPreview) : undefined} />
    </div>
  );
}

function ManagerKnowledgeLibrary({ mode, query, setQuery, folders, folderOverrides, folderOpen, setFolderOpen, activeFolder, setActiveFolder, documents, pendingUploads, managedClients, selectedClient, setSelectedClient, ackRows, addFolder, uploadToFolder, renameFolder, archiveFolder, deleteFolder, restoreFolder, previewDocument, approveUpload, rejectUpload, updateDocument, archiveDocument, deleteDocument, restoreDocument, requestAck }) {
  const isClient = mode === "client";
  const clientMatches = managedClients.filter((client) => client.name.toLowerCase().includes(query.toLowerCase()) || client.description.toLowerCase().includes(query.toLowerCase()));
  const activeClientName = selectedClient?.name;
  const scopedDocuments = documents.filter((doc) => {
    if (doc.status === "Rejected") return false;
    if (isClient) return doc.library === "Client Library" && doc.client === activeClientName;
    return doc.library !== "Client Library";
  });
  const scopedPending = pendingUploads.filter((doc) => {
    if (isClient) return doc.assign === "Client Library" && doc.client === activeClientName;
    return doc.assign !== "Client Library";
  });
  const allRows = [...scopedPending, ...scopedDocuments];
  const folderRows = allRows.filter((doc) => isClient ? doc.category === activeFolder || doc.type === activeFolder : generalFolderMatches(activeFolder, doc));
  const filteredRows = folderRows.filter((doc) => !query || doc.title.toLowerCase().includes(query.toLowerCase()) || (doc.category || doc.type || "").toLowerCase().includes(query.toLowerCase()));
  const visibleFolders = folders.filter((folder) => {
    if (isClient && folder.client && folder.client !== activeClientName) return false;
    const nameMatch = folder.name.toLowerCase().includes(query.toLowerCase());
    const docMatch = allRows.some((doc) => isClient ? doc.category === folder.name || doc.type === folder.name : generalFolderMatches(folder.name, doc));
    return !query || nameMatch || docMatch;
  });

  function openFolder(folderName) {
    setActiveFolder(folderName);
    setFolderOpen(true);
  }

  function chooseClient(client) {
    setSelectedClient(client);
    setActiveFolder(clientLibraryFolderTemplates[0].name);
    setFolderOpen(false);
    setQuery("");
  }

  if (isClient && !selectedClient) {
    return (
      <div className="manager-library-surface">
        <div className="library-topbar manager-library-topbar manager-library-search-only">
          <div className="search library-top-search"><Icon name="search" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search client name..." /></div>
        </div>
        <div className="library-title-row client-search-title">
          <LibraryFolderArt tone="client" icon="documents" />
          <div><span className="eyebrow">Client Knowledge Base</span><h1>Client Library</h1><p>Search and select a client to manage their approved care documents.</p></div>
        </div>
        <div className="client-library-search-list">
          {clientMatches.map((client) => (
            <button key={client.name} className="client-library-option" onClick={() => chooseClient(client)}>
              <strong>{client.name}</strong>
              <span>{client.description}</span>
              <em>{client.risks.join(" · ")}</em>
            </button>
          ))}
          {clientMatches.length === 0 && <p className="empty-state">No clients match your search.</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="manager-library-surface">
      <div className="library-topbar manager-library-topbar">
        {!folderOpen && <button className="primary" onClick={addFolder}>+ Add Folder</button>}
        {isClient && <button className="ghost" onClick={() => { setSelectedClient(null); setFolderOpen(false); setQuery(""); }}>Change client</button>}
        <div className="search library-top-search"><Icon name="search" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={isClient ? "Search within client documents" : "Search company documents"} /></div>
      </div>

      {!folderOpen ? (
        <>
          <div className="library-title-row">
            <LibraryFolderArt tone={isClient ? "client" : "general"} icon={isClient ? "documents" : "book"} />
            <div>
              <span className="eyebrow">{isClient ? "Client Knowledge Base" : "Company-wide documents"}</span>
              <h1>{isClient ? `${activeClientName}'s Client Library` : "General Library"}</h1>
            </div>
          </div>
          <div className={`library-folder-grid ${isClient ? "client-folders" : ""}`}>
            {visibleFolders.map((folder) => {
              const count = allRows.filter((doc) => isClient ? doc.category === folder.name || doc.type === folder.name : generalFolderMatches(folder.name, doc)).length;
              const folderState = folderOverrides[`${mode}:${folder.name}`];
              const statusLabel = folderState && folderState !== "Active" ? folderState : count === 0 ? "Empty" : folder.status || "Manage";
              return (
                <button key={folder.name} className="library-folder-card manager-folder-card" onClick={() => openFolder(folder.name)}>
                  <LibraryFolderArt tone={isClient ? "client" : "general"} icon={folder.icon} />
                  <strong>{folder.name}</strong>
                  <span>{count} {count === 1 ? "document" : "documents"}</span>
                  <em className={`folder-status ${folderState === "Archived" ? "updated-status" : folder.status === "Read ✓" ? "read-status" : ""}`}>{statusLabel}</em>
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <>
          <div className="library-folder-head manager-folder-head">
            <button className="ghost folder-back" onClick={() => setFolderOpen(false)}><Icon name="back" /> Folders</button>
            <div>
              <span className="eyebrow">{isClient ? activeClientName : "Company-wide documents"}</span>
              <h2>{activeFolder}</h2>
            </div>
            <div className="manager-folder-actions">
              {folderOverrides[`${mode}:${activeFolder}`] !== "Deleted" && folderOverrides[`${mode}:${activeFolder}`] !== "Archived" && <button className="primary" onClick={() => uploadToFolder(activeFolder, activeClientName || "")}>Upload Document</button>}
              {["Archived", "Deleted"].includes(folderOverrides[`${mode}:${activeFolder}`]) ? <button onClick={restoreFolder}>Restore Folder</button> : <>
                <button onClick={renameFolder}>Rename Folder</button>
                <button onClick={archiveFolder}>Archive Folder</button>
                <button onClick={deleteFolder}>Delete Folder</button>
              </>}
            </div>
          </div>
          {filteredRows.some((doc) => doc.new) && <p className="recent-doc-label">Recent documents</p>}
          <ManagerTable columns={["Document name", "Version", "Status", "Uploaded date", "Uploaded by", "Ack required", "Acknowledgement", "Used by Bossy", "Actions"]}>
            {filteredRows.map((doc) => {
              const status = doc.status === "Pending Manager Approval" ? "Pending" : doc.status || "Pending";
              const ackRow = ackRows.find((row) => row.document === doc.title);
              const usedByBossy = status === "Active" ? "Yes" : "No";
              return (
                <tr key={`${doc.id || doc.title}-${doc.date || doc.updated}`}>
                  <td>{doc.new && <span className="new-doc-badge">New</span>}{doc.title}</td>
                  <td>{doc.version || documentVersion(doc)}</td>
                  <td><span className={`manager-status ${status === "Active" ? "green" : status === "Archived" ? "grey" : status === "Deleted" ? "red" : "amber"}`}>{status}</span></td>
                  <td>{doc.updated || doc.date || "Today"}</td>
                  <td>{doc.by || doc.uploadedBy || "Manager"}</td>
                  <td>{doc.requireAck === false ? "No" : "Yes"}</td>
                  <td>{ackRow ? `${ackRow.acknowledged}/${ackRow.required} read` : "Not requested"}</td>
                  <td>{usedByBossy}</td>
                  <td>
                    <button onClick={() => previewDocument(doc)}>Preview</button>
                    {doc.status === "Pending Manager Approval" && <button onClick={() => approveUpload(doc)}>Approve</button>}
                    {doc.status === "Pending Manager Approval" && <button onClick={() => rejectUpload(doc)}>Reject</button>}
                    {["Archived", "Deleted"].includes(doc.status) && <button onClick={() => restoreDocument(doc)}>Restore</button>}
                    {doc.status !== "Pending Manager Approval" && doc.status !== "Archived" && <button onClick={() => updateDocument(doc)}>Update PDF</button>}
                    {doc.status === "Active" && <button onClick={() => archiveDocument(doc)}>Archive</button>}
                    {doc.status !== "Deleted" && <button onClick={() => deleteDocument(doc)}>Delete</button>}
                    {doc.status === "Active" && <button onClick={() => requestAck(doc)}>Request acknowledgement</button>}
                  </td>
                </tr>
              );
            })}
          </ManagerTable>
          {filteredRows.length === 0 && <div className="empty-state manager-folder-empty"><p>No documents in this folder yet.</p><button className="primary" onClick={() => uploadToFolder(activeFolder, activeClientName || "")}>Upload Document</button></div>}
        </>
      )}
    </div>
  );
}

function ManagerTabs({ tabs, value, setValue }) {
  return (
    <div className="manager-inner-tabs" role="tablist" aria-label="Manager section tabs">
      {tabs.map(([id, label]) => <button key={id} className={value === id ? "active" : ""} onClick={() => setValue(id)}>{label}</button>)}
    </div>
  );
}

function ManagerTable({ columns, children }) {
  return (
    <div className="manager-table-wrap">
      <table className="manager-table">
        <thead>
          <tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

function ManagerModal({ title, close, children }) {
  return (
    <div className="manager-modal-layer" role="dialog" aria-modal="true">
      <button className="manager-modal-backdrop" aria-label="Close modal" onClick={close} />
      <section className="manager-modal">
        <header>
          <h2>{title}</h2>
          <button className="icon-button" onClick={close} aria-label="Close">×</button>
        </header>
        {children}
      </section>
    </div>
  );
}

function ManagerBossyPanel({ training, setTraining, runBossyTest }) {
  const [showSources, setShowSources] = useState(true);
  const [showConfidence, setShowConfidence] = useState(true);
  const [showPath, setShowPath] = useState(true);
  const [sourcePreview, setSourcePreview] = useState(null);
  const activeClient = clients.find((client) => client.name === training.client) || clients[0];
  const isClient = training.mode === "Client";

  return (
    <section className="manager-bossy-grid">
      <div className="manager-card manager-bossy-card">
        <div className="manager-card-head">
          <div>
            <h2>Bossy (Ask AI)</h2>
            <p>Test approved answers before carers see guidance in daily work.</p>
          </div>
          <span className={isClient ? "manager-status green" : "manager-status purple"}>{isClient ? activeClient.name : "General Library"}</span>
        </div>
        <div className="manager-bossy-answer">
          <span className="mini-avatar">B</span>
          {training.result ? (
            <div>
              <p>{training.result.text}</p>
              {showSources && <SourceCards docs={training.result.docs} setActiveDoc={setSourcePreview} clientFirst={training.result.clientFirst} />}
              {showConfidence && <p className="confidence-line">Confidence: High</p>}
              {showPath && <p className="confidence-line">Knowledge path: {isClient ? "Client care plan → risk assessment → medication guidance → general support" : "General library policy → approved company guidance"}</p>}
            </div>
          ) : (
            <div>
              <p>Ask Bossy a sample care question to preview the answer, source documents, and confidence before relying on it operationally.</p>
            </div>
          )}
        </div>
        <div className="manager-bossy-composer">
          <input value={training.question} onChange={(e) => setTraining({ ...training, question: e.target.value })} placeholder="Ask Bossy anything..." />
          <select value={training.mode} onChange={(e) => setTraining({ ...training, mode: e.target.value })}>
            <option>General</option>
            <option>Client</option>
          </select>
          {isClient && <select value={training.client} onChange={(e) => setTraining({ ...training, client: e.target.value })}>{clients.map((client) => <option key={client.name}>{client.name}</option>)}</select>}
          <button className="primary" onClick={runBossyTest}>Send</button>
        </div>
      </div>
      <aside className="manager-card">
        <h2>Validation Controls</h2>
        <label className="checkbox-row"><input type="checkbox" checked={showSources} onChange={(e) => setShowSources(e.target.checked)} /> Show sources</label>
        <label className="checkbox-row"><input type="checkbox" checked={showConfidence} onChange={(e) => setShowConfidence(e.target.checked)} /> Show confidence</label>
        <label className="checkbox-row"><input type="checkbox" checked={showPath} onChange={(e) => setShowPath(e.target.checked)} /> Show knowledge path</label>
        <button className="ghost wide">Report incorrect answer</button>
      </aside>
      <DocumentPanel doc={sourcePreview} close={() => setSourcePreview(null)} fullPage />
    </section>
  );
}

createRoot(document.getElementById("root")).render(<App />);
