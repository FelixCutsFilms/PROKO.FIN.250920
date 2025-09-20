import { FC, useState } from 'react';
import { Button } from "@/components/ui/button";

export const TermsOfService: FC = () => {
  const [language, setLanguage] = useState<'de' | 'en'>('de');

  const toggleLanguage = () => {
    setLanguage(language === 'de' ? 'en' : 'de');
  };

  if (language === 'en') {
    return (
      <div className="prose prose-sm max-w-none space-y-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold">Legal Notice (Impressum)</h3>
          <Button variant="outline" onClick={toggleLanguage}>
            🇩🇪 Deutsch
          </Button>
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-semibold">Information pursuant to § 5 TMG (German Telemedia Act)</h4>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p>
              Felix Hümmer<br />
              Advokatenweg 40<br />
              06114 Halle (Saale)<br />
              Germany
            </p>
            <p className="mt-4">
              <strong>Email:</strong> FelixCutsFilms@proton.me
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-semibold">Responsible for content according to § 55 para. 2 RStV (German Interstate Broadcasting Treaty)</h4>
          <p>Felix Hümmer, Advokatenweg 40, 06114 Halle (Saale), Germany.</p>
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-semibold">EU Commission Platform for Online Dispute Resolution</h4>
          <p>
            The European Commission provides a platform for online dispute resolution (ODR): 
            <a href="http://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline ml-1">
              http://ec.europa.eu/consumers/odr
            </a>. 
            We are not obligated and not willing to participate in dispute resolution procedures before a consumer arbitration board.
          </p>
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
        <h3 className="text-2xl font-bold">Impressum</h3>
        <Button variant="outline" onClick={toggleLanguage}>
          🇺🇸 English
        </Button>
      </div>

      <div className="space-y-4">
        <h4 className="text-xl font-semibold">Angaben gemäß § 5 TMG</h4>
        <div className="bg-gray-50 p-4 rounded-lg">
          <p>
            Felix Hümmer<br />
            Advokatenweg 40<br />
            06114 Halle (Saale)<br />
            Deutschland
          </p>
          <p className="mt-4">
            <strong>E-Mail:</strong> FelixCutsFilms@proton.me
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-xl font-semibold">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h4>
        <p>Felix Hümmer, Advokatenweg 40, 06114 Halle (Saale), Deutschland.</p>
      </div>

      <div className="space-y-4">
        <h4 className="text-xl font-semibold">Plattform der EU-Kommission zur Online-Streitbeilegung</h4>
        <p>
          Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: 
          <a href="http://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline ml-1">
            http://ec.europa.eu/consumers/odr
          </a>. 
          Wir sind nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </div>

      <div className="mt-8 pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-600"><strong>Letzte Aktualisierung:</strong> 26. Januar 2025</p>
      </div>
    </div>
  );
};