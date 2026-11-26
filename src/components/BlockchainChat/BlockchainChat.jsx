import { MessageSquareCode, ShieldCheck } from 'lucide-react';
import './BlockchainChat.css';

const BlockchainChat = () => {
  return (
    <section
      className="blockchain-chat section"
      id="blockchain-chat"
      data-ambient="rgba(167, 139, 250, 0.18)"
      data-ambient-secondary="rgba(34, 211, 238, 0.14)"
    >
      <div className="section-header-row" data-animate="reveal">
        <div>
          <div className="section-kicker">
            <span className="section-kicker-dot" />
            <span>Signature Engineering Highlights</span>
          </div>
          <h2 className="section-title">
            Web3 UX <span className="section-title-serif">&amp;</span> Security Architecture
          </h2>
        </div>
      </div>

      <div className="highlights-duo" data-animate="stagger-group">
        <article className="blockchain-chat-card" data-animate="stagger-item">
          <div className="highlight-card-icon">
            <MessageSquareCode size={22} />
          </div>
          <h3>Blockchain Chat Transactions</h3>
          <p className="blockchain-chat-lead">
            Initiating <strong>crypto transfers</strong> and <strong>cross-chain swaps</strong>{' '}
            directly inside a conversational messaging flow.
          </p>
          <p>
            Blends real-time chat UX with secure on-chain execution in React Native—allowing users
            to verify quotes, sign transactions, and swap tokens across networks without leaving
            the conversation.
          </p>
        </article>

        <article className="blockchain-chat-card blockchain-chat-card-cyan" data-animate="stagger-item">
          <div className="highlight-card-icon highlight-card-icon-cyan">
            <ShieldCheck size={22} />
          </div>
          <h3>Regulated Compliance &amp; PII Encryption</h3>
          <p className="blockchain-chat-lead">
            Enterprise <strong>UK DVLA ADD</strong> verification, <strong>AES-256 PII</strong>{' '}
            encryption, and <strong>dual-JWT</strong> authentication in Next.js + Prisma.
          </p>
          <p>
            Engineered for Creda Logistics &amp; Nova Logistics with role-separated Driver and
            Admin portals, photocard audit queues, PostgreSQL persistence, and 15-minute SLA
            quote workflows.
          </p>
        </article>
      </div>
    </section>
  );
};

export default BlockchainChat;
