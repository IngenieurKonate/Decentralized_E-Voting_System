const { init } = require("../circuits/lib/votons.js");
(async () => {
  const V = await init();
  const { sk, pk } = V.keygen();
  const t = new V.MerkleTree();
  const s = V.randScalar();
  t.insert(V.voterLeaf("AB123456", s));
  console.log("racine :", t.root().toString().slice(0, 12) + "...");
  const bulletins = [0, 1, 1].map((c) => V.encryptBallot(c, 5, pk));
  const tot = V.accumulate(bulletins);
  const D = tot.c1.map((c) => V.partialDecrypt(sk, c));
  console.log("resultat :", [0, 1, 2, 3, 4].map((i) => V.finalizeCount(tot.c2[i], [D[i]]).count));
})();