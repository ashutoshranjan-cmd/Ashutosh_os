import React, { useState, useRef, useEffect } from 'react';

const INITIAL_OUTPUT = [
    { type: 'system', text: 'Welcome to AshutoshOS v1.0.0' },
    { type: 'system', text: 'Type "help" to see available commands.' },
];

export function TerminalApp() {
    const [history, setHistory] = useState(INITIAL_OUTPUT);
    const [input, setInput] = useState('');
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history]);

    const handleCommand = (cmd) => {
        const trimmed = cmd.trim();
        if (!trimmed) return;

        setHistory(prev => [...prev, { type: 'input', text: `user@ashutosh:~$ ${trimmed}` }]);

        const args = trimmed.split(' ');
        const command = args[0].toLowerCase();

        let output = '';
        switch (command) {
            case 'help':
                output = `Available commands:\n  help    - Show this message\n  whoami  - Display current user\n  date    - Display current date and time\n  echo    - Print arguments to standard output\n  clear   - Clear terminal screen\n  sudo    - Execute a command as superuser`;
                break;
            case 'whoami':
                output = 'ashutosh_ranjan';
                break;
            case 'date':
                output = new Date().toString();
                break;
            case 'echo':
                output = args.slice(1).join(' ');
                break;
            case 'clear':
                setHistory([]);
                return;
            case 'sudo':
                output = 'ashutosh is not in the sudoers file. This incident will be reported.';
                break;
            default:
                output = `Command not found: ${command}`;
        }

        setHistory(prev => [...prev, { type: 'output', text: output }]);
    };

    const onKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleCommand(input);
            setInput('');
        }
    };

    return (
        <div className="h-full font-mono text-sm p-4 overflow-y-auto flex flex-col" style={{ backgroundColor: '#1e1e1e', color: '#d4d4d4' }}>
            <div className="flex-1">
                {history.map((line, i) => (
                    <div key={i} className={`mb-1 ${line.type === 'system' ? 'text-green-400' : ''} whitespace-pre-wrap`}>
                        {line.text}
                    </div>
                ))}
                <div className="flex items-center">
                    <span className="text-green-400 mr-2">user@ashutosh:~$</span>
                    <input
                        autoFocus
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={onKeyDown}
                        className="flex-1"
                        style={{ backgroundColor: 'transparent', border: 'none', outline: 'none', color: '#d4d4d4' }}
                        autoComplete="off"
                        spellCheck="false"
                    />
                </div>
                <div ref={bottomRef} />
            </div>
        </div>
    );
}
