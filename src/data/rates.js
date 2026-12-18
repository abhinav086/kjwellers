/* Fallback rates — what the board shows when the API cannot be reached.

   The website normally reads live figures from the backend, updated from the
   admin screen. These exist so the board still shows something sensible if the
   API is down, slow, or the build is opened straight from a file. An empty
   rate board in a jeweller's window reads as broken.

   Worth refreshing now and then so the fallback is never wildly stale, but
   day to day the shop changes rates on the admin screen, not here.

   `gold_unit` under jewellery is not part of the public API contract, so the
   board always takes it from here. */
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
