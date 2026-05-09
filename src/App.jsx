import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const CHANNELS = [
  { id: 1, name: 'Ancient Histories', niche: 'History', status: 'Active', posts: 142, followers: '284K', avgViews: '1.2M', lastReel: '3h ago', engagement: 8.4 },
  { id: 2, name: 'Sci-Fi Future', niche: 'Technology', status: 'Active', posts: 89, followers: '128K', avgViews: '890K', lastReel: '5h ago', engagement: 7.1 },
  { id: 3, name: 'Nature Secrets', niche: 'Wildlife', status: 'Review', posts: 210, followers: '512K', avgViews: '2.1M', lastReel: '1d ago', engagement: 9.2 },
  { id: 4, name: 'Crime Files', niche: 'True Crime', status: 'Active', posts: 56, followers: '67K', avgViews: '450K', lastReel: '8h ago', engagement: 6.5 },
  { id: 5, name: 'Stoic Wisdom', niche: 'Philosophy', status: 'Active', posts: 334, followers: '891K', avgViews: '3.4M', lastReel: '2h ago', engagement: 11.2 },
  { id: 6, name: 'Space Odysseys', niche: 'Astronomy', status: 'Inactive', posts: 12, followers: '8K', avgViews: '34K', lastReel: '5d ago', engagement: 2.1 },
  { id: 7, name: 'Mythology AI', niche: 'Mythology', status: 'Active', posts: 198, followers: '421K', avgViews: '1.8M', lastReel: '4h ago', engagement: 8.9 },
  { id: 8, name: 'Future Tech', niche: 'AI/Tech', status: 'Active', posts: 45, followers: '55K', avgViews: '320K', lastReel: '9h ago', engagement: 5.8 },
  { id: 9, name: 'Mystery Solved', niche: 'Mystery', status: 'Active', posts: 78, followers: '189K', avgViews: '750K', lastReel: '6h ago', engagement: 7.4 },
  { id: 10, name: 'Life Hacks AI', niche: 'Lifestyle', status: 'Review', posts: 123, followers: '234K', avgViews: '1.1M', lastReel: '2d ago', engagement: 8.0 },
];

const PIPELINE_STAGES = [
  {
    key: 'research',
    label: 'Trend Research',
    icon: '🔍',
    desc: 'Scraping Reddit, TikTok Creative Center & YouTube trending topics...',
    completeDesc: 'Found 12 trending angles in this niche.',
    doneAt: 20,
  },
  {
    key: 'scripting',
    label: 'AI Scripting',
    icon: '✍️',
    desc: 'Claude 3.5 Sonnet generating retention-first scripts...',
    completeDesc: 'Generated 2 unique scripts with hook variants.',
    doneAt: 45,
  },
  {
    key: 'voice',
    label: 'Voice Synthesis',
    icon: '🎙️',
    desc: 'ElevenLabs rendering audio tracks with custom voice model...',
    completeDesc: 'Audio tracks ready (2x ~55s each).',
    doneAt: 65,
  },
  {
    key: 'assets',
    label: 'Visual Asset Generation',
    icon: '🎨',
    desc: 'Midjourney batch + Runway Gen-3 animating 4 scenes per reel...',
    completeDesc: 'Generated 8 scene assets, 4 motion clips.',
    doneAt: 85,
  },
  {
    key: 'editing',
    label: 'Auto-Editing & Captions',
    icon: '🎬',
    desc: 'FFmpeg stitching assets, adding captions & music...',
    completeDesc: '2 reels compiled and ready for review.',
    doneAt: 95,
  },
  {
    key: 'posting',
    label: 'Schedule & Post',
    icon: '📤',
    desc: 'Instagram Graph API queuing posts at optimal times...',
    completeDesc: 'Reel 1 → 6:30 PM, Reel 2 → 9:00 PM',
    doneAt: 100,
  },
];

const SCRIPTS = {
  1: {
    hook: '"The one Roman Emperor nobody talks about — and why that\'s intentional."',
    body: 'Most history books skip Emperor Romulus Augustulus. He was 16 years old, ruled for 10 months, and was deposed without even being killed. Historians believe the people who erased him had a reason. Here\'s what they found in a sealed archive in 1974...',
    cta: '💬 Comment "ROME" if you want the full story.',
    hashtags: '#history #ancientrome #factsyoudidntknow #historytok',
  },
  5: {
    hook: '"Marcus Aurelius wrote this in his private journal. He never meant for anyone to see it."',
    body: 'Meditations wasn\'t a book. It was a private diary. A man who ruled an empire writing notes to himself about why power is empty. Why do we obsess over things that are already forgetting us? He has the answer...',
    cta: '🔁 Share this with someone who needs it.',
    hashtags: '#stoicism #philosophy #marcusaurelius #mindset',
  },
};

const FEEDBACK_DATA = {
  1: [
    { type: 'positive', tag: '+22% Retention', text: 'Hook with "nobody talks about" framing outperforms generic history hooks by 22%.' },
    { type: 'positive', tag: '+14% Shares', text: 'Comment CTAs drive 14% more engagement than link-in-bio CTAs for this niche.' },
    { type: 'negative', tag: '-8% CTR', text: 'Thumbnail text with serif fonts underperforms sans-serif. Switching next batch.' },
  ],
  5: [
    { type: 'positive', tag: '+31% Saves', text: '"Private diary" angle triggers high save rates — audiences want to screenshot.' },
    { type: 'negative', tag: '-12% Views', text: 'Posting at 3PM dropped average views. Optimal window: 7PM–9PM local.' },
    { type: 'positive', tag: '+18% Follows', text: 'Stoic niche has highest follower conversion ratio across all 10 channels.' },
  ],
};

const GLOBAL_STATS = [
  { label: 'Total Channels', value: '10', icon: '📡' },
  { label: 'Reels Today', value: '18/20', icon: '🎬' },
  { label: 'Avg. Engagement', value: '7.5%', icon: '📈' },
  { label: 'Monthly Views', value: '12.3M', icon: '👁️' },
];

const QUEUE = [
  { channel: 'Stoic Wisdom', time: '6:30 PM', status: 'scheduled', title: 'Marcus Aurelius Private Journal...' },
  { channel: 'Ancient Histories', time: '7:00 PM', status: 'scheduled', title: 'The Roman Emperor Nobody Talks About...' },
  { channel: 'Mythology AI', time: '8:00 PM', status: 'scheduled', title: 'Why Zeus Was Never the Strongest God...' },
  { channel: 'Nature Secrets', time: '9:00 PM', status: 'review', title: 'The Deep Ocean Species We Just Discovered...' },
  { channel: 'Stoic Wisdom', time: '9:00 PM', status: 'scheduled', title: 'The Epictetus Lesson No One Shares...' },
];

function App() {
  const [selectedChannel, setSelectedChannel] = useState(CHANNELS[0]);
  const [activeView, setActiveView] = useState('dashboard');
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [pipelineCompleted, setPipelineCompleted] = useState(false);
  const intervalRef = useRef(null);

  const startPipeline = () => {
    setIsRunning(true);
    setPipelineCompleted(false);
    setProgress(0);
    intervalRef.current = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(intervalRef.current);
          setIsRunning(false);
          setPipelineCompleted(true);
          return 100;
        }
        return prev + 1.2;
      });
    }, 60);
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  const script = SCRIPTS[selectedChannel.id] || SCRIPTS[1];
  const feedback = FEEDBACK_DATA[selectedChannel.id] || FEEDBACK_DATA[1];

  const statusColor = {
    Active: 'status-active',
    Review: 'status-review',
    Inactive: 'status-inactive',
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">M</div>
          <div>
            <div className="brand-name">MATIKS</div>
            <div className="brand-sub">Content Nexus</div>
          </div>
        </div>

        <div className="sidebar-nav">
          <button className={`nav-btn ${activeView === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveView('dashboard')}>
            <span>⚡</span> Operator Hub
          </button>
          <button className={`nav-btn ${activeView === 'queue' ? 'active' : ''}`} onClick={() => setActiveView('queue')}>
            <span>📅</span> Post Queue
          </button>
          <button className={`nav-btn ${activeView === 'system' ? 'active' : ''}`} onClick={() => setActiveView('system')}>
            <span>🧠</span> System Design
          </button>
        </div>

        <div className="sidebar-section-label">CHANNELS</div>
        <div className="channel-list">
          {CHANNELS.map(ch => (
            <div
              key={ch.id}
              className={`channel-item ${selectedChannel.id === ch.id ? 'selected' : ''}`}
              onClick={() => { setSelectedChannel(ch); setActiveView('dashboard'); setProgress(0); setPipelineCompleted(false); setIsRunning(false); }}
            >
              <div className="channel-avatar">{ch.name[0]}</div>
              <div className="channel-meta">
                <span className="channel-name">{ch.name}</span>
                <span className="channel-niche">{ch.niche}</span>
              </div>
              <span className={`ch-status-dot ${statusColor[ch.status]}`}></span>
            </div>
          ))}
        </div>

        <div className="operator-card">
          <div className="op-avatar">OP</div>
          <div className="op-info">
            <div className="op-name">Operator</div>
            <div className="op-role">Managing 10 Channels</div>
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <main className="main">
        {activeView === 'dashboard' && (
          <>
            {/* Global Stats Bar */}
            <div className="stats-bar">
              {GLOBAL_STATS.map(s => (
                <div key={s.label} className="stat-card glass-card">
                  <span className="stat-icon">{s.icon}</span>
                  <div>
                    <div className="stat-value">{s.value}</div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Channel Header */}
            <div className="channel-header">
              <div>
                <div className="ch-header-row">
                  <h1>{selectedChannel.name}</h1>
                  <span className={`badge ${statusColor[selectedChannel.status]}`}>{selectedChannel.status}</span>
                </div>
                <div className="ch-metrics">
                  <span>{selectedChannel.followers} Followers</span>
                  <span>{selectedChannel.avgViews} Avg. Views</span>
                  <span>{selectedChannel.engagement}% Engagement</span>
                  <span>Last post: {selectedChannel.lastReel}</span>
                </div>
              </div>
              <button
                className={`run-btn ${isRunning ? 'running' : ''} ${pipelineCompleted ? 'done' : ''}`}
                onClick={startPipeline}
                disabled={isRunning}
              >
                {isRunning ? (
                  <><span className="spinner" /> Running Pipeline...</>
                ) : pipelineCompleted ? (
                  <><span>✅</span> Pipeline Complete</>
                ) : (
                  <><span>▶</span> Run Daily Pipeline</>
                )}
              </button>
            </div>

            {/* Dashboard Grid */}
            <div className="dashboard-grid">
              {/* Pipeline */}
              <div className="glass-card pipeline-card">
                <div className="card-header">
                  <h3>🔄 Automation Pipeline</h3>
                  <span className="progress-label">{Math.min(100, Math.round(progress))}%</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${Math.min(100, progress)}%` }} />
                </div>
                <div className="stages">
                  {PIPELINE_STAGES.map(stage => {
                    const isComplete = progress >= stage.doneAt;
                    const isActive = !isComplete && progress > (stage.doneAt - 25);
                    return (
                      <div key={stage.key} className={`stage ${isComplete ? 'complete' : isActive ? 'active' : 'pending'}`}>
                        <div className="stage-icon-wrap">
                          {isComplete ? '✓' : stage.icon}
                        </div>
                        <div className="stage-info">
                          <div className="stage-label">{stage.label}</div>
                          <div className="stage-desc">{isComplete ? stage.completeDesc : stage.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Script Preview */}
              <div className="glass-card script-card">
                <div className="card-header">
                  <h3>✍️ Generated Script</h3>
                  {pipelineCompleted && <span className="badge status-active">Ready</span>}
                </div>
                {pipelineCompleted ? (
                  <div className="script-body">
                    <div className="script-section hook-section">
                      <label>HOOK (3s)</label>
                      <p>{script.hook}</p>
                    </div>
                    <div className="script-section">
                      <label>BODY (45s)</label>
                      <p>{script.body}</p>
                    </div>
                    <div className="script-section cta-section">
                      <label>CTA</label>
                      <p>{script.cta}</p>
                    </div>
                    <div className="script-tags">{script.hashtags}</div>
                  </div>
                ) : (
                  <div className="empty-state">
                    <span>✍️</span>
                    <p>Run the pipeline to generate scripts for {selectedChannel.niche} niche.</p>
                  </div>
                )}
              </div>

              {/* Assets */}
              <div className="glass-card assets-card">
                <div className="card-header">
                  <h3>🎨 Visual Assets</h3>
                  {pipelineCompleted && <span className="badge status-active">8 Generated</span>}
                </div>
                {pipelineCompleted ? (
                  <div className="assets-grid-inner">
                    {['Scene 1', 'Scene 2', 'Scene 3', 'Scene 4'].map((s, i) => (
                      <div key={i} className="asset-block">
                        <div className="asset-preview">
                          <div className="asset-label">{s}</div>
                          <div className="asset-tool">{i % 2 === 0 ? 'Midjourney' : 'Runway Gen-3'}</div>
                        </div>
                        <span className="asset-status">✓ Ready</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <span>🎨</span>
                    <p>Visual assets will appear after pipeline runs.</p>
                  </div>
                )}
              </div>

              {/* Analytics Feedback */}
              <div className="glass-card feedback-card">
                <div className="card-header">
                  <h3>📊 Analytics Feedback Loop</h3>
                  <span className="card-sub">Auto-optimizing next batch</span>
                </div>
                <div className="feedback-list">
                  {feedback.map((item, i) => (
                    <div key={i} className={`feedback-item ${item.type}`}>
                      <span className="feedback-tag">{item.tag}</span>
                      <p>{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {activeView === 'queue' && (
          <div className="queue-view">
            <div className="view-header">
              <h1>📅 Post Queue</h1>
              <p>All scheduled & pending reels across 10 channels today</p>
            </div>
            <div className="queue-table glass-card">
              <div className="queue-header-row">
                <span>Channel</span>
                <span>Title</span>
                <span>Time</span>
                <span>Status</span>
              </div>
              {QUEUE.map((item, i) => (
                <div key={i} className="queue-row">
                  <span className="q-channel">{item.channel}</span>
                  <span className="q-title">{item.title}</span>
                  <span className="q-time">{item.time}</span>
                  <span className={`badge ${item.status === 'scheduled' ? 'status-active' : 'status-review'}`}>
                    {item.status === 'scheduled' ? '✓ Scheduled' : '⚠ Review'}
                  </span>
                </div>
              ))}
            </div>
            <div className="queue-summary glass-card">
              <div className="qs-item"><span>✅</span><div><b>16</b> reels auto-scheduled today</div></div>
              <div className="qs-item"><span>⚠️</span><div><b>2</b> flagged for human review</div></div>
              <div className="qs-item"><span>📤</span><div><b>2</b> already posted today (12:00 PM, 2:30 PM)</div></div>
            </div>
          </div>
        )}

        {activeView === 'system' && (
          <div className="system-view">
            <div className="view-header">
              <h1>🧠 System Architecture</h1>
              <p>How one operator manages 10 channels with 2 reels/day at full AI automation</p>
            </div>

            <div className="system-grid">
              <div className="glass-card sys-card">
                <h3>🔍 Layer 1 — Research Agent</h3>
                <ul>
                  <li><b>Tool:</b> Custom Python scraper + GPT-4o</li>
                  <li><b>Sources:</b> Reddit, TikTok Creative Center, YouTube Comments</li>
                  <li><b>Output:</b> Top 10 trending angles per niche/day</li>
                  <li><b>Frequency:</b> Auto-runs every morning at 6AM</li>
                  <li><b>Manual Effort:</b> Zero</li>
                </ul>
              </div>

              <div className="glass-card sys-card">
                <h3>✍️ Layer 2 — Script Engine</h3>
                <ul>
                  <li><b>Model:</b> Claude 3.5 Sonnet with system prompt</li>
                  <li><b>Framework:</b> Hook → Problem → Reveal → CTA</li>
                  <li><b>Input:</b> Niche + trending angle + channel style guide</li>
                  <li><b>Output:</b> 2 scripts with 3 hook variants each</li>
                  <li><b>Manual Effort:</b> &lt;5 min review per channel/day</li>
                </ul>
              </div>

              <div className="glass-card sys-card">
                <h3>🎙️ Layer 3 — Media Generation</h3>
                <ul>
                  <li><b>Voice:</b> ElevenLabs custom voice clone per channel</li>
                  <li><b>Images:</b> Midjourney API (batch prompts from script)</li>
                  <li><b>Video:</b> Runway Gen-3 for cinematic motion clips</li>
                  <li><b>Assembly:</b> FFmpeg automation pipeline</li>
                  <li><b>Manual Effort:</b> Zero</li>
                </ul>
              </div>

              <div className="glass-card sys-card">
                <h3>📤 Layer 4 — Distribution</h3>
                <ul>
                  <li><b>API:</b> Instagram Graph API for all 10 channels</li>
                  <li><b>Scheduling:</b> Optimal time slots per niche (learned)</li>
                  <li><b>Captions:</b> Auto-generated with hashtag bank</li>
                  <li><b>Cross-posting:</b> TikTok + YouTube Shorts (same asset)</li>
                  <li><b>Manual Effort:</b> Zero</li>
                </ul>
              </div>

              <div className="glass-card sys-card">
                <h3>📊 Layer 5 — Analytics Loop</h3>
                <ul>
                  <li><b>Metrics pulled:</b> Retention, CTR, Saves, Follows/Reel</li>
                  <li><b>Feedback:</b> Winning hooks fed back into script prompts</li>
                  <li><b>Auto-optimization:</b> Style guide updated weekly by AI</li>
                  <li><b>Alert:</b> Underperforming channels flagged for operator review</li>
                  <li><b>Manual Effort:</b> 10 min/week review</li>
                </ul>
              </div>

              <div className="glass-card sys-card highlight-card">
                <h3>⚡ Operator Time Breakdown</h3>
                <ul>
                  <li><b>Morning (15 min):</b> Review & approve daily batch (all 10 channels)</li>
                  <li><b>Mid-day (5 min):</b> Check posting logs, resolve any flagged content</li>
                  <li><b>Evening (10 min):</b> Review analytics, update global style notes</li>
                  <li><b>Total Daily Effort:</b> ~30 minutes</li>
                  <li><b>Output:</b> 20 reels/day across 10 channels</li>
                  <li><b>Scale:</b> Same system works for 25+ channels</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
