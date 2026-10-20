import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Scout support — Scout by Orage",
  description: "Get help with the Scout by Orage app for iPhone and Apple Watch.",
  alternates: { canonical: "/scout/support" },
}

const h2 = { fontSize: "20px", fontWeight: 700, marginTop: "32px", marginBottom: "12px" } as const
const h3 = { fontSize: "16px", fontWeight: 700, marginTop: "20px", marginBottom: "6px" } as const
const p = { marginBottom: "20px" } as const
const ul = { paddingLeft: "22px", marginBottom: "20px" } as const
const link = { color: "#B68039" } as const

export default function ScoutSupportPage() {
  return (
    <main style={{ maxWidth: "780px", margin: "0 auto", padding: "80px 24px 120px", color: "#1a1a1a", fontFamily: "var(--font-main)", lineHeight: 1.65 }}>
      <h1 style={{ fontSize: "32px", fontWeight: 800, letterSpacing: "0.01em", marginBottom: "8px" }}>Scout support</h1>
      <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "40px" }}>Help for Scout by Orage on iPhone and Apple Watch</p>

      <h2 style={h2}>Get help</h2>
      <p style={p}>Email <a href="mailto:team@orage.agency?subject=Scout%20support" style={link}>team@orage.agency</a>. Tell us what happened, what you expected, and which app version you use. We reply within 2 business days.</p>
      <p style={p}>If something went wrong in the app, you can also send a report from Profile &amp; Settings &gt; Diagnostics &gt; Send a report. Reports never include your chats, voice or files.</p>

      <h2 style={h2}>Quick answers</h2>

      <h3 style={h3}>How do I sign in?</h3>
      <p style={p}>Use your Scout account: the same email (or user tag) and password you use for the Scout desktop app and for <a href="https://scout.orage.agency" target="_blank" rel="noopener noreferrer" style={link}>scout.orage.agency</a>. No account yet? Ask your company's Scout admin for an invite, or tap "Create an account" in the app.</p>

      <h3 style={h3}>What are Fast, Work and Scout Ultra?</h3>
      <ul style={ul}>
        <li><strong>Fast</strong> — quick answers.</li>
        <li><strong>Work</strong> — deeper tasks.</li>
        <li><strong>Scout Ultra</strong> — the deepest thinking, for your hardest problem. It applies to one message, then your usual mode comes back.</li>
      </ul>
      <p style={p}>Pick the mode with the button under the message box. The mode menu shows which model each mode uses.</p>

      <h3 style={h3}>Does the Apple Watch app need my iPhone?</h3>
      <p style={p}>Yes. The watch app uses the sign-in of Scout on your paired iPhone. If the watch says you are not signed in, open Scout on your iPhone and sign in, keep the watch near the iPhone, then open Scout on the watch again.</p>

      <h3 style={h3}>How do I delete my account?</h3>
      <p style={p}>In the app, go to Profile &amp; Settings &gt; Delete account &gt; Delete my account. This deletes your Scout account and signs you out. You can also email <a href="mailto:team@orage.agency?subject=Delete%20my%20Scout%20account" style={link}>team@orage.agency</a> from the email on your account.</p>

      <h2 style={h2}>More</h2>
      <ul style={ul}>
        <li><a href="/scout/privacy" style={link}>Scout privacy policy</a></li>
        <li><a href="/terms" style={link}>Terms of Service</a></li>
        <li><a href="https://scout.orage.agency" target="_blank" rel="noopener noreferrer" style={link}>Scout on the web</a></li>
      </ul>

      <h2 style={h2}>Contact</h2>
      <p>Orage AI Agency LLC · Oklahoma · <a href="mailto:team@orage.agency" style={link}>team@orage.agency</a></p>

      <p style={{ marginTop: "48px" }}>
        <a href="/" style={{ color: "#64748b", textDecoration: "none" }}>← Back to home</a>
      </p>
    </main>
  )
}
