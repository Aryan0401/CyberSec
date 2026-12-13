import { useState } from 'react';
import { Terminal } from 'lucide-react';

interface TerminalEntry {
  cmd: string;
  output: string[];
}

const COMMANDS: Record<string, string[]> = {
  help: [
    'Available commands: help, ls, cat syllabus.txt, whoami, uname -a, ss -tulpn, clear',
  ],
  ls: [
    'drwxr-xr-x  owasp   4096  labs/',
    '-rw-r--r--  owasp   1420  syllabus.txt',
    '-rwxr-xr-x  root     890  check_flag.sh',
  ],
  'cat syllabus.txt': [
    '01 // Filesystem Mastery & SUID Permission Auditing',
    '02 // Log Forensics with grep, awk, sed & bash pipelines',
    '03 // Socket Inspection (ss/tcpdump) & UFW Hardening',
    '04 // Mini Root-Flag Privilege Escalation Challenge',
  ],
  whoami: ['cyberkavach_operator (uid=1000 groups=owasp,netrunners)'],
  'uname -a': ['Linux cyberkavach-node04 6.12.0-owasp #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux'],
  'ss -tulpn': [
    'Netid  State   Local Address:Port   Process',
    'tcp    LISTEN  127.0.0.1:22         sshd (hardened)',
    'tcp    LISTEN  0.0.0.0:4040         cyberkavach-lab',
  ],
};

export function LinuxTerminalSim() {
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      cmd: 'cat syllabus.txt',
      output: COMMANDS['cat syllabus.txt'],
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
      `bash: ${cmd}: command not found. Type "help" for available demo commands.`,
    ];
    setHistory((prev) => [...prev.slice(-6), { cmd: raw.trim(), output }]);
    setInput('');
  };

  return (
    <div className="ck-linux-term ck-chamfer">
      <div className="ck-term-bar ck-mono">
        <div className="ck-term-title">
          <Terminal size={14} aria-hidden="true" />
          <span>root@cyberkavach-workshop:~#</span>
        </div>
        <div className="ck-term-chips">
          {['help', 'ls', 'whoami', 'ss -tulpn'].map((preset) => (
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
              <span className="ck-term-user">operator@linux-lab</span>:
              <span className="ck-term-path">~</span>$ {entry.cmd}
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
            <span className="ck-term-user">operator@linux-lab</span>:
            <span className="ck-term-path">~</span>$
          </label>
          <input
            id="linux-cmd-input"
            type="text"
            className="ck-term-input ck-mono"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type 'help' or click a preset..."
            autoComplete="off"
          />
        </form>
      </div>
    </div>
  );
}
