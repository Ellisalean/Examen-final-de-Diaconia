import React, { useRef, useState, useMemo } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  Mail,
  RefreshCw,
  AlertCircle,
  XCircle,
} from 'lucide-react';
import { Question, UserAnswer } from '../types';
import { evaluateQuestion, formatAnswerForReport } from '../utils/scoring';

interface ResultsScreenProps {
  studentName: string;
  studentLastName: string;
  score: number;
  totalPoints: number;
  percentage: number;
  onRestart: () => void;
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
  onRestart,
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
      pdf.save(`Certificado_Diaconia_${safeName}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      setPdfError(
        'No se pudo generar el PDF automáticamente. Intenta nuevamente o guarda una captura de tu certificado.'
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
          _subject: `Examen El Ministerio de la Diaconía - ${studentName} ${studentLastName} (${percentage}%)`,
          materia: 'El Ministerio de la Diaconía (Capítulos 1 al 8)',
          estudiante: `${studentName} ${studentLastName}`,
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
          // ignore json parse error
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
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Main Printable Certificate Card */}
      <div
        ref={certificateRef}
        className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200"
      >
        {/* Top Scholarly Gradient Ribbon */}
        <div className="h-3 w-full bg-gradient-to-r from-[#0B132B] via-[#1B3A6B] to-amber-500" />

        <div className="p-6 sm:p-10 relative">
          {/* Decorative Inner Border Frame */}
          <div className="border border-slate-200 rounded-xl p-6 sm:p-8 bg-gradient-to-b from-slate-50/70 to-white">
            {/* Seminary Header & Logo (Preserved User-Selected URL) */}
            <div className="flex flex-col items-center text-center pb-6 border-b border-slate-200">
              <img
                src={SEMINARY_LOGO_URL}
                alt="Logo Latin Theological Seminary"
                className="h-16 sm:h-20 object-contain mb-3"
                crossOrigin="anonymous"
              />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1B3A6B]">
                Latin Theological Seminary
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
                Certificado de Evaluación Académica
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Materia: <strong className="text-slate-900">El Ministerio de la Diaconía</strong> (Capítulos 1 al 8)
              </p>
            </div>

            {/* Student Name & Score Spotlight */}
            <div className="py-7 text-center">
              <p className="text-xs uppercase tracking-widest text-slate-500 font-semibold">
                Se otorga la presente constancia a
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0F2044] mt-2 tracking-tight">
                {studentName} {studentLastName}
              </h2>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
                <div className="p-4 rounded-xl bg-gradient-to-br from-[#0F2044] to-[#1B3A6B] text-white shadow-md">
                  <p className="text-[11px] uppercase tracking-wider text-slate-300">
                    Calificación
                  </p>
                  <p className="font-mono text-3xl font-bold text-amber-300 mt-1 tabular-nums">
                    {percentage}%
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500">
                    Puntaje Obtenido
                  </p>
                  <p className="font-mono text-2xl font-bold text-slate-900 mt-1 tabular-nums">
                    {score} / {totalPoints}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-center">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500">
                    Dictamen
                  </p>
                  <p
                    className={`text-sm font-bold mt-1 flex items-center justify-center gap-1.5 ${
                      percentage >= 70 ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    <Award className="w-4 h-4 shrink-0" />
                    <span>{performanceLabel}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Verification Footer */}
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
              <span>Fecha de emisión: {currentDate}</span>
              <span className="font-mono text-slate-600">
                Código de verificación: <strong className="text-slate-900">{uniqueToken}</strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Actions & Submission Panel */}
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleSendEmail}
            disabled={isSendingEmail || emailStatus === 'success'}
            className="px-5 py-2.5 rounded-lg font-semibold text-sm text-white bg-gradient-to-r from-[#0F2044] via-[#1B3A6B] to-[#1E4E68] hover:from-[#162C5A] hover:to-[#245D7B] disabled:opacity-60 shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            <span>
              {isSendingEmail
                ? 'Enviando resultados...'
                : emailStatus === 'success'
                  ? 'Resultados enviados'
                  : 'Enviar resultados al profesor'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPDF}
            disabled={isGeneratingPDF}
            className="px-5 py-2.5 rounded-lg font-semibold text-sm text-white bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 disabled:opacity-60 shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{isGeneratingPDF ? 'Generando PDF...' : 'Descargar certificado PDF'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowReview((prev) => !prev)}
            className="px-4 py-2.5 rounded-lg font-semibold text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span>{showReview ? 'Ocultar revisión' : 'Revisar mis 20 respuestas'}</span>
            {showReview ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="px-4 py-2.5 rounded-lg font-semibold text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Nuevo intento</span>
          </button>
        </div>

        {/* Inline Status Banners (No window.alert) */}
        {emailStatus === 'success' && (
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{emailMessage}</span>
          </div>
        )}

        {emailStatus === 'error' && (
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-rose-800 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{emailMessage}</span>
          </div>
        )}

        {pdfError && (
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{pdfError}</span>
          </div>
        )}
      </div>

      {/* Expandable 20-Question Detailed Review */}
      {showReview && (
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-5 sm:p-7 space-y-4">
          <div className="border-b border-slate-200 pb-3">
            <h3 className="font-serif text-xl font-bold text-slate-900">
              Desglose de respuestas y retroalimentación
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Revisa tu desempeño por capítulo y refuerza los conceptos clave del libro.
            </p>
          </div>

          <div className="space-y-3">
            {questions.map((q, index) => {
              const ans = userAnswers[index];
              const evalRes = evaluateQuestion(q, ans);
              const formatted = formatAnswerForReport(q, ans);

              return (
                <div
                  key={q.id}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Pregunta {index + 1} · {q.chapter} · {q.typeLabel}
                      </p>
                      <h4 className="text-sm font-bold text-slate-900 mt-0.5">
                        {q.questionText}
                      </h4>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 font-mono text-xs font-semibold tabular-nums">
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
                        {evalRes.earnedPoints}/{q.points} pts
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 bg-white px-3 py-2 rounded-lg border border-slate-200/80">
                    <strong className="text-slate-900">Tu respuesta:</strong> {formatted}
                  </p>

                  {q.modelAnswer && (
                    <p className="text-xs text-[#1B3A6B] bg-[#1B3A6B]/[0.04] px-3 py-2 rounded-lg border border-[#1B3A6B]/15 italic">
                      <strong className="not-italic">Respuesta modelo:</strong> {q.modelAnswer}
                    </p>
                  )}

                  <p className="text-xs text-slate-600 leading-relaxed">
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