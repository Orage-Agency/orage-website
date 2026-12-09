import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service — Orage AI Agency",
  description: "The terms that govern your use of orage.agency, our text messages, our AI assistant connectors and our services.",
  alternates: { canonical: "/terms" },
}

const h2 = { fontSize: "20px", fontWeight: 700, marginTop: "32px", marginBottom: "12px", scrollMarginTop: "24px" } as const
const p = { marginBottom: "20px" } as const
const ul = { paddingLeft: "22px", marginBottom: "20px" } as const
const link = { color: "#B68039" } as const
const callout = { border: "1px solid #e2e8f0", borderRadius: "8px", padding: "16px 18px", marginBottom: "20px", background: "#f8fafc" } as const

export default function TermsPage() {
  return (
    <main style={{ maxWidth: "780px", margin: "0 auto", padding: "80px 24px 120px", color: "#1a1a1a", fontFamily: "var(--font-main)", lineHeight: 1.65 }}>
      <h1 style={{ fontSize: "32px", fontWeight: 800, letterSpacing: "0.01em", marginBottom: "8px" }}>Terms of Service</h1>
      <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "40px" }}>Last updated: December 9, 2026</p>

      <section style={{ marginBottom: "32px" }}>
        <p style={p}>These terms govern your use of orage.agency, our website assistant ("Stacy"), the text messages and emails we send, and the Orage connectors (MCP servers) you use from AI assistants such as ChatGPT and Claude (together, the "Services"). By using the Services, you agree to these terms and to our <a href="/privacy" style={link}>Privacy Policy</a>. If you do not agree, please do not use the Services.</p>
      </section>

      <h2 style={h2}>1. Who we are</h2>
      <p style={p}>Orage AI Agency LLC ("Orage," "we," "us"), an Oklahoma limited liability company. We build AI systems for service businesses.</p>

      <h2 style={h2}>2. Eligibility</h2>
      <p style={p}>You must be at least 18 years old and able to form a binding contract to use the Services. If you use the Services for a company, you confirm you are authorized to accept these terms for it.</p>

      <h2 style={h2}>3. The website and Stacy</h2>
      <p style={p}>The website and Stacy are provided for information and to help you contact and book time with us. Stacy is an AI; her replies are generated automatically and may be inaccurate. Anything that matters, such as pricing, scope or timelines, is confirmed in writing by our team.</p>

      <h2 id="sms" style={h2}>4. Text message (SMS) program terms</h2>
      <div style={callout}>
        <ul style={{ paddingLeft: "22px", margin: 0 }}>
          <li><strong>Program:</strong> Orage AI Agency text messages.</li>
          <li><strong>What you receive:</strong> replies to your inquiry; booking confirmations, reminders and reschedule notices for your sessions; and, if you are a client, project and service updates. Marketing or promotional texts are sent only if you separately agree to receive them.</li>
          <li><strong>How you join:</strong> by entering your mobile number on our website, in a booking form or in a chat with Stacy and agreeing to receive texts, or by texting us first.</li>
          <li><strong>Message frequency varies.</strong> Most people receive no more than 8 messages per month.</li>
          <li><strong>Message and data rates may apply.</strong> Check your mobile plan for details.</li>
          <li><strong>To stop:</strong> reply <strong>STOP</strong> to any message (END, CANCEL, UNSUBSCRIBE, QUIT and similar words also work). You will receive one confirmation and then no more texts unless you join again. You may also opt out by any reasonable means, such as emailing team@orage.agency, and we will honor it promptly and within 10 business days at the latest.</li>
          <li><strong>For help:</strong> reply <strong>HELP</strong> to any message or email <a href="mailto:team@orage.agency" style={link}>team@orage.agency</a>.</li>
          <li><strong>Consent is not a condition of purchase.</strong></li>
          <li><strong>Carriers</strong> are not liable for delayed or undelivered messages.</li>
          <li><strong>Timing:</strong> we send texts between 8:00 a.m. and 8:00 p.m. in your local time, unless you ask us to text you outside those hours.</li>
          <li><strong>Privacy:</strong> we never share your mobile number or text-message consent with third parties or affiliates for marketing. See the <a href="/privacy#sms" style={link}>text-message section of our Privacy Policy</a>.</li>
        </ul>
      </div>
      <p style={p}>You confirm that the mobile number you give us is yours or that you are authorized to use it, and you agree to tell us if you change or give up that number.</p>

      <h2 id="connectors" style={h2}>5. Orage connectors for AI assistants</h2>
      <ul style={ul}>
        <li><strong>Accounts.</strong> Some connectors require an Orage account. Keep your sign-in details secure and tell us right away about any unauthorized use.</li>
        <li><strong>Permissions.</strong> A connector can access only the data and permissions you approve. You can disconnect it at any time in your AI assistant's settings.</li>
        <li><strong>Your instructions.</strong> You are responsible for the requests you make through a connector and for reviewing actions before you confirm them. Tools that change data are labeled and require your confirmation in the AI assistant.</li>
        <li><strong>AI output.</strong> Results produced by AI assistants and our tools may be incomplete or wrong. Review them before relying on them.</li>
        <li><strong>Third-party platforms.</strong> Your use of ChatGPT, Claude or another AI assistant is governed by that provider's terms. Orage is not affiliated with or endorsed by OpenAI, Anthropic or other AI providers.</li>
        <li><strong>Availability.</strong> We may change, suspend or retire a connector, and we may limit use to protect the Services.</li>
      </ul>

      <h2 style={h2}>6. Acceptable use</h2>
      <p style={p}>Do not use the Services to break the law, harm others, send spam, or infringe anyone's rights. Do not try to break, scrape, overload, reverse engineer or get around the security of the Services. Do not submit payment card numbers, government ID numbers, health information, passwords or other sensitive information through the website, Stacy, texts or connectors. We may rate-limit, suspend or block use that breaks these rules.</p>

      <h2 style={h2}>7. Client engagements</h2>
      <p style={p}>If you hire Orage for a project, a separate written agreement governs that work. If that agreement conflicts with these terms, the agreement controls.</p>

      <h2 style={h2}>8. Your content</h2>
      <p style={p}>You keep ownership of the content you send us. You give Orage a limited license to host, process and transmit it only as needed to provide the Services to you, as described in our <a href="/privacy" style={link}>Privacy Policy</a>. We do not use your content to train AI models.</p>

      <h2 style={h2}>9. Intellectual property</h2>
      <p style={p}>The Services, including the site's content, design, code and connectors, are owned by Orage AI Agency LLC. You may share publicly visible content with attribution, but you may not copy, resell or rebrand it.</p>

      <h2 style={h2}>10. Disclaimer</h2>
      <p style={p}>The Services are provided "as is" and "as available," without warranties of any kind, to the extent the law allows. We do not guarantee specific business results. AI-generated content is for information only and is not legal, financial, tax or other professional advice.</p>

      <h2 style={h2}>11. Limitation of liability</h2>
      <p style={p}>To the maximum extent the law allows, Orage is not liable for indirect, incidental, special, consequential or punitive damages, and our total liability for any claim related to the Services is limited to the greater of USD $100 or the amount you paid us for the Services in the 12 months before the claim.</p>

      <h2 style={h2}>12. Indemnity</h2>
      <p style={p}>You agree to defend and hold Orage harmless from claims arising from your misuse of the Services or your breach of these terms.</p>

      <h2 style={h2}>13. Ending use</h2>
      <p style={p}>You may stop using the Services at any time. We may suspend or end your access if you break these terms or if needed to protect the Services or others. Sections that by their nature should survive will survive.</p>

      <h2 style={h2}>14. Governing law</h2>
      <p style={p}>These terms are governed by the laws of the State of Oklahoma and applicable U.S. federal law. Disputes go to the state or federal courts located in Oklahoma County, Oklahoma.</p>

      <h2 style={h2}>15. Changes</h2>
      <p style={p}>We may update these terms. We will update the date above, and if a change is material we will tell you before it takes effect. Continuing to use the Services after that means you accept the updated terms.</p>

      <h2 style={h2}>16. Contact</h2>
      <p>Orage AI Agency LLC · Oklahoma, United States · <a href="mailto:team@orage.agency" style={link}>team@orage.agency</a></p>

      <p style={{ marginTop: "48px" }}>
        <a href="/privacy" style={{ color: "#64748b", textDecoration: "none" }}>Privacy Policy</a>
        <span style={{ color: "#cbd5e1", margin: "0 10px" }}>·</span>
        <a href="/" style={{ color: "#64748b", textDecoration: "none" }}>← Back to home</a>
      </p>
    </main>
  )
}
