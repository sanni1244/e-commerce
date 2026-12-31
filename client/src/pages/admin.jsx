import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { reloadItems } from '../components/pickdatabase';
import { PRICE_CHECKED_ON, refreshPrice } from '../components/pricing';

const SERVER_URL = process.env.REACT_APP_SERVER_URL || 'http://localhost:4000';
const PAGE = 40;

// Fields the server's create route accepts.
const toCreateBody = (item) => ({
  productId: item.productId,
  productCategory: item.productCategory || '',
  productSubCategory: item.productSubCategory || '',
  productName: item.productName || '',
  productImg: Array.isArray(item.productImg) ? item.productImg : [item.productImg].filter(Boolean),
  productRatings: Number(item.productRatings) || 0,
  productBrand: item.productBrand || '',
  productType: item.productType || '',
  productPrice: String(item.productPrice || 0),
  productAvailability: String(item.productAvailability !== false && item.productAvailability !== 'false'),
  productDescription: item.productDescription || '',
  aboutItem: item.aboutItem || '',
  itemImage: Array.isArray(item.itemImage) ? item.itemImage : [],
  shippingFee: String(item.shippingFee || 0),
  deliveryTime: String(item.deliveryTime || 7),
});

// Extra fields kept with the record once it is saved.
const extraFields = (item) => {
  const extra = { priceCheckedOn: PRICE_CHECKED_ON };
  if (item.adultOnly) extra.adultOnly = true;
  if (item.addedOn) extra.addedOn = item.addedOn;
  return extra;
};

const parseCsv = (text) => {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i += 1; }
      else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i += 1;
      row.push(cell); rows.push(row); row = []; cell = '';
    } else cell += ch;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows.filter((r) => r.some((c) => c.trim()));
  if (!head) return [];
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h.trim(), (r[i] || '').trim()])));
};

const normaliseUpload = (raw) => {
  const imgs = (value) => (Array.isArray(value) ? value : String(value || '').split('|')).map((v) => String(v).trim()).filter(Boolean);
  return {
    ...raw,
    productId: String(raw.productId || '').trim(),
    productImg: imgs(raw.productImg),
    itemImage: imgs(raw.itemImage),
    productRatings: Number(raw.productRatings) || 0,
    adultOnly: raw.adultOnly === true || raw.adultOnly === 'true',
  };
};

const Admin = () => {
  document.title = "Buyverse: Admin";
  const loggedInUser = localStorage.getItem('loggedInUser');
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [shown, setShown] = useState(PAGE);
  const [busy, setBusy] = useState('');
  const [notice, setNotice] = useState(null);
  const [upload, setUpload] = useState({ items: [], errors: [], done: 0 });

  if (loggedInUser !== "admin") {
    window.location.href = "/";
  }

  const loadProducts = useCallback(async () => {
    const [db, extraMod] = await Promise.all([
      axios.post(`${SERVER_URL}/paste`).then((r) => (Array.isArray(r.data) ? r.data : [])),
      import('../resources/catalogExtra.json').catch(() => ({ default: [] })),
    ]);
    const extra = extraMod.default || extraMod;
    const dbIds = new Set(db.map((item) => item.productId));
    const list = db.filter((item) => !item.hidden).map((item) => ({ ...refreshPrice(item), source: 'database' }))
      .concat(extra.filter((item) => !dbIds.has(item.productId)).map((item) => ({ ...item, source: 'built-in' })));
    setProducts(list);
  }, []);

  const loadComments = useCallback(async () => {
    const r = await axios.get(`${SERVER_URL}/comments`);
    setComments(Array.isArray(r.data) ? r.data : []);
  }, []);

  useEffect(() => {
    Promise.all([loadProducts(), loadComments()])
      .catch(() => setNotice({ type: 'error', text: 'Could not load data from the server. Try again in a moment.' }))
      .finally(() => setLoading(false));
  }, [loadProducts, loadComments]);

  const nameById = useMemo(() => Object.fromEntries(products.map((p) => [p.productId, p.productName])), [products]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (filter === 'suspicious' && !p.suspicious) return false;
      if (filter === 'built-in' && p.source !== 'built-in') return false;
      if (filter === 'database' && p.source !== 'database') return false;
      if (!q) return true;
      return [p.productName, p.productId, p.productCategory, p.productSubCategory, p.productBrand]
        .some((v) => String(v || '').toLowerCase().includes(q));
    });
  }, [products, query, filter]);

  // A built-in item gets its own database record first, so it can be flagged or removed.
  const ensureInDatabase = async (item) => {
    if (item.source === 'database') return;
    try {
      await axios.post(`${SERVER_URL}/items`, toCreateBody(item));
    } catch (error) {
      if (!error.response || error.response.status !== 401) throw error; // 401 means it already exists
    }
  };

  const afterChange = async (text) => {
    await loadProducts();
    reloadItems();
    setNotice({ type: 'success', text });
  };

  const setSuspicious = async (item, flag) => {
    let note = item.suspiciousNote || '';
    if (flag) {
      const entered = window.prompt('What should shoppers be told? (optional)', note || 'Our team is reviewing this listing.');
      if (entered === null) return;
      note = entered.trim();
    }
    setBusy(item.productId);
    try {
      await ensureInDatabase(item);
      await axios.put(`${SERVER_URL}/items/${encodeURIComponent(item.productId)}`, {
        ...toCreateBody(item), ...extraFields(item), productAvailability: true,
        productPrice: item.productPrice, suspicious: flag, suspiciousNote: flag ? note : '',
      });
      await afterChange(flag ? `“${item.productName}” is marked as suspicious.` : `The warning on “${item.productName}” is removed.`);
    } catch (error) {
      setNotice({ type: 'error', text: `Could not update “${item.productName}”.` });
    } finally {
      setBusy('');
    }
  };

  const deleteProduct = async (item) => {
    if (!window.confirm(`Delete “${item.productName}”? Shoppers will no longer see it.`)) return;
    setBusy(item.productId);
    try {
      if (item.source === 'database' && !item.addedOn) {
        await axios.delete(`${SERVER_URL}/items/${encodeURIComponent(item.productId)}`);
      } else {
        // Built-in items stay in the site's code, so a hidden database record takes them off the store.
        await ensureInDatabase(item);
        await axios.put(`${SERVER_URL}/items/${encodeURIComponent(item.productId)}`, {
          ...toCreateBody(item), ...extraFields(item), productAvailability: true, productPrice: item.productPrice, hidden: true,
        });
      }
      await afterChange(`“${item.productName}” is deleted.`);
    } catch (error) {
      setNotice({ type: 'error', text: `Could not delete “${item.productName}”.` });
    } finally {
      setBusy('');
    }
  };

  const deleteComment = async (comment) => {
    if (!window.confirm(`Delete this comment by ${comment.loggedInUser}?`)) return;
    setBusy(comment._id);
    try {
      await axios.delete(`${SERVER_URL}/comments/${comment._id}`);
      await loadComments();
      setNotice({ type: 'success', text: 'The comment is deleted.' });
    } catch (error) {
      setNotice({ type: 'error', text: 'Could not delete that comment.' });
    } finally {
      setBusy('');
    }
  };

  const readUpload = async (file) => {
    if (!file) return;
    const text = await file.text();
    let rows = [];
    try {
      rows = file.name.toLowerCase().endsWith('.json') ? JSON.parse(text) : parseCsv(text);
      if (!Array.isArray(rows)) rows = [rows];
    } catch (e) {
      setUpload({ items: [], errors: ['That file could not be read. Use a .csv or .json file.'], done: 0 });
      return;
    }
    const existing = new Set(products.map((p) => p.productId));
    const errors = [];
    const items = rows.map(normaliseUpload).filter((item, i) => {
      if (!item.productId || !item.productName || !item.productPrice) { errors.push(`Row ${i + 1}: productId, productName and productPrice are needed.`); return false; }
      if (existing.has(item.productId)) { errors.push(`Row ${i + 1}: ${item.productId} already exists.`); return false; }
      return true;
    });
    setUpload({ items, errors, done: 0 });
  };

  const sendUpload = async () => {
    let done = 0;
    const errors = [...upload.errors];
    setBusy('upload');
    for (const item of upload.items) {
      try {
        await axios.post(`${SERVER_URL}/items`, toCreateBody(item));
        await axios.put(`${SERVER_URL}/items/${encodeURIComponent(item.productId)}`, {
          ...toCreateBody(item), productAvailability: true, productPrice: item.productPrice,
          priceCheckedOn: PRICE_CHECKED_ON, ...(item.adultOnly ? { adultOnly: true } : {}),
        });
        done += 1;
        setUpload((u) => ({ ...u, done }));
      } catch (error) {
        errors.push(`${item.productId}: the server refused it.`);
      }
    }
    setBusy('');
    setUpload({ items: [], errors, done });
    await afterChange(`${done} ${done === 1 ? 'product was' : 'products were'} added.`);
  };

  return (
    <div className="admin-dash">
      <h1 className="page-title">Admin</h1>
      <p className="page-subtitle">{products.length} products · {comments.length} comments</p>

      <div className="admin-tabs" role="tablist" aria-label="Admin sections">
        {[['products', 'Products'], ['add', 'Add products'], ['comments', 'Comments']].map(([key, label]) => (
          <button key={key} type="button" role="tab" aria-selected={tab === key}
            className={`admin-tab${tab === key ? ' is-active' : ''}`} onClick={() => setTab(key)}>{label}</button>
        ))}
      </div>

      {notice && <p className={`admin-notice ${notice.type}`} role="status">{notice.text}</p>}
      {loading && <p className="admin-empty">Loading…</p>}

      {!loading && tab === 'products' && (
        <section aria-label="Products">
          <div className="admin-toolbar">
            <label className="sr-only" htmlFor="admin-search">Search products</label>
            <input id="admin-search" type="search" placeholder="Search by name, ID, brand or category"
              value={query} onChange={(e) => { setQuery(e.target.value); setShown(PAGE); }} />
            <label className="sr-only" htmlFor="admin-filter">Show</label>
            <select id="admin-filter" value={filter} onChange={(e) => { setFilter(e.target.value); setShown(PAGE); }}>
              <option value="all">All products</option>
              <option value="suspicious">Marked suspicious</option>
              <option value="database">Saved in database</option>
              <option value="built-in">Built-in catalogue</option>
            </select>
          </div>
          <p className="admin-count">{visible.length} shown</p>
          <ul className="admin-list">
            {visible.slice(0, shown).map((item) => (
              <li key={item.productId} className="admin-row">
                <div className="admin-row-info">
                  <Link to={`/items?item=${encodeURIComponent(item.productId)}`} className="admin-row-name">{item.productName}</Link>
                  <span className="admin-row-meta">
                    {item.productId} · {item.productSubCategory} · ₦{Number(item.productPrice || 0).toLocaleString()}
                    {item.source === 'built-in' ? ' · built-in' : ''}
                  </span>
                  {item.suspicious && <span className="admin-flag">Marked suspicious{item.suspiciousNote ? `: ${item.suspiciousNote}` : ''}</span>}
                </div>
                <div className="admin-row-actions">
                  {item.source === 'database' && <Link to={`/edit?myid=${encodeURIComponent(item.productId)}`}>Edit</Link>}
                  <button type="button" disabled={busy === item.productId} onClick={() => setSuspicious(item, !item.suspicious)}>
                    {item.suspicious ? 'Clear warning' : 'Mark suspicious'}
                  </button>
                  <button type="button" className="danger" disabled={busy === item.productId} onClick={() => deleteProduct(item)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
          {visible.length > shown && (
            <button type="button" className="button admin-more" onClick={() => setShown(shown + PAGE)}>Show more</button>
          )}
        </section>
      )}

      {!loading && tab === 'add' && (
        <section aria-label="Add products" className="admin-add">
          <div className="admin-card">
            <h2>Add one product</h2>
            <p>Fill in the product form with its name, price, category and picture links.</p>
            <Link to="/create" className="button">Open the product form</Link>
          </div>
          <div className="admin-card">
            <h2>Upload many products</h2>
            <p>Choose a .csv or .json file. Each row needs productId, productName and productPrice. You can also give productCategory, productSubCategory, productBrand, productType, productDescription, productImg (several links separated by |), shippingFee, deliveryTime and adultOnly.</p>
            <label className="admin-file">
              <span>Choose file</span>
              <input type="file" accept=".csv,.json,text/csv,application/json" onChange={(e) => readUpload(e.target.files[0])} />
            </label>
            {upload.items.length > 0 && (
              <>
                <p>{upload.items.length} products are ready to add{busy === 'upload' ? ` (${upload.done} added so far)` : ''}.</p>
                <button type="button" className="button" disabled={busy === 'upload'} onClick={sendUpload}>Add {upload.items.length} products</button>
              </>
            )}
            {upload.errors.length > 0 && (
              <ul className="admin-errors">{upload.errors.slice(0, 20).map((e) => <li key={e}>{e}</li>)}</ul>
            )}
          </div>
        </section>
      )}

      {!loading && tab === 'comments' && (
        <section aria-label="Comments">
          {comments.length === 0 && <p className="admin-empty">No comments yet.</p>}
          <ul className="admin-list">
            {[...comments].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map((c) => (
              <li key={c._id} className="admin-row">
                <div className="admin-row-info">
                  <span className="admin-row-name">{c.loggedInUser} · {c.rating}★</span>
                  <span className="admin-row-meta">
                    On <Link to={`/items?item=${encodeURIComponent(c.itemId)}`}>{nameById[c.itemId] || c.itemId}</Link>
                    {c.createdAt ? ` · ${new Date(c.createdAt).toDateString()}` : ''}
                  </span>
                  <p className="admin-comment">{c.comment}</p>
                </div>
                <div className="admin-row-actions">
                  <button type="button" className="danger" disabled={busy === c._id} onClick={() => deleteComment(c)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default Admin;
