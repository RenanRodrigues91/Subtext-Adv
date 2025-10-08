export function numberToText(value: string): string {
  const cleanValue = value.replace(/[^\d,]/g, '');

  if (!cleanValue || cleanValue === '0' || cleanValue === '0,00') {
    return '';
  }

  const parts = cleanValue.split(',');
  const reais = parseInt(parts[0]) || 0;
  const centavos = parts[1] ? parseInt(parts[1].padEnd(2, '0').substring(0, 2)) : 0;

  const units = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove'];
  const teens = ['dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
  const tens = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
  const hundreds = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];

  function convertGroup(num: number): string {
    if (num === 0) return '';
    if (num === 100) return 'cem';

    const h = Math.floor(num / 100);
    const t = Math.floor((num % 100) / 10);
    const u = num % 10;

    let result = '';

    if (h > 0) {
      result += hundreds[h];
    }

    if (t === 1) {
      if (result) result += ' e ';
      result += teens[u];
    } else {
      if (t > 0) {
        if (result) result += ' e ';
        result += tens[t];
      }
      if (u > 0) {
        if (result) result += ' e ';
        result += units[u];
      }
    }

    return result;
  }

  function convertNumber(num: number): string {
    if (num === 0) return 'zero';

    const billion = Math.floor(num / 1000000000);
    const million = Math.floor((num % 1000000000) / 1000000);
    const thousand = Math.floor((num % 1000000) / 1000);
    const remainder = num % 1000;

    let result = '';

    if (billion > 0) {
      result += convertGroup(billion);
      result += billion === 1 ? ' bilhão' : ' bilhões';
    }

    if (million > 0) {
      if (result) result += ' ';
      result += convertGroup(million);
      result += million === 1 ? ' milhão' : ' milhões';
    }

    if (thousand > 0) {
      if (result) result += ' ';
      result += convertGroup(thousand);
      result += ' mil';
    }

    if (remainder > 0) {
      if (result) result += ' e ';
      result += convertGroup(remainder);
    }

    return result;
  }

  let result = '';

  if (reais > 0) {
    result += convertNumber(reais);
    result += reais === 1 ? ' real' : ' reais';
  }

  if (centavos > 0) {
    if (reais > 0) result += ' e ';
    result += convertNumber(centavos);
    result += centavos === 1 ? ' centavo' : ' centavos';
  }

  return result;
}
