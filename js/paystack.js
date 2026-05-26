/**
 * Mane Group — Paystack payment integration
 * Set your Paystack public key in paystack-config.js or below (PAYSTACK_PUBLIC_KEY).
 * Amount is in Naira; we convert to kobo for Paystack (amount * 100).
 */
(function (global) {
  var PAYSTACK_PUBLIC_KEY = global.PAYSTACK_PUBLIC_KEY || 'pk_test_xxxxxxxx'; // Replace with your key

  function payNaira(amountNaira, email, ref, onSuccess, onCancel) {
    if (typeof PaystackPop === 'undefined') {
      console.error('PaystackPop not loaded. Include: https://js.paystack.co/v2/inline.js');
      if (onCancel) onCancel();
      return;
    }
    var amountKobo = Math.round(Number(amountNaira) * 100);
    if (!amountKobo || amountKobo < 100) {
      console.error('Invalid amount');
      if (onCancel) onCancel();
      return;
    }
    var paystack = new PaystackPop();
    paystack.newTransaction({
      key: PAYSTACK_PUBLIC_KEY,
      email: email || 'customer@manegroup.com',
      amount: amountKobo,
      ref: ref || 'MANE-' + Date.now(),
      currency: 'NGN',
      onSuccess: function (transaction) {
        if (onSuccess) onSuccess(transaction);
      },
      onCancel: function () {
        if (onCancel) onCancel();
      }
    });
  }

  global.ManePaystack = {
    setKey: function (key) { PAYSTACK_PUBLIC_KEY = key; },
    payNaira: payNaira
  };
})(typeof window !== 'undefined' ? window : this);
