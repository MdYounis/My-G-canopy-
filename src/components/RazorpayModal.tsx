/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';

interface RazorpayModalProps {
  amount: number;
  userName: string;
  userEmail: string;
  onPaymentSuccess: (paymentId: string) => void;
  onPaymentCancel: () => void;
}

export default function RazorpayModal({ amount, userName, userEmail, onPaymentSuccess, onPaymentCancel }: RazorpayModalProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRazorpay = async () => {
      // Create script element
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      
      script.onload = () => {
        setLoading(false);
        if (typeof window === 'undefined' || !(window as any).Razorpay) {
          console.error('Razorpay SDK failed to load');
          onPaymentCancel();
          return;
        }

        const options = {
          key: (import.meta as any).env?.VITE_RAZORPAY_KEY_ID || "rzp_test_YOUR_KEY_HERE", // Replace with your actual key
          amount: amount * 100, // Amount is in currency subunits. Default currency is INR.
          currency: "INR",
          name: "The Growth Canopy",
          description: "Membership Subscription",
          image: "https://thegrowthcanopy.com/logo.png", // Replace with your actual logo
          handler: function (response: any) {
            onPaymentSuccess(response.razorpay_payment_id);
          },
          prefill: {
            name: userName,
            email: userEmail,
            contact: "9999999999", // You can pass actual contact if available
          },
          theme: {
            color: "#B7FF2A",
          },
          modal: {
            ondismiss: function () {
              onPaymentCancel();
            },
          },
        };

        const rzp = new (window as any).Razorpay(options);
        rzp.on('payment.failed', function (response: any) {
          console.error(response.error.description);
          onPaymentCancel();
        });
        
        // Open Razorpay Checkout
        rzp.open();
      };
      
      script.onerror = () => {
        console.error('Failed to load Razorpay SDK');
        setLoading(false);
        onPaymentCancel();
      };
      
      document.body.appendChild(script);

      return () => {
        if (document.body.contains(script)) {
          document.body.removeChild(script);
        }
      };
    };

    loadRazorpay();
  }, [amount, onPaymentCancel, onPaymentSuccess, userEmail, userName]);

  return (
    <div className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0f1115] border border-gray-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl flex flex-col text-white py-16 px-8 items-center justify-center text-center space-y-4">
        {loading ? (
          <>
            <div className="w-16 h-16 rounded-full border-2 border-white/30 border-t-white animate-spin"></div>
            <h3 className="text-xl font-bold text-white">Loading Razorpay...</h3>
          </>
        ) : (
          <>
            <div className="w-16 h-16 rounded-full border-2 border-[#B7FF2A]/30 border-t-[#B7FF2A] animate-spin"></div>
            <h3 className="text-xl font-bold text-white">Secure Checkout</h3>
            <p className="text-xs text-gray-400 max-w-xs">
              Please complete your payment in the secure Razorpay window. If you closed it by mistake, you can cancel and try again.
            </p>
            <button 
              onClick={onPaymentCancel}
              className="mt-6 text-xs text-gray-500 hover:text-white transition"
            >
              Cancel & Go Back
            </button>
          </>
        )}
      </div>
    </div>
  );
}

