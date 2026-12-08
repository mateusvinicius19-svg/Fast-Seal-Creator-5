// Gera 046742 (Fagor .PIT + MCS 500 .txt) do PSH E (34.92 X 44.52 X 5) — TEFLON + BR, secção do DXF do Inventor.
// Rodar no Simulador aberto em http://localhost:8765 (console / javascript): devolve { pit, mcs } e, com GRAVAR = true, grava no W:.
// Usa o gerador dos PSE/PSH (pseFscBuild) com a geometria do DXF no lugar da calculada (gOver):
//   face T3D3 em Z−0,3 (lábio externo recuado) + rampa até a parede do lábio interno em Z0 + canal V (flancos 27,3° / 26,5°,
//   fundo R0,6 a Z−2,5; nível de desbaste a Z−1,5); interno T4D4, externo T7D7 (passe único: bucha automática Ø ± 2),
//   corte T8D8 F0,1 até Ø34,19 (abaixo do lábio int. Ø34,29 e do calcanhar int. Ø34,65). G92 Z21,333.
async function gerar46742(GRAVAR){
  const D = Math.PI / 180;
  const p = { tipoGen: "psh106", mat: "PTFE+BR", dint: 34.29, dext: 45.71, h: 5, S: "", rpt: "", rn: 0.4 };   // dint/dext = lábios (corte abaixo do Ø34,29)
  const g = { bi: 32.29, bo: 47.71, intAp: 34.29, Dm: 39.37, Cg: [-1.9, 19.685], Rg: 0.6, be: 27.275191810803207 * D,
    beO: 27.275191810803207 * D, beI: 26.547705483114385 * D, hb: 0, O107: false, rec: 0.3, recOut: true, xgIn: 36.13, xgOut: 42.37, hHead: 5,
    outer: [[-0.3, 22.655], [-0.5, 22.855], [-4.8, 22.19], [-5, 21.99], [-5.5, 21.49]],
    inner: [[0, 17.345], [-0.2, 17.145], [-5, 17.325], [-5.5, 17.325 + 0.5 * 0.18 / 4.8]] };
  const L = pseFscBuild(p, g);
  L[0] = "%PSHE 34.920/44.520/5.000,MX,"; L.splice(1, 0, ";PSH E (34.92 X 44.52 X 5) - TEFLON + BR - SECCAO DO DXF (CANAL V R0.6 PROF 2.5)");
  const dd = A => A.filter((l, i) => !(l.startsWith("G1 ") && i > 0 && A[i - 1].slice(3).startsWith(l.slice(3))));
  const pit = dd(L).join("\n"), mcs = fagorToMcs(pit);
  if (GRAVAR){
    const w = async (path, b) => { const r = await srvFetch(srvUrl("write", path), { method: "PUT", body: new Blob([b]) }, true); if (!r.ok) throw new Error(path + ": " + await r.text()); };
    await w("Programas_CNC/046742.PIT", toCp1252(pit.replace(/\n/g, "\r\n") + "\r\n")); await w("Programas_CNC/MCS 500/46742.txt", toCp1252(mcs));
  }
  return { pit, mcs };
}
