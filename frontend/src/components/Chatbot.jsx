import { useState, useRef, useEffect } from 'react';
import { sendChatMessage } from '../services/api';
import { HiChat, HiX, HiPaperAirplane } from 'react-icons/hi';

function Chatbot({ currentUser }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'bot',
      text: `¡Hola ${currentUser?.nombre?.split(' ')[0] || ''}! 👋 Soy tu asesor financiero personal con IA. Puedo ayudarte a optimizar tu ingreso de S/ ${Number(currentUser?.ingresoSemanal || 200).toFixed(2)}, tu meta de ahorro de S/ ${Number(currentUser?.montoAhorroSemanal || 40).toFixed(2)} y el uso de tu tarjeta ${currentUser?.tarjetaPreferida || 'BCP'}. ¿En qué te ayudo hoy?`,
      time: new Date().toLocaleTimeString('es-PE', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSend = async (e) => {
    e?.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMsg = {
      id: Date.now(),
      role: 'user',
      text: trimmed,
      time: new Date().toLocaleTimeString('es-PE', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await sendChatMessage(trimmed, currentUser);
      const botMsg = {
        id: Date.now() + 1,
        role: 'bot',
        text: response.response || response,
        time: new Date().toLocaleTimeString('es-PE', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      const errorMsg = {
        id: Date.now() + 1,
        role: 'bot',
        text: 'Ocurrió un inconveniente al consultar el servidor. Intenta nuevamente.',
        time: new Date().toLocaleTimeString('es-PE', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {isOpen && (
        <div className="fixed bottom-24 right-5 w-[calc(100vw-2.5rem)] sm:w-96 h-[500px] bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl border border-slate-200 dark:border-white/15 rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-3.5 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-white/20 flex items-center justify-center">
                <span className="text-lg">🤖</span>
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-white">
                  Asesor Financiero IA
                </h4>
                <p className="text-xs text-emerald-50">
                  Gemini + Respaldo Offline PWA
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <HiX className="text-white text-sm" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${
                    msg.role === 'user'
                      ? 'bg-emerald-600 text-white rounded-br-md shadow-sm'
                      : 'ios-subcard text-slate-800 dark:text-slate-100 rounded-bl-md'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">
                    {msg.text}
                  </p>
                  <p
                    className={`text-[11px] mt-1 ${
                      msg.role === 'user'
                        ? 'text-emerald-100'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="ios-subcard rounded-2xl rounded-bl-md px-4 py-3">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full typing-dot"></div>
                    <div className="w-2 h-2 bg-emerald-500 rounded-full typing-dot"></div>
                    <div className="w-2 h-2 bg-emerald-500 rounded-full typing-dot"></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSend}
            className="p-3 border-t border-slate-200 dark:border-white/10 flex gap-2 flex-shrink-0 bg-white/70 dark:bg-slate-900/70"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Escribe tu consulta financiera..."
              disabled={isLoading}
              className="input-field flex-1 text-sm py-2"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="btn-primary px-3.5 py-2 flex items-center justify-center disabled:opacity-50"
            >
              <HiPaperAirplane className="text-lg transform rotate-90" />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-5 right-5 w-14 h-14 rounded-full shadow-xl z-50 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 ${
          isOpen
            ? 'bg-slate-700 text-white'
            : 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-emerald-500/40'
        }`}
      >
        {isOpen ? <HiX className="text-xl" /> : <HiChat className="text-xl" />}
      </button>
    </>
  );
}

export default Chatbot;
