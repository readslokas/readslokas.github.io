/* ============================================================
   Support-the-developer settings — the ONLY file you need to edit.

   Anything left empty is simply not shown, so you can start with just a
   UPI ID and add the rest later. With nothing filled in, the screen shows
   a friendly "coming soon" line instead of payment buttons.
   ============================================================ */
window.RS_DONATE = {
  // Your name as the payer sees it in their UPI app (e.g. 'Vignesh S').
  name: '',

  // Your UPI ID (e.g. 'yourname@okhdfcbank'). Enables "Pay with UPI" and "Copy UPI ID".
  upiId: '',

  // Quick-pick amounts in rupees. The payer can still change it in their UPI app.
  amounts: [51, 101, 251, 501],

  // Shown in the UPI app as the payment note.
  note: 'Read Slokas - support',

  // QR codes shown on the screen. Leave img empty to hide one.
  //   key: which heading to show ('supportQrInr' or 'supportQrOther')
  //   img: image file in the assets folder     url: optional https:// or upi:// link opened when the QR is tapped
  qrs: [
    { key: 'supportQrInr',   img: 'qr-inr.png',   url: 'upi://pay?pa=vathsalag60-1@oksbi&pn=Vathsala%20Ganesan&aid=uGICAgIDNv5uRBw' },  // Google Pay QR, INR (tap opens the UPI app)
    { key: 'supportQrOther', img: 'qr-other.png', url: 'https://revolut.me/vigneshsa' }  // Revolut, any other currency
  ],

  // Other ways to give. Each opens outside the app (browser or the app that handles it).
  // e.g. { label: 'Buy Me a Coffee', url: 'https://buymeacoffee.com/yourname' }
  links: []
};
