import { useState } from 'react';
import { filterAndSort } from '../lib/posts.js';
import Filters from '../components/Filters.jsx';
import PostCard from '../components/PostCard.jsx';
import PostDetail from '../components/PostDetail.jsx';

const NO_FILTERS = { type: null, audiences: [], orgType: null, district: 'alla', query: '', org: null };

/** Nätverkskartan: the list of organisations, initiatives and events, with filters. */
export default function NetworkMap({ posts, isPublic, onJoin }) {
  const [filters, setFilters] = useState(NO_FILTERS);
  const [sort, setSort] = useState('az');
  const [selectedId, setSelectedId] = useState(null);

  const changeFilters = (changes) => {
    setFilters((f) => ({ ...f, ...changes }));
    setSelectedId(null);
  };

  const results = filterAndSort(posts, { ...filters, sort });
  const selected = posts.find((p) => p.id === selectedId);

  return (
    <main className="page page-map">
      <Filters filters={filters} onChange={changeFilters} onReset={() => changeFilters(NO_FILTERS)} />

      <section aria-label="Resultat" className="results">
        <div className="row gap-12 wrap space-between">
          <strong className="body-sm">{results.length === 1 ? 'Visar 1 post' : `Visar ${results.length} poster`}</strong>
          <div className="row gap-8 center">
            <label htmlFor="sort" className="small muted">
              Sortera
            </label>
            <select id="sort" className="input input-sm" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="az">A–Ö</option>
              <option value="newest">Senast tillagda</option>
              <option value="date">Datum för event</option>
            </select>
          </div>
        </div>
        <div className="note">Event syns i två veckor efter att de har varit. Sedan döljs de.</div>

        {filters.org && (
          <div className="org-filter">
            <span>
              Visar allt från <strong>{filters.org}</strong>
            </span>
            <button className="btn btn-outline btn-sm" onClick={() => changeFilters({ org: null })}>
              Visa alla igen
            </button>
          </div>
        )}

        {selected && (
          <PostDetail
            key={selected.id}
            post={selected}
            posts={posts}
            isPublic={isPublic}
            onClose={() => setSelectedId(null)}
            onOpen={setSelectedId}
            onShowOrg={(org) => {
              setFilters({ ...NO_FILTERS, org });
              setSelectedId(null);
            }}
            onJoin={onJoin}
          />
        )}

        <div className="card-grid">
          {results.map((post) => (
            <PostCard key={post.id} post={post} onOpen={() => setSelectedId(post.id)} />
          ))}
        </div>
        {results.length === 0 && (
          <div className="empty">Inget matchar filtren. Prova att ta bort något filter.</div>
        )}
      </section>
    </main>
  );
}
