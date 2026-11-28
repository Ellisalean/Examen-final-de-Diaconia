import React, { useRef, useState, useMemo } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import {
  Award,
  CheckCircle2,
  Download,
  Mail,
  RefreshCw,
  AlertCircle,
  XCircle,
  ListChecks,
  X,
  Lock,
} from 'lucide-react';
import { Question, UserAnswer } from '../types';
import { evaluateQuestion, formatAnswerForReport } from '../utils/scoring';

interface ResultsScreenProps {
  studentName: string;
  studentLastName: string;
  score: number;
  totalPoints: number;
  percentage: number;
  attemptNumber: number;
  maxAttempts: number;
  onSecondAttempt: () => void;
  questions: Question[];
  userAnswers: UserAnswer[];
}

const SEMINARY_LOGO_URL =
  'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/1ac05fb8-e508-4c03-b550-d2b907caadbd_rw_600.png?h=7572d326e4292f32557ac73606fd0ece';

const FORMSPREE_ENDPOINT =
  import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/xaqpqrny';

const ResultsScreen: React.FC<ResultsScreenProps> = ({
  studentName,
  studentLastName,
  score,
  totalPoints,
  percentage,
  attemptNumber,
  maxAttempts,
  onSecondAttempt,
  questions,
  userAnswers,
}) => {
  const certificateRef = useRef<HTMLDivElement>(null);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [pdfError, setPdfError] = useState('');
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [emailStatus, setEmailStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [emailMessage, setEmailMessage] = useState('');
  const [showReview, setShowReview] = useState(false);
  const [showAttemptConfirm, setShowAttemptConfirm] = useState(false);

  const hasRemainingAttempt = attemptNumber < maxAttempts;

  const uniqueToken = useMemo(() => {
    const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
    const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
    return `STL-MD-${datePart}-${randomPart}`;
  }, []);

  const currentDate = useMemo(
    () =>
      new Date().toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    []
  );

  const performanceLabel = useMemo(() => {
    if (percentage >= 90) return 'Aprobado con Distinción';
    if (percentage >= 70) return 'Aprobado Satisfactoriamente';
    return 'Requiere Repaso Ministerial';
  }, [percentage]);

  const handleDownloadPDF = async () => {
    if (!certificateRef.current) return;
    setIsGeneratingPDF(true);
    setPdfError('');

    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [canvas.width, canvas.height],
      });

      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      const safeName = `${studentName}_${studentLastName}`.replace(/\s+/g, '_');
      pdf.save(`Certificado_Diaconia_${safeName}_Intento${attemptNumber}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      setPdfError(
        'No se pudo generar el PDF automáticamente. Intenta nuevamente o guarda una captura.'
      );
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handleSendEmail = async () => {
    setIsSendingEmail(true);
    setEmailStatus('idle');
    setEmailMessage('');

    try {
      const answersSummary = questions
        .map((q, index) => {
          const ans = userAnswers[index];
          const evalRes = evaluateQuestion(q, ans);
          const formatted = formatAnswerForReport(q, ans);
          return `P${index + 1} (${q.chapter} - ${q.typeLabel}) [${evalRes.earnedPoints}/${q.points} pts]: ${formatted}`;
        })
        .join('\n\n');

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `Examen El Ministerio de la Diaconía - ${studentName} ${studentLastName} (${percentage}% · Intento ${attemptNumber}/${maxAttempts})`,
          materia: 'El Ministerio de la Diaconía (Capítulos 1 al 8)',
          estudiante: `${studentName} ${studentLastName}`,
          intento: `Intento ${attemptNumber} de ${maxAttempts}`,
          puntaje: `${score} de ${totalPoints} puntos (${percentage}%)`,
          resultado: performanceLabel,
          token: uniqueToken,
          fecha: currentDate,
          resumen_respuestas: answersSummary,
        }),
      });

      if (response.ok) {
        setEmailStatus('success');
        setEmailMessage('¡Resultados enviados correctamente al profesor!');
      } else {
        let detail = 'No se pudo completar el envío a Formspree.';
        try {
          const data = await response.json();
          if (data?.error) detail = data.error;
        } catch {
          // ignore parse error
        }
        setEmailStatus('error');
        setEmailMessage(detail);
      }
    } catch (error) {
      console.error('Error sending email:', error);
      setEmailStatus('error');
      setEmailMessage(
        'Error de conexión al enviar los resultados. Verifica tu internet e intenta nuevamente.'
      );
    } finally {
      setIsSendingEmail(false);
    }
  };

  return (
    <div className="h-full relative flex flex-col justify-between bg-slate-100/80 overflow-hidden">
      {/* Main Certificate Stage fitting cleanly in 16:9 */}
      <div className="flex-1 min-h-0 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
        <div
          ref={certificateRef}
          className="w-full max-w-3xl bg-white rounded-xl shadow-lg overflow-hidden border border-slate-200"
        >
          {/* Top Scholarly Gradient Ribbon */}
          <div className="h-2 w-full bg-gradient-to-r from-[#0B132B] via-[#1B3A6B] to-amber-500" />

          <div className="p-4 sm:p-6">
            <div className="border border-slate-200 rounded-lg px-5 py-4 sm:px-7 sm:py-5 bg-gradient-to-b from-slate-50/70 to-white">
              {/* Seminary Header & Logo (Preserved User-Selected URL) */}
              <div className="flex flex-col items-center text-center pb-3.5 border-b border-slate-200">
                <img
                  src={SEMINARY_LOGO_URL}
                  alt="Logo Latin Theological Seminary"
                  className="h-12 sm:h-14 object-contain mb-1.5"
                  crossOrigin="anonymous"
                />
                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1B3A6B]">
                  Latin Theological Seminary
                </p>
                <h1 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                  Certificado de Evaluación Académica
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  Materia: <strong className="text-slate-900">El Ministerio de la Diaconía</strong> (Capítulos 1 al 8)
                </p>
              </div>

              {/* Student Name & Score Spotlight */}
              <div className="py-4 text-center">
                <p className="text-[11px] uppercase tracking-widest text-slate-500 font-semibold">
                  Se otorga la presente constancia a
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2044] mt-1 tracking-tight">
                  {studentName} {studentLastName}
                </h2>

                <div className="mt-4 grid grid-cols-3 gap-3 max-w-xl mx-auto">
                  <div className="p-2.5 sm:p-3 rounded-xl bg-gradient-to-br from-[#0F2044] to-[#1B3A6B] text-white shadow-sm">
                    <p className="text-[10px] uppercase tracking-wider text-slate-300">
                      Calificación
                    </p>
                    <p className="font-mono text-2xl font-bold text-amber-300 mt-0.5 tabular-nums">
                      {percentage}%
                    </p>
                  </div>

                  <div className="p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-[10px] uppercase tracking-wider text-slate-500">
                      Puntaje
                    </p>
                    <p className="font-mono text-xl font-bold text-slate-900 mt-0.5 tabular-nums">
                      {score} / {totalPoints}
                    </p>
                  </div>

                  <div className="p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-center">
                    <p className="text-[10px] uppercase tracking-wider text-slate-500">
                      Dictamen
                    </p>
                    <p
                      className={`text-xs font-bold mt-0.5 flex items-center justify-center gap-1 leading-tight ${
                        percentage >= 70 ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      <Award className="w-3.5 h-3.5 shrink-0" />
                      <span>{performanceLabel}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Verification Footer */}
              <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                <span>
                  Fecha: {currentDate} · Intento {attemptNumber} de {maxAttempts}
                </span>
                <span className="font-mono text-slate-600">
                  Token: <strong className="text-slate-900">{uniqueToken}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pinned Actions Bar at Bottom of Slide */}
      <div className="bg-white border-t border-slate-200 px-4 sm:px-6 py-3 shrink-0 space-y-2">
        {/* Inline Status Banners */}
        {(emailStatus === 'success' || emailStatus === 'error' || pdfError) && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {emailStatus === 'success' && (
              <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{emailMessage}</span>
              </div>
            )}
            {emailStatus === 'error' && (
              <div className="flex items-center gap-1.5 text-xs font-medium text-rose-800 bg-rose-50 border border-rose-200 rounded-lg px-3 py-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                <span>{emailMessage}</span>
              </div>
            )}
            {pdfError && (
              <div className="flex items-center gap-1.5 text-xs font-medium text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>{pdfError}</span>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={handleSendEmail}
            disabled={isSendingEmail || emailStatus === 'success'}
            className="px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-[#0F2044] via-[#1B3A6B] to-[#1E4E68] hover:from-[#162C5A] hover:to-[#245D7B] disabled:opacity-60 shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            <span>
              {isSendingEmail
                ? 'Enviando...'
                : emailStatus === 'success'
                  ? 'Enviado al profesor'
                  : 'Enviar al profesor'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPDF}
            disabled={isGeneratingPDF}
            className="px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 disabled:opacity-60 shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{isGeneratingPDF ? 'Generando PDF...' : 'Descargar PDF'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowReview(true)}
            className="px-3.5 py-2 rounded-lg font-semibold text-xs sm:text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <ListChecks className="w-4 h-4" />
            <span>Revisar respuestas</span>
          </button>

          {hasRemainingAttempt ? (
            <button
              type="button"
              onClick={() => setShowAttemptConfirm(true)}
              className="px-3.5 py-2 rounded-lg font-semibold text-xs sm:text-sm text-[#1B3A6B] bg-amber-50 hover:bg-amber-100 border border-amber-300 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>2 intento</span>
            </button>
          ) : (
            <span
              className="px-3.5 py-2 rounded-lg font-semibold text-xs sm:text-sm text-slate-400 bg-slate-100 border border-slate-200 flex items-center gap-1.5 cursor-not-allowed"
              title="Has utilizado tus 2 intentos permitidos"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Intentos agotados (2/2)</span>
            </span>
          )}
        </div>
      </div>

      {/* Modal Inside Slide: Confirmation Note for "2 intento" */}
      {showAttemptConfirm && (
        <div className="absolute inset-0 z-30 bg-[#0B132B]/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6 text-center space-y-4">
            <div className="w-11 h-11 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-slate-900">
                Confirmar 2 intento
              </h3>
              <p className="mt-2 text-sm text-slate-700 font-medium">
                Recuerde que este será su último intento.
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Si deseas conservar tu certificado actual, descárgalo o envíalo antes de comenzar el segundo intento.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowAttemptConfirm(false)}
                className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAttemptConfirm(false);
                  onSecondAttempt();
                }}
                className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#0F2044] via-[#1B3A6B] to-[#1E4E68] hover:from-[#162C5A] hover:to-[#245D7B] shadow-sm transition-all cursor-pointer"
              >
                Iniciar 2 intento
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Overlay Drawer Inside Slide: 20-Question Detailed Review (keeps 16:9 size locked) */}
      {showReview && (
        <div className="absolute inset-0 z-30 bg-white flex flex-col overflow-hidden">
          <div className="px-5 py-3 bg-gradient-to-r from-[#0F2044] to-[#1B3A6B] text-white flex items-center justify-between gap-3 shrink-0">
            <div>
              <h3 className="font-serif text-base sm:text-lg font-bold">
                Desglose de tus 20 respuestas
              </h3>
              <p className="text-[11px] text-slate-300">
                Intento {attemptNumber} de {maxAttempts} · Puntaje final: {score}/{totalPoints} ({percentage}%)
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowReview(false)}
              className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              <span>Volver al certificado</span>
            </button>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 space-y-2.5 bg-slate-50">
            {questions.map((q, index) => {
              const ans = userAnswers[index];
              const evalRes = evaluateQuestion(q, ans);
              const formatted = formatAnswerForReport(q, ans);

              return (
                <div
                  key={q.id}
                  className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-medium text-slate-500">
                        Pregunta {index + 1} · {q.chapter} · {q.typeLabel}
                      </p>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">
                        {q.questionText}
                      </h4>
                    </div>

                    <div className="flex items-center gap-1 shrink-0 font-mono text-xs font-semibold tabular-nums">
                      {evalRes.status === 'correct' && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      )}
                      {evalRes.status === 'partial' && (
                        <AlertCircle className="w-4 h-4 text-amber-600" />
                      )}
                      {evalRes.status === 'incorrect' && (
                        <XCircle className="w-4 h-4 text-rose-600" />
                      )}
                      <span>
                        {evalRes.earnedPoints}/{q.points}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200/80">
                    <strong className="text-slate-900">Tu respuesta:</strong> {formatted}
                  </p>

                  {q.modelAnswer && (
                    <p className="text-xs text-[#1B3A6B] bg-[#1B3A6B]/[0.04] px-2.5 py-1.5 rounded-lg border border-[#1B3A6B]/15 italic">
                      <strong className="not-italic">Respuesta modelo:</strong> {q.modelAnswer}
                    </p>
                  )}

                  <p className="text-xs text-slate-600 leading-snug">
                    <strong className="text-slate-800">Retroalimentación:</strong> {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsScreen;