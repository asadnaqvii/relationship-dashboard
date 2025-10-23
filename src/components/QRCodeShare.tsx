import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';

const QRCodeShare: React.FC = () => {
  const [currentUrl, setCurrentUrl] = useState('');
  const [showQR, setShowQR] = useState(false);

  useEffect(() => {
    // Get the current URL (will work when deployed)
    setCurrentUrl(window.location.href);
  }, []);

  return (
    <>
      {/* Floating QR Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setShowQR(true)}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-pink-500 to-purple-500 text-white p-4 rounded-full shadow-2xl z-40 hover:shadow-3xl transition-all"
        title="Share via QR Code"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h2M4 12h8m-4 0v8m-4-8h.01M8 8H6a2 2 0 00-2 2v2m0-4V6a2 2 0 012-2h2m12 12v2a2 2 0 01-2 2h-2m4-4h2m0-4V6a2 2 0 00-2-2h-2" />
        </svg>
      </motion.button>

      {/* QR Code Modal */}
      {showQR && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowQR(false)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-white rounded-3xl p-8 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold text-gray-800 text-center mb-6">
              Share This Dashboard 💝
            </h3>

            {/* QR Code */}
            <div className="bg-white p-4 rounded-2xl flex justify-center mb-6">
              <QRCodeSVG
                value={currentUrl || 'https://your-deployed-url.com'}
                size={256}
                level="H"
                includeMargin={true}
                fgColor="#764ba2"
              />
            </div>

            {/* Instructions */}
            <div className="space-y-3 text-center">
              <p className="text-gray-700">
                <span className="font-semibold">For your love:</span>
              </p>
              <ol className="text-left text-sm text-gray-600 space-y-2 max-w-xs mx-auto">
                <li>1. Open camera on her phone 📱</li>
                <li>2. Point at this QR code 📷</li>
                <li>3. Tap the notification to open 💕</li>
                <li>4. Add to home screen for easy access 🏠</li>
              </ol>
            </div>

            {/* URL Display */}
            <div className="mt-6 p-3 bg-gray-100 rounded-lg">
              <p className="text-xs text-gray-500 text-center mb-1">Or share this link:</p>
              <p className="text-xs text-gray-700 text-center break-all font-mono">
                {currentUrl || 'Deploy to get shareable link'}
              </p>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setShowQR(false)}
              className="mt-6 w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 rounded-full font-medium hover:shadow-lg transition-all"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default QRCodeShare;