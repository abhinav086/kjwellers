/* The rate board shown on the website.
   ==================================================================
   THIS IS THE ONE PLACE TO EDIT THE RATES THE WEBSITE DISPLAYS.
   Change the numbers below, then rebuild and deploy. The site makes
   no network call for these — nothing to be running, nothing to fail.
   ==================================================================

   The backend API (backend/) holds its own copy for the WhatsApp bot
   and is updated separately through the admin screen. The two are
   deliberately independent: the shop window never goes blank because
   a server is down. Keep them in step by hand.

   `gold_unit` is not part of the API contract, but the board needs it
   so a figure never appears without saying what it is a price for. */
export const RATES = {
  date: '17/12/2026',

  jewellery: {
    gold_22ct: 11960,
    gold_18ct: 9785,
    gold_14ct: 7610,
    return_gold: 11500,
    gold_unit: '1gm',
    silver: 92000,
    silver_unit: 'kg',
  },

  bullion: {
    gold_24ct_999: 130500,
    gold_24ct_995: 129900,
    gold_unit: '10gm',
    silver_999: 94500,
    silver_unit: 'kg',
  },
}
