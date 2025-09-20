import { useEffect, useState, Suspense } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { TimeboxApp } from "./components/TimeboxApp";
import { AuthCallback } from "./components/auth/AuthCallback";
import { LegalPage } from "./components/legal/LegalPage";
import { ResetPasswordModal } from "./components/auth/ResetPasswordModal";
import { Toaster } from "./components/ui/toaster";
import { useAuthStore } from "./store/authStore";
import { Loader2 } from "lucide-react";
import { ErrorBoundary } from "./components/ErrorBoundary";

function App() {
  const { initialize } = useAuthStore();
  const [isInitializing, setIsInitializing] = useState(true);
  const [showResetModal, setShowResetModal] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const init = async () => {
      try {
        await initialize();
      } catch (error) {
        console.error("Failed to initialize auth:", error);
      } finally {
        setIsInitializing(false);
      }
    };

    init();
  }, [initialize]);

  useEffect(() => {
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    const type = hashParams.get('type');
    const accessToken = hashParams.get('access_token');
    
    if (type === 'recovery' && accessToken) {
      setShowResetModal(true);
    }
  }, [location.hash]);

  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <Loader2 className="w-8 h-8 animate-spin text-gray-600" />
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <Loader2 className="w-8 h-8 animate-spin text-gray-600" />
        </div>
      }>
        <Routes>
          <Route path="/" element={<TimeboxApp />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="/legal/:type" element={<LegalPage />} />
          <Route path="/reset-password" element={<TimeboxApp />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="*" element={<TimeboxApp />} />
        </Routes>
        {showResetModal && (
          <ResetPasswordModal onClose={() => {
            setShowResetModal(false);
            navigate('/', { replace: true });
          }} />
        )}
        <Toaster />
      </Suspense>
    </ErrorBoundary>
  );
}

export default App;