import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─── Your 16 snippets ──────────────────────────────────────────────────── */
const SNIPPETS = [
  {
    id: 1,
    filename: 'engineer.py',
    theme: 'Engineering Mindset',
    lang: 'python',
    raw: [
      'def engineer(problem):',
      '    understand(problem)',
      '    design(architecture)',
      '    build(solution)',
      '    validate(results)',
      '    improve(iteratively)',
    ],
  },
  {
    id: 2,
    filename: 'product.py',
    theme: 'Product Development',
    lang: 'python',
    raw: [
      'def create_product(idea):',
      '    research(users)',
      '    architect(system)',
      '    develop(features)',
      '    test(reliability)',
      '    deploy(confidently)',
    ],
  },
  {
    id: 3,
    filename: 'ai_workflow.py',
    theme: 'AI Workflow',
    lang: 'python',
    raw: [
      'def build_ai(data):',
      '    preprocess(data)',
      '    train(model)',
      '    evaluate(results)',
      '    deploy(api)',
      '    learn(feedback)',
    ],
  },
  {
    id: 4,
    filename: 'improvement.py',
    theme: 'Continuous Improvement',
    lang: 'python',
    raw: [
      'while challenge.exists():',
      '    analyze()',
      '    simplify()',
      '    implement()',
      '    optimize()',
    ],
  },
  {
    id: 5,
    filename: 'philosophy.js',
    theme: 'Full Stack Philosophy',
    lang: 'js',
    raw: [
      'const engineer = {',
      '    think,',
      '    design,',
      '    build,',
      '    deploy,',
      '    improve',
      '}',
    ],
  },
  {
    id: 6,
    filename: 'lifecycle.txt',
    theme: 'Software Lifecycle',
    lang: 'flow',
    raw: [
      'Problem',
      '    ↓',
      'Research',
      '    ↓',
      'Architecture',
      '    ↓',
      'Development',
      '    ↓',
      'Deployment',
      '    ↓',
      'Iteration',
    ],
  },
  {
    id: 7,
    filename: 'architecture.txt',
    theme: 'System Architecture',
    lang: 'flow',
    raw: [
      'Client',
      '   │',
      '   ▼',
      'Frontend',
      '   │',
      'REST API',
      '   │',
      'Backend',
      '   │',
      'Database',
    ],
  },
  {
    id: 8,
    filename: 'growth.js',
    theme: 'Growth Mindset',
    lang: 'js',
    raw: [
      'while (learning) {',
      '    build();',
      '    fail();',
      '    improve();',
      '    repeat();',
      '}',
    ],
  },
  {
    id: 9,
    filename: 'craft.py',
    theme: 'Minimal Craftsmanship',
    lang: 'python',
    raw: [
      'def craft():',
      '    think()',
      '    build()',
      '    refine()',
    ],
  },
  {
    id: 10,
    filename: 'builder.py',
    theme: "Builder's Philosophy",
    lang: 'python',
    raw: [
      'if idea:',
      '    build()',
      '',
      'while building:',
      '    learn()',
    ],
  },
  {
    id: 11,
    filename: 'systems.py',
    theme: 'Systems Thinking',
    lang: 'python',
    raw: [
      'def solve(problem):',
      '    observe()',
      '    decompose()',
      '    architect()',
      '    implement()',
      '    iterate()',
    ],
  },
  {
    id: 12,
    filename: 'scale.py',
    theme: 'Scalability',
    lang: 'python',
    raw: [
      'def scale(product):',
      '    automate()',
      '    optimize()',
      '    monitor()',
      '    evolve()',
    ],
  },
  {
    id: 13,
    filename: 'principles.py',
    theme: 'Engineering Principles',
    lang: 'python',
    raw: [
      'principles = [',
      '    "clarity",',
      '    "scalability",',
      '    "simplicity",',
      '    "consistency"',
      ']',
    ],
  },
  {
    id: 14,
    filename: 'system.py',
    theme: 'Software Architecture',
    lang: 'python',
    raw: [
      'System(',
      '    frontend="React",',
      '    backend="Node",',
      '    database="MongoDB",',
      '    ai="TensorFlow"',
      ')',
    ],
  },
  {
    id: 15,
    filename: 'process.py',
    theme: 'Engineering Process',
    lang: 'python',
    raw: [
      'def build(problem):',
      '    understand(problem)',
      '    design(system)',
      '    develop(solution)',
      '    deploy(confidently)',
      '    improve(iteratively)',
    ],
  },
  {
    id: 16,
    filename: 'analytics_pipeline.py',
    theme: 'Data & Analytical Workflow',
    lang: 'python',
    raw: [
      'def analytics_pipeline(dataset):',
      '    ingest(raw_data)',
      '    clean(anomalies)',
      '    query_sql(metrics)',
      '    model_dax(measures)',
      '    visualize(insights)',
    ],
  },
];

/* ─── Keyword sets per language ─────────────────────────────────────────── */
const PY_KEYWORDS  = new Set(['def', 'while', 'if', 'return', 'class', 'import', 'from', 'for', 'in', 'not', 'and', 'or']);
const JS_KEYWORDS  = new Set(['const', 'let', 'var', 'function', 'while', 'if', 'return', 'class']);

/* ─── Render a single line with minimal keyword colouring ───────────────── */
const CodeLine = ({ raw, lang, lineNum }) => {
  const accent  = '#B96A3C';
  const muted   = '#888888';
  const ink     = '#111111';

  /* Flow / diagram lines — render as-is */
  if (lang === 'flow') {
    const isArrow = raw.trim() === '↓' || raw.trim() === '│' || raw.trim() === '▼';
    return (
      <div style={{ display: 'flex', gap: '12px', minHeight: '20px' }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', color: '#CCBFB5', width: '16px', flexShrink: 0, userSelect: 'none', paddingTop: '1px' }}>{raw.trim() ? lineNum : ''}</span>
        <span style={{ color: isArrow ? accent : ink }}>{raw}</span>
      </div>
    );
  }

  /* Python / JS — colour first token if it's a keyword */
  const keywords = lang === 'js' ? JS_KEYWORDS : PY_KEYWORDS;
  const trimmed  = raw.trimStart();
  const leadWS   = raw.slice(0, raw.length - trimmed.length);
  const firstTok = trimmed.split(/[\s(:{]/)[0];
  const isKw     = keywords.has(firstTok);

  /* Comment detection */
  const isComment = trimmed.startsWith('#') || trimmed.startsWith('//');

  return (
    <div style={{ display: 'flex', gap: '12px', minHeight: '20px' }}>
      {/* Line number */}
      <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', color: '#CCBFB5', width: '16px', flexShrink: 0, userSelect: 'none', paddingTop: '1px' }}>
        {raw.trim() === '' ? '' : lineNum}
      </span>
      {/* Content */}
      <span>
        <span>{leadWS}</span>
        {isComment ? (
          <span style={{ color: muted, fontStyle: 'italic' }}>{trimmed}</span>
        ) : isKw ? (
          <>
            <span style={{ color: accent }}>{firstTok}</span>
            <span style={{ color: ink }}>{trimmed.slice(firstTok.length)}</span>
          </>
        ) : (
          <span style={{ color: ink }}>{trimmed}</span>
        )}
      </span>
    </div>
  );
};

/* ─── HeroCodeBlock ─────────────────────────────────────────────────────── */
const HeroCodeBlock = ({ activeRole = 'all' }) => {
  const [activeIdx, setActiveIdx] = useState(() => (activeRole === 'data' ? SNIPPETS.length - 1 : 9));
  const [autoPlay,  setAutoPlay]  = useState(true);
  const snippet = SNIPPETS[activeIdx];

  useEffect(() => {
    if (!autoPlay) return;
    const id = setInterval(() => setActiveIdx(i => (i + 1) % SNIPPETS.length), 5000);
    return () => clearInterval(id);
  }, [autoPlay]);

  const pick = idx => { setActiveIdx(idx); setAutoPlay(false); };

  return (
    <div style={{ width: '100%' }}>

      {/* Theme label + counter */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <AnimatePresence mode="wait">
          <motion.span
            key={snippet.theme}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.28 }}
            style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#B96A3C' }}
          >
            {snippet.theme}
          </motion.span>
        </AnimatePresence>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', color: '#CCBFB5', letterSpacing: '0.04em' }}>
          {String(activeIdx + 1).padStart(2, '0')} / {SNIPPETS.length}
        </span>
      </div>

      {/* Window */}
      <div style={{ border: '1px solid #DDD6CE', background: '#F8F5F1', overflow: 'hidden' }}>

        {/* Chrome bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 14px', borderBottom: '1px solid #DDD6CE', background: '#F0ECE6' }}>
          <div style={{ display: 'flex', gap: '6px' }}>
            {[0,1,2].map(i => <div key={i} style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#DDD6CE' }} />)}
          </div>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', color: '#999', letterSpacing: '0.05em' }}>{snippet.filename}</span>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', color: '#CCBFB5' }}>{snippet.lang}</span>
        </div>

        {/* Code body */}
        <div style={{ padding: '18px 16px 22px', minHeight: '260px' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={snippet.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              style={{ fontFamily: "'DM Mono', monospace", fontSize: '13px', lineHeight: '1.85', letterSpacing: '0.01em' }}
            >
              {snippet.raw.map((line, i) => (
                <CodeLine key={i} raw={line} lang={snippet.lang} lineNum={i + 1} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Dot navigator */}
      <div style={{ display: 'flex', gap: '5px', marginTop: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
        {SNIPPETS.map((s, i) => (
          <button
            key={s.id}
            onClick={() => pick(i)}
            aria-label={`Snippet: ${s.theme}`}
            title={s.theme}
            style={{
              width: i === activeIdx ? '18px' : '6px',
              height: '6px',
              borderRadius: '3px',
              background: i === activeIdx ? '#B96A3C' : '#DDD6CE',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              transition: 'all 0.3s ease',
            }}
          />
        ))}
      </div>

      {/* Auto-play hint */}
      {autoPlay && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '8px' }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#CCBFB5' }}>
            auto · 5s · click dot to pause
          </span>
        </div>
      )}
    </div>
  );
};

export default HeroCodeBlock;
