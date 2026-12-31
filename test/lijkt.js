/* Lijken twee opgaven op elkaar? Stellingen uit dezelfde partij, een paar zetten na elkaar, voelen als twee keer dezelfde puzzel. */
const lijkBord = (o) => Schaak.lees(Array.isArray(o) ? o[0] : `${o.fen} w - -`).bord;
const lijkGrens = (b) => { const n = b.filter(Boolean).length; return n <= 6 ? 2 : n <= 10 ? 4 : 8; };
const lijktOp = (a, b) => { let n = 0; for (let i = 0; i < 64; i++) if (a[i] !== b[i]) n++; return n <= Math.min(lijkGrens(a), lijkGrens(b)); };
