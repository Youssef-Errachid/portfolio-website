import { useCallback, useEffect, useRef, useState } from 'react';
import { useGithub } from '../github/GithubProvider';
import { staticCommands, createProjectCommands } from './commands';
import { useReveal } from '../../hooks/useReveal';
import './Terminal.css';

/**
 * Interactive Terminal Component
 * A fully functional developer terminal for exploring the portfolio
 */
export default function Terminal() {
  const { data: githubData } = useGithub();
  const terminalRef = useReveal({ selector: '[data-reveal]', stagger: 0.08 });
  const bodyRef = useRef(null);
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  // Terminal state
  const [lines, setLines] = useState([]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [isWelcomeDone, setIsWelcomeDone] = useState(false);
  const [cursorBlink, setCursorBlink] = useState(true);

  // Build command registry with GitHub data
  const projectCommands = createProjectCommands(githubData);
  const allCommands = useCallback(() => ({
    ...staticCommands,
    ...projectCommands,
  }), [projectCommands]);

  // Command suggestions for autocomplete
  const commandNames = useCallback(() => {
    const cmds = allCommands();
    return Object.keys(cmds).sort();
  }, [allCommands]);

  // Scroll to bottom of terminal
  const scrollToBottom = useCallback(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, []);

  // Add line to terminal output
  const addLine = useCallback((content, className = 'term-output') => {
    setLines(prev => [...prev, { id: Date.now() + Math.random(), content, className }]);
  }, []);

  // Clear terminal
  const clearTerminal = useCallback(() => {
    setLines([]);
  }, []);

  // Handle actions like opening URLs or navigation
  const handleAction = useCallback((action) => {
    if (action.type === 'open-url') {
      window.open(action.url, '_blank', 'noopener,noreferrer');
    } else if (action.type === 'navigate') {
      const element = document.getElementById(action.target);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  // Execute a command
  const executeCommand = useCallback((cmdInput) => {
    const trimmed = cmdInput.trim();
    if (!trimmed) return;

    // Add command to history
    setHistory(prev => {
      const filtered = prev.filter(h => h !== trimmed);
      return [trimmed, ...filtered].slice(0, 50);
    });
    setHistoryIndex(-1);

    // Echo the command
    addLine(
      `<span class="term-prompt">
        <span class="term-user">youssef</span>
        <span class="term-at">@</span>
        <span class="term-host">portfolio</span>
        <span class="term-colon">:</span>
        <span class="term-path">~</span>
        <span class="term-dollar">$</span>
      </span>
      <span class="term-command-echo">${escapeHtml(trimmed)}</span>`,
      'term-command-echo'
    );

    // Parse command and args
    const parts = trimmed.split(/\s+/);
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    const cmds = allCommands();
    const cmd = cmds[command];

    if (!cmd) {
      // Check for partial matches
      const similar = Object.keys(cmds).filter(c => c.startsWith(command));
      let errorMsg = `<span class="term-error">Command not found: ${escapeHtml(command)}</span>`;
      if (similar.length > 0) {
        errorMsg += `\n<span class="term-dim">Did you mean: ${similar.map(s => `<span class="term-accent">${s}</span>`).join(', ')}?</span>`;
      }
      errorMsg += `\n<span class="term-dim">Type <span class="term-bold">help</span> to see available commands.</span>`;
      addLine(errorMsg, 'term-error');
      return;
    }

    // Execute command
    try {
      const result = cmd.execute(args);
      
      if (result.type === 'clear') {
        clearTerminal();
        return;
      }

      if (result.content) {
        addLine(result.content, `term-${result.type || 'output'}`);
      }

      // Handle actions (open URL, navigate)
      if (result.action) {
        handleAction(result.action);
      }
    } catch (error) {
      addLine(`<span class="term-error">Error executing command: ${error.message}</span>`, 'term-error');
    }
  }, [allCommands, addLine, clearTerminal, handleAction]);

  // Handle input submission
  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    executeCommand(input);
    setInput('');
    setShowSuggestions(false);
  }, [input, executeCommand]);

  // Update command suggestions based on input
  const updateSuggestions = useCallback((value) => {
    const trimmed = value.trim().toLowerCase();
    if (!trimmed) {
      setSuggestions(commandNames().slice(0, 10));
      setShowSuggestions(true);
      return;
    }

    const parts = trimmed.split(/\s+/);
    if (parts.length === 1) {
      // Command suggestions
      const matches = commandNames().filter(cmd => cmd.startsWith(trimmed));
      setSuggestions(matches.slice(0, 10));
      setShowSuggestions(matches.length > 0);
    } else {
      // Could add argument suggestions here for specific commands
      setShowSuggestions(false);
    }
  }, [commandNames]);

  // Handle input change
  const handleInputChange = useCallback((e) => {
    const value = e.target.value;
    setInput(value);
    updateSuggestions(value);
  }, [updateSuggestions]);

  // Handle keyboard navigation
  const handleKeyDown = useCallback((e) => {
    switch (e.key) {
      case 'ArrowUp':
        e.preventDefault();
        if (history.length > 0) {
          const newIndex = historyIndex === -1 ? 0 : Math.min(historyIndex + 1, history.length - 1);
          setHistoryIndex(newIndex);
          setInput(history[newIndex]);
          setShowSuggestions(false);
        }
        break;
      case 'ArrowDown':
        e.preventDefault();
        if (historyIndex > 0) {
          const newIndex = historyIndex - 1;
          setHistoryIndex(newIndex);
          setInput(history[newIndex]);
        } else if (historyIndex === 0) {
          setHistoryIndex(-1);
          setInput('');
        }
        break;
      case 'Tab':
        e.preventDefault();
        if (suggestions.length > 0) {
          setInput(suggestions[0]);
          setShowSuggestions(false);
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        break;
    }
  }, [history, historyIndex, suggestions]);

  // Click on suggestion
  const handleSuggestionClick = useCallback((suggestion) => {
    setInput(suggestion);
    setShowSuggestions(false);
    inputRef.current?.focus();
  }, []);

  // Focus input on terminal click
  const handleTerminalClick = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  // Welcome message with typing animation
  useEffect(() => {
    const welcomeLines = [
      { content: '', className: 'term-output', delay: 0 },
      { content: '<span class="term-accent">Welcome to Youssef\'s Developer Terminal!</span>', className: 'term-output', delay: 300 },
      { content: '', className: 'term-output', delay: 100 },
      { content: '<span class="term-bold">Full Stack Developer</span> <span class="term-dim">|</span> <span class="term-info">Java &amp; React</span>', className: 'term-output', delay: 200 },
      { content: '', className: 'term-output', delay: 100 },
      { content: '<span class="term-dim">Type <span class="term-bold">help</span> to see the available commands.</span>', className: 'term-output', delay: 200 },
    ];

    const timeouts = [];
    let currentDelay = 0;
    welcomeLines.forEach((line, index) => {
      currentDelay += line.delay;
      const id = setTimeout(() => {
        if (line.content) {
          addLine(line.content, line.className);
        } else {
          addLine('&nbsp;', line.className);
        }
        if (index === welcomeLines.length - 1) {
          setIsWelcomeDone(true);
        }
      }, currentDelay);
      timeouts.push(id);
    });

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, [addLine]);

  // Cursor blink animation
  useEffect(() => {
    const interval = setInterval(() => setCursorBlink(prev => !prev), 530);
    return () => clearInterval(interval);
  }, []);

  // Scroll to bottom when lines change
  useEffect(() => {
    scrollToBottom();
  }, [lines, scrollToBottom]);

  // Handle clicks on links in terminal output
  const handleLinkClick = useCallback((e) => {
    const link = e.target.closest('[data-action="open-url"]');
    if (link) {
      e.preventDefault();
      const url = link.dataset.url;
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    }
  }, []);

  // Render terminal lines
  const renderLines = () => lines.map((line, index) => (
    <div
      key={line.id}
      className={`term-line ${line.className}`}
      dangerouslySetInnerHTML={{ __html: line.content }}
      onClick={handleLinkClick}
      data-reveal={index < 3}
    />
  ));

  // Build all commands for help
  allCommands();

  return (
    <section id="terminal" className="terminal-section" ref={terminalRef} data-reveal>
      <h2 className="section-heading" data-reveal>Interactive Terminal</h2>
      <p className="section-subtitle" data-reveal>Explore my portfolio through the command line.</p>

      <div className="terminal-window" onClick={handleTerminalClick}>
        <div className="terminal-header">
          <div className="terminal-controls">
            <span className="control close" aria-label="Close"></span>
            <span className="control minimize" aria-label="Minimize"></span>
            <span className="control maximize" aria-label="Maximize"></span>
          </div>
          <span className="terminal-title">youssef@portfolio:~</span>
          <div style={{ width: '48px' }} />
        </div>

        <div className="terminal-body" ref={bodyRef} tabIndex={0}>
          {renderLines()}

          <div className="term-input-line">
            <div className="term-prompt" aria-hidden="true">
              <span className="term-user">youssef</span>
              <span className="term-at">@</span>
              <span className="term-host">portfolio</span>
              <span className="term-colon">:</span>
              <span className="term-path">~</span>
              <span className="term-dollar">$</span>
            </div>
            <form onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                type="text"
                className="term-input"
                value={input}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                onFocus={() => setShowSuggestions(input.trim() === '' || suggestions.length > 0)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                placeholder={isWelcomeDone ? '' : 'Loading...'}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                aria-label="Terminal command input"
              />
              {cursorBlink && <span className="term-cursor" aria-hidden="true">█</span>}
            </form>
          </div>

          {showSuggestions && suggestions.length > 0 && (
            <div className="term-suggestions" ref={suggestionsRef} role="listbox" aria-label="Command suggestions">
              {suggestions.map((suggestion, index) => (
                <div
                  key={suggestion}
                  className="term-suggestion"
                  role="option"
                  tabIndex={-1}
                  onClick={() => handleSuggestionClick(suggestion)}
                  onMouseEnter={() => setSuggestions(prev => [...prev.slice(0, index), suggestion, ...prev.slice(index + 1)])}
                >
                  {suggestion}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="terminal-help-bar">
          <kbd>↑</kbd><kbd>↓</kbd> History &nbsp;|&nbsp;
          <kbd>Tab</kbd> Complete &nbsp;|&nbsp;
          <kbd>Enter</kbd> Execute &nbsp;|&nbsp;
          <kbd>Esc</kbd> Hide suggestions &nbsp;|&nbsp;
          <span className="term-link" onClick={() => executeCommand('help')}>help</span> for commands
        </div>
      </div>
    </section>
  );
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
