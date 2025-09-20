import { FC, useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export const CookieConsentBanner: FC = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setShowBanner(false);
    // Here you would initialize your analytics/tracking if needed
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setShowBanner(false);
    // Here you would ensure no tracking is active
  };

  if (!showBanner) return null;

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-50">
        <div className="container mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-700 flex-1">
            <p>
              We use essential cookies to ensure the basic functionality of our website. 
              These cookies are strictly necessary and cannot be declined.
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowDetails(true)}
            >
              Cookie Details
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDecline}
            >
              Decline Optional
            </Button>
            <Button
              size="sm"
              onClick={handleAccept}
            >
              Accept All
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Cookie Policy Details</DialogTitle>
            <DialogDescription>
              Information about the cookies we use on this website
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Essential Cookies</h3>
              <p className="text-sm text-gray-600">
                These cookies are necessary for the website to function and cannot be switched off.
                They are usually only set in response to actions made by you which amount to a request
                for services, such as setting your privacy preferences, logging in or filling in forms.
              </p>
              <ul className="mt-2 text-sm text-gray-600 list-disc list-inside">
                <li>Authentication cookies</li>
                <li>Session management</li>
                <li>Security tokens</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Functional Cookies</h3>
              <p className="text-sm text-gray-600">
                These cookies enable the website to provide enhanced functionality and personalisation.
                They may be set by us or by third party providers whose services we have added to our pages.
              </p>
              <ul className="mt-2 text-sm text-gray-600 list-disc list-inside">
                <li>User preferences</li>
                <li>Language settings</li>
                <li>Task persistence</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Legal Basis</h3>
              <p className="text-sm text-gray-600">
                We process your data according to Article 6(1)(a) and (f) of the GDPR. You can withdraw
                your consent at any time by clearing your browser cookies and local storage.
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowDetails(false)}>
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};