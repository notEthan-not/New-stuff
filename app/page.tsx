'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useCompletion } from '@ai-sdk/react';

type Message = {
  role: 'system' | 'user' | 'assistant';
  text: string;
};

export default function HomePage() {
  const {
    completion,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
    error
  } = useCompletion({ api: '/api/completion', streamProtocol: 'text' });

  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'system',
      text: 'Submit your question below. Deimos will grace you with a response if it finds you worthy.'
    }
  ]);
  const [pendingAssistantIndex, setPendingAssistantIndex] = useState<number | null>(null);

  useEffect(() => {
    if (pendingAssistantIndex === null) {
      return;
    }

    setMessages((prevMessages) =>
      prevMessages.map((message, index) =>
        index === pendingAssistantIndex
          ? { ...message, text: completion }
          : message
      )
    );

    if (!isLoading) {
      setPendingAssistantIndex(null);
    }
  }, [completion, isLoading, pendingAssistantIndex]);

  const handleChatSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input?.trim()) {
      return;
    }

    setMessages((prevMessages) => {
      const nextMessages: Message[] = [
        ...prevMessages,
        { role: 'user', text: input },
        { role: 'assistant', text: '' }
      ];
      setPendingAssistantIndex(nextMessages.length - 1);
      return nextMessages;
    });

    handleSubmit(event as any);
  };

  const openDeimos = () => {
    window.open(window.location.href, '_blank');
  };

  return (
    <main className="container">
      <section className="card hero-card">
        <div className="hero-header">
          <img src="/deimos-avatar.png" alt="Deimos avatar" className="profile-avatar" />
          <div>
            <h1>Deimos</h1>
            <p>Consult Deimos if you dare — answers are given like a haughty aristocratic elder: literal, blunt, and often dismissive.</p>
          </div>
        </div>
      </section>

      <section className="card chat-box">
        <div className="chat-history">
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`message ${message.role === 'assistant' ? 'assistant' : message.role === 'user' ? 'user' : 'system'}`}
            >
              <strong>
                {message.role === 'assistant'
                  ? 'Deimos'
                  : message.role === 'user'
                  ? 'You'
                  : 'Instructions'}
              </strong>
              <div>{message.text || (message.role === 'assistant' ? 'Composing response…' : '')}</div>
            </div>
          ))}
          {error && (
            <div className="message user">
              <strong>Error:</strong> {error.message}
            </div>
          )}
        </div>
      </section>

      <form className="card controls" onSubmit={handleChatSubmit}>
        <label htmlFor="prompt">Your prompt</label>
        <input
          id="prompt"
          value={input}
          onChange={handleInputChange}
          placeholder="Dare to ask Deimos..."
          disabled={isLoading}
          autoComplete="off"
        />
        <button type="submit" disabled={isLoading || !input}>
          {isLoading ? 'Composing…' : 'Summon Answer'}
        </button>
        <button type="button" onClick={openDeimos}>
          Open Deimos
        </button>
      </form>
    </main>
  );
}
