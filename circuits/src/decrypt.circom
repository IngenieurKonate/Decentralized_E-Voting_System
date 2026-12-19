pragma circom 2.2.3;

include "circomlib/circuits/bitify.circom";
include "circomlib/circuits/escalarmulany.circom";
include "circomlib/circuits/escalarmulfix.circom";

// Votons : circuit de dechiffrement d'une part (un scrutateur k)
// Prouve, sans reveler sk :
//   pk_k = sk * G   (la part correspond a la cle publique du scrutateur)
//   D_k  = sk * C1  (C1 = somme des premieres moities du total chiffre)
template Decrypt() {
    // entrees publiques
    signal input c1[2];
    signal input pk[2];
    signal input d[2];
    // entree privee
    signal input sk;

    var BASE8[2] = [
        5299619240641551281634865583518297030282874472190772894086521144482721001553,
        16950150798460657717958625567821834550301663161624707787222815936182638968203
    ];

    component bits = Num2Bits(251);
    bits.in <== sk;

    component pkc = EscalarMulFix(251, BASE8);
    component dc = EscalarMulAny(251);
    for (var i = 0; i < 251; i++) {
        pkc.e[i] <== bits.out[i];
        dc.e[i] <== bits.out[i];
    }
    dc.p[0] <== c1[0];
    dc.p[1] <== c1[1];

    pkc.out[0] === pk[0];
    pkc.out[1] === pk[1];
    dc.out[0] === d[0];
    dc.out[1] === d[1];
}

component main {public [c1, pk, d]} = Decrypt();