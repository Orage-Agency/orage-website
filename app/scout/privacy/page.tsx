import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Scout by Orage — Privacy Policy",
  description: "How Scout by Orage handles your data in the Scout apps and in the Scout connector for ChatGPT, Claude and other AI assistants.",
  alternates: { canonical: "/scout/privacy" },
}

const h2 = { fontSize: "20px", fontWeight: 700, marginTop: "32px", marginBottom: "12px" } as const
const p = { marginBottom: "20px" } as const
const ul = { paddingLeft: "22px", marginBottom: "20px" } as const
const link = { color: "#B68039" } as const

export default function ScoutPrivacyPage() {
  return (
    <main style={{ maxWidth: "780px", margin: "0 auto", padding: "80px 24px 120px", color: "#1a1a1a", fontFamily: "var(--font-main)", lineHeight: 1.65 }}>
      <h1 style={{ fontSize: "32px", fontWeight: 800, letterSpacing: "0.01em", marginBottom: "8px" }}>Scout by Orage — Privacy Policy</h1>
      <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "40px" }}>Last updated: December 9, 2026</p>

      <section style={{ marginBottom: "32px" }}>
        <p>This policy explains what Scout by Orage does with your data, why, and what you can do about it. It covers the Scout apps (iPhone, Apple Watch, desktop and web at scout.orage.agency) and the Scout connector you can add to AI assistants such as ChatGPT and Claude.</p>
      </section>

      <h2 style={h2}>1. Who we are</h2>
      <p style={p}>Scout is made by Orage AI Agency LLC ("Orage," "we," "us"), an Oklahoma limited liability company. You can reach us at <a href="mailto:team@orage.agency" style={link}>team@orage.agency</a>.</p>

      <h2 style={h2}>2. What Scout is</h2>
      <p style={p}>Scout is a workspace for your company's AI agents. The iPhone and Apple Watch app is a client of Scout HQ, our server. It uses the same Scout account as the Scout desktop app and the web app at <a href="https://scout.orage.agency" target="_blank" rel="noopener noreferrer" style={link}>scout.orage.agency</a>. The Apple Watch app uses the sign-in of Scout on your paired iPhone.</p>

      <h2 style={h2}>3. Data we process</h2>
      <ul style={ul}>
        <li><strong>Account data</strong> — your name, email address, Scout account ID and the company you belong to, with your role in it. Your company's admin may add your name and email when they invite you.</li>
        <li><strong>Content you send</strong> — the messages you write to Scout and your agents, files and photos you attach, pictures you take with the camera, your answers to agent questions, agent instructions and things you teach an agent.</li>
        <li><strong>Voice</strong> — when you use voice typing, Apple's speech recognition turns your speech into text, on your device when it can, otherwise through Apple's speech service. Scout sends only the text, as part of your message. We do not receive your audio.</li>
        <li><strong>Notes</strong> — notes you write or dictate stay on your iPhone or Apple Watch. A note is sent to an agent only when you choose to send it.</li>
        <li><strong>Connected apps</strong> — if you connect an account, such as Google (Gmail, Calendar) or another app through Composio, your agents can read and use data from that account to do the tasks you ask for. Nothing is connected unless you connect it, and you can disconnect at any time. Before an agent changes something outside Scout, like sending an email, Scout asks you to confirm.</li>
        <li><strong>Usage and cost records</strong> — a record of the AI work done for you: which agent and model ran, when, how long it took, and what it cost. Your company's admins can see usage and cost for their company.</li>
        <li><strong>Diagnostics</strong> — when something goes wrong, the app notes it on your device. If you tap "Send a report" in Profile &amp; Settings &gt; Diagnostics, we receive the part of the app, a code word for the error, the time, and the app and iOS version. Reports never include your chats, voice or files.</li>
      </ul>
      <p style={p}>Scout asks for the microphone, speech recognition and camera only when you use voice typing or take a photo. Scout does not collect your location, contacts, health data or advertising identifier.</p>

      <h2 style={h2}>4. How AI is used</h2>
      <p style={p}>Your messages, attachments and the notes you send are sent to Scout HQ and processed by AI models to produce answers and do the work you ask for.</p>
      <ul style={ul}>
        <li><strong>Agents</strong> run on Anthropic's Claude models (Haiku, Sonnet and Opus). Some agents run on a computer your company has connected to Scout, and your messages to those agents are processed there.</li>
        <li><strong>Scout</strong> (the Ask Scout chat) uses Anthropic's Claude Opus for Work and Scout Ultra when your company's plan includes it. Fast mode in the Scout chat uses a quicker model from DeepSeek.</li>
        <li><strong>Backup</strong> — when Claude is not available or not included in your company's plan, Scout HQ uses other model providers instead (DeepSeek, or Z.AI's GLM). Scout HQ reaches the models for the Scout chat through OpenRouter, a service that passes requests to model providers.</li>
      </ul>
      <p style={p}>Your company's admin can decide which AI providers each person can use. Scout asks for your permission in the app before your first message is sent to AI.</p>

      <h2 id="connector" style={{ ...h2, scrollMarginTop: "24px" }}>5. Scout in ChatGPT, Claude and other AI assistants</h2>
      <p style={p}>You can connect Scout to an AI assistant such as ChatGPT or Claude through the Scout connector (an MCP server). Then you can ask the assistant to list your agents, give an agent a task, check on a task, read a Scout conversation, or use the apps you connected in Scout.</p>
      <ul style={ul}>
        <li><strong>Sign-in and permissions</strong> — you connect by signing in to your Scout account (OAuth). You see the permissions the connector asks for before you approve them. The assistant never receives your Scout password.</li>
        <li><strong>What Scout receives</strong> — only what the assistant sends to a Scout tool when you ask it to use Scout, such as the text of a task, a conversation or task ID, or the details of an app action. Scout does not receive or read your other chats, your assistant's memory, or files you did not send to a Scout tool.</li>
        <li><strong>What Scout sends back</strong> — only the result of that request, such as your agents, a task's status, an agent's reply, or the data an app action returns.</li>
        <li><strong>Connected apps</strong> — app actions run through the accounts you connected in Scout, under your permissions. Actions that change something, like sending an email or a message, are labeled as such, and the assistant asks you to confirm before they run.</li>
        <li><strong>What is stored</strong> — a task you give an agent through the connector is saved as a Scout conversation in your account, just like a task you start in the app, and is kept as described in section 8. Technical records of connector requests (time, tool and result status) are kept for security and troubleshooting for up to 90 days.</li>
        <li><strong>Your control</strong> — you can disconnect Scout at any time in your assistant's settings. Disconnecting revokes the connector's access. You can delete conversations and your account as described in section 10.</li>
      </ul>
      <p style={p}>We do not use data from the connector for advertising, to build profiles about you, or to train AI models. Do not send payment card numbers, government ID numbers, health information or passwords through the connector. The AI assistant handles your conversation under its own privacy policy. Scout is not affiliated with or endorsed by OpenAI or Anthropic.</p>

      <h2 style={h2}>6. How we use your data</h2>
      <ul style={ul}>
        <li>To sign you in and run Scout: send your messages to your agents, show their answers, and keep your chats, agents and settings in sync across your devices.</li>
        <li>To show usage and cost to you and your company's admins.</li>
        <li>To fix problems you report.</li>
        <li>We do <strong>not</strong> show ads, track you across other apps or websites, or sell your data.</li>
      </ul>

      <h2 style={h2}>7. Who we share it with</h2>
      <p style={p}>Only with the service providers we need to run Scout:</p>
      <ul style={ul}>
        <li>Hosting and infrastructure providers that run Scout HQ and store its data.</li>
        <li>AI model providers that process your content to produce answers: Anthropic, and for Fast answers in the Scout chat or as a backup, DeepSeek and Z.AI through OpenRouter.</li>
        <li>Google and Composio, only when you connect an account through them.</li>
      </ul>
      <p style={p}>People in your own company can see what is shared in your company's workspace, such as sessions you share and things you teach an agent. We may also share data if the law requires it.</p>
      <p style={p}>Scout's use of information received from Google APIs follows the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer" style={link}>Google API Services User Data Policy</a>, including the Limited Use requirements.</p>

      <h2 style={h2}>8. Retention</h2>
      <p style={p}>We keep your account data and content while your account is active. You can clear a chat's history in the app, and your company's admins can remove members and taught entries. When you delete your account, we delete your account and the personal data linked to it within 30 days, unless the law requires us to keep something longer. Content you shared with your company's workspace may stay with that workspace until your company's admin removes it.</p>

      <h2 style={h2}>9. Security</h2>
      <p style={p}>The app talks to Scout HQ over encrypted connections (HTTPS). Your sign-in is kept in your device's Keychain. Inside your company, access is limited by the roles your admin sets. No system is perfectly secure, but we work to protect your data.</p>

      <h2 style={h2}>10. Your rights and account deletion</h2>
      <p style={p}>You can ask us to access, correct or delete the data we hold about you. You can delete your account in the app: Profile &amp; Settings &gt; Delete account &gt; Delete my account. You can also email <a href="mailto:team@orage.agency" style={link}>team@orage.agency</a> from the email on your account, and we will respond within 30 days.</p>

      <h2 style={h2}>11. Children</h2>
      <p style={p}>Scout is a business tool. It is not for children under 13. If you believe a child has given us data, contact us and we will delete it.</p>

      <h2 style={h2}>12. Changes</h2>
      <p style={p}>If we change this policy, we will update the date above. If the change is important, we will also tell you in the app or by email.</p>

      <h2 style={h2}>13. Contact</h2>
      <p>Orage AI Agency LLC · Oklahoma · <a href="mailto:team@orage.agency" style={link}>team@orage.agency</a></p>

      <p style={{ marginTop: "48px" }}>
        <a href="/scout/support" style={{ color: "#64748b", textDecoration: "none" }}>Scout support</a>
        <span style={{ color: "#cbd5e1", margin: "0 10px" }}>·</span>
        <a href="/terms" style={{ color: "#64748b", textDecoration: "none" }}>Terms</a>
        <span style={{ color: "#cbd5e1", margin: "0 10px" }}>·</span>
        <a href="/" style={{ color: "#64748b", textDecoration: "none" }}>← Back to home</a>
      </p>
    </main>
  )
}
