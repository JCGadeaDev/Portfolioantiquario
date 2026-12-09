/** Redacción del correo de petición. Se usa al compilar y en el navegador. */

interface Draft {
  message: string;
  name: string;
  phone: string;
  /** Guion que se propone si no se escribe una descripción */
  template: string;
  photos: string;
  phonePrefix: string;
}

export function composeBody({ message, name, phone, template, photos, phonePrefix }: Draft) {
  const signature = [name, phone && `${phonePrefix} ${phone}`].filter(Boolean).join('\n');
  return [message || template, photos, signature].filter(Boolean).join('\n\n');
}

export function composeLinks(to: string, subject: string, body: string) {
  const enc = encodeURIComponent;
  return {
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(to)}&su=${enc(subject)}&body=${enc(body)}`,
    outlook: `https://outlook.live.com/mail/0/deeplink/compose?to=${enc(to)}&subject=${enc(subject)}&body=${enc(body)}`,
    app: `mailto:${to}?subject=${enc(subject)}&body=${enc(body.replace(/\n/g, '\r\n'))}`,
  };
}
