import { formatDate, isPast, shorten } from '../lib/posts.js';
import TypeBadge from './TypeBadge.jsx';

export default function PostCard({ post, onOpen }) {
  const date = formatDate(post);
  return (
    <article className="post-card">
      <div className="row gap-8 space-between center">
        <TypeBadge type={post.type} />
        <span className="small muted">{post.district}</span>
      </div>
      <h3 className="h-post">{post.name}</h3>
      <div className="small muted">
        {post.type === 'Organisation' ? '' : `av ${post.org} · `}
        {post.orgType}
      </div>
      {date && <div className="event-date">{date}</div>}
      {isPast(post) && <div className="tag-past">Har varit</div>}
      <p className="body-xs">{shorten(post.description)}</p>
      <div className="small">Målgrupp: {post.audiences.join(', ')}</div>
      <button className="btn btn-outline btn-sm push-down" onClick={onOpen}>
        Visa mer
      </button>
    </article>
  );
}
