import { useState } from 'react';
import { Cpu } from 'lucide-react';

interface TerminalEntry {
  cmd: string;
  output: string[];
}

const COMMANDS: Record<string, string[]> = {
  help: [
    'DECK COMMANDS: help, ls, cat deck_plan.txt, id, ss -tulpn, breach --status, clear',
  ],
  ls: [
    'drwxr-xr-x  lucy    4096  ice_breakers/',
    '-rw-r--r--  lucy    1420  deck_plan.txt',
    '-rwxr-xr-x  root     890  daemon_bypass.sh',
  ],
  'cat deck_plan.txt': [
    '01 // Filesystem & SUID Permission Audits',
    '02 // Log Forensics: grep, awk, sed Pipelines',
    '03 // Socket Triage (ss/tcpdump) & UFW Locks',
    '04 // Final Root-Flag Privesc Sprint',
  ],
  id: ['uid=1000(lucy_netrunner) gid=1000(edgerunners) groups=owasp,ice-breakers'],
  'breach --status': [
    '[OK] SANDEVISTAN DAEMON :: SYNCED',
    '[OK] ARASAKA SUBNET ICE :: 3 LAYERS BYPASSED',
    '[!!] ROOT FLAG :: LOCKED UNTIL DEC 26 14:30 IST',
  ],
  'ss -tulpn': [
    'Netid  State   Local Address:Port   Process',
    'tcp    LISTEN  127.0.0.1:22         sshd (hardened)',
    'tcp    LISTEN  0.0.0.0:4040         cyberdeck-lab',
  ],
};

export function LinuxTerminalSim() {
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      cmd: 'cat deck_plan.txt',
      output: COMMANDS['cat deck_plan.txt'],
    },
  ]);
  const [input, setInput] = useState('');

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }
    const output = COMMANDS[cmd] ?? [
      `deck: ${cmd}: unknown command. Run "help" for available deck ops.`,
    ];
    setHistory((prev) => [...prev.slice(-5), { cmd: raw.trim(), output }]);
    setInput('');
  };

  return (
    <div className="ck-linux-term ck-chamfer">
      <div className="ck-term-bar ck-mono">
        <div className="ck-term-title">
          <img
            src="/assets/characters/lucy.png"
            alt=""
            className="ck-term-avatar"
          />
          <Cpu size={14} aria-hidden="true" />
          <span>LUCY_CYBERDECK // ICE-BREAKER_v4.2</span>
        </div>
        <div className="ck-term-chips">
          {['help', 'ls', 'breach --status', 'ss -tulpn'].map((preset) => (
            <button
              key={preset}
              type="button"
              className="ck-term-chip ck-mono"
              onClick={() => runCommand(preset)}
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      <div className="ck-term-body ck-mono" aria-live="polite">
        {history.map((entry, idx) => (
          <div key={`${entry.cmd}-${idx}`} className="ck-term-entry">
            <div className="ck-term-prompt">
              <span className="ck-term-user">lucy@nightcity</span>:
              <span className="ck-term-path">~/deck</span>$ {entry.cmd}
            </div>
            {entry.output.map((line, i) => (
              <div key={i} className="ck-term-out">
                {line}
              </div>
            ))}
          </div>
        ))}

        <form
          className="ck-term-input-row"
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
        >
          <label htmlFor="linux-cmd-input" className="ck-term-prompt">
            <span className="ck-term-user">lucy@nightcity</span>:
            <span className="ck-term-path">~/deck</span>$
          </label>
          <input
            id="linux-cmd-input"
            type="text"
            className="ck-term-input ck-mono"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type 'help' or tap a deck command..."
            autoComplete="off"
          />
        </form>
      </div>
    </div>
  );
}
