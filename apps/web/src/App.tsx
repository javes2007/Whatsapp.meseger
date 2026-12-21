import { MessageCircle, Search, Settings, Users, Phone, Plus, Send } from 'lucide-react';

const chats = [
  { name: 'Bienvenido', message: 'Tu espacio de mensajería está listo.', time: 'Ahora', initials: 'W', active: true },
  { name: 'Equipo de trabajo', message: 'Aquí aparecerán tus conversaciones.', time: '', initials: 'ET' },
  { name: 'Notas personales', message: 'Tus mensajes guardados.', time: '', initials: 'NP' }
];

export default function App() {
  return <main className="app-shell">
    <aside className="sidebar">
      <header className="brand"><div className="brand-mark"><MessageCircle size={22}/></div><div><strong>Whatsapp Messenger</strong><span>Conecta sin límites</span></div></header>
      <div className="profile-row"><div className="avatar self">JV</div><div className="profile-copy"><strong>Mi cuenta</strong><span>Configura tu perfil</span></div><button className="icon-button" aria-label="Configuración"><Settings size={19}/></button></div>
      <div className="search-box"><Search size={17}/><input placeholder="Buscar conversaciones"/></div>
      <div className="section-heading"><span>MENSAJES</span><button className="icon-button" aria-label="Nueva conversación"><Plus size={18}/></button></div>
      <nav className="chat-list">{chats.map(chat=><button className={`chat-item ${chat.active?'selected':''}`} key={chat.name}><div className="avatar">{chat.initials}</div><div className="chat-copy"><div className="chat-title"><strong>{chat.name}</strong><small>{chat.time}</small></div><p>{chat.message}</p></div></button>)}</nav>
      <footer className="sidebar-footer"><span><Users size={17}/> Contactos</span><span><Phone size={17}/> Llamadas</span></footer>
    </aside>
    <section className="conversation">
      <header className="conversation-header"><div className="avatar">W</div><div><strong>Bienvenido a Whatsapp Messenger</strong><span><i/> Tu espacio personal</span></div></header>
      <div className="welcome-area"><div className="welcome-icon"><MessageCircle size={34}/></div><p className="eyebrow">TU COMUNICACIÓN, TU ESPACIO</p><h1>Conecta. Comparte.<br/><em>Comunícate.</em></h1><p className="welcome-description">Una nueva forma de conversar, compartir archivos y organizar tus contactos desde la web y Android.</p><div className="feature-pills"><span>Mensajes en tiempo real</span><span>Contactos y grupos</span><span>Archivos y multimedia</span></div><small className="build-label">VERSIÓN 0.1.0 · INTERFAZ INICIAL</small></div>
      <form className="composer" onSubmit={event=>event.preventDefault()}><input aria-label="Escribe un mensaje" placeholder="La mensajería se habilitará en la siguiente fase..." disabled/><button type="button" disabled aria-label="Enviar mensaje"><Send size={18}/></button></form>
    </section>
  </main>;
}
