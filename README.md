# Care Companion

Care Companion is a frontend mockup for a multi-company healthcare SaaS platform for carers, coordinators, and managers. It focuses on approved document-based care guidance, role-aware workflows, acknowledgements, and source-linked AI answers.

## Bossy

Bossy is the AI assistant inside Care Companion. In this prototype Bossy uses mock frontend interactions only.

Bossy has one main chat experience on the Home page with a mode chip:

- General: company-wide policies, procedures, HR, medication, safeguarding, health and safety, and operational guidance.
- Client mode: client-specific care guidance for the selected client.

Purple represents General Bossy. Green represents Client Bossy.

The Home page is intentionally minimal and ChatGPT-like: a centred greeting, one rounded composer, a mode chip, microphone button, send button, and two most-asked suggestions at a time. Bossy General is not a separate page; Home is the General Bossy experience.

Each typed or mock voice-transcribed statement is treated as a unique query. The frontend mock chooses a topic-specific answer and references based on the entered wording, then shows source cards directly under that Bossy response.

Voice input is mocked as a frontend-only flow:

1. Tap the microphone to start recording
2. The microphone changes state
3. Mock transcription appears in the input
4. Tap again to stop
5. Review or edit the text
6. Send with the arrow button

## General vs Client Mode

General mode uses company-wide documents only.

Client mode prioritises the selected client’s documents before general company policy:

1. Client care plan
2. Client risk assessment
3. Client medication guidance
4. Client supporting documents
5. General company policy as supporting guidance only

Client-specific source cards appear first and are visually marked as higher priority.

The mode chip controls the knowledge context. It supports General, recent client names, and a Search option for selecting a different client. Selecting a client switches Bossy into client mode and updates the composer placeholder, suggestions, source priority, and answer behaviour.

## Multi-Company Groups

Care Companion supports a user belonging to one or more companies/groups, such as:

- Phoenix All Care
- Bluebird Care
- Spire Home Care

The current group switcher changes the visible company context in the mock UI.

On mobile, the initial Home screen is designed to fit the logo/menu row at the top, Bossy in the middle, and Recent chats at the bottom without requiring vertical scrolling.

## Role-Based Access

Login is email-based in this frontend mock. The user role comes from a mock manager invite list.

- Carer: Bossy, General Library, Client Library, Acknowledgements, Notifications, Profile
- Coordinator: Carer features plus Coordinator Upload
- Manager: Coordinator features plus Manager Dashboard, approvals, user management, audit logs, and AI knowledge control

## Document Approval Workflow

Coordinator uploads remain pending until manager approval.

Mock workflow:

1. Coordinator uploads a document
2. Status becomes Pending Manager Approval
3. Manager reviews the document
4. Manager pushes it to the AI Knowledge Base
5. Status becomes Active
6. Bossy can now use the document in responses

## Source-Linked Answers

Bossy answers include clickable source cards. Clicking a source opens an in-page document panel with:

- Mock PDF viewer
- Page jump
- Highlighted referenced text
- Read/Acknowledge button

No documents open in a new browser tab.

Recent chats can be expanded from the Home page. Opening a recent client chat restores that conversation in the correct client context unless the user has deleted it from the mock history.

Recent chats are now shown as a bottom sheet. Each recent chat keeps the full conversation thread from the first question through the latest reply. The visible recent-chat title is generated from the first question, for example `Toby first checks`.

## Libraries

The General Library and Client Library use folder-style navigation inspired by professional care knowledge systems.

General Library folders include:

- All Documents
- Business Management
- Care
- Children & Young People
- Complex & Clinical Guidance
- Health & Safety
- Human Resources
- Paediatric Guidance
- Safeguarding
- Supporting Documents

Each folder is shown as a branded picture tile with a unique Care Companion-style icon. Clicking a folder opens an in-app folder view rather than a new browser tab. The folder view keeps the library title, search bar, document list, embedded document panel, source highlighting, and read/acknowledgement controls.

The Library header includes an Ask Bossy button, a search bar, and a menu button. The group selector is intentionally not shown on the Library page.

Client Library uses the same folder pattern with client-specific document folders such as Care Plan, Risk Assessment, Medication Plan, Communication Plan, Nutrition Plan, Seizure Plan, and Supporting Documents.

## UI Polish

The prototype includes current visual refinements:

- Responsive mobile and desktop layouts
- Faint fixed Care Companion watermark on Home and chat pages
- Header group switcher hidden after a chat starts to avoid overlap
- Icon-only Back and New chat controls in active conversations
- Recent chats shown in a scrollable bottom sheet
- A 5-second login animation using the saxophone logo mark with animated care symbols coming out of the saxophone
- Folder-based library pages with premium healthcare-style picture icons

## Current Status

This is a frontend mockup only. There is no backend, database, real authentication, real email sending, real file upload, or real AI inference yet.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
