// Riego: litros de agua al dia para cada bancal del huerto
const LITROS_M2 = {
  tomate: 5,
  lechuga: 3,
  pimiento: 4,
};

function litrosPorDia(cultivo, m2) {
  const base = LITROS_M2[cultivo];
  if (base === undefined) throw new Error('Cultivo desconocido: ' + cultivo);
  if (!(m2 > 0)) throw new Error('Metros no validos: ' + m2);
  const litros = base * m2;
  return litros;
}

module.exports = { litrosPorDia };

if (require.main === module) {
  const [cultivo, m2] = process.argv.slice(2);
  console.log(litrosPorDia(cultivo, Number(m2)) + ' litros al dia');
}
