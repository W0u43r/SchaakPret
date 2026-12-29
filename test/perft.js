load("js/schaak.js");
const p=(s,d)=>{const z=Schaak.zetten(s);return d===1?z.length:z.reduce((t,m)=>t+p(Schaak.doe(s,m),d-1),0)};
for(const [f,d,v] of [[Schaak.START,4,197281],["r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1",3,97862],["8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1",4,43238],["r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1",3,9467],["rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8",3,62379]]){const n=p(Schaak.lees(f),d);print(n===v?"goed":"FOUT",n,v)}
