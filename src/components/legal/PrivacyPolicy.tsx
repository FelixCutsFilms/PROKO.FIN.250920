import { FC, useState } from 'react';
import { Button } from "@/components/ui/button";

export const PrivacyPolicy: FC = () => {
  const [language, setLanguage] = useState<'de' | 'en'>('de');

  const toggleLanguage = () => {
    setLanguage(language === 'de' ? 'en' : 'de');
  };

  if (language === 'en') {
    return (
      <div className="prose prose-sm max-w-none space-y-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold">Privacy Policy</h3>
          <Button variant="outline" onClick={toggleLanguage}>
            🇩🇪 Deutsch
          </Button>
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-semibold">1. Controller and Data Protection Contact</h4>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="font-medium">Controller:</p>
            <p>
              Felix Hümmer<br />
              Advokatenweg 40, 06114 Halle (Saale), Germany<br />
              Email: FelixCutsFilms@proton.me
            </p>
          </div>
          <p>ProkoDistract currently has no obligation to appoint a data protection officer. Please direct your data protection inquiries to the contact details above.</p>
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-semibold">2. Purposes and Legal Bases of Processing</h4>
          <p>We process your personal data exclusively for specified purposes and based on the following legal bases:</p>
          
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2 text-left">Purpose</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Legal Basis</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Legitimate Interests</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">App provision (registration, login, task management)</td>
                  <td className="border border-gray-300 px-4 py-2">Art. 6 (1) b GDPR (contract performance)</td>
                  <td className="border border-gray-300 px-4 py-2">–</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Technical operation and security (e.g., server logs, abuse prevention)</td>
                  <td className="border border-gray-300 px-4 py-2">Art. 6 (1) f GDPR</td>
                  <td className="border border-gray-300 px-4 py-2">Ensuring functionality and integrity</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Service improvement (analysis of anonymized usage data)</td>
                  <td className="border border-gray-300 px-4 py-2">Art. 6 (1) f GDPR</td>
                  <td className="border border-gray-300 px-4 py-2">App optimization</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Communication and support</td>
                  <td className="border border-gray-300 px-4 py-2">Art. 6 (1) b or f GDPR</td>
                  <td className="border border-gray-300 px-4 py-2">Processing inquiries</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Voluntary donations via Buy Me a Coffee</td>
                  <td className="border border-gray-300 px-4 py-2">Art. 6 (1) b and f GDPR</td>
                  <td className="border border-gray-300 px-4 py-2">Service funding</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Feedback via "Improve this app" (FormSubmit)</td>
                  <td className="border border-gray-300 px-4 py-2">Art. 6 (1) a and f GDPR</td>
                  <td className="border border-gray-300 px-4 py-2">Processing your improvement suggestions</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p><strong>Obligation to provide data:</strong> For registration, we need your email address and password; without these details, no account can be created. Use of donation or feedback functions is voluntary.</p>
          <p>We do not use automated decision-making or profiling.</p>
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-semibold">3. Processed Data Categories</h4>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Account data:</strong> Email address, encrypted password, authentication tokens.</li>
            <li><strong>Usage and task data:</strong> Tasks you create, settings and time specifications.</li>
            <li><strong>Technical data:</strong> IP address, browser type, operating system, device, access times (server logs).</li>
            <li><strong>Communication data:</strong> Content of support requests, improvement suggestions, other correspondence.</li>
            <li><strong>Donation/payment data:</strong> Information about support amounts and messages via Buy Me a Coffee; we do not receive complete payment data (
              <a href="https://buymeacoffee.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">buymeacoffee.com</a>
            ).</li>
            <li><strong>Feedback data via FormSubmit:</strong> Name (optional), email address and message in the form; FormSubmit forwards this data directly to our email and then deletes it (
              <a href="https://formsubmit.site" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">formsubmit.site</a>
            ).</li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-semibold">4. Use of Cookies and Similar Technologies</h4>
          <p>Currently, no cookies, localStorage entries, or other tracking technologies are used. This means no information is stored on or read from your device that goes beyond what is technically necessary. According to TTDSG and GDPR requirements, our website therefore does not need consent or a cookie banner. If this changes in the future (e.g., by integrating analytics tools), we will inform you in advance and update this privacy policy.</p>
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-semibold">5. Data Sources</h4>
          <p>We generally collect your data from you, e.g., during registration, app usage, or when sending support requests and feedback. Technical data is automatically transmitted via your device. For donations, we receive data via the payment service provider Buy Me a Coffee.</p>
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-semibold">6. Recipients and Third-Country Transfers</h4>
          
          <div className="space-y-4">
            <div>
              <h5 className="text-lg font-medium">6.1 Supabase</h5>
              <p>We use Supabase (Supabase Inc., USA) for authentication and data storage. Supabase stores data on servers in the USA or other countries and retains them as long as required for the purpose (
                <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">supabase.com</a>
              ). We have concluded a data processing agreement with Supabase and use EU Standard Contractual Clauses for data transfer.</p>
            </div>

            <div>
              <h5 className="text-lg font-medium">6.2 Netlify</h5>
              <p>Our website is hosted by Netlify (Netlify Inc., USA). Netlify stores log and usage data in the USA and deletes them after the required retention periods (
                <a href="https://netlify.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">netlify.com</a>
              ). EU Standard Contractual Clauses also ensure an adequate level of data protection here.</p>
            </div>

            <div>
              <h5 className="text-lg font-medium">6.3 Buy Me a Coffee</h5>
              <p>For voluntary donations, we link to Buy Me a Coffee (Publisherr Inc., USA). Buy Me a Coffee collects IP addresses and payment information, processes payments via Stripe, and may share data with employees and service providers (
                <a href="https://buymeacoffee.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">buymeacoffee.com</a>
              ). We only receive information about the support amount and your message; Buy Me a Coffee's privacy policy applies to data processing.</p>
            </div>

            <div>
              <h5 className="text-lg font-medium">6.4 FormSubmit</h5>
              <p>For the "Improve this app" button, we use FormSubmit (Upsurge Ventures, India). FormSubmit transmits your form content directly to us and then deletes it (
                <a href="https://formsubmit.site" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">formsubmit.site</a>
              ). FormSubmit does not use your data for its own purposes and does not share it (
                <a href="https://formsubmit.io" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">formsubmit.io</a>
              ). Data transfer to a third country is secured by Standard Contractual Clauses.</p>
            </div>

            <div>
              <h5 className="text-lg font-medium">6.5 Other Recipients</h5>
              <p>Data is only shared with authorities if we are legally obligated to do so. Otherwise, no data is shared with third parties.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-semibold">7. Retention Period</h4>
          <p>We only retain data as long as necessary for processing purposes or as required by legal retention obligations:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Account data:</strong> Until account deletion; then deleted within 30 days.</li>
            <li><strong>Task and usage data:</strong> For the duration of the usage relationship; promptly removed upon account deletion.</li>
            <li><strong>Server logs:</strong> 30 days; longer retention only for security-relevant incidents.</li>
            <li><strong>Communication/feedback data:</strong> Up to 3 years for processing and potential follow-up questions.</li>
            <li><strong>Donation information:</strong> Until the end of the tax year; then according to tax law obligations (usually 10 years).</li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-semibold">8. Your Rights</h4>
          <p>You have the right under Art. 15–21 GDPR to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Information about the data stored with us,</li>
            <li>Correction of incorrect data,</li>
            <li>Deletion, provided no legal obligations prevent it,</li>
            <li>Restriction of processing,</li>
            <li>Data portability,</li>
            <li>Object to processing based on legitimate interests,</li>
            <li>Withdraw given consent with effect for the future,</li>
            <li>Lodge a complaint with a supervisory authority; responsible is, for example, the Saxon Data Protection Officer, Devrienstraße 1, 01067 Dresden (
              <a href="https://www.saechsdsb.de" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">www.saechsdsb.de</a>
            ).</li>
          </ul>
          <p>To exercise your rights, please contact the above contact details.</p>
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-semibold">9. Children and Young People</h4>
          <p>Our service is aimed at persons aged 16 and over. We do not knowingly collect data from persons under 16 years of age. Should such data become known to us, we will delete it immediately.</p>
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-semibold">10. Links to Other Websites</h4>
          <p>This privacy policy applies exclusively to ProkoDistract.com. External links (e.g., to Buy Me a Coffee) are subject to the privacy policies of the respective operators. We assume no responsibility for their content.</p>
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-semibold">11. Changes to This Privacy Policy</h4>
          <p>We reserve the right to change this declaration to adapt it to changed legal situations or when changes to data processing occur. The current version can be found at prokodistract.com/legal/privacy. For significant changes, we will inform you by email or during your next visit to the website.</p>
        </div>

        <div className="mt-8 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-600"><strong>Last updated:</strong> January 26, 2025</p>
        </div>
      </div>
    );
  }

  return (
    <div className="prose prose-sm max-w-none space-y-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold">Datenschutzerklärung</h3>
        <Button variant="outline" onClick={toggleLanguage}>
          🇺🇸 English
        </Button>
      </div>

      <div className="space-y-4">
        <h4 className="text-xl font-semibold">1. Verantwortlicher und Ansprechpartner für Datenschutz</h4>
        <div className="bg-gray-50 p-4 rounded-lg">
          <p className="font-medium">Verantwortlicher:</p>
          <p>
            Felix Hümmer<br />
            Advokatenweg 40, 06114 Halle (Saale), Deutschland<br />
            E-Mail: FelixCutsFilms@proton.me
          </p>
        </div>
        <p>Für ProkoDistract besteht derzeit keine Verpflichtung zur Bestellung eines Datenschutzbeauftragten. Ihre Datenschutzanfragen richten Sie bitte an die oben genannten Kontaktdaten.</p>
      </div>

      <div className="space-y-4">
        <h4 className="text-xl font-semibold">2. Zwecke und Rechtsgrundlagen der Verarbeitung</h4>
        <p>Wir verarbeiten Ihre personenbezogenen Daten ausschließlich zu festgelegten Zwecken und auf Basis der folgenden Rechtsgrundlagen:</p>
        
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-4 py-2 text-left">Zweck</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Rechtsgrundlage</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Berechtigte Interessen</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Bereitstellung der App (Registrierung, Login, Aufgabenverwaltung)</td>
                <td className="border border-gray-300 px-4 py-2">Art. 6 Abs. 1 b DSGVO (Vertragserfüllung)</td>
                <td className="border border-gray-300 px-4 py-2">–</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Technischer Betrieb und Sicherheit (z. B. Server-Logs, Missbrauchsabwehr)</td>
                <td className="border border-gray-300 px-4 py-2">Art. 6 Abs. 1 f DSGVO</td>
                <td className="border border-gray-300 px-4 py-2">Sicherstellung von Funktionalität und Integrität</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Verbesserung des Angebots (Analyse anonymisierter Nutzungsdaten)</td>
                <td className="border border-gray-300 px-4 py-2">Art. 6 Abs. 1 f DSGVO</td>
                <td className="border border-gray-300 px-4 py-2">Optimierung der App</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Kommunikation und Support</td>
                <td className="border border-gray-300 px-4 py-2">Art. 6 Abs. 1 b oder f DSGVO</td>
                <td className="border border-gray-300 px-4 py-2">Bearbeitung von Anfragen</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Freiwillige Spenden über Buy Me a Coffee</td>
                <td className="border border-gray-300 px-4 py-2">Art. 6 Abs. 1 b und f DSGVO</td>
                <td className="border border-gray-300 px-4 py-2">Finanzierung des Angebots</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Feedback über „Improve this app" (FormSubmit)</td>
                <td className="border border-gray-300 px-4 py-2">Art. 6 Abs. 1 a und f DSGVO</td>
                <td className="border border-gray-300 px-4 py-2">Verarbeitung Ihrer Verbesserungsvorschläge</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p><strong>Pflicht zur Bereitstellung von Daten:</strong> Für die Registrierung benötigen wir Ihre E-Mail-Adresse und ein Passwort; ohne diese Angaben kann kein Konto erstellt werden. Die Nutzung der Spenden- oder Feedback-Funktionen ist freiwillig.</p>
        <p>Wir setzen keine automatisierte Entscheidungsfindung oder Profiling ein.</p>
      </div>

      <div className="space-y-4">
        <h4 className="text-xl font-semibold">3. Verarbeitete Datenkategorien</h4>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Kontodaten:</strong> E-Mail-Adresse, verschlüsseltes Passwort, Authentifizierungs-Token.</li>
          <li><strong>Nutzungs- und Aufgabendaten:</strong> Von Ihnen erstellte Aufgaben, Einstellungen und Zeitangaben.</li>
          <li><strong>Technische Daten:</strong> IP-Adresse, Browser-Typ, Betriebssystem, Endgerät, Zugriffszeiten (Server-Logs).</li>
          <li><strong>Kommunikationsdaten:</strong> Inhalt von Support-Anfragen, Verbesserungsvorschläge, sonstige Korrespondenz.</li>
          <li><strong>Spenden-/Zahlungsdaten:</strong> Informationen über Unterstützungsbeträge und Nachrichten via Buy Me a Coffee; wir erhalten keine vollständigen Zahlungsdaten (
            <a href="https://buymeacoffee.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">buymeacoffee.com</a>
          ).</li>
          <li><strong>Feedback-Daten über FormSubmit:</strong> Name (freiwillig), E-Mail-Adresse und Nachricht im Formular; FormSubmit leitet diese Daten direkt an unsere E-Mail weiter und löscht sie anschließend (
            <a
              href="https://formsubmit.site"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              formsubmit.site
            </a>
          ).</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h4 className="text-xl font-semibold">4. Einsatz von Cookies und vergleichbaren Technologien</h4>
        <p>Aktuell werden keine Cookies, LocalStorage-Einträge oder sonstigen Tracking-Technologien eingesetzt. Das bedeutet, es werden keine Informationen auf Ihrem Endgerät gespeichert oder daraus ausgelesen, die über das technisch notwendige Maß hinausgehen. Nach den Vorgaben des TTDSG und der DSGVO benötigt unsere Website somit keine Einwilligung und kein Cookie-Banner (
          <a href="https://baden-wuerttemberg.datenschutz.de" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">baden-wuerttemberg.datenschutz.de</a>
        ). Sollte sich dies künftig ändern (z. B. durch die Einbindung von Analyse-Tools), werden wir Sie rechtzeitig informieren und diese Datenschutzerklärung anpassen.</p>
      </div>

      <div className="space-y-4">
        <h4 className="text-xl font-semibold">5. Datenquellen</h4>
        <p>Wir erheben Ihre Daten grundsätzlich bei Ihnen, z. B. bei der Registrierung, der Nutzung der App oder beim Versenden von Support-Anfragen und Feedback. Technische Daten werden automatisiert über Ihr Endgerät übermittelt. Bei Spenden erhalten wir Daten über den Zahlungsdienstleister Buy Me a Coffee.</p>
      </div>

      <div className="space-y-4">
        <h4 className="text-xl font-semibold">6. Empfänger und Übermittlungen in Drittländer</h4>
        
        <div className="space-y-4">
          <div>
            <h5 className="text-lg font-medium">6.1 Supabase</h5>
            <p>Wir nutzen Supabase (Supabase Inc., USA) für Authentifizierung und Datenspeicherung. Supabase speichert Daten auf Servern in den USA oder anderen Ländern und behält sie so lange, wie es für den Zweck erforderlich ist (
              <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">supabase.com</a>
            ). Wir haben mit Supabase einen Auftragsverarbeitungsvertrag geschlossen und verwenden EU-Standardvertragsklauseln für den Datentransfer.</p>
          </div>

          <div>
            <h5 className="text-lg font-medium">6.2 Netlify</h5>
            <p>Unsere Website wird bei Netlify (Netlify Inc., USA) gehostet. Netlify speichert Log- und Nutzungsdaten in den USA und löscht sie nach Ablauf der erforderlichen Fristen (
              <a href="https://netlify.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">netlify.com</a>
            ). Auch hier sichern EU-Standardvertragsklauseln ein angemessenes Datenschutzniveau.</p>
          </div>

          <div>
            <h5 className="text-lg font-medium">6.3 Buy Me a Coffee</h5>
            <p>Für freiwillige Spenden verlinken wir zu Buy Me a Coffee (Publisherr Inc., USA). Buy Me a Coffee erfasst IP-Adressen und Zahlungsinformationen, verarbeitet Zahlungen über Stripe und kann Daten an Mitarbeiter und Dienstleister weitergeben (
              <a href="https://buymeacoffee.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">buymeacoffee.com</a>
            ). Wir erhalten nur Informationen über den Unterstützungsbetrag und Ihre Nachricht; für die Datenverarbeitung gelten die Datenschutzbestimmungen von Buy Me a Coffee.</p>
          </div>

          <div>
            <h5 className="text-lg font-medium">6.4 FormSubmit</h5>
            <p>Für den Button „Improve this app" nutzen wir FormSubmit (Upsurge Ventures, Indien). FormSubmit übermittelt Ihre Formularinhalte direkt an uns und löscht sie anschließend (
              <a href="https://formsubmit.site" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">formsubmit.site</a>
            ). FormSubmit nutzt Ihre Daten nicht zu eigenen Zwecken und gibt sie nicht weiter (
              <a href="https://formsubmit.io" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">formsubmit.io</a>
            ). Der Datentransfer in ein Drittland wird durch Standardvertragsklauseln abgesichert.</p>
          </div>

          <div>
            <h5 className="text-lg font-medium">6.5 Weitere Empfänger</h5>
            <p>Eine Weitergabe an Behörden erfolgt nur, wenn wir gesetzlich dazu verpflichtet sind. Sonst werden keine Daten an Dritte weitergegeben.</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-xl font-semibold">7. Speicherdauer</h4>
        <p>Wir bewahren Daten nur so lange auf, wie es für die Zwecke der Verarbeitung erforderlich ist oder gesetzliche Aufbewahrungspflichten bestehen:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Kontodaten:</strong> Bis zur Löschung Ihres Kontos; danach innerhalb von 30 Tagen gelöscht.</li>
          <li><strong>Aufgaben- und Nutzungsdaten:</strong> Für die Dauer des Nutzungsverhältnisses; bei Kontolöschung unverzüglich entfernt.</li>
          <li><strong>Server-Logs:</strong> 30 Tage; längere Aufbewahrung nur bei sicherheitsrelevanten Vorfällen.</li>
          <li><strong>Kommunikations-/Feedback-Daten:</strong> Bis zu 3 Jahre zur Bearbeitung und für etwaige Rückfragen.</li>
          <li><strong>Spendeninformationen:</strong> Bis zum Ende des Steuerjahres; danach gemäß steuerrechtlichen Pflichten (in der Regel 10 Jahre).</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h4 className="text-xl font-semibold">8. Ihre Rechte</h4>
        <p>Sie haben nach Art. 15–21 DSGVO das Recht auf:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Auskunft über die bei uns gespeicherten Daten,</li>
          <li>Berichtigung falscher Daten,</li>
          <li>Löschung, sofern keine gesetzlichen Pflichten entgegenstehen,</li>
          <li>Einschränkung der Verarbeitung,</li>
          <li>Datenübertragbarkeit,</li>
          <li>Widerspruch gegen die Verarbeitung aufgrund berechtigter Interessen,</li>
          <li>Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft (
            <a href="https://baden-wuerttemberg.datenschutz.de" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">baden-wuerttemberg.datenschutz.de</a>
          ),</li>
          <li>Beschwerde bei einer Aufsichtsbehörde; zuständig ist z. B. der Sächsische Datenschutzbeauftragte, Devrienstraße 1, 01067 Dresden (
            <a href="https://www.saechsdsb.de" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">www.saechsdsb.de</a>
          ).</li>
        </ul>
        <p>Zur Ausübung Ihrer Rechte wenden Sie sich an die oben genannten Kontaktdaten.</p>
      </div>

      <div className="space-y-4">
        <h4 className="text-xl font-semibold">9. Kinder und Jugendliche</h4>
        <p>Unser Angebot richtet sich an Personen ab 16 Jahren. Wir erfassen nicht wissentlich Daten von Personen unter 16 Jahren. Sollten uns entsprechende Daten bekannt werden, löschen wir sie umgehend.</p>
      </div>

      <div className="space-y-4">
        <h4 className="text-xl font-semibold">10. Links zu anderen Websites</h4>
        <p>Diese Datenschutzerklärung gilt ausschließlich für ProkoDistract.com. Externe Links (z. B. zu Buy Me a Coffee) unterliegen den Datenschutzbestimmungen der jeweiligen Betreiber. Wir übernehmen keine Verantwortung für deren Inhalte.</p>
      </div>

      <div className="space-y-4">
        <h4 className="text-xl font-semibold">11. Änderungen dieser Datenschutzerklärung</h4>
        <p>Wir behalten uns vor, diese Erklärung zu ändern, um sie an geänderte Rechtslagen oder bei Änderungen der Datenverarbeitung anzupassen. Die jeweils aktuelle Version finden Sie unter prokodistract.com/legal/privacy. Bei wesentlichen Änderungen informieren wir Sie per E-Mail oder beim nächsten Besuch der Website.</p>
      </div>

      <div className="mt-8 pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-600"><strong>Letzte Aktualisierung:</strong> 26. Januar 2025</p>
      </div>
    </div>
  );
};