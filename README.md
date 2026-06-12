# Care Companion

Care Companion is a frontend mockup for a multi-company healthcare SaaS platform for carers, coordinators, and managers. It focuses on approved document-based care guidance, role-aware workflows, acknowledgements, and source-linked AI answers.

## Bossy

Bossy is the AI assistant inside Care Companion. In this prototype Bossy uses mock frontend interactions only.

Bossy has one main chat experience on the Home page with a mode chip:

- General: company-wide policies, procedures, HR, medication, safeguarding, health and safety, and operational guidance.
- Client mode: client-specific care guidance for the selected client.

Purple represents General Bossy. Green represents Client Bossy.

## General vs Client Mode

General mode uses company-wide documents only.

Client mode prioritises the selected client’s documents before general company policy:

1. Client care plan
2. Client risk assessment
3. Client medication guidance
4. Client supporting documents
5. General company policy as supporting guidance only

Client-specific source cards appear first and are visually marked as higher priority.

## Multi-Company Groups

Care Companion supports a user belonging to one or more companies/groups, such as:

- Phoenix All Care
- Bluebird Care
- Spire Home Care

The current group switcher changes the visible company context in the mock UI.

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
