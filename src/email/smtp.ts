import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import type { EmailAdapter } from 'payload'

/**
 * Adaptateur SMTP optionnel.
 *
 * Si SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS ou SMTP_FROM manque,
 * aucun adaptateur n’est branché. Payload utilise alors l’adaptateur console :
 * les messages sont journalisés et aucun e-mail n’est envoyé.
 * On n’appelle pas `nodemailerAdapter()` sans arguments : cette forme ouvre
 * un compte de test ethereal.email.
 *
 * `skipVerify` évite une connexion SMTP au démarrage. Rien n’est envoyé
 * tant qu’un autre chantier n’appelle pas `sendEmail`.
 */
export function adaptateurEmail(): Promise<EmailAdapter> | undefined {
  const host = process.env.SMTP_HOST?.trim()
  const portBrut = process.env.SMTP_PORT?.trim()
  const user = process.env.SMTP_USER?.trim()
  const pass = process.env.SMTP_PASS
  const from = process.env.SMTP_FROM?.trim()

  if (!host || !portBrut || !user || !pass || !from) {
    return undefined
  }

  const port = Number(portBrut)
  if (!Number.isInteger(port) || port <= 0) {
    return undefined
  }

  return nodemailerAdapter({
    defaultFromAddress: from,
    defaultFromName: 'Nomad Padel Camp',
    skipVerify: true,
    transportOptions: {
      auth: {
        pass,
        user,
      },
      host,
      port,
    },
  })
}
