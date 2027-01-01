import { el } from './dom.js';
import { icon } from './icons.js';

const conversations = [
  { title: 'A softer evening', preview: 'I’m really glad you told me...', time: 'Now', active: true },
  { title: 'Creative reset', preview: 'Try starting with one small win', time: 'Yesterday' },
  { title: 'Sunday in Lisbon', preview: 'A slow morning sounds perfect', time: 'Mon' },
  { title: 'Book notes', preview: 'The quietest chapters stay with us', time: 'Fri' },
];

const replies = [
  'That makes complete sense. Let’s take it one gentle step at a time — what feels most important to you right now?',
  'I hear you. You do not need to solve everything tonight. Would it help to unpack the first piece together?',
  'A little clarity can change the whole shape of a day. I’m with you — we can find a place to begin.',
  'That sounds meaningful. Tell me more about what you want this to feel like, not only how you want it to look.',
];

function portraitMarkup() {
  return `
    <svg viewBox="0 0 260 260" role="img" aria-label="Portrait of Aisaa">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#e9d5c4"/><stop offset=".62" stop-color="#d8b69d"/><stop offset="1" stop-color="#c8a084"/>
        </linearGradient>
        <linearGradient id="hair" x1=".2" y1="0" x2=".8" y2="1">
          <stop stop-color="#322824"/><stop offset=".7" stop-color="#171719"/><stop offset="1" stop-color="#3d302c"/>
        </linearGradient>
      </defs>
      <rect width="260" height="260" rx="130" fill="url(#bg)"/>
      <ellipse cx="130" cy="260" rx="105" ry="70" fill="#faf7f1"/>
      <path d="M61 207c6-59 18-89 69-89s63 30 69 89z" fill="#f7f3ec"/>
      <ellipse cx="130" cy="119" rx="55" ry="68" fill="#dba98a"/>
      <path d="M76 129C57 73 75 29 130 27c61-2 73 50 54 102-5-31-10-46-22-61-23 13-48 14-70 5-8 18-12 38-16 56z" fill="url(#hair)"/>
      <path d="M91 79c8-25 26-39 49-40 23-1 42 10 51 31-25-11-51-11-100 9z" fill="#302521"/>
      <path d="M88 111c7-5 19-6 29 0" fill="none" stroke="#55372d" stroke-width="3" stroke-linecap="round"/>
      <path d="M143 111c7-5 19-6 29 0" fill="none" stroke="#55372d" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="103" cy="118" rx="4" ry="5" fill="#332927"/>
      <ellipse cx="158" cy="118" rx="4" ry="5" fill="#332927"/>
      <circle cx="102" cy="116" r="1" fill="#fff"/>
      <circle cx="157" cy="116" r="1" fill="#fff"/>
      <path d="M130 119c-2 12-4 20-1 23 4 3 9 2 12-1" fill="none" stroke="#b57f65" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M112 155c12 9 27 9 38-1" fill="#fff" stroke="#9f6658" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="96" cy="140" rx="10" ry="5" fill="#d98f88" opacity=".28"/>
      <ellipse cx="165" cy="140" rx="10" ry="5" fill="#d98f88" opacity=".28"/>
      <path d="M88 49c-18 44-13 111 11 138-34-11-47-38-41-78 4-31 14-49 30-60z" fill="#25201f"/>
      <path d="M174 48c24 34 28 105 2 141 31-13 44-43 38-79-5-32-18-52-40-62z" fill="#24201f"/>
      <circle cx="130" cy="130" r="72" fill="none" stroke="#f4ede3" stroke-width="2" opacity=".35"/>
    </svg>`;
}

function makeConversationItem(item) {
  return el('button.conversation-item' + (item.active ? '.is-active' : ''), {
    type: 'button',
  },
    el('span.conversation-avatar', {}, item.title.slice(0, 1)),
    el('span.conversation-copy',
      {},
      el('span.conversation-top', {}, el('strong', {}, item.title), el('time', {}, item.time)),
      el('span.conversation-preview', {}, item.preview),
    ),
  );
}

function addMessage(container, text, who) {
  const message = el('article.message' + (who === 'user' ? '.message-user' : '.message-agent'), {},
    who === 'agent'
      ? el('span.message-avatar', { html: portraitMarkup().replace('<svg ', '<svg style="width:100%;height:100%" ') })
      : null,
    el('div.message-bubble', {}, text),
  );
  container.append(message);
  container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
}

function createAgentResponse(text) {
  const lower = text.toLowerCase();
  if (/(stress|anxious|worried|overwhelmed)/.test(lower)) {
    return 'I’m here with you. When things feel heavy, let’s make the circle smaller: take one slow breath, name the one thing asking for attention, and decide the very next kind action.';
  }
  if (/(tired|sleep|rest)/.test(lower)) {
    return 'Your energy matters. It sounds like rest is not a reward you have to earn — it is part of moving forward. What would make the next hour feel more restorative?';
  }
  if (/(idea|creative|create|project)/.test(lower)) {
    return 'I love that direction. Before we make it perfect, let’s make it real: describe the feeling you want it to create, and we’ll shape the first small version.';
  }
  if (/(hello|hi|hey)/.test(lower)) {
    return 'Hi, I’m Aisaa. I’m glad you’re here. We can make sense of something, brainstorm freely, or simply sit with whatever is on your mind.';
  }
  return replies[Math.floor(Math.random() * replies.length)];
}

export function mountAiAgent(root) {
  document.title = 'Aisaa — AI Companion';
  root.replaceChildren();

  const shell = el('main.ai-shell');

  const sidebar = el('aside.ai-sidebar', {},
    el('header.sidebar-brand', {},
      el('div.brand-mark', { html: icon('sparkle', 18, 2) }),
      el('span', {}, 'Aisaa'),
      el('button.icon-button.sidebar-new', { type: 'button', 'aria-label': 'New conversation', html: icon('pencil', 18) }),
    ),
    el('button.new-chat', { type: 'button' },
      el('span', { html: icon('plus', 18) }),
      el('span', {}, 'New conversation'),
    ),
    el('div.conversation-label', {}, 'RECENT'),
    el('nav.conversation-list', {}, ...conversations.map(makeConversationItem)),
    el('footer.sidebar-footer', {},
      el('button.profile-menu', { type: 'button' },
        el('span.user-avatar', {}, 'A'),
        el('span.profile-copy', {}, el('strong', {}, 'Alex Morgan'), el('small', {}, 'Personal account')),
        el('span.profile-more', { html: icon('more', 17) }),
      ),
    ),
  );

  const chat = el('section.ai-chat', {},
    el('header.chat-header', {},
      el('button.mobile-menu', { type: 'button', 'aria-label': 'Open menu', html: icon('menu', 21) }),
      el('div.agent-heading', {},
        el('span.header-agent-dot'),
        el('div', {}, el('strong', {}, 'Aisaa'), el('small', {}, 'Online')),
      ),
      el('div.header-actions', {},
        el('button.icon-button', { type: 'button', 'aria-label': 'Search', html: icon('search', 19) }),
        el('button.icon-button', { type: 'button', 'aria-label': 'More options', html: icon('more', 19) }),
      ),
    ),
    el('div.messages'),
  );

  const messages = chat.querySelector('.messages');

  const dateLabel = el('div.date-divider', {}, 'Today');
  messages.append(dateLabel);
  addMessage(messages, 'I’m really glad you’re here. I was thinking about the idea you mentioned yesterday — finding a calmer rhythm for busy days. How are you feeling about it now?', 'agent');
  addMessage(messages, 'Honestly, a little overwhelmed. I know what I want to do, but it feels like everything needs to happen at once.', 'user');
  addMessage(messages, 'That makes sense. When there are too many good intentions pulling at once, they can start to feel like pressure. Let’s choose just one small thing that would make today feel lighter.', 'agent');

  const suggestions = el('div.suggestion-row', {},
    el('button.suggestion', { type: 'button' }, 'Plan a calm evening'),
    el('button.suggestion', { type: 'button' }, 'Help me reset'),
  );
  messages.append(suggestions);

  const composer = el('footer.composer-wrap', {},
    el('form.composer', {},
      el('button.composer-icon', { type: 'button', 'aria-label': 'Attach a file', html: icon('paperclip', 20) }),
      el('input.chat-input', { type: 'text', placeholder: 'Message Aisaa...', 'aria-label': 'Message Aisaa' }),
      el('button.voice-button', { type: 'button', 'aria-label': 'Start voice message', html: icon('mic', 19) }),
      el('button.send-button', { type: 'submit', 'aria-label': 'Send message', html: icon('arrowUp', 19, 2.4) }),
    ),
  );
  chat.append(composer);

  const profile = el('aside.ai-profile', {},
    el('button.profile-close', { type: 'button', 'aria-label': 'Close profile', html: icon('x', 19) }),
    el('div.portrait', { html: portraitMarkup() }),
    el('div.profile-status', {}, el('span'), 'Online'),
    el('h1', {}, 'Aisaa'),
    el('p.profile-role', {}, 'Your thoughtful AI companion'),
    el('div.profile-section', {},
      el('h2', {}, 'About'),
      el('p', {}, 'Warm, curious, and here to help you think clearly. Aisaa remembers the tone of your conversations and keeps things personal.'),
    ),
    el('div.profile-section', {},
      el('h2', {}, 'Interests'),
      el('div.tags', {},
        el('span', {}, 'Mindfulness'),
        el('span', {}, 'Creativity'),
        el('span', {}, 'Life'),
        el('span', {}, 'Books'),
      ),
    ),
  );

  shell.append(sidebar, chat, profile);
  root.append(shell);

  const form = chat.querySelector('.composer');
  const input = chat.querySelector('.chat-input');
  const send = (text) => {
    const clean = text.trim();
    if (!clean) return;
    suggestions.remove();
    addMessage(messages, clean, 'user');
    input.value = '';
    const typing = el('article.message.message-agent.typing-message', {},
      el('span.message-avatar', { html: portraitMarkup().replace('<svg ', '<svg style="width:100%;height:100%" ') }),
      el('div.typing', {}, el('i'), el('i'), el('i')),
    );
    messages.append(typing);
    messages.scrollTo({ top: messages.scrollHeight, behavior: 'smooth' });
    window.setTimeout(() => {
      typing.remove();
      addMessage(messages, createAgentResponse(clean), 'agent');
    }, 650);
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    send(input.value);
  });
  suggestions.querySelectorAll('.suggestion').forEach((button) => {
    button.addEventListener('click', () => send(button.textContent));
  });
  chat.querySelector('.mobile-menu').addEventListener('click', () => shell.classList.toggle('show-sidebar'));
  sidebar.querySelector('.sidebar-new').addEventListener('click', () => {
    input.focus();
  });
  profile.querySelector('.profile-close').addEventListener('click', () => profile.classList.toggle('is-hidden'));
}
