import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  FileText,
  GraduationCap,
  Highlighter,
  Layers,
  ListOrdered,
  Move,
  PenTool,
  User,
} from 'lucide-react';
import { COURSE_IMAGES } from '../data/quizData';

interface WelcomeScreenProps {
  onStart: (name: string, lastName: string) => void;
  totalQuestions: number;
  totalPoints: number;
}

const FORMAT_ITEMS = [
  { icon: CheckSquare, label: 'Opción múltiple (4 opciones)' },
  { icon: Move, label: 'Emparejar conceptos (Drag & Drop)' },
  { icon: Layers, label: 'Arrastrar palabras al texto' },
  { icon: FileText, label: 'Completar con opciones sugeridas' },
  { icon: ListOrdered, label: 'Ordenar párrafos en secuencia' },
  { icon: Highlighter, label: 'Marcar palabras clave' },
  { icon: PenTool, label: 'Mini-ensayo reflexivo (500 car.)' },
];

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onStart,
  totalQuestions,
  totalPoints,
}) => {
  const [name, setName] = useState('');
  const [lastName, setLastName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !lastName.trim()) {
      setError('Por favor, ingresa tu nombre y apellido para registrar tu examen.');
      return;
    }
    setError('');
    onStart(name.trim(), lastName.trim());
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/80 overflow-hidden max-w-4xl mx-auto">
      {/* Hero Visual Banner */}
      <div className="relative h-56 sm:h-64 w-full overflow-hidden">
        <img
          src={COURSE_IMAGES.heroBanner}
          alt="Estudio bíblico y teológico sobre El Ministerio de la Diaconía"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0F2044]/80 to-[#0F2044]/35" />

        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 text-white">
          <div className="flex items-center gap-2 text-amber-300/95 text-xs sm:text-sm font-medium tracking-wider uppercase mb-2">
            <GraduationCap className="w-4 h-4 shrink-0" />
            <span>Evaluación Teológica Interactiva · Capítulos 1 al 8</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            El Ministerio de la Diaconía
          </h1>
          <p className="mt-2 text-slate-200/90 text-sm sm:text-base max-w-2xl">
            Basado en la obra de Humberto Pérez ·{' '}
            <span className="font-mono text-amber-300">{totalQuestions} preguntas</span> ·{' '}
            <span className="font-mono text-amber-300">{totalPoints} puntos</span> ·{' '}
            <span>Retroalimentación inmediata</span>
          </p>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        {/* Left: Academic Overview */}
        <div className="lg:col-span-7 p-6 sm:p-8 bg-slate-50/60">
          <div className="flex items-center gap-2.5 text-slate-800 mb-3">
            <BookOpen className="w-5 h-5 text-[#1B3A6B]" />
            <h2 className="font-serif text-xl font-bold text-slate-900">
              Estructura de la evaluación
            </h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mb-5">
            Esta prueba recorre de manera integral las bases bíblicas e históricas del diaconado, el carácter del diácono y la diaconisa, el rol de la familia ministerial, la visitación pastoral, el cuidado de grupos vulnerables y la mayordomía financiera de la iglesia local.
          </p>

          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
            Dinámicas incluidas en la prueba
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {FORMAT_ITEMS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 text-sm text-slate-700 bg-white px-3 py-2 rounded-lg border border-slate-200/80"
              >
                <Icon className="w-4 h-4 text-[#1E4E68] shrink-0" />
                <span className="leading-snug">{label}</span>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-slate-500 leading-relaxed">
            Al concluir las {totalQuestions} preguntas obtendrás tu certificado descargable en PDF y podrás enviar tus resultados directamente al profesor.
          </p>
        </div>

        {/* Right: Student Registration Form */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center bg-white">
          <div className="mb-5">
            <h2 className="font-serif text-xl font-bold text-slate-900">
              Registro del estudiante
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Tus datos aparecerán en el certificado oficial y en el reporte al docente.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="student-name"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
              >
                Nombre(s)
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="student-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Ej. Samuel"
                  autoComplete="given-name"
                  className="w-full pl-10 pr-4 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:bg-white focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/15 transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="student-lastname"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
              >
                Apellido(s)
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="student-lastname"
                  type="text"
                  value={lastName}
                  onChange={(e) => {
                    setLastName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Ej. Morales Rivera"
                  autoComplete="family-name"
                  className="w-full pl-10 pr-4 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:bg-white focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/15 transition-all"
                  required
                />
              </div>
            </div>

            {error && (
              <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full mt-2 py-3 px-5 rounded-lg font-semibold text-sm text-white bg-gradient-to-r from-[#0F2044] via-[#1B3A6B] to-[#1E4E68] hover:from-[#162C5A] hover:to-[#245D7B] shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Comenzar evaluación</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;