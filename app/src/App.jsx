import { useState } from 'react';
import { POSTS, CURRENT_MEMBER } from './data/sampleData.js';
import PrototypeBar from './components/PrototypeBar.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import StartPage from './views/StartPage.jsx';
import NetworkMap from './views/NetworkMap.jsx';
import Join from './views/Join.jsx';
import Members from './views/Members.jsx';
import MyPages from './views/MyPages.jsx';
import Admin from './views/Admin.jsx';
import Privacy from './views/Privacy.jsx';

// mode: who is looking at the site in the prototype
//   'public' = visitor, 'member' = logged-in member, 'admin' = administrator
// view: 'start' | 'map' | 'join' | 'members' | 'mine' | 'admin' | 'privacy'

const CLOSED_FORM = { open: false, editId: null, type: 'Initiativ', name: '' };

export default function App() {
  const [mode, setMode] = useState('public');
  const [view, setView] = useState('start');
  const [posts, setPosts] = useState(POSTS);
  const [form, setForm] = useState(CLOSED_FORM);
  const [notice, setNotice] = useState(null); // 'sent' | 'deleted' | null
  const [joinKey, setJoinKey] = useState(0);

  const go = (v) => {
    setView(v);
    setNotice(null);
    window.scrollTo(0, 0);
  };

  const pickMode = (m) => {
    let v = view;
    if (m === 'public' && ['members', 'mine', 'admin'].includes(v)) v = 'map';
    if (m === 'member' && ['admin', 'join'].includes(v)) v = 'mine';
    if (m === 'admin' && ['mine', 'join'].includes(v)) v = 'admin';
    setMode(m);
    go(v);
  };

  const goJoin = () => {
    setMode('public');
    setJoinKey((k) => k + 1); // restart the sign-up flow at step 1
    go('join');
  };

  const updatePost = (id, changes) =>
    setPosts((ps) => ps.map((p) => (p.id === id ? { ...p, ...changes } : p)));
  const removePost = (id) => setPosts((ps) => ps.filter((p) => p.id !== id));

  const openForm = (type = 'Initiativ', post = null) => {
    setForm({ open: true, editId: post ? post.id : null, type: post ? post.type : type, name: post ? post.name : '' });
    setNotice(null);
  };
  const closeForm = () => setForm(CLOSED_FORM);

  // After sign-up: go to My pages with the form open for the chosen type.
  const startFirstPost = (type) => {
    setMode('member');
    go('mine');
    openForm(type);
  };

  const submitForm = () => {
    const name = form.name.trim();
    if (form.editId) {
      setPosts((ps) =>
        ps.map((p) => (p.id === form.editId ? { ...p, name: name || p.name, status: 'pending', comment: '' } : p)),
      );
    } else {
      setPosts((ps) => {
        const id = Math.max(0, ...ps.map((p) => p.id)) + 1;
        const title = name || 'Ny post från Grannkraft';
        const post = {
          id,
          mine: true,
          type: form.type,
          name: title,
          org: form.type === 'Organisation' ? title : CURRENT_MEMBER.org,
          orgType: 'Idéburen sektor',
          audiences: ['Alla'],
          district: 'Rosengård',
          address: '',
          description: 'En ny post som just skickats in.',
          status: 'pending',
        };
        if (form.type === 'Event') {
          post.date = '2026-12-20 13:00';
          post.end = '15:00';
        }
        return [...ps, post];
      });
    }
    closeForm();
    setNotice('sent');
  };

  const pendingCount = posts.filter((p) => p.status === 'pending').length;

  return (
    <div className="app">
      <PrototypeBar mode={mode} onPickMode={pickMode} />
      <Header mode={mode} view={view} pendingCount={pendingCount} onNavigate={go} />

      {view === 'start' && <StartPage isPublic={mode === 'public'} onExplore={() => go('map')} onJoin={goJoin} />}

      {view === 'map' && <NetworkMap posts={posts} isPublic={mode === 'public'} onJoin={goJoin} />}

      {view === 'join' && (
        <Join
          key={joinKey}
          onShowPrivacy={() => go('privacy')}
          onStartPost={startFirstPost}
          onSkip={() => {
            setMode('member');
            go('map');
          }}
        />
      )}

      {view === 'members' && <Members />}

      {view === 'mine' && (
        <MyPages
          posts={posts.filter((p) => p.mine)}
          form={form}
          notice={notice}
          onFormChange={(changes) => setForm((f) => ({ ...f, ...changes }))}
          onNewPost={() => openForm()}
          onEditPost={(post) => openForm(post.type, post)}
          onCloseForm={closeForm}
          onSubmitForm={submitForm}
          onDeletePost={(id) => {
            removePost(id);
            closeForm();
            setNotice('deleted');
          }}
          onClearNotice={() => setNotice(null)}
        />
      )}

      {view === 'admin' && (
        <Admin
          posts={posts}
          onApprove={(id) => updatePost(id, { status: 'ok' })}
          onReturn={(id, comment) => updatePost(id, { status: 'returned', comment: comment || 'Se över texten' })}
          onRemove={removePost}
        />
      )}

      {view === 'privacy' && <Privacy />}

      <Footer onShowPrivacy={() => go('privacy')} />
    </div>
  );
}
