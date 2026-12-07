import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { bots } from '../data/bots';
import { actionItems, stages, countByStatus } from '../data/actions';
import { registry, systemRule, handoffFields } from '../data/system';
import { divisions, divisionsByGroup, DIVISION_COUNT, countByDivisionStatus } from '../data/divisions';
import {
  ENROLLMENTS,
  TRACK_LABELS,
  TRACK_DESCRIPTIONS,
  CORE_MODULES,
  enrollmentStats,
  type TrainingTrack,
} from '../data/bootcamp';

type TabId =
  | 'dashboard'
  | 'actions'
  | 'bots'
  | 'divisions'
  | 'bootcamp'
  | 'stages'
  | 'orchestrator'
  | 'system'
  | 'command';

const tabs: { id: TabId; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'actions', label: 'Actions' },
  { id: 'bots', label: 'Bots' },
  { id: 'divisions', label: 'Divisions' },
  { id: 'bootcamp', label: 'Bootcamp' },
  { id: 'stages', label: 'Stages' },
  { id: 'orchestrator', label: 'Orchestrator' },
  { id: 'system', label: 'System' },
  { id: 'command', label: 'Command Center' },
];

const OWN_PAGES = 'https://ireanjordan24.github.io/Dreamcobots-Grok-Revolutionary';
const ORG_PAGES = 'https://dreamco-technologies.github.io/Dreamcobots';

const TRACKS: TrainingTrack[] = ['token', 'tokenizer', 'weights', 'benchmark'];

const EmpireHQ: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [filterOwner, setFilterOwner] = useState<string>('all');
  const [divisionGroup, setDivisionGroup] = useState<string>('all');
  const [bootTrack, setBootTrack] = useState<TrainingTrack | 'all'>('all');

  const highPriorityCount = useMemo(
    () => actionItems.filter((item) => item.priority === 'High' && item.status !== 'done').length,
    [],
  );

  const doneCount = countByStatus('done');
  const doingCount = countByStatus('doing');
  const todoCount = countByStatus('todo');
  const bootStats = enrollmentStats();
  const grouped = useMemo(() => divisionsByGroup(), []);
  const groupNames = useMemo(() => Object.keys(grouped).sort(), [grouped]);

  const filteredActions = useMemo(() => {
    if (filterOwner === 'all') return actionItems;
    return actionItems.filter((a) => a.ownerId === filterOwner);
  }, [filterOwner]);

  const filteredDivisions = useMemo(() => {
    if (divisionGroup === 'all') return divisions;
    return divisions.filter((d) => d.group === divisionGroup);
  }, [divisionGroup]);

  const filteredEnrollments = useMemo(() => {
    if (bootTrack === 'all') return ENROLLMENTS;
    return ENROLLMENTS.filter((e) => e.tracks.includes(bootTrack));
  }, [bootTrack]);

  const faces = registry.filter((r) => r.kind === 'face');
  const agents = registry.filter((r) => r.kind === 'agent');
  const notes = registry.filter((r) => r.kind === 'note');

  return (
    <main className="dashboard">
      <header className="hero">
        <p className="eyebrow">DreamCoBots Empire HQ</p>
        <h1>Command center for bots, divisions, and bootcamp training</h1>
        <p className="heroCopy">
          {DIVISION_COUNT} divisions enrolled in Bootcamp for token, tokenizer, model-weight, and
          benchmark training. Four specialist faces, one plugin registry, C competition engine on
          main. Nothing from the original repo was erased.
        </p>
        <div className="heroActions">
          <Link to="/chat" className="primaryBtn">
            Text BuddyAI
          </Link>
          <button type="button" className="secondaryBtn" onClick={() => setActiveTab('divisions')}>
            {DIVISION_COUNT} Divisions
          </button>
          <button type="button" className="secondaryBtn" onClick={() => setActiveTab('bootcamp')}>
            Open Bootcamp
          </button>
          <Link to="/command-center" className="secondaryBtn">
            Command Center
          </Link>
        </div>
      </header>

      <nav className="tabBar tabBarWide" aria-label="Empire HQ sections">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={activeTab === tab.id ? 'tab activeTab' : 'tab'}
            onClick={() => setActiveTab(tab.id)}
            type="button"
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {activeTab === 'dashboard' && (
        <section className="panelGrid" aria-label="Empire dashboard">
          <article className="statPanel">
            <span className="statValue">{DIVISION_COUNT}</span>
            <span className="statLabel">Divisions</span>
          </article>
          <article className="statPanel">
            <span className="statValue">{bots.length}</span>
            <span className="statLabel">Specialist bots</span>
          </article>
          <article className="statPanel">
            <span className="statValue">{bootStats.total}</span>
            <span className="statLabel">Bootcamp enrolled</span>
          </article>
          <article className="statPanel">
            <span className="statValue">{countByDivisionStatus('Online') + countByDivisionStatus('Active')}</span>
            <span className="statLabel">Online / Active</span>
          </article>
          <article className="statPanel">
            <span className="statValue">{countByDivisionStatus('Bootcamp')}</span>
            <span className="statLabel">In bootcamp</span>
          </article>
          <article className="statPanel">
            <span className="statValue">{highPriorityCount}</span>
            <span className="statLabel">Open high priority</span>
          </article>
          <article className="widePanel">
            <h2>Production path</h2>
            <p>
              Done: {doneCount} · Doing: {doingCount} · Todo: {todoCount}. {systemRule} All{' '}
              {DIVISION_COUNT} divisions are enrolled in Bootcamp HQ (token · tokenizer · weights ·
              benchmark). Enable GitHub Pages (Settings → Pages → Source = GitHub Actions) so deploy
              stops failing.
            </p>
            <div className="heroActions" style={{ marginTop: 16 }}>
              <button type="button" className="primaryBtn" onClick={() => setActiveTab('bootcamp')}>
                Bootcamp matrix
              </button>
              <button type="button" className="secondaryBtn" onClick={() => setActiveTab('divisions')}>
                Division map
              </button>
              <Link to="/chat" className="secondaryBtn">
                Start with Buddy
              </Link>
            </div>
          </article>
        </section>
      )}

      {activeTab === 'actions' && (
        <section className="contentPanel" aria-label="Actions page">
          <div className="sectionHeader">
            <div>
              <p className="eyebrow">Actions Page — live bot data</p>
              <h2>Empire plan + every bot task</h2>
            </div>
            <span className="statusPill">Connected</span>
          </div>

          <div className="filterRow">
            <button
              type="button"
              className={filterOwner === 'all' ? 'questionChip activeChip' : 'questionChip'}
              onClick={() => setFilterOwner('all')}
            >
              All
            </button>
            {bots.map((b) => (
              <button
                key={b.id}
                type="button"
                className={filterOwner === b.id ? 'questionChip activeChip' : 'questionChip'}
                onClick={() => setFilterOwner(b.id)}
              >
                {b.name}
              </button>
            ))}
            <button
              type="button"
              className={filterOwner === 'empire' ? 'questionChip activeChip' : 'questionChip'}
              onClick={() => setFilterOwner('empire')}
            >
              Empire HQ
            </button>
          </div>

          <div className="actionList">
            {filteredActions.map((item) => (
              <article className="actionCard" key={item.id}>
                <div>
                  <p className="cardMeta">
                    {item.stageLabel} · {item.ownerLabel} · {item.status.toUpperCase()}
                  </p>
                  <h3>{item.title}</h3>
                  <p>{item.result}</p>
                  {item.ownerId !== 'empire' && (
                    <Link to={`/bots/${item.ownerId}`} className="backLink" style={{ marginTop: 8, display: 'inline-block' }}>
                      Open {item.ownerLabel} page →
                    </Link>
                  )}
                </div>
                <span className={`priority priority${item.priority}`}>{item.priority}</span>
              </article>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'bots' && (
        <section className="contentPanel" aria-label="Bot fleet">
          <div className="sectionHeader">
            <div>
              <p className="eyebrow">Bot Fleet</p>
              <h2>Learning · tasks · benchmarks · tools</h2>
            </div>
            <span className="statusPill">Full system</span>
          </div>
          <div className="botGrid">
            {bots.map((bot) => (
              <article className="botCard" key={bot.id}>
                <div className="botHeader">
                  <h3 style={{ color: bot.color }}>{bot.name}</h3>
                  <span className="statusPill">{bot.status}</span>
                </div>
                <p className="cardMeta">{bot.platform}</p>
                <p>{bot.mission}</p>
                <strong>Tasks</strong>
                <p>
                  {bot.tasks.filter((t) => t.status !== 'done').length} open ·{' '}
                  {bot.benchmarks.length} benchmarks · {bot.learningPlan.length} learning items
                </p>
                <div className="botCardActions">
                  <Link to={`/bots/${bot.id}`} className="primaryBtn">
                    Open {bot.name}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'divisions' && (
        <section className="contentPanel" aria-label="65 divisions">
          <div className="sectionHeader">
            <div>
              <p className="eyebrow">Fleet map</p>
              <h2>{DIVISION_COUNT} divisions helping every lane</h2>
            </div>
            <span className="statusPill">Registry live</span>
          </div>
          <p>
            Each division lists how it helps the empire, which specialist bots it uses, and which
            bootcamp tracks it trains on. One Buddy runtime — no second OS.
          </p>
          <div className="filterRow">
            <button
              type="button"
              className={divisionGroup === 'all' ? 'questionChip activeChip' : 'questionChip'}
              onClick={() => setDivisionGroup('all')}
            >
              All groups
            </button>
            {groupNames.map((g) => (
              <button
                key={g}
                type="button"
                className={divisionGroup === g ? 'questionChip activeChip' : 'questionChip'}
                onClick={() => setDivisionGroup(g)}
              >
                {g}
              </button>
            ))}
          </div>
          <div className="botGrid">
            {filteredDivisions.map((d) => (
              <article className="botCard" key={d.id}>
                <div className="botHeader">
                  <h3>{d.name}</h3>
                  <span className="statusPill">{d.status}</span>
                </div>
                <p className="cardMeta">
                  {d.group} · {d.priority} priority
                </p>
                <p>{d.mission}</p>
                <strong>Helps</strong>
                <ul className="bulletList">
                  {d.helps.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <p className="cardMeta" style={{ marginTop: 10 }}>
                  Tracks: {d.bootcampTracks.join(' · ') || 'all four'} · Bots:{' '}
                  {d.specialistBotIds.join(', ')}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'bootcamp' && (
        <section className="contentPanel" aria-label="Bootcamp training">
          <div className="sectionHeader">
            <div>
              <p className="eyebrow">Bootcamp HQ</p>
              <h2>All {bootStats.total} divisions in training</h2>
            </div>
            <span className="statusPill">4 tracks</span>
          </div>
          <p>
            Token · Tokenizer · Model weight · Benchmark. Core modules are shared; each division
            customizes by mission. Runner: <code>python tools/bootcamp/run_bootcamp.py --dry-run</code>
          </p>

          <div className="panelGrid" style={{ marginTop: 16 }}>
            {TRACKS.map((t) => (
              <article className="statPanel" key={t}>
                <span className="statValue">{bootStats.trackCoverage[t]}</span>
                <span className="statLabel">{TRACK_LABELS[t]}</span>
              </article>
            ))}
          </div>

          <h3 style={{ marginTop: 24 }}>Track definitions</h3>
          <div className="actionList">
            {TRACKS.map((t) => (
              <article className="actionCard" key={t}>
                <div>
                  <h3>{TRACK_LABELS[t]}</h3>
                  <p>{TRACK_DESCRIPTIONS[t]}</p>
                  <p className="cardMeta">
                    Modules: {CORE_MODULES.filter((m) => m.track === t).map((m) => m.title).join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <h3 style={{ marginTop: 24 }}>Enrollment matrix</h3>
          <div className="filterRow">
            <button
              type="button"
              className={bootTrack === 'all' ? 'questionChip activeChip' : 'questionChip'}
              onClick={() => setBootTrack('all')}
            >
              All tracks
            </button>
            {TRACKS.map((t) => (
              <button
                key={t}
                type="button"
                className={bootTrack === t ? 'questionChip activeChip' : 'questionChip'}
                onClick={() => setBootTrack(t)}
              >
                {TRACK_LABELS[t]}
              </button>
            ))}
          </div>
          <div className="actionList">
            {filteredEnrollments.map((e) => (
              <article className="actionCard" key={e.divisionId}>
                <div>
                  <p className="cardMeta">
                    {e.group} · {e.status.replace('_', ' ')}
                  </p>
                  <h3>{e.divisionName}</h3>
                  <p>{e.notes}</p>
                  <p className="cardMeta">Tracks: {e.tracks.map((t) => TRACK_LABELS[t]).join(' · ')}</p>
                </div>
                <span className="statusPill">{e.status}</span>
              </article>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'stages' && (
        <section className="contentPanel">
          <p className="eyebrow">1-day build system</p>
          <h2>Realistic stages to ship in a day</h2>
          <div className="actionList" style={{ marginTop: 16 }}>
            {stages.map((s) => (
              <article className="actionCard" key={s.id}>
                <div>
                  <p className="cardMeta">{s.hours}</p>
                  <h3>{s.label}</h3>
                  <p>{s.goal}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="cardMeta" style={{ marginTop: 16 }}>
            Full write-up lives in <code>src/data/stages.md</code> and the repo README.
          </p>
        </section>
      )}

      {activeTab === 'orchestrator' && (
        <section className="contentPanel">
          <p className="eyebrow">BuddyAI Orchestrator</p>
          <h2>Central routing for files, bots, and decisions</h2>
          <p>
            Text Buddy in plain language. Buddy reads your intent and routes you to the right bot —
            or keeps the conversation for multi-step workflows. Divisions and bootcamp tracks share
            the same names across Grok, GitHub, and ChatGPT.
          </p>
          <div className="heroActions" style={{ marginTop: 16 }}>
            <Link to="/chat" className="primaryBtn">
              Text BuddyAI now
            </Link>
            <Link to="/memory" className="secondaryBtn">
              Choose memory place
            </Link>
          </div>
        </section>
      )}

      {activeTab === 'command' && (
        <section className="contentPanel">
          <p className="eyebrow">Connected · GitHub Pages ready</p>
          <h2>Command Center & Dashboard</h2>
          <p>
            This Empire HQ dashboard is fully self-contained. Deployed via GitHub Actions to your
            Pages site. Org catalog remains available as a secondary link.
          </p>
          <div className="heroActions" style={{ marginTop: 16 }}>
            <a className="primaryBtn" href={OWN_PAGES} target="_blank" rel="noreferrer">
              Open live Empire HQ
            </a>
            <Link to="/command-center" className="secondaryBtn">
              Internal Command Center
            </Link>
            <a className="secondaryBtn" href={`${ORG_PAGES}/command-center.html`} target="_blank" rel="noreferrer">
              Org Command Center
            </a>
            <Link to="/chat" className="secondaryBtn">
              Text Buddy
            </Link>
          </div>
          <p className="cardMeta" style={{ marginTop: 16 }}>
            To publish: Settings → Pages → Source = GitHub Actions, then re-run the Deploy workflow.
          </p>
        </section>
      )}

      {activeTab === 'system' && (
        <section className="contentPanel" aria-label="Shared plugin system">
          <div className="sectionHeader">
            <div>
              <p className="eyebrow">Grok · GitHub · ChatGPT</p>
              <h2>One plugin system</h2>
            </div>
            <span className="statusPill">Registry live</span>
          </div>
          <p>{systemRule}</p>
          <p className="cardMeta" style={{ marginTop: 8 }}>
            Handoff line every worker uses: {handoffFields.join(' / ')}
          </p>

          <h3 style={{ marginTop: 24 }}>Operator faces</h3>
          <div className="botGrid">
            {faces.map((item) => (
              <article className="botCard" key={item.id}>
                <div className="botHeader">
                  <h3>{item.name}</h3>
                  <span className="statusPill">{item.engine}</span>
                </div>
                <p>{item.useWhen}</p>
                {bots.some((b) => b.id === item.id) && (
                  <Link to={`/bots/${item.id}`} className="backLink">
                    Open page →
                  </Link>
                )}
              </article>
            ))}
          </div>

          <h3 style={{ marginTop: 24 }}>Grok / GitHub agents</h3>
          <div className="actionList">
            {agents.map((item) => (
              <article className="actionCard" key={item.id}>
                <div>
                  <p className="cardMeta">
                    {item.engine} · {item.path}
                  </p>
                  <h3>{item.name}</h3>
                  <p>{item.useWhen}</p>
                </div>
              </article>
            ))}
          </div>

          <h3 style={{ marginTop: 24 }}>ChatGPT</h3>
          <div className="actionList">
            {notes.map((item) => (
              <article className="actionCard" key={item.id}>
                <div>
                  <p className="cardMeta">{item.engine}</p>
                  <h3>{item.name}</h3>
                  <p>{item.useWhen}</p>
                  <p className="cardMeta">
                    Copy from system/CHATGPT_CUSTOM_GPTS.md into ChatGPT. Ai-bots repo is empty on
                    purpose.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default EmpireHQ;
