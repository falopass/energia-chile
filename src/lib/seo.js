// Complete, page-specific alternatives keep dynamic snippets within the search budget.
export function snippet(intro, endings) {
  const options = endings.map(ending => intro + ' ' + ending);
  return options.find(text => text.length >= 150 && text.length <= 160) || options[0];
}

export const localSnippets = {
  consumo: [
    'Ajusta la potencia, las horas de uso y los días para comparar el costo mensual con tu tarifa BT1.',
    'Ajusta potencia, horas y días para comparar el costo mensual con la tarifa BT1 de tu boleta.',
    'Ajusta las horas de uso, los días y la potencia para estimar tu costo mensual con la tarifa BT1.',
    'Ajusta potencia y horas de uso para estimar el costo mensual con tu tarifa BT1.',
    'Ajusta potencia y horas reales de uso para estimar el costo mensual con tu tarifa BT1.',
    'Ajusta potencia y horas para estimar el costo mensual con tu tarifa BT1.',
    'Ajusta horas y potencia para estimar el costo con la tarifa BT1.'
  ],
  btu: [
    'Ajusta superficie, altura y aislación para estimar el tamaño de equipo para enfriar o calefaccionar tu casa.',
    'Ajusta área, altura y aislación para estimar la capacidad del equipo para enfriar o calefaccionar.',
    'Ajusta altura y aislación para estimar la capacidad del equipo para enfriar o calefaccionar.',
    'Ajusta altura y aislación para dimensionar un equipo de aire acondicionado y calefacción.',
    'Ajusta altura y aislación para elegir un equipo de aire acondicionado y calefacción.',
    'Ajusta altura y aislación para elegir el tamaño del equipo de aire o calefacción.'
  ],
  solar: [
    'Estima cuántos paneles necesitas, cuánto puedes ahorrar al año y el plazo de retorno con la tarifa eléctrica BT1.',
    'Estima cuántos paneles necesitas, el ahorro anual y el plazo de retorno con la tarifa BT1 de tu comuna.',
    'Estima cuántos paneles necesitas, el ahorro anual y el plazo de retorno con la tarifa eléctrica BT1.',
    'Estima cuántos paneles necesitas, el ahorro anual y el plazo de retorno con tu tarifa eléctrica BT1.',
    'Calcula cuántos paneles necesitas, el ahorro anual y el retorno con la tarifa eléctrica BT1.',
    'Estima cuántos paneles necesitas, cuánto ahorrarías al año y el plazo de retorno con tu tarifa BT1.',
    'Calcula cuántos paneles necesitas, el ahorro anual y el retorno con tu tarifa BT1.',
    'Estima número de paneles, ahorro anual y retorno con la tarifa eléctrica BT1.'
  ],
  calefaccion: [
    'Compara estufa de resistencia, bomba de calor y combustibles por kWh útil con el clima y la tarifa BT1 locales.',
    'Compara resistencia, bomba de calor y combustibles por kWh útil con el clima y la tarifa BT1 locales.',
    'Compara resistencia, bomba de calor y combustibles por kWh útil con la tarifa BT1 de tu comuna.',
    'Compara resistencia, bomba de calor y combustibles por kWh útil con la tarifa BT1 local.',
    'Compara los costos de estufas, bombas de calor y combustibles por kWh de calor útil.',
    'Compara estufas, bombas de calor y combustibles con el precio del kWh útil.',
    'Compara estufas, bombas de calor y combustibles con el costo del calor útil.',
    'Compara estufas, bombas de calor y combustibles por costo del calor útil.',
    'Compara bombas de calor, estufas y combustibles por costo del kWh útil.',
    'Compara estufas, bombas de calor y combustibles por kWh de calor.'
  ],
  region: [
    'Compara el consumo eléctrico, los BTU y la generación de paneles solares en los perfiles de cada comuna de la región.',
    'Compara consumo eléctrico, BTU y generación de paneles solares en los perfiles de cada comuna de la región.',
    'Compara consumo eléctrico, capacidad BTU y generación solar en los perfiles de cada comuna de la región.',
    'Compara consumo eléctrico, BTU y generación solar en los perfiles de cada comuna de la región.',
    'Compara consumo eléctrico, BTU y generación solar en cada comuna de la región.',
    'Consulta consumo, BTU y generación solar en los perfiles de cada comuna.',
    'Consulta los perfiles comunales de consumo, BTU y generación solar.',
    'Consulta los perfiles de consumo, BTU y generación solar.'
  ]
};

export const regionalNames = {
  'libertador-general-bernardo-o-higgins': 'O’Higgins',
  'metropolitana-de-santiago': 'la Región Metropolitana',
  'aysen-del-general-carlos-ibanez-del-campo': 'Aysén',
  'magallanes-y-de-la-antartica-chilena': 'Magallanes'
};
