import { useState, useEffect } from 'react';
import './InstallPWA.css';

function isStandalone() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
}

function isIOS() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
}

export default function InstallPWA() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [visible, setVisible] = useState(false);
  const [showIOSHint, setShowIOSHint] = useState(false);

  useEffect(() => {
    if (isStandalone()) return;
    if (localStorage.getItem('pwa-install-dismissed')) return;

    if (isIOS()) {
      setShowIOSHint(true);
      setVisible(true);
      return;
    }

    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setVisible(true);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstall);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') setVisible(false);
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setVisible(false);
    localStorage.setItem('pwa-install-dismissed', '1');
  };

  if (!visible) return null;

  return (
    <div className="install-banner" role="dialog" aria-label="Install app">
      <div className="install-banner-content">
        <div className="install-banner-icon">
          <img src="/pwa-192x192.png" alt="" width="40" height="40" />
        </div>
        <div className="install-banner-text">
          <strong>Install JS Quiz</strong>
          {showIOSHint ? (
            <span>
              Tap <span className="install-share-icon">⎋</span> Share, then &quot;Add to
              Home Screen&quot;
            </span>
          ) : (
            <span>Add to your home screen for quick access offline</span>
          )}
        </div>
        <div className="install-banner-actions">
          {!showIOSHint && (
            <button type="button" className="install-btn" onClick={handleInstall}>
              Install
            </button>
          )}
          <button
            type="button"
            className="install-dismiss"
            onClick={handleDismiss}
            aria-label="Dismiss"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
