// Parallax PA - runtime config
// Public values only. All secrets live server-side in n8n + Supabase.
window.PA_CONFIG = {
  // Supabase (Parallax project) - publishable key is safe in the client; RLS protects data.
  SUPABASE_URL: "https://gvyoenbwsyatrhsexjgz.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_1N1HSQbrieKbAwXMA7Vqug_hPv0Z05t",

  // n8n webhook endpoints (Parallax tenant). Filled as each workflow is built.
  // Base is the n8n cloud webhook host; paths are per-workflow.
  N8N_WEBHOOK_BASE: "https://parallax.app.n8n.cloud/webhook",
  ENDPOINTS: {
    sendTask:   "/pa-send-task",   // Slice 1
    transcribe: "/pa-transcribe",  // Slice 1 (voice -> text)
    chat:       "/pa-chat",        // Slice 2
    speak:      "/pa-speak",       // Slice 3 (text -> audio)
    subscribe:  "/pa-subscribe",   // Slice 4 (push registration)
    structure:  "/pa-structure",   // Slice 5 (tidy a rambled note + suggest workspace)
    brief:      "/pa-brief",       // Slice 5 (spoken morning brief)
    whatsapp:   "/pa-whatsapp",    // Step 7 (WhatsApp reply / hand back - never the raw token)
  },

  // Workspaces a task can be routed to (writes to workspace-registry/inbox/).
  // "auto" = the backend picks the right one from the task text (Slice 5).
  // Note: clients (Wild Eagle, MiSure, ...) are NOT workspaces - client work goes to ParallaxAI.
  WORKSPACES: [
    { id: "auto",      label: "Auto - pick for me" },
    { id: "parallax",  label: "ParallaxAI" },
    // Relabelled 12/09/2026 at Tarryn's request: the agency is Assay House (LAUNCHT is now
    // the start-up platform product). The id stays "launcht" - the filer, the executor and
    // every state file key on it, and pa-task-filer.py already routes it to ASSAY WORKSPACE.
    { id: "launcht",   label: "Assay House" },
    { id: "fueltap",   label: "FuelTap" },
    { id: "qrtip",     label: "QR-TIP" },
    { id: "tarryn",    label: "Tarryn" },
    { id: "attorney",  label: "Attorney" },
    // Added 03/09/2026. Kamb is the holding company and it owns the vault (the CEO
    // knowledge base). Without this option a batch of links for the vault had to be
    // tagged to an operating company, which filed it as post ideas instead.
    // Split 10/12/2026 at Tarryn's direction: Kamb Trading and The Board are two destinations.
    // kamb keeps its id; board files into KAMB BOARD/intake/phone-tasks/.
    { id: "kamb",      label: "Kamb Trading - finance, legal, compliance" },
    { id: "board",     label: "The Board - links, posts, books, learning" },
  ],

  // Web Push public key (VAPID). The private half lives server-side (Supabase edge function pa-push).
  VAPID_PUBLIC_KEY: "BE9cLY92lQbdB18YBS7qDzLDO45iXUiwtkcCV3fgS-yD11k51lBXHL5S6oyW1ts8BNaVkyD4xQhEifbvF93kmuA",
};
