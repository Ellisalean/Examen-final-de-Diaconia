import React, { useState } from 'react';
import {
  AlertCircle,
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
  initialName?: string;
  initialLastName?: string;
  attemptNumber: number;
  maxAttempts: number;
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
  initialName = '',
  initialLastName = '',
  attemptNumber,
  maxAttempts,
}) => {
  const [name, setName] = useState(initialName);
  const [lastName, setLastName] = useState(initialLastName);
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
    <div className="h-full flex flex-col bg-white overflow-y-auto md:overflow-hidden">
      {/* Compact Hero Banner sized for 16:9 slide */}
      <div className="relative h-36 sm:h-44 lg:h-[34%] w-full shrink-0 overflow-hidden">
        <img
          src={COURSE_IMAGES.heroBanner}
          alt="Estudio bíblico y teológico sobre El Ministerio de la Diaconía"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0F2044]/80 to-[#0F2044]/35" />

        <div className="absolute inset-0 flex flex-col justify-end px-5 sm:px-7 py-4 text-white">
          <div className="flex items-center gap-2 text-amber-300/95 text-[11px] sm:text-xs font-medium tracking-wider uppercase mb-1">
            <GraduationCap className="w-4 h-4 shrink-0" />
            <span>Evaluación Teológica Interactiva · Capítulos 1 al 8</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
            El Ministerio de la Diaconía
          </h1>
          <p className="mt-1 text-slate-200/90 text-xs sm:text-sm">
            Basado en la obra de Humberto Pérez ·{' '}
            <span className="font-mono text-amber-300">{totalQuestions} preguntas</span> ·{' '}
            <span className="font-mono text-amber-300">{totalPoints} puntos</span> ·{' '}
            <span>Retroalimentación inmediata</span>
          </p>
        </div>
      </div>

      {/* Main Content Split fitting cleanly in remaining 66% height */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        {/* Left: Academic Overview & Formats + 2-Attempt Notice */}
        <div className="lg:col-span-7 px-5 sm:px-7 py-4 sm:py-5 bg-slate-50/70 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-center gap-2 text-slate-800 mb-1.5">
              <BookOpen className="w-4 h-4 text-[#1B3A6B] shrink-0" />
              <h2 className="font-serif text-base sm:text-lg font-bold text-slate-900">
                Estructura de la evaluación
              </h2>
            </div>
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-3">
              Recorre las bases bíblicas e históricas del diaconado, el carácter del diácono y la diaconisa, la familia ministerial, la visitación pastoral, el cuidado de grupos vulnerables y la mayordomía financiera.
            </p>

            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Dinámicas incluidas en la prueba
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {FORMAT_ITEMS.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 text-xs text-slate-700 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200/80"
                >
                  <Icon className="w-3.5 h-3.5 text-[#1E4E68] shrink-0" />
                  <span className="leading-snug truncate">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Explicit 2-Attempt Policy Notice */}
          <div className="mt-3 p-2.5 sm:p-3 rounded-xl bg-amber-50/90 border border-amber-300/80 flex items-start gap-2.5 text-amber-950">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-xs leading-snug">
              <strong className="font-semibold">Observación importante:</strong> Solo tendrás{' '}
              <strong>{maxAttempts} intentos</strong> para realizar esta prueba. Al finalizar podrás descargar tu certificado en PDF y enviar tus resultados al profesor.
            </p>
          </div>
        </div>

        {/* Right: Student Registration Form */}
        <div className="lg:col-span-5 px-5 sm:px-7 py-4 sm:py-5 flex flex-col justify-center bg-white">
          <div className="mb-3.5">
            <h2 className="font-serif text-lg font-bold text-slate-900">
              Registro del estudiante
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Tus datos aparecerán en el certificado oficial y en el reporte al docente.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label
                htmlFor="student-name"
                className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1"
              >
                Nombre(s)
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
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
                  className="w-full pl-9 pr-3.5 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:bg-white focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/15 transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="student-lastname"
                className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1"
              >
                Apellido(s)
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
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
                  className="w-full pl-9 pr-3.5 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:bg-white focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/15 transition-all"
                  required
                />
              </div>
            </div>

            {error && (
              <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-1.5">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-5 rounded-lg font-semibold text-sm text-white bg-gradient-to-r from-[#0F2044] via-[#1B3A6B] to-[#1E4E68] hover:from-[#162C5A] hover:to-[#245D7B] shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>
                {attemptNumber === 1
                  ? 'Comenzar evaluación'
                  : `Continuar intento ${attemptNumber} de ${maxAttempts}`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;