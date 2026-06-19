import { useRef, useState } from 'react';
import { topics, type Topic } from '../data/topics';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildQueue(pool: Topic[], lastId: string | null): Topic[] {
  const q = shuffle(pool);
  if (lastId && q.length > 1 && q[0].id === lastId) {
    // move first to end so the same topic doesn't repeat
    q.push(q.shift()!);
  }
  return q;
}

export default function TopicScreen() {
  const [current, setCurrent] = useState<Topic | null>(null);

  const jaPool = topics.filter((t) => t.lang === 'ja');
  const enPool = topics.filter((t) => t.lang === 'en');

  const jaQueue = useRef<Topic[]>([]);
  const enQueue = useRef<Topic[]>([]);
  const lastJaId = useRef<string | null>(null);
  const lastEnId = useRef<string | null>(null);

  function pick(lang: 'ja' | 'en') {
    const pool = lang === 'ja' ? jaPool : enPool;
    if (pool.length === 0) {
      setCurrent({ id: '__empty__', lang, title: 'この言語のお題はまだありません', keywords: [] });
      return;
    }

    const queue = lang === 'ja' ? jaQueue : enQueue;
    const lastId = lang === 'ja' ? lastJaId : lastEnId;

    if (queue.current.length === 0) {
      queue.current = buildQueue(pool, lastId.current);
    }

    const next = queue.current.shift()!;
    lastId.current = next.id;
    setCurrent(next);
  }

  return (
    <div className="card">
      <div className="topic-area">
        {current === null ? (
          <p className="placeholder">下のボタンからお題を選んでください</p>
        ) : (
          <>
            <p className="lang-label">{current.lang === 'ja' ? '日本語' : 'English'}</p>
            <div className="topic-block">
              <p className="section-heading">お題</p>
              <div className="topic-box">{current.title}</div>
            </div>
            {current.keywords.length > 0 && (
              <div className="keywords-block">
                <p className="section-heading">key words &amp; phrases</p>
                <ul className="keywords-list">
                  {current.keywords.map((kw, i) => (
                    <li key={i}>{kw}</li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </div>

      <div className="btn-row">
        <button className="btn btn-ja" onClick={() => pick('ja')}>
          日本語のお題を出す
        </button>
        <button className="btn btn-en" onClick={() => pick('en')}>
          英語のお題を出す
        </button>
      </div>
    </div>
  );
}
