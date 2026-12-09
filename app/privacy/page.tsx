import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy — Orage AI Agency",
  description: "How Orage AI Agency collects, uses, shares and protects your information, including text messages and AI assistant connectors.",
  alternates: { canonical: "/privacy" },
}

const h2 = { fontSize: "20px", fontWeight: 700, marginTop: "32px", marginBottom: "12px", scrollMarginTop: "24px" } as const
const h3 = { fontSize: "16px", fontWeight: 700, marginTop: "20px", marginBottom: "6px" } as const
const p = { marginBottom: "20px" } as const
const ul = { paddingLeft: "22px", marginBottom: "20px" } as const
const link = { color: "#B68039" } as const
const callout = { border: "1px solid #e2e8f0", borderRadius: "8px", padding: "16px 18px", marginBottom: "20px", background: "#f8fafc" } as const
const table = { width: "100%", borderCollapse: "collapse", marginBottom: "20px", fontSize: "14px" } as const
const th = { textAlign: "left", borderBottom: "1px solid #cbd5e1", padding: "8px 10px 8px 0", fontWeight: 700 } as const
const td = { borderBottom: "1px solid #e2e8f0", padding: "8px 10px 8px 0", verticalAlign: "top" } as const

export default function PrivacyPage() {
  return (
    <main style={{ maxWidth: "780px", margin: "0 auto", padding: "80px 24px 120px", color: "#1a1a1a", fontFamily: "var(--font-main)", lineHeight: 1.65 }}>
      <h1 style={{ fontSize: "32px", fontWeight: 800, letterSpacing: "0.01em", marginBottom: "8px" }}>Privacy Policy</h1>
      <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "40px" }}>Last updated: December 9, 2026</p>

      <section style={{ marginBottom: "32px" }}>
        <p style={p}>Orage AI Agency LLC ("Orage," "we," "us") respects your privacy. This policy explains what personal information we collect, why we collect it, who we share it with, how long we keep it, and the choices you have.</p>
        <p style={p}>It covers our website at orage.agency, our website assistant ("Stacy"), the text messages and emails we send, the services we provide to clients, and the Orage connectors (MCP servers) you can use from AI assistants such as ChatGPT and Claude. The Scout by Orage app has its own policy at <a href="/scout/privacy" style={link}>orage.agency/scout/privacy</a>.</p>
      </section>

      <div style={callout}>
        <p style={{ marginBottom: "8px" }}><strong>The short version</strong></p>
        <ul style={{ paddingLeft: "22px", margin: 0 }}>
          <li>We collect only what we need to answer you, book and run your sessions, and deliver the work you ask for.</li>
          <li>We do <strong>not</strong> sell your personal information or use it for targeted advertising.</li>
          <li>We never share your mobile number or text-message consent with third parties or affiliates for their marketing.</li>
          <li>You can reply STOP to any text, unsubscribe from any email, disconnect any connector, and ask us to delete your data.</li>
        </ul>
      </div>

      <h2 style={h2}>1. Who we are</h2>
      <p style={p}>Orage AI Agency LLC is an Oklahoma limited liability company that builds AI systems for service businesses. We are the controller of the personal information described in this policy. When we process data on behalf of a client (for example, inside a system we build for that client), we act as that client's service provider and follow their instructions and our agreement with them.</p>

      <h2 style={h2}>2. Information we collect</h2>
      <ul style={ul}>
        <li><strong>Contact details</strong> — name, email address, phone number, company and role, when you fill out a form, book a call, chat with Stacy, or email us.</li>
        <li><strong>Conversation content</strong> — the messages you send to Stacy, to our team, or by text or email, and anything you choose to include in them.</li>
        <li><strong>Booking details</strong> — the date and time of sessions you schedule and the answers you give on booking forms.</li>
        <li><strong>Text-message records</strong> — your mobile number, when and how you agreed to receive texts, the messages we send, and any opt-out or help requests.</li>
        <li><strong>Connector account data</strong> — when you connect an Orage connector to an AI assistant, the account details needed to sign you in (such as your name, email and account ID) and the authorization token for the permissions you approve.</li>
        <li><strong>Connector requests</strong> — the inputs an AI assistant sends to our tools when you ask it to use an Orage connector, and the results we send back.</li>
        <li><strong>Technical and usage data</strong> — page views, approximate location (city or region), device and browser type through Vercel Analytics, and server logs (IP address, timestamps, request status) that we use to keep our services secure and working.</li>
        <li><strong>Cookies</strong> — only the cookies needed for the site to work and for privacy-friendly analytics. We do not use advertising cookies or cross-site tracking.</li>
      </ul>
      <p style={p}><strong>What we do not collect.</strong> We do not ask for or accept payment card numbers, Social Security or other government ID numbers, health information, or passwords through our website, assistant, texts or connectors, and we do not collect your precise location. Please do not send us this kind of information. Our connectors never request or reconstruct your full AI assistant conversation history.</p>

      <h2 style={h2}>3. How we use it</h2>
      <ul style={ul}>
        <li>To answer your questions and follow up on your inquiry by email, phone or text.</li>
        <li>To schedule, confirm, remind you about, and reschedule strategy sessions.</li>
        <li>To provide the services and connectors you ask for, including signing you in and running the tools you invoke.</li>
        <li>To keep our services secure, prevent abuse and fraud, and fix problems.</li>
        <li>To improve our website, assistant and services, using aggregated or de-identified information where possible.</li>
        <li>To send marketing messages only where you have agreed to receive them, with an easy way to stop at any time.</li>
        <li>To comply with the law, keep records of consent, and enforce our <a href="/terms" style={link}>Terms of Service</a>.</li>
      </ul>
      <p style={p}>We do not use your personal information for behavioral advertising, we do not build advertising profiles about you, and we do not use your content to train AI models.</p>

      <h2 id="sms" style={h2}>4. Text messages (SMS)</h2>
      <p style={p}>If you give us your mobile number and agree to receive texts, Orage AI Agency may text you about your inquiry, your bookings (confirmations, reminders and reschedule notices) and, if you are a client, your projects. We send marketing texts only if you separately agree to receive them.</p>
      <ul style={ul}>
        <li><strong>Message frequency varies.</strong></li>
        <li><strong>Message and data rates may apply.</strong></li>
        <li><strong>Opt out:</strong> reply <strong>STOP</strong> to any message (STOP, END, CANCEL, UNSUBSCRIBE, QUIT and similar words also work). You will receive one confirmation and no further texts. You can also opt out by emailing <a href="mailto:team@orage.agency?subject=Stop%20texts" style={link}>team@orage.agency</a> or telling our team, and we will honor it promptly.</li>
        <li><strong>Help:</strong> reply <strong>HELP</strong> to any message or email <a href="mailto:team@orage.agency" style={link}>team@orage.agency</a>.</li>
        <li>Agreeing to receive texts is not a condition of any purchase.</li>
        <li>Carriers are not liable for delayed or undelivered messages.</li>
      </ul>
      <div style={callout}>
        <p style={{ margin: 0 }}><strong>No mobile information will be shared with third parties or affiliates for marketing or promotional purposes.</strong> Text-messaging originator opt-in data and consent are excluded from every category of sharing described in this policy and will not be shared with any third parties, except the messaging providers that deliver our texts for us.</p>
      </div>
      <p style={p}>Full text-message terms are in our <a href="/terms#sms" style={link}>Terms of Service</a>.</p>

      <h2 id="connectors" style={h2}>5. Orage connectors for AI assistants (ChatGPT, Claude and others)</h2>
      <p style={p}>Orage offers connectors, built on the Model Context Protocol (MCP), that let you use Orage tools, including Scout, from AI assistants such as ChatGPT and Claude. The Scout connector is also described in the <a href="/scout/privacy#connector" style={link}>Scout privacy policy</a>.</p>
      <ul style={ul}>
        <li><strong>What we receive:</strong> only the information the AI assistant sends to an Orage tool when you ask it to use that tool (the tool inputs), plus the sign-in details described above. We do not receive your other conversations or your full chat history.</li>
        <li><strong>What we send back:</strong> only the data that answers your request.</li>
        <li><strong>Sign-in and permissions:</strong> if a connector needs you to sign in, we show the permissions it asks for before you approve them, and we ask only for what the connector needs to work.</li>
        <li><strong>Actions:</strong> tools that change something (for example, create or update a record) are clearly labeled, and the AI assistant asks you to confirm before they run.</li>
        <li><strong>Where it is stored:</strong> connector data is stored in our own managed databases (Supabase and Neon, hosted in the United States). We do not resell it or pass it to other apps.</li>
        <li><strong>Your control:</strong> you can disconnect an Orage connector at any time in your AI assistant's settings. When you disconnect or ask us to delete your data, we revoke your authorization token and delete your connector data within 30 days.</li>
      </ul>
      <p style={p}>The AI assistant you use (for example, OpenAI for ChatGPT or Anthropic for Claude) handles your conversation under its own privacy policy. Orage is not affiliated with or endorsed by OpenAI or Anthropic.</p>

      <h2 style={h2}>6. How we use AI</h2>
      <p style={p}>Stacy's replies are generated by OpenAI models, and some of our services use Anthropic's Claude models. Your messages are sent to these providers through their business APIs only to produce a response. Under their business terms, these providers do not use data sent through their APIs to train their models. AI responses can be wrong; anything important, such as pricing, scope or timelines, is confirmed by a person in writing.</p>

      <h2 style={h2}>7. Who we share it with</h2>
      <p style={p}>We share personal information only with the service providers that help us run our business, under contracts that limit how they can use it:</p>
      <table style={table}>
        <thead>
          <tr><th style={th}>Recipient</th><th style={th}>Purpose</th></tr>
        </thead>
        <tbody>
          <tr><td style={td}>Vercel</td><td style={td}>Website hosting and privacy-friendly analytics</td></tr>
          <tr><td style={td}>Supabase, Neon</td><td style={td}>Secure database hosting</td></tr>
          <tr><td style={td}>HighLevel (LeadConnector)</td><td style={td}>CRM, booking, and sending texts and emails</td></tr>
          <tr><td style={td}>n8n</td><td style={td}>Workflow automation that routes inquiries</td></tr>
          <tr><td style={td}>OpenAI, Anthropic</td><td style={td}>AI processing to generate replies and run tasks</td></tr>
          <tr><td style={td}>Google Workspace</td><td style={td}>Email and calendar for scheduling and communication</td></tr>
        </tbody>
      </table>
      <p style={p}>We may also disclose information if the law requires it, to protect the rights, safety or property of Orage or others, or as part of a merger or sale of our business (in which case this policy, including the text-message commitments above, continues to apply). We do <strong>not</strong> sell personal information and do <strong>not</strong> share it for cross-context behavioral advertising.</p>

      <h2 style={h2}>8. How long we keep it</h2>
      <table style={table}>
        <thead>
          <tr><th style={th}>Data</th><th style={th}>Retention</th></tr>
        </thead>
        <tbody>
          <tr><td style={td}>Inquiries, chat transcripts and contact records</td><td style={td}>While we have an active relationship with you, then up to 24 months after your last interaction</td></tr>
          <tr><td style={td}>Text-message consent and opt-out records</td><td style={td}>5 years after your last message, to prove consent and honor opt-outs</td></tr>
          <tr><td style={td}>Connector account data and tokens</td><td style={td}>While the connector is connected; deleted within 30 days of disconnecting or a deletion request</td></tr>
          <tr><td style={td}>Connector requests and results</td><td style={td}>Up to 30 days, unless you ask us to save them as part of your service</td></tr>
          <tr><td style={td}>Server and security logs</td><td style={td}>Up to 90 days</td></tr>
          <tr><td style={td}>Client project data</td><td style={td}>As set in the client agreement; deleted or returned within 90 days after the engagement ends</td></tr>
        </tbody>
      </table>
      <p style={p}>When the retention period ends, we delete the data or make it anonymous. We may keep data longer if the law requires it or to resolve a dispute.</p>

      <h2 style={h2}>9. Security</h2>
      <p style={p}>We use encrypted connections (HTTPS/TLS) everywhere, store data with providers that encrypt it at rest, keep access limited to the people who need it, keep API keys and secrets in managed secret stores rather than in our website code, and review access regularly. No system is perfectly secure, but we work to protect your information and will notify you and the authorities of a breach where the law requires it.</p>

      <h2 style={h2}>10. Your choices and rights</h2>
      <ul style={ul}>
        <li><strong>Access, correct, delete or get a copy</strong> of the personal information we hold about you.</li>
        <li><strong>Opt out</strong> of marketing emails (use the unsubscribe link) and texts (reply STOP).</li>
        <li><strong>Disconnect</strong> any Orage connector from your AI assistant at any time.</li>
        <li><strong>Appeal</strong> a decision we make about your request by replying to our response.</li>
      </ul>
      <p style={p}>Depending on where you live, including California, Colorado, Connecticut, Oklahoma, Texas, Virginia and other U.S. states, the European Economic Area or the United Kingdom, you may have these rights by law. We give them to everyone. To make a request, email <a href="mailto:team@orage.agency?subject=Privacy%20request" style={link}>team@orage.agency</a> with the subject "Privacy request." We will verify your identity, may accept requests from an authorized agent, and will respond within 30 days (or the time the law allows). We will not treat you differently for using your rights. We honor Global Privacy Control signals; since we do not sell or share personal information, no further action is needed.</p>

      <h2 style={h2}>11. International users</h2>
      <p style={p}>We are based in the United States and store data in the United States. If you contact us from outside the U.S., your information is transferred to and processed in the U.S. Where the GDPR or UK GDPR applies, we rely on your consent (for marketing and texts), on performing a contract with you, and on our legitimate interests in answering inquiries and keeping our services secure.</p>

      <h2 style={h2}>12. Children</h2>
      <p style={p}>Our website, services and connectors are business tools and are not directed at children under 13. We do not knowingly collect personal information from children under 13. If you believe a child has given us information, contact us and we will delete it.</p>

      <h2 style={h2}>13. Google user data</h2>
      <p style={p}>Where an Orage service accesses Google user data with your permission, our use and transfer of that data follows the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer" style={link}>Google API Services User Data Policy</a>, including the Limited Use requirements.</p>

      <h2 style={h2}>14. Changes</h2>
      <p style={p}>If we change this policy, we will update the date above. If a change is material, we will tell you by email, text or a notice on our website before it takes effect.</p>

      <h2 style={h2}>15. Contact</h2>
      <h3 style={h3}>Orage AI Agency LLC</h3>
      <p>Oklahoma, United States · <a href="mailto:team@orage.agency" style={link}>team@orage.agency</a></p>

      <p style={{ marginTop: "48px" }}>
        <a href="/terms" style={{ color: "#64748b", textDecoration: "none" }}>Terms of Service</a>
        <span style={{ color: "#cbd5e1", margin: "0 10px" }}>·</span>
        <a href="/scout/privacy" style={{ color: "#64748b", textDecoration: "none" }}>Scout privacy</a>
        <span style={{ color: "#cbd5e1", margin: "0 10px" }}>·</span>
        <a href="/" style={{ color: "#64748b", textDecoration: "none" }}>← Back to home</a>
      </p>
    </main>
  )
}
