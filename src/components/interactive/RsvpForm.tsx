import React, { useState } from 'react';
import { Send, CheckCircle2, UserCheck, Utensils, Users, MessageSquare } from 'lucide-react';

export interface RsvpFormProps {
  eventTitle: string;
  rsvpWhatsapp?: string; 
  googleFormUrl?: string; 
  containerClassName?: string;
  cardClassName?: string;
  titleClassName?: string;
  inputClassName?: string;
  buttonClassName?: string;
}

export const RsvpForm: React.FC<RsvpFormProps> = ({
  eventTitle,
  rsvpWhatsapp,
  googleFormUrl,
  containerClassName = 'py-8 px-4 max-w-md mx-auto text-center',
  cardClassName = 'bg-white rounded-3xl p-6 border border-neutral-100 shadow-md space-y-4 text-left',
  titleClassName = 'text-2xl font-serif font-bold text-neutral-800 text-center mb-1',
  inputClassName = 'w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-neutral-800 text-neutral-800',
  buttonClassName = 'w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl transition-colors shadow-md flex items-center justify-center gap-2 text-sm',
}) => {
  const [fullName, setFullName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [hasPlusOne, setHasPlusOne] = useState(false);
  const [plusOneName, setPlusOneName] = useState('');
  const [dietaryRestriction, setDietaryRestriction] = useState('ninguna');
  const [dietaryDetails, setDietaryDetails] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim()) return;

    if (googleFormUrl) {
      fetch(googleFormUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          attending,
          hasPlusOne: hasPlusOne ? plusOneName : 'No',
          dietaryRestriction: dietaryRestriction === 'otra' ? dietaryDetails : dietaryRestriction,
          message,
        }),
      }).catch((err) => console.error('Error al enviar a Google Sheet:', err));
    }

    if (rsvpWhatsapp) {
      const attendanceText = attending === 'yes' ? '✅ Sí, asistiré' : '❌ Lo siento, no podré asistir';
      const plusOneText = hasPlusOne && plusOneName ? `\n👥 *Acompañante:* ${plusOneName}` : '';
      const dietText =
        dietaryRestriction !== 'ninguna'
          ? `\n🥗 *Restricción alimentaria:* ${dietaryRestriction === 'otra' ? dietaryDetails : dietaryRestriction}`
          : '';
      const messageText = message ? `\n💬 *Mensaje:* "${message}"` : '';

      const fullMessage = `¡Hola! Confirmo mi respuesta para *${eventTitle}*:\n\n👤 *Nombre:* ${fullName}\n📌 *Asistencia:* ${attendanceText}${plusOneText}${dietText}${messageText}`;

      const whatsappUrl = `https://wa.me/${rsvpWhatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(fullMessage)}`;
      window.open(whatsappUrl, '_blank');
    }

    setSubmitted(true);
  };

  return (
    <section className={containerClassName}>
      <div className={cardClassName}>
        <div className="text-center space-y-1 pb-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-400">
            Confirmación de Asistencia
          </span>
          <h3 className={titleClassName}>¿Nos acompañás?</h3>
          <p className="text-xs text-neutral-500">
            Por favor, confirma tu asistencia antes de la fecha limite.
          </p>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-3 animate-in fade-in zoom-in-95 duration-200">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-serif font-semibold text-neutral-800">
              ¡Respuesta Enviada!
            </h4>
            <p className="text-xs text-neutral-500 max-w-xs mx-auto">
              Muchas gracias por tomarte el tiempo de responder. ¡Esperamos verte pronto!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-700 flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-neutral-500" />
                Nombre y Apellido
              </label>
              <input
                type="text"
                required
                placeholder="Ej: Juan Pérez"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className={inputClassName}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-700 block">
                ¿Asistirás al evento?
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setAttending('yes')}
                  className={`py-2.5 text-xs font-medium rounded-xl border transition-all ${
                    attending === 'yes'
                      ? 'bg-neutral-900 text-white border-neutral-900 shadow-sm'
                      : 'bg-neutral-50 text-neutral-600 border-neutral-200 hover:bg-neutral-100'
                  }`}
                >
                  ¡Sí, ahí estaré! 🎉
                </button>
                <button
                  type="button"
                  onClick={() => setAttending('no')}
                  className={`py-2.5 text-xs font-medium rounded-xl border transition-all ${
                    attending === 'no'
                      ? 'bg-neutral-900 text-white border-neutral-900 shadow-sm'
                      : 'bg-neutral-50 text-neutral-600 border-neutral-200 hover:bg-neutral-100'
                  }`}
                >
                  No puedo ir 😔
                </button>
              </div>
            </div>

            {attending === 'yes' && (
              <>
                <div className="space-y-2 pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-neutral-700">
                    <input
                      type="checkbox"
                      checked={hasPlusOne}
                      onChange={(e) => setHasPlusOne(e.target.checked)}
                      className="rounded border-neutral-300 text-neutral-900 focus:ring-neutral-800"
                    />
                    <Users className="w-3.5 h-3.5 text-neutral-500" />
                    ¿Asistes con un acompañante (+1)?
                  </label>

                  {hasPlusOne && (
                    <input
                      type="text"
                      placeholder="Nombre de tu acompañante"
                      value={plusOneName}
                      onChange={(e) => setPlusOneName(e.target.value)}
                      className={inputClassName}
                    />
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-neutral-700 flex items-center gap-1.5">
                    <Utensils className="w-3.5 h-3.5 text-neutral-500" />
                    Menú especial / Restricción alimentaria
                  </label>
                  <select
                    value={dietaryRestriction}
                    onChange={(e) => setDietaryRestriction(e.target.value)}
                    className={inputClassName}
                  >
                    <option value="ninguna">Ninguna (Menú tradicional)</option>
                    <option value="Vegetariano">Vegetariano</option>
                    <option value="Vegano">Vegano</option>
                    <option value="Celíaco (Sin TACC)">Celíaco (Sin TACC)</option>
                    <option value="otra">Otra especificación...</option>
                  </select>

                  {dietaryRestriction === 'otra' && (
                    <input
                      type="text"
                      placeholder="Especifica tu restricción o alergia"
                      value={dietaryDetails}
                      onChange={(e) => setDietaryDetails(e.target.value)}
                      className={`${inputClassName} mt-2`}
                    />
                  )}
                </div>
              </>
            )}

            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-700 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-neutral-500" />
                Mensaje o dedicatoria (Opcional)
              </label>
              <textarea
                rows={2}
                placeholder="¡Escribe un mensaje cariñoso para los agasajados!"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={inputClassName}
              />
            </div>

            <button type="submit" className={buttonClassName}>
              <Send className="w-4 h-4" />
              <span>Enviar Confirmación</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default RsvpForm;