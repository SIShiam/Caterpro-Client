'use client';
import { useState } from 'react';
import { api } from '@/lib/client';

const QUICK_PROMPTS = [
  'Birthday party for 80 guests, budget 40,000 BDT',
  'Wedding catering options and pricing',
  'How does payment after completion work?',
];

const GREETING_REPLY = 'Hello. Welcome to CaterPro. How may I assist you with catering packages, event planning, or a booking today?';

export default function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hi! I am CaterPro Assistant. Tell me your event type, guest count, and budget, and I will suggest real packages from our catalog.' },
  ]);

  async function send(text) {
    const q = (text ?? input).trim();
    if (!q || busy) return;
    setInput('');
    setMessages(m => [...m, { role: 'user', text: q }]);
    if (/^(hello|hi|hey)(?: there)?[!.,?\s]*$/i.test(q)) {
      setMessages(m => [...m, { role: 'assistant', text: GREETING_REPLY }]);
      return;
    }
    setBusy(true);
    try {
      const data = await api('/api/ai/chat', { method: 'POST', body: JSON.stringify({ message: q }) });
      setMessages(m => [...m, { role: 'assistant', text: data.reply }]);
    } catch (e) {
      setMessages(m => [...m, { role: 'assistant', text: e.message || 'Sorry, I could not reach the assistant right now.' }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="w-[calc(100vw-2.5rem)] sm:w-96 bg-white border border-ink/20 shadow-2xl flex flex-col max-h-[32rem]">
          <div className="bg-olive text-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="font-head text-sm font-bold uppercase tracking-wider">CaterPro Assistant</p>
              <p className="text-[11px] text-white/80">AI Package & Menu Advisor</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant" className="text-white/80 hover:text-white text-lg font-bold px-2 cursor-pointer">
              ×
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-cream/60 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={`p-3 whitespace-pre-line ${m.role === 'user' ? 'bg-ink text-white ml-8' : 'bg-white border border-ink/15 mr-6'}`}>
                {m.text}
              </div>
            ))}
            {busy && <p className="text-xs text-ink/60 italic">Thinking…</p>}
          </div>

          <div className="px-3 py-2 border-t border-ink/10 flex flex-wrap gap-1.5 bg-white">
            {QUICK_PROMPTS.map(p => (
              <button
                key={p}
                type="button"
                onClick={() => send(p)}
                className="text-[11px] px-2 py-1 border border-ink/20 hover:border-flame hover:text-flame cursor-pointer text-left"
              >
                {p}
              </button>
            ))}
          </div>

          <form
            onSubmit={e => {
              e.preventDefault();
              send();
            }}
            className="flex border-t border-ink/15 bg-white"
          >
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask about menus, guests, budget..."
              className="flex-1 border-0! text-sm"
            />
            <button type="submit" disabled={busy} className="btn btn-flame px-4 py-2 text-xs">
              Send
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn btn-flame shadow-lg px-4 py-3 text-xs sm:text-sm"
        >
          CaterPro AI Assistant
        </button>
      )}
    </div>
  );
}
