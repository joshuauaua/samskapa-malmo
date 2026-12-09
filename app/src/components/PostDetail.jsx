import { useState } from 'react';
import { EXAMPLE_CONTACT, REAL_CONTACT_PLACEHOLDER } from '../data/sampleData.js';
import { connectionsOf, formatDate } from '../lib/posts.js';
import TypeBadge from './TypeBadge.jsx';

/** The open post. Contact person and collaborations are only shown to logged-in members. */
export default function PostDetail({ post, posts, isPublic, onClose, onOpen, onShowOrg, onJoin }) {
  const [showConnections, setShowConnections] = useState(false);

  const contact = post.real ? REAL_CONTACT_PLACEHOLDER : EXAMPLE_CONTACT;
  const web = post.web || contact.web;
  const meta = [
    post.type === 'Organisation' ? '' : `av ${post.org}`,
    post.orgType,
    `Målgrupp: ${post.audiences.join(', ')}`,
    formatDate(post),
  ]
    .filter(Boolean)
    .join(' · ');
  const canShowConnections = !isPublic && post.type !== 'Event';
  const connections = connectionsOf(post.id, posts);

  return (
    <article className="post-detail">
      <div className="row gap-12 space-between">
        <TypeBadge type={post.type} />
        <button className="icon-btn" aria-label="Stäng" onClick={onClose}>
          ×
        </button>
      </div>
      <h2 className="h-detail">{post.name}</h2>
      <div className="small muted">{meta}</div>
      <p className="body detail-text">{post.description}</p>

      <div className="detail-facts">
        <div>
          <div className="fact-label">Webb</div>
          <a href="#">{web}</a>
        </div>
        <div>
          <div className="fact-label">Plats</div>
          <div>{post.district}</div>
          <div>{post.address}</div>
        </div>
        {!isPublic && (
          <div>
            <div className="fact-label">
              Kontaktperson <span className="hint">(syns bara för medlemmar)</span>
            </div>
            <div>{contact.contact}</div>
            <div>{contact.email}</div>
            <div>{contact.phone}</div>
          </div>
        )}
      </div>

      {isPublic && (
        <div className="locked">
          <span>Kontaktperson och samarbeten syns för nätverkets medlemmar.</span>
          <button className="btn btn-outline" onClick={onJoin}>
            Gå med eller logga in
          </button>
        </div>
      )}

      <div className="row gap-10 wrap">
        <button className="btn btn-primary" onClick={() => onShowOrg(post.org)}>
          Visa allt från {post.org}
        </button>
        {canShowConnections && (
          <button className="btn btn-outline" aria-expanded={showConnections} onClick={() => setShowConnections((v) => !v)}>
            {showConnections ? 'Dölj samarbeten' : 'Visa samarbeten'}
          </button>
        )}
      </div>

      {canShowConnections && showConnections && (
        <div className="connections">
          <div className="label">
            Samarbetar med <span className="hint">(högst 8 visas, båda parter har sagt ja)</span>
          </div>
          <div className="row gap-8 wrap">
            {connections.map((c) => (
              <button key={c.id} className="chip" onClick={() => onOpen(c.id)}>
                {c.name}
              </button>
            ))}
          </div>
          {connections.length === 0 && <div className="small muted">Inga samarbeten är inlagda än.</div>}
        </div>
      )}
    </article>
  );
}
