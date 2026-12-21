// Edit this file to update the CAproces website URL, metadata, or screenshots.
// Place screenshot image files inside: portfolio/public/screenshots/caproces/

export const CAPROCES_PROJECT = {
  slug: 'caproces',
  shortName: 'CAproces',
  name: 'CAproces — Compliance & Quality Management Platform & Client Portal',
  eyebrow: 'case study · Netherlands (Remote)',
  tagline:
    'A full-stack B2B consultancy platform built for CAproces, combining a Dutch Laravel Blade marketing website with an authenticated Laravel 12 + React 18 (Inertia.js) client portal for ISO & safety compliance handbooks, interactive ReactFlow diagrams, and multi-channel client support.',

  websiteUrl: 'https://caproces.nl',
  websiteLabel: 'Visit website (caproces.nl) ↗',

  meta: [
    { label: 'Client', value: 'Netherlands (Remote)' },
    { label: 'Public Site', value: 'Laravel Blade · Dutch B2B' },
    { label: 'Client Portal', value: 'Laravel 12 · React 18 · Inertia.js v2' },
    { label: 'UI & Libraries', value: 'Tailwind · Ant Design · ReactFlow · DomPDF' },
  ],

  accessNote:
    'Note: The public Dutch consultancy website is live at caproces.nl. The core compliance portal sits behind admin and client authentication, so this page documents the portal’s architecture, capabilities, and logged-in screens.',

  architecture: [
    {
      title: 'Interactive Digital Manuals & Version Control',
      detail:
        'Hierarchical Manual → Chapter → Section → Content Block structure with template cloning for ISO 9001, ISO 14001, VCA, Safety Culture Ladder, and SNA handbooks. Admins manage masters while clients customize sections independently, with per-section/manual version tracking and "Updated by admin" review badges.',
    },
    {
      title: 'Block Editor, Deduplicated Uploads & PDF Export',
      detail:
        'Rich editor using ReactQuill, inline editable tables, section cross-links, contextual tooltips, and "View as User" admin preview. Supports up to 10 MB uploads (PDF, Word, Excel, images) with SHA-256 deduplication and DomPDF exports capturing embedded diagrams as high-res PNGs.',
    },
    {
      title: 'Visual Diagram & Checklist Builder (ReactFlow)',
      detail:
        'Admin node-based editor supporting Free Diagrams, Organograms, Process Flows, and Checklists with undo/redo, keyboard shortcuts (Ctrl+Z / Ctrl+Y / Ctrl+S), and PNG export. Clients fill editable nodes, track live checklist completion %, restore versions, and export .docx files.',
    },
    {
      title: 'Support Ticketing & Notification Bell',
      detail:
        'Role-scoped support desk with auto-generated TKT-... references, priorities (low to urgent), lifecycle statuses, threaded comments, admin-only internal notes, attachments, activity audit logs, and polling unread notifications.',
    },
    {
      title: 'Admin–Client Support Chat',
      detail:
        'Floating client chat widget paired with a dedicated admin inbox featuring conversation search, unread filtering, status toggling, cached unread counts, and smart polling with exponential backoff.',
    },
    {
      title: 'Dutch Marketing Website, RBAC & Lead Management',
      detail:
        'Multi-page Dutch Blade website covering consultancy services (Advies), certification tracks, quote/callback requests, and legal pages — feeding a searchable, date-filtered lead dashboard alongside admin/user RBAC and client organization profiles.',
    },
  ],

  // Drop your screenshots into `public/screenshots/caproces/` matching these filenames
  // (or update `image` to match your filenames).
  screenshots: [
    {
      id: 'manuals-editor',
      role: 'Manuals & Block Editor',
      title: 'Hierarchical Compliance Manuals, Rich Editor & Master/Client Versioning',
      caption:
        'Manual → Chapter → Section → Content Block workspace with ReactQuill blocks, inline tables, contextual tooltips, "Updated by admin" review badges, and View-as-User preview.',
      image: 'screenshots/caproces/01-manuals-editor.png',
    },
    {
      id: 'reactflow-builder',
      role: 'ReactFlow · Diagrams & Checklists',
      title: 'Interactive Organograms, Process Flows, Free Diagrams & Checklists',
      caption:
        'Node-based visual builder with undo/redo, shortcuts, PNG capture, live client checklist completion tracking, version restore, and .docx export.',
      image: 'screenshots/caproces/02-reactflow-diagrams.png',
    },
    {
      id: 'documents-pdf',
      role: 'Documents & DomPDF Export',
      title: 'SHA-256 Deduplicated File Uploads & Printable Manual PDF Export',
      caption:
        'Document library handling PDF, Word, Excel, and image attachments without duplicate storage, plus printable PDF generation with embedded diagram captures.',
      image: 'screenshots/caproces/03-versioning-and-pdf.png',
    },
    {
      id: 'support-suite',
      role: 'Ticketing & Live Chat',
      title: 'Role-Scoped Support Desk, Audit Logs & Real-Time Polling Chat',
      caption:
        'TKT-... ticketing workflow with priorities, internal admin notes, and notification bell alongside the floating client chat widget and admin inbox.',
      image: 'screenshots/caproces/04-tickets-and-chat.png',
    },
    {
      id: 'website-leads',
      role: 'Blade Website & Lead Admin',
      title: 'Dutch Consultancy Website, Client RBAC & Lead Management Dashboard',
      caption:
        'Public Laravel Blade marketing pages capturing quote and callback requests into a searchable admin dashboard with organization profiles and manual assignments.',
      image: 'screenshots/caproces/05-admin-leads-and-site.png',
    },
  ],
}
