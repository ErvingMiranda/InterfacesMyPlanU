import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Home, 
  MessageSquare, 
  Users, 
  Settings, 
  Plus, 
  LogOut, 
  Bell, 
  Search, 
  CheckCircle2, 
  Clock, 
  ChevronLeft,
  User,
  Moon,
  Sun,
  Shield,
  Lock,
  X,
  Camera,
  Copy,
  Check,
  Mail,
  Share2,
  GraduationCap,
  Award,
  ArrowRight,
  MapPin,
  AlignLeft,
  Trash2,
  Edit3
} from 'lucide-react';

// --- DATOS MOCK ---
const INITIAL_EVENTS = [
  { 
    id: 1, 
    title: 'Entrega de Proyecto UX', 
    type: 'Tarea', 
    date: '2025-11-30', 
    time: '23:59', 
    priority: 'high', 
    completed: false,
    description: 'Finalizar los wireframes de alta fidelidad y el prototipo interactivo en React. Revisar contraste de colores.',
    location: 'Campus Virtual'
  },
  { 
    id: 2, 
    title: 'Clase de Matemáticas', 
    type: 'Clase', 
    date: '2025-12-01', 
    time: '08:00', 
    priority: 'medium', 
    completed: false,
    description: 'Capítulo 4: Integrales definidas. Traer calculadora gráfica.',
    location: 'Aula 305 - Edificio B'
  },
  { 
    id: 3, 
    title: 'Estudiar para Física', 
    type: 'Estudio', 
    date: '2025-12-01', 
    time: '16:00', 
    priority: 'low', 
    completed: false,
    description: 'Repasar leyes de Newton y hacer ejercicios del 1 al 10.',
    location: 'Biblioteca Central'
  },
  { 
    id: 4, 
    title: 'Reunión Grupo Investigación', 
    type: 'Reunión', 
    date: '2025-12-02', 
    time: '10:00', 
    priority: 'medium', 
    completed: false,
    description: 'Definir el tema de la tesis y asignar roles.',
    location: 'Sala de Juntas 2'
  },
  { 
    id: 5, 
    title: 'Examen de Historia', 
    type: 'Examen', 
    date: '2025-12-05', 
    time: '14:00', 
    priority: 'high', 
    completed: false,
    description: 'Temas: Revolución Industrial y Primera Guerra Mundial.',
    location: 'Auditorio Principal'
  },
];

const FRIENDS_MOCK = [
  { 
    id: 1, 
    name: 'Ana García', 
    status: 'Estudiando', 
    avatar: 'AG',
    career: 'Arquitectura',
    email: 'ana.garcia@uni.edu',
    badges: ['Estudiosa', 'Puntual']
  },
  { 
    id: 2, 
    name: 'Carlos Ruiz', 
    status: 'En clase', 
    avatar: 'CR',
    career: 'Derecho',
    email: 'carlos.r@uni.edu',
    badges: ['Deportista']
  },
];

const CHAT_MOCK = [
  { id: 1, sender: 'Prompty', text: '¡Hola! Soy Prompty. Veo que tienes una entrega importante hoy. ¿Necesitas ayuda organizando tu tiempo?', isBot: true },
];

const INITIAL_USER = {
  name: 'Ezone',
  email: 'erving21.lol@gmail.com',
  career: 'Ingeniería de Software',
  avatar: null 
};

// --- COMPONENTES UI REUTILIZABLES ---

const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false }) => {
  const baseStyle = "px-4 py-3 rounded-xl font-medium transition-all duration-200 active:scale-95 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/40 disabled:opacity-50 disabled:cursor-not-allowed",
    secondary: "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-gray-100 dark:hover:bg-zinc-700 border border-gray-200 dark:border-zinc-700",
    ghost: "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-zinc-800/50",
    danger: "bg-red-500/10 text-red-500 dark:text-red-400 hover:bg-red-500/20 border border-red-500/20"
  };
  
  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`} disabled={disabled}>
      {children}
    </button>
  );
};

const Input = ({ label, type = "text", placeholder, value, onChange, icon: Icon, readOnly = false }) => (
  <div className="space-y-1.5">
    {label && <label className="text-sm font-medium text-zinc-500 dark:text-zinc-400 ml-1">{label}</label>}
    <div className="relative group">
      {Icon && <Icon className="absolute left-3 top-3.5 w-5 h-5 text-zinc-400 dark:text-zinc-500 group-focus-within:text-violet-500 transition-colors" />}
      <input
        type={type}
        readOnly={readOnly}
        className={`w-full bg-white dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800 text-zinc-900 dark:text-white rounded-xl py-3 ${Icon ? 'pl-10' : 'pl-4'} pr-4 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-600 ${readOnly ? 'opacity-60 cursor-not-allowed' : ''}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  </div>
);

const Card = ({ children, className = "", onClick }) => (
  <div 
    onClick={onClick}
    className={`bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800/60 rounded-2xl p-5 ${onClick ? 'cursor-pointer' : ''} ${className}`}
  >
    {children}
  </div>
);

const Modal = ({ children, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
    {/* Fondo clickeable para cerrar */}
    <div className="absolute inset-0" onClick={onClose}></div>
    <div className="bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 w-full max-w-lg max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-200 relative z-10">
       {children}
    </div>
  </div>
);

// --- COMPONENTES DE LAYOUT ESCRITORIO ---

const Sidebar = ({ currentScreen, setCurrentScreen, onOpenCreate, user }) => (
  <aside className="hidden md:flex w-64 border-r border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950 flex-col p-4 h-full transition-colors duration-300">
    <div className="flex items-center gap-3 px-2 py-6 mb-2">
      <div className="w-8 h-8 bg-gradient-to-tr from-violet-600 to-fuchsia-600 rounded-lg flex items-center justify-center shadow-lg shadow-violet-500/20">
        <Calendar className="w-5 h-5 text-white" />
      </div>
      <h1 className="text-xl font-bold text-zinc-900 dark:text-white tracking-tight">MyPlanU</h1>
    </div>

    <div className="mb-6">
       <Button onClick={onOpenCreate} className="w-full justify-start pl-4 shadow-none border border-violet-500/30 bg-white dark:bg-transparent text-violet-600 dark:text-white hover:bg-violet-50 dark:hover:bg-violet-500/10">
         <Plus size={20} /> <span className="ml-2">Nuevo Evento</span>
       </Button>
    </div>

    <nav className="space-y-1 flex-1">
      <SidebarItem icon={Home} label="Inicio" active={currentScreen === 'home'} onClick={() => setCurrentScreen('home')} />
      <SidebarItem icon={MessageSquare} label="Prompty" active={currentScreen === 'prompty'} onClick={() => setCurrentScreen('prompty')} />
      <SidebarItem icon={Users} label="Amigos" active={currentScreen === 'friends'} onClick={() => setCurrentScreen('friends')} />
      <SidebarItem icon={Settings} label="Ajustes" active={currentScreen === 'settings'} onClick={() => setCurrentScreen('settings')} />
    </nav>
    
    <div className="p-4 border-t border-gray-200 dark:border-zinc-800 mt-4 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-zinc-800 flex items-center justify-center overflow-hidden border border-gray-300 dark:border-zinc-700">
             {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover"/> : <User size={16} className="text-zinc-500 dark:text-zinc-400"/>}
        </div>
        <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-zinc-900 dark:text-white truncate">{user.name}</p>
            <p className="text-xs text-zinc-500 truncate">v1.1.0 Beta</p>
        </div>
    </div>
  </aside>
);

const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all ${
      active 
        ? 'bg-gray-200 dark:bg-zinc-800 text-zinc-900 dark:text-white font-medium shadow-sm' 
        : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-zinc-900'
    }`}
  >
    <Icon size={18} />
    <span className="text-sm">{label}</span>
  </button>
);

// --- PANTALLAS ---

// 1. LOGIN & REGISTER (REDISEÑADO ESTILO ESCRITORIO)
const ScreenAuth = ({ onLogin }) => {
  const [view, setView] = useState('login'); 
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });

  const switchView = (v) => {
    setView(v);
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
  }

  const handleAction = () => {
    if (view === 'forgot') {
      alert(`Se ha enviado un correo de recuperación a ${formData.email}`);
      switchView('login');
    } else {
      onLogin(); 
    }
  };

  return (
    <div className="flex h-full w-full bg-white dark:bg-zinc-950 animate-in fade-in duration-500">
      
      {/* Panel Izquierdo: Branding (Visible solo en escritorio) */}
      <div className="hidden md:flex w-1/2 bg-zinc-900 relative items-center justify-center overflow-hidden border-r border-zinc-800">
         <div className="absolute top-[-20%] left-[-20%] w-[600px] h-[600px] bg-violet-600/20 rounded-full blur-[100px]" />
         <div className="absolute bottom-[-20%] right-[-20%] w-[600px] h-[600px] bg-fuchsia-600/20 rounded-full blur-[100px]" />
         
         <div className="relative z-10 text-center p-12 max-w-lg">
            <div className="w-24 h-24 bg-gradient-to-tr from-violet-600 to-fuchsia-600 rounded-3xl mx-auto flex items-center justify-center shadow-2xl shadow-violet-500/30 mb-8 transform hover:scale-105 transition-transform duration-500">
                <Calendar className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-white mb-6 tracking-tight">MyPlanU</h1>
            <p className="text-zinc-400 text-xl leading-relaxed">
              Organiza tu vida universitaria de forma inteligente. Gestiona clases, tareas y eventos en un solo lugar.
            </p>
         </div>
      </div>

      {/* Panel Derecho: Formulario */}
      <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-8 relative bg-white dark:bg-zinc-950 transition-colors">
         <div className="w-full max-w-md space-y-8">
            {/* Cabecera Móvil */}
            <div className="md:hidden text-center mb-8">
               <div className="w-16 h-16 bg-gradient-to-tr from-violet-600 to-fuchsia-600 rounded-2xl mx-auto flex items-center justify-center shadow-lg mb-4">
                  <Calendar className="w-8 h-8 text-white" />
               </div>
               <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">MyPlanU</h1>
            </div>

            <div className="text-center md:text-left">
               <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
                 {view === 'login' && "Bienvenido de nuevo"}
                 {view === 'register' && "Crea tu cuenta"}
                 {view === 'forgot' && "Recuperar contraseña"}
               </h2>
               <p className="text-zinc-500 dark:text-zinc-400 mt-2">
                 {view === 'login' && "Ingresa tus credenciales para continuar."}
                 {view === 'register' && "Llena los datos para comenzar."}
                 {view === 'forgot' && "Te enviaremos las instrucciones."}
               </p>
            </div>

            <div className="space-y-4">
              {view === 'register' && (
                 <Input label="Nombre Completo" placeholder="Tu Nombre" icon={User} value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
              )}
              <Input label="Correo" placeholder="usuario@universidad.edu" icon={Mail} value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
              {view !== 'forgot' && (
                <div>
                  <Input label="Contraseña" type="password" placeholder="••••••••" icon={Lock} value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />
                  {view === 'register' && <p className="text-xs text-zinc-500 mt-2 ml-1 flex items-center gap-1"><span className="text-violet-500">*</span> Letras, números y símbolos.</p>}
                </div>
              )}
              {view === 'register' && (
                <Input label="Confirmar Contraseña" type="password" placeholder="••••••••" icon={Check} value={formData.confirmPassword} onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} />
              )}
            </div>

            <Button onClick={handleAction} className="w-full text-lg shadow-xl py-4">
              {view === 'login' && "Iniciar Sesión"}
              {view === 'register' && "Registrarse"}
              {view === 'forgot' && "Enviar Enlace"}
            </Button>
            
            <div className="space-y-4 text-center">
              {view === 'login' && (
                <>
                  <p onClick={() => switchView('forgot')} className="text-sm text-zinc-500 cursor-pointer hover:text-violet-600 dark:hover:text-violet-400 transition-colors">¿Olvidaste tu contraseña?</p>
                  <div className="flex items-center gap-3 my-4">
                     <div className="h-px bg-gray-200 dark:bg-zinc-800 flex-1"/>
                     <span className="text-xs text-zinc-400 uppercase">O</span>
                     <div className="h-px bg-gray-200 dark:bg-zinc-800 flex-1"/>
                  </div>
                  <p className="text-sm text-zinc-500">¿No tienes cuenta? <span onClick={() => switchView('register')} className="text-violet-600 dark:text-violet-400 font-bold cursor-pointer hover:underline">Regístrate</span></p>
                </>
              )}
              {view === 'register' && <p className="text-sm text-zinc-500">¿Ya tienes cuenta? <span onClick={() => switchView('login')} className="text-violet-600 dark:text-violet-400 font-bold cursor-pointer hover:underline">Inicia Sesión</span></p>}
              {view === 'forgot' && <p onClick={() => switchView('login')} className="text-sm text-zinc-500 dark:text-zinc-400 flex items-center justify-center gap-1 cursor-pointer hover:text-zinc-900 dark:hover:text-white"><ChevronLeft size={14}/> Volver al Login</p>}
            </div>
         </div>

         {/* Marca de agua Login */}
         <div className="absolute bottom-6">
            <p className="text-center text-xs text-zinc-400 dark:text-zinc-600">MyPlanU v1.1.0 Beta</p>
         </div>
      </div>
    </div>
  );
};

// 2. DASHBOARD (Adaptado a Grid Desktop)
const ScreenDashboard = ({ events, user, onViewEvent }) => {
  const todayEvents = events.filter(e => e.date === '2025-11-30');
  const upcomingEvents = events.filter(e => e.date > '2025-11-30');
  const completedCount = events.filter(e => e.completed).length;
  const totalCount = events.length;
  const progress = Math.round((completedCount / totalCount) * 100) || 0;

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-24 md:pb-10 h-full overflow-y-auto scrollbar-hide">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">Hola, {user.name} 👋</h2>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">Aquí tienes el resumen de tu actividad académica.</p>
        </div>
        <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 flex items-center justify-center overflow-hidden md:hidden">
             {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : <User className="text-zinc-400" size={24} />}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Columna Izquierda (Principal) */}
        <div className="lg:col-span-2 space-y-6">
           {/* KPI Card */}
           <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 dark:from-violet-900/40 dark:to-fuchsia-900/40 border border-violet-500/20 rounded-3xl p-8 relative overflow-hidden flex items-center justify-between shadow-lg dark:shadow-none">
            <div className="relative z-10">
              <span className="text-white dark:text-violet-200 font-medium bg-white/20 dark:bg-violet-500/10 px-3 py-1 rounded-full text-sm border border-white/20 dark:border-violet-500/20">Progreso Semanal</span>
              <h3 className="text-5xl font-bold text-white mt-4 mb-2">{progress}%</h3>
              <p className="text-violet-100 dark:text-violet-200/80">Has completado <span className="text-white font-bold">{completedCount}</span> de <span className="text-white font-bold">{totalCount}</span> tareas esta semana.</p>
            </div>
            <div className="relative z-10 hidden sm:block">
                 <div className="w-24 h-24 rounded-full border-8 border-white/30 dark:border-violet-500/30 flex items-center justify-center">
                    <CheckCircle2 size={40} className="text-white dark:text-violet-400"/>
                 </div>
            </div>
            <div className="absolute right-[-20px] bottom-[-50px] opacity-20 rotate-12 pointer-events-none">
              <CheckCircle2 size={200} className="text-white" />
            </div>
          </div>

          <div>
             <div className="flex justify-between items-end mb-4">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Para Hoy</h3>
              <span className="text-sm text-violet-600 dark:text-violet-400 font-medium cursor-pointer hover:underline">Ver calendario completo</span>
            </div>
            
            <div className="space-y-3">
              {todayEvents.length > 0 ? (
                todayEvents.map(event => (
                  <Card 
                    key={event.id} 
                    onClick={() => onViewEvent(event)}
                    className="flex items-center gap-4 hover:bg-gray-50 dark:hover:bg-zinc-800/80 transition-all border-l-4 border-l-fuchsia-500 group shadow-sm hover:shadow-md dark:shadow-none cursor-pointer"
                  >
                    <div className="bg-gray-100 dark:bg-zinc-800 p-3 rounded-xl flex flex-col items-center min-w-[70px] group-hover:bg-gray-200 dark:group-hover:bg-zinc-700 transition-colors">
                      <span className="text-sm text-zinc-600 dark:text-zinc-300 font-bold uppercase">{event.time}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg text-zinc-900 dark:text-zinc-100">{event.title}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="px-2 py-0.5 rounded text-[11px] bg-gray-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-gray-200 dark:border-zinc-700 uppercase tracking-wide">{event.type}</span>
                        {event.priority === 'high' && <span className="text-[11px] text-red-600 dark:text-red-400 font-medium flex items-center gap-1 bg-red-100 dark:bg-red-500/10 px-2 py-0.5 rounded border border-red-200 dark:border-red-500/20"><Bell size={10} /> Urgente</span>}
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full border border-gray-200 dark:border-zinc-700 flex items-center justify-center group-hover:bg-violet-50 dark:group-hover:bg-zinc-800 group-hover:text-violet-500 transition-colors">
                       <ArrowRight size={16} className="text-zinc-400 group-hover:text-violet-500"/>
                    </div>
                  </Card>
                ))
              ) : (
                <div className="text-center py-12 text-zinc-500 bg-gray-50 dark:bg-zinc-900/30 rounded-2xl border border-dashed border-gray-300 dark:border-zinc-800">
                    <CheckCircle2 size={40} className="mx-auto mb-2 opacity-50"/>
                    <p>¡Todo limpio por hoy! Disfruta tu tiempo libre.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Columna Derecha (Secundaria) */}
        <div className="space-y-6">
           <div className="bg-white dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800/50 rounded-3xl p-6 shadow-sm dark:shadow-none">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">Próximamente</h3>
              <div className="space-y-4 max-h-[400px] overflow-y-auto scrollbar-hide">
                {upcomingEvents.map(event => (
                  <div 
                    key={event.id} 
                    onClick={() => onViewEvent(event)}
                    className="flex gap-4 items-start p-3 hover:bg-gray-50 dark:hover:bg-zinc-800/50 rounded-xl transition-colors cursor-pointer group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 dark:text-zinc-400 font-bold text-xs flex-col shrink-0 border border-gray-200 dark:border-zinc-700">
                      <span className="uppercase text-[10px]">DIC</span>
                      <span className="text-zinc-900 dark:text-white text-lg leading-none">0{event.date.split('-')[2]}</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-zinc-800 dark:text-zinc-200 leading-tight mb-1 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">{event.title}</h4>
                      <p className="text-xs text-zinc-500">{event.time} • {event.type}</p>
                    </div>
                  </div>
                ))}
                {upcomingEvents.length === 0 && <p className="text-zinc-500 text-sm">No hay eventos próximos.</p>}
              </div>
              <Button variant="ghost" className="w-full mt-4 text-sm">Ver más eventos <ArrowRight size={14}/></Button>
           </div>
           
           {/* Mini Prompty Teaser */}
           <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 border border-cyan-200 dark:border-cyan-500/20 rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-3">
                 <div className="w-8 h-8 rounded-full bg-cyan-100 dark:bg-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400"><MessageSquare size={16}/></div>
                 <h4 className="font-bold text-zinc-900 dark:text-white text-sm">Sugerencia de Prompty</h4>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 italic">"Veo que tienes un examen el viernes. ¿Te gustaría bloquear 2 horas de estudio mañana?"</p>
              <div className="flex gap-2 mt-4">
                  <button className="text-xs bg-cyan-100 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 px-3 py-1.5 rounded-lg hover:bg-cyan-200 dark:hover:bg-cyan-500/20 transition-colors font-medium">Sí, agendar</button>
                  <button className="text-xs text-zinc-500 px-3 py-1.5 hover:text-zinc-900 dark:hover:text-white transition-colors">Ahora no</button>
              </div>
           </div>
        </div>
      </div>
      
      {/* Marca de Agua Dashboard */}
      <p className="text-center text-xs text-zinc-400 dark:text-zinc-600 pb-4">MyPlanU v1.1.0 Beta</p>
    </div>
  );
};

// 3. DETALLE DE EVENTO (MODAL NUEVO)
const ScreenEventDetail = ({ event, onClose, onDelete, onEdit }) => { // added onEdit
  if (!event) return null;

  return (
    <div className="flex flex-col h-full bg-white dark:bg-zinc-950 transition-colors">
      <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-zinc-800 bg-gray-50/80 dark:bg-zinc-950/50 backdrop-blur-md">
        <div className="flex items-center gap-3">
            <span className={`text-[10px] font-bold px-2 py-1 rounded border uppercase tracking-wider ${
                event.priority === 'high' 
                ? 'bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border-red-200 dark:border-red-500/20' 
                : 'bg-gray-100 dark:bg-zinc-800 text-zinc-500 border-gray-200 dark:border-zinc-700'
            }`}>
                {event.priority === 'high' ? 'Urgente' : 'Normal'}
            </span>
        </div>
        <button onClick={onClose} className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white bg-gray-100 dark:bg-zinc-900 rounded-full transition-colors"><X size={18} /></button>
      </header>

      <div className="p-6 md:p-8 flex-1 overflow-y-auto space-y-6">
         <div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-1">{event.title}</h2>
            <p className="text-zinc-500 dark:text-zinc-400 text-lg">{event.type}</p>
         </div>

         <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 dark:bg-zinc-900/50 rounded-xl border border-gray-200 dark:border-zinc-800 flex items-center gap-3">
                <Calendar className="text-violet-500" size={20} />
                <div>
                    <p className="text-xs text-zinc-500 uppercase">Fecha</p>
                    <p className="font-medium text-zinc-900 dark:text-white">{event.date}</p>
                </div>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-zinc-900/50 rounded-xl border border-gray-200 dark:border-zinc-800 flex items-center gap-3">
                <Clock className="text-violet-500" size={20} />
                <div>
                    <p className="text-xs text-zinc-500 uppercase">Hora</p>
                    <p className="font-medium text-zinc-900 dark:text-white">{event.time}</p>
                </div>
            </div>
         </div>

         <div className="space-y-4">
            <div className="flex gap-3 items-start">
                <div className="mt-1"><AlignLeft size={18} className="text-zinc-400"/></div>
                <div>
                    <h4 className="text-sm font-medium text-zinc-900 dark:text-white">Descripción</h4>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                        {event.description || "No hay descripción adicional para este evento."}
                    </p>
                </div>
            </div>
             <div className="flex gap-3 items-center">
                <MapPin size={18} className="text-zinc-400"/>
                <div>
                    <h4 className="text-sm font-medium text-zinc-900 dark:text-white">Ubicación</h4>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        {event.location || "Sin ubicación"}
                    </p>
                </div>
            </div>
         </div>
      </div>

      <div className="p-4 border-t border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950/50 flex gap-3">
         <Button variant="danger" className="flex-1" onClick={() => { onDelete(event.id); onClose(); }}>
            <Trash2 size={18}/> Eliminar
         </Button>
         <Button variant="secondary" className="flex-1" onClick={onEdit}> {/* Hooked up edit */}
            <Edit3 size={18}/> Editar
         </Button>
      </div>
    </div>
  );
};

// 4. CREAR EVENTO
const ScreenCreateEvent = ({ onSave, onCancel }) => {
  const [formData, setFormData] = useState({ title: '', type: 'Estudio', date: '2025-11-30', time: '09:00', priority: 'medium' });
  const EVENT_TYPES = ['Clase', 'Examen', 'Tarea', 'Estudio', 'Evento', 'Otro'];
  const isValid = formData.title.length > 0;

  return (
    <div className="flex flex-col h-full bg-white dark:bg-zinc-950 transition-colors">
      <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-zinc-800 bg-gray-50/80 dark:bg-zinc-950/50 backdrop-blur-md">
        <h2 className="font-bold text-zinc-900 dark:text-white text-lg">Nuevo Evento</h2>
        <button onClick={onCancel} className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white bg-gray-100 dark:bg-zinc-900 hover:bg-gray-200 dark:hover:bg-zinc-800 rounded-full transition-colors"><X size={18} /></button>
      </header>
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Título</label>
          <input type="text" placeholder="Ej. Examen de Cálculo" className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-lg font-medium text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} autoFocus />
        </div>
        <div className="space-y-3">
          <label className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Tipo</label>
          <div className="flex flex-wrap gap-2">
            {EVENT_TYPES.map(type => (
              <button key={type} onClick={() => setFormData({...formData, type})} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${formData.type === type ? 'bg-zinc-900 dark:bg-white text-white dark:text-black shadow-lg' : 'bg-gray-100 dark:bg-zinc-900 text-zinc-500 border border-gray-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600'}`}>{type}</button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Fecha" type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
          <Input label="Hora" type="time" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} />
        </div>
        <div className="space-y-3">
          <label className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Prioridad</label>
          <div className="bg-gray-100 dark:bg-zinc-900 p-1 rounded-xl flex border border-gray-200 dark:border-zinc-800">
            {['low', 'medium', 'high'].map((p) => (
              <button key={p} onClick={() => setFormData({...formData, priority: p})} className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all capitalize ${formData.priority === p ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm border border-gray-200 dark:border-zinc-700' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300'}`}>{p === 'low' ? 'Baja' : p === 'medium' ? 'Media' : 'Alta'}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="p-4 border-t border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950/50 flex justify-end gap-3">
        <Button variant="secondary" onClick={onCancel} className="px-6">Cancelar</Button>
        <Button onClick={() => onSave(formData)} disabled={!isValid} className="px-8">Guardar</Button>
      </div>
    </div>
  );
};

// 5. EDITAR EVENTO (NUEVO COMPONENTE)
const ScreenEditEvent = ({ event, onSave, onCancel }) => {
  const [formData, setFormData] = useState(event); // Pre-filled with event data
  const EVENT_TYPES = ['Clase', 'Examen', 'Tarea', 'Estudio', 'Evento', 'Otro'];
  const isValid = formData.title.length > 0;

  return (
    <div className="flex flex-col h-full bg-white dark:bg-zinc-950 transition-colors animate-in slide-in-from-right duration-300">
      <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-zinc-800 bg-gray-50/80 dark:bg-zinc-950/50 backdrop-blur-md">
        <h2 className="font-bold text-zinc-900 dark:text-white text-lg">Editar Evento</h2>
        <button onClick={onCancel} className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white bg-gray-100 dark:bg-zinc-900 hover:bg-gray-200 dark:hover:bg-zinc-800 rounded-full transition-colors"><X size={18} /></button>
      </header>
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Título</label>
          <input type="text" className="w-full bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-lg font-medium text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} autoFocus />
        </div>
        <div className="space-y-3">
          <label className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Tipo</label>
          <div className="flex flex-wrap gap-2">
            {EVENT_TYPES.map(type => (
              <button key={type} onClick={() => setFormData({...formData, type})} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${formData.type === type ? 'bg-zinc-900 dark:bg-white text-white dark:text-black shadow-lg' : 'bg-gray-100 dark:bg-zinc-900 text-zinc-500 border border-gray-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600'}`}>{type}</button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Fecha" type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
          <Input label="Hora" type="time" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} />
        </div>
        <div className="space-y-3">
          <label className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Prioridad</label>
          <div className="bg-gray-100 dark:bg-zinc-900 p-1 rounded-xl flex border border-gray-200 dark:border-zinc-800">
            {['low', 'medium', 'high'].map((p) => (
              <button key={p} onClick={() => setFormData({...formData, priority: p})} className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all capitalize ${formData.priority === p ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm border border-gray-200 dark:border-zinc-700' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300'}`}>{p === 'low' ? 'Baja' : p === 'medium' ? 'Media' : 'Alta'}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="p-4 border-t border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950/50 flex justify-end gap-3">
        <Button variant="secondary" onClick={onCancel} className="px-6">Cancelar</Button>
        <Button onClick={() => onSave(formData)} disabled={!isValid} className="px-8">Guardar Cambios</Button>
      </div>
    </div>
  );
};

// 6. CHAT (Adaptado con Marca de Agua)
const ScreenPrompty = () => {
  const [messages, setMessages] = useState(CHAT_MOCK);
  const [input, setInput] = useState('');
  const handleSend = () => {
    if(!input.trim()) return;
    setMessages([...messages, { id: Date.now(), sender: 'Yo', text: input, isBot: false }]);
    setInput('');
    setTimeout(() => {
      setMessages(prev => [...prev, { id: Date.now()+1, sender: 'Prompty', text: 'Entendido. He añadido ese recordatorio a tu calendario.', isBot: true }]);
    }, 1000);
  };
  return (
    <div className="flex flex-col h-full bg-white dark:bg-zinc-950 max-w-4xl mx-auto border-x border-gray-200 dark:border-zinc-900 md:border-none transition-colors">
      <header className="p-4 border-b border-gray-200 dark:border-zinc-800 flex items-center gap-3 bg-white/80 dark:bg-zinc-950/80 backdrop-blur sticky top-0 z-10">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/20"><MessageSquare size={20} className="text-white" /></div>
        <div><h2 className="font-bold text-zinc-900 dark:text-white leading-tight">Prompty</h2><p className="text-xs text-green-500 dark:text-green-400 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-500 dark:bg-green-400 rounded-full animate-pulse"/> En línea</p></div>
      </header>
      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-24 md:pb-4 scrollbar-hide">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
            <div className={`max-w-[80%] md:max-w-[60%] p-4 rounded-2xl text-sm leading-relaxed ${msg.isBot ? 'bg-gray-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-tl-none' : 'bg-violet-600 text-white rounded-tr-none shadow-lg shadow-violet-600/10'}`}>{msg.text}</div>
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-gray-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 backdrop-blur mb-16 md:mb-0">
        <div className="flex gap-2 max-w-4xl mx-auto mb-2">
          <input className="flex-1 bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-zinc-900 dark:text-white focus:outline-none focus:border-violet-500 transition-colors" placeholder="Pregúntale algo a Prompty..." value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} />
          <button onClick={handleSend} className="w-12 h-12 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-black flex items-center justify-center hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors shadow-lg"><ArrowRight size={20} /></button>
        </div>
        {/* Marca de Agua Prompty */}
        <p className="text-center text-[10px] text-zinc-400 dark:text-zinc-600">MyPlanU v1.1.0 Beta</p>
      </div>
    </div>
  );
};

// 7. AMIGOS & PERFIL (Adaptado con Marca de Agua)
const ScreenFriends = ({ onViewProfile }) => {
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full p-6 md:p-10 max-w-5xl mx-auto pb-24 md:pb-10 overflow-y-auto scrollbar-hide">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
         <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">Amigos</h2>
         <Button variant="primary" className="gap-2 shadow-lg shadow-violet-500/20" onClick={() => setShowInviteModal(true)}>
            <Plus size={18} /> Invitar Compañeros
         </Button>
      </div>
      
      <div className="relative mb-8">
        <Search className="absolute left-4 top-3.5 text-zinc-400 dark:text-zinc-500 w-5 h-5" />
        <input className="w-full bg-white dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800 rounded-2xl py-3 pl-12 text-zinc-900 dark:text-white focus:outline-none focus:border-violet-500 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 transition-all" placeholder="Buscar amigos por nombre o carrera..." />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {FRIENDS_MOCK.map(friend => (
          <div key={friend.id} className="group p-5 bg-white dark:bg-zinc-900/40 border border-gray-200 dark:border-zinc-800/60 rounded-2xl hover:bg-gray-50 dark:hover:bg-zinc-800 transition-all hover:border-gray-300 dark:hover:border-zinc-700/80 hover:-translate-y-1 duration-200">
            <div className="flex items-start justify-between mb-4">
               <div className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-lg shadow-inner">{friend.avatar}</div>
               <span className="px-2 py-1 rounded-full bg-green-100 dark:bg-green-500/10 text-green-600 dark:text-green-400 text-xs font-medium border border-green-200 dark:border-green-500/20">{friend.status}</span>
            </div>
            <h4 className="font-bold text-zinc-900 dark:text-white text-lg">{friend.name}</h4>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">{friend.career}</p>
            <button onClick={() => onViewProfile(friend)} className="w-full text-sm font-medium text-zinc-600 dark:text-zinc-300 bg-gray-100 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 py-2.5 rounded-xl hover:bg-gray-200 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white transition-colors group-hover:border-gray-300 dark:group-hover:border-zinc-600">Ver Perfil</button>
          </div>
        ))}
      </div>

      {showInviteModal && (
        <Modal onClose={() => setShowInviteModal(false)}>
           <div className="p-6 bg-white dark:bg-zinc-950">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Invitar Compañeros</h3>
                <button onClick={() => setShowInviteModal(false)} className="p-2 bg-gray-100 dark:bg-zinc-900 rounded-full hover:bg-gray-200 dark:hover:bg-zinc-800 transition-colors text-zinc-500"><X size={16} /></button>
              </div>
              <div className="space-y-6">
                 <div className="p-6 bg-gray-50 dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800 rounded-2xl flex flex-col items-center justify-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-tr from-violet-500 to-fuchsia-500 rounded-full flex items-center justify-center shadow-lg shadow-violet-500/20"><Share2 className="text-white" size={24}/></div>
                    <p className="text-zinc-500 dark:text-zinc-400 text-sm text-center">Comparte este enlace para colaborar</p>
                 </div>
                 <div className="flex gap-2">
                   <div className="flex-1 bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-600 dark:text-zinc-300 truncate font-mono">myplanu.app/join/ezone-2025</div>
                   <button onClick={handleCopy} className={`px-4 rounded-xl border flex items-center justify-center transition-all ${copied ? 'bg-green-100 dark:bg-green-500/10 border-green-200 dark:border-green-500/50 text-green-600 dark:text-green-400' : 'bg-gray-100 dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-800 text-zinc-500'}`}>{copied ? <Check size={18} /> : <Copy size={18} />}</button>
                 </div>
                 <Button onClick={() => setShowInviteModal(false)} className="w-full">Listo</Button>
              </div>
           </div>
        </Modal>
      )}
      
      {/* Marca de Agua Amigos */}
      <p className="text-center text-xs text-zinc-400 dark:text-zinc-600 mt-auto">MyPlanU v1.1.0 Beta</p>
    </div>
  );
};

// 8. PERFIL AMIGO (Modal)
const ScreenFriendProfile = ({ friend, onClose }) => {
  return (
    <div className="flex flex-col h-full bg-white dark:bg-zinc-950 transition-colors">
      <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-zinc-800 bg-gray-50/50 dark:bg-zinc-950/50">
        <h2 className="font-bold text-zinc-900 dark:text-white ml-2">Perfil de Amigo</h2>
        <button onClick={onClose} className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white bg-gray-100 dark:bg-zinc-900 rounded-full"><X size={18}/></button>
      </header>
      <div className="p-8 space-y-6 flex-1 overflow-y-auto">
        <div className="flex flex-col items-center">
           <div className="w-32 h-32 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-5xl shadow-2xl mb-4">{friend.avatar}</div>
           <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">{friend.name}</h2>
           <p className="text-zinc-500">{friend.email}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
           <div className="p-4 bg-gray-50 dark:bg-zinc-900/50 rounded-xl border border-gray-200 dark:border-zinc-800 text-center">
              <GraduationCap size={24} className="text-blue-400 mx-auto mb-2"/>
              <p className="text-xs text-zinc-500 uppercase tracking-wide">Carrera</p>
              <p className="font-medium text-zinc-900 dark:text-white">{friend.career}</p>
           </div>
           <div className="p-4 bg-gray-50 dark:bg-zinc-900/50 rounded-xl border border-gray-200 dark:border-zinc-800 text-center">
              <Clock size={24} className="text-green-500 mx-auto mb-2"/>
              <p className="text-xs text-zinc-500 uppercase tracking-wide">Estado</p>
              <p className="font-medium text-zinc-900 dark:text-white">{friend.status}</p>
           </div>
        </div>
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Insignias</h4>
          <div className="flex gap-2 flex-wrap">
            {friend.badges.map(badge => (
              <span key={badge} className="px-3 py-1 bg-yellow-100 dark:bg-yellow-500/10 text-yellow-600 dark:text-yellow-500 border border-yellow-200 dark:border-yellow-500/20 rounded-full text-xs font-medium flex items-center gap-1"><Award size={12}/> {badge}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 9. EDITAR PERFIL (Modal)
const ScreenEditProfile = ({ user, onSave, onCancel }) => {
  const [profileData, setProfileData] = useState(user);

  return (
    <div className="flex flex-col h-full bg-white dark:bg-zinc-950 transition-colors">
      <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-zinc-800 bg-gray-50/50 dark:bg-zinc-950/50">
         <h2 className="font-bold text-zinc-900 dark:text-white">Editar Perfil</h2>
         <button onClick={onCancel} className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white bg-gray-100 dark:bg-zinc-900 rounded-full"><X size={18}/></button>
      </header>
      <div className="p-8 space-y-8 flex-1 overflow-y-auto">
        <div className="flex flex-col items-center">
          <div className="relative group cursor-pointer">
            <div className="w-32 h-32 rounded-full bg-gray-200 dark:bg-zinc-800 border-2 border-gray-300 dark:border-zinc-700 overflow-hidden">
               {profileData.avatar ? <img src={profileData.avatar} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center"><User size={48} className="text-zinc-400 dark:text-zinc-500"/></div>}
            </div>
            <div className="absolute bottom-0 right-0 p-2.5 bg-violet-600 rounded-full border-4 border-white dark:border-zinc-950 shadow-lg group-hover:scale-110 transition-transform"><Camera size={18} className="text-white" /></div>
          </div>
          <p className="mt-3 text-sm text-violet-500 font-medium hover:underline cursor-pointer">Cambiar foto de perfil</p>
        </div>
        <div className="space-y-5">
           <Input label="Nombre Completo" value={profileData.name} onChange={(e) => setProfileData({...profileData, name: e.target.value})} icon={User} />
           <Input label="Carrera" value={profileData.career} onChange={(e) => setProfileData({...profileData, career: e.target.value})} />
           <Input label="Correo" value={profileData.email} readOnly icon={Mail} />
        </div>
      </div>
      <div className="p-6 border-t border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950/50 flex justify-end gap-3">
         <Button variant="secondary" onClick={onCancel}>Cancelar</Button>
         <Button onClick={() => onSave(profileData)}>Guardar Cambios</Button>
      </div>
    </div>
  );
};

// 10. AJUSTES (Con Dark Mode Toggle)
const ScreenSettings = ({ user, onLogout, onEditProfile, darkMode, toggleTheme }) => (
  <div className="p-6 md:p-10 max-w-2xl mx-auto space-y-8 pb-24 md:pb-10 overflow-y-auto scrollbar-hide h-full">
    <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-8">Ajustes</h2>
    
    <div className="bg-white dark:bg-zinc-900/40 border border-gray-200 dark:border-zinc-800 rounded-3xl p-6 flex items-center gap-6 shadow-sm dark:shadow-none">
      <div className="w-20 h-20 rounded-full bg-gray-200 dark:bg-zinc-800 flex items-center justify-center overflow-hidden border-2 border-gray-300 dark:border-zinc-700 shrink-0">
          {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : <User size={32} className="text-zinc-400" />}
      </div>
      <div className="flex-1">
         <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{user.name}</h3>
         <p className="text-zinc-500 mb-2">{user.email}</p>
         <button onClick={onEditProfile} className="text-sm text-violet-600 dark:text-violet-400 font-medium hover:text-violet-500">Editar Perfil de Usuario</button>
      </div>
    </div>

    <div className="space-y-4">
      <h3 className="text-sm font-medium text-zinc-500 uppercase tracking-wider ml-2">Preferencias</h3>
      <Card className="space-y-1 divide-y divide-gray-100 dark:divide-zinc-800 p-0 overflow-hidden">
        <div className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-zinc-800/50 cursor-pointer transition-colors">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-lg"><Bell size={20} /></div>
            <span className="text-zinc-700 dark:text-zinc-200 font-medium">Notificaciones</span>
          </div>
          <div className="w-11 h-6 bg-gray-200 dark:bg-violet-600 rounded-full relative"><div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow" /></div>
        </div>
        
        {/* Interruptor de Tema */}
        <div className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-zinc-800/50 cursor-pointer transition-colors" onClick={toggleTheme}>
          <div className="flex items-center gap-4">
            <div className="p-2 bg-purple-100 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-lg">
                {darkMode ? <Moon size={20} /> : <Sun size={20} />}
            </div>
            <span className="text-zinc-700 dark:text-zinc-200 font-medium">Tema Oscuro</span>
          </div>
          <div className={`w-11 h-6 rounded-full relative transition-colors ${darkMode ? 'bg-violet-600' : 'bg-gray-300'}`}>
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${darkMode ? 'right-1' : 'left-1'}`} />
          </div>
        </div>
      </Card>
      
      <h3 className="text-sm font-medium text-zinc-500 uppercase tracking-wider ml-2 mt-6">Sesión</h3>
      <Card className="space-y-1 divide-y divide-gray-100 dark:divide-zinc-800 p-0 overflow-hidden border-red-200 dark:border-red-500/10">
        <div className="flex items-center justify-between p-4 hover:bg-red-50 dark:hover:bg-red-500/5 cursor-pointer text-red-500 dark:text-red-400 transition-colors" onClick={onLogout}>
          <div className="flex items-center gap-4"><LogOut size={20} /><span className="font-medium">Cerrar Sesión</span></div>
        </div>
      </Card>
    </div>
    <p className="text-center text-xs text-zinc-400 dark:text-zinc-700 mt-8">MyPlanU v1.1.0 Beta</p>
  </div>
);

// --- APP PRINCIPAL ---
export default function MyPlanU() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('home');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false); 
  const [selectedFriend, setSelectedFriend] = useState(null); 
  const [selectedEvent, setSelectedEvent] = useState(null); 
  const [isEditingEvent, setIsEditingEvent] = useState(false); // Estado para controlar si estamos editando
  const [darkMode, setDarkMode] = useState(true); 
  
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [user, setUser] = useState(INITIAL_USER); 

  const handleSaveEvent = (newEvent) => {
    setEvents([...events, { ...newEvent, id: Date.now(), completed: false }]);
    setIsCreateModalOpen(false);
  };

  // Manejador para guardar edición (simulado)
  const handleUpdateEvent = (updatedEvent) => {
    const updatedList = events.map(ev => ev.id === updatedEvent.id ? updatedEvent : ev);
    setEvents(updatedList);
    setSelectedEvent(updatedEvent); // Actualizar el seleccionado para que al volver se vean los cambios
    setIsEditingEvent(false); // Volver al modo "Ver Detalle"
  };

  const handleDeleteEvent = (id) => {
    setEvents(events.filter(e => e.id !== id));
  };
  
  const handleUpdateProfile = (updatedUser) => {
    setUser(updatedUser);
    setIsEditProfileOpen(false);
  };

  const renderMainContent = () => {
    switch (currentScreen) {
      case 'home': return <ScreenDashboard events={events} user={user} onViewEvent={(event) => setSelectedEvent(event)} />;
      case 'prompty': return <ScreenPrompty />;
      case 'friends': return <ScreenFriends onViewProfile={(friend) => setSelectedFriend(friend)} />;
      case 'settings': return <ScreenSettings user={user} onLogout={() => setIsLoggedIn(false)} onEditProfile={() => setIsEditProfileOpen(true)} darkMode={darkMode} toggleTheme={() => setDarkMode(!darkMode)} />;
      default: return <ScreenDashboard events={events} user={user} onViewEvent={(event) => setSelectedEvent(event)} />;
    }
  };

  const MobileNavBar = () => (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-zinc-950/90 border-t border-gray-200 dark:border-zinc-800 backdrop-blur-lg pb-safe z-30 md:hidden transition-colors">
      <div className="flex justify-around items-center p-2">
        <button onClick={() => setCurrentScreen('home')} className={`p-3 rounded-xl transition-all ${currentScreen === 'home' ? 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/10' : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'}`}><Home size={24} /></button>
        <button onClick={() => setCurrentScreen('prompty')} className={`p-3 rounded-xl transition-all ${currentScreen === 'prompty' ? 'text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-500/10' : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'}`}><MessageSquare size={24} /></button>
        <div className="relative -top-6">
          <button onClick={() => setIsCreateModalOpen(true)} className="w-14 h-14 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/30 flex items-center justify-center hover:scale-105 transition-transform"><Plus size={28} /></button>
        </div>
        <button onClick={() => setCurrentScreen('friends')} className={`p-3 rounded-xl transition-all ${currentScreen === 'friends' ? 'text-fuchsia-600 dark:text-fuchsia-400 bg-fuchsia-50 dark:bg-fuchsia-500/10' : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'}`}><Users size={24} /></button>
        <button onClick={() => setCurrentScreen('settings')} className={`p-3 rounded-xl transition-all ${currentScreen === 'settings' ? 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/10' : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'}`}><Settings size={24} /></button>
      </div>
    </nav>
  );

  // Wrapper de clase "dark"
  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="flex h-screen w-full bg-gray-50 dark:bg-zinc-950 text-zinc-900 dark:text-white font-sans selection:bg-violet-500/30 overflow-hidden transition-colors duration-300">
        {!isLoggedIn ? (
          <ScreenAuth onLogin={() => setIsLoggedIn(true)} />
        ) : (
          <>
            <Sidebar 
              currentScreen={currentScreen} 
              setCurrentScreen={setCurrentScreen} 
              onOpenCreate={() => setIsCreateModalOpen(true)} 
              user={user}
            />

            <main className="flex-1 h-full overflow-hidden relative">
               {renderMainContent()}
            </main>

            <MobileNavBar />

            {/* MODALES */}
            {isCreateModalOpen && (
              <Modal onClose={() => setIsCreateModalOpen(false)}>
                <ScreenCreateEvent onSave={handleSaveEvent} onCancel={() => setIsCreateModalOpen(false)} />
              </Modal>
            )}

            {isEditProfileOpen && (
              <Modal onClose={() => setIsEditProfileOpen(false)}>
                <ScreenEditProfile user={user} onSave={handleUpdateProfile} onCancel={() => setIsEditProfileOpen(false)} />
              </Modal>
            )}

            {selectedFriend && (
              <Modal onClose={() => setSelectedFriend(null)}>
                <ScreenFriendProfile friend={selectedFriend} onClose={() => setSelectedFriend(null)} />
              </Modal>
            )}

            {/* Lógica para mostrar Detalle o Edición de Evento */}
            {selectedEvent && !isEditingEvent && (
              <Modal onClose={() => setSelectedEvent(null)}>
                <ScreenEventDetail 
                  event={selectedEvent} 
                  onClose={() => setSelectedEvent(null)} 
                  onDelete={handleDeleteEvent}
                  onEdit={() => setIsEditingEvent(true)} // Activa modo edición
                />
              </Modal>
            )}

            {selectedEvent && isEditingEvent && (
              <Modal onClose={() => setIsEditingEvent(false)}>
                <ScreenEditEvent 
                  event={selectedEvent} 
                  onSave={handleUpdateEvent} 
                  onCancel={() => setIsEditingEvent(false)} // Cancela y vuelve a modo ver
                />
              </Modal>
            )}
          </>
        )}
      </div>
    </div>
  );
}