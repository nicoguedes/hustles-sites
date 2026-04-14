export type CertidaoType = 'nascimento' | 'casamento' | 'obito';

export function generateCertidao(tipo: CertidaoType, formatted: boolean): string {
  const digits: number[] = [];

  for (let i = 0; i < 6; i++) {
    digits.push(Math.floor(Math.random() * 10));
  }

  const tipoCode = tipo === 'nascimento' ? '01' : tipo === 'casamento' ? '02' : '03';
  digits.push(parseInt(tipoCode[0]));
  digits.push(parseInt(tipoCode[1]));

  digits.push(Math.floor(Math.random() * 10));
  digits.push(Math.floor(Math.random() * 10));

  const year = Math.floor(Math.random() * 76) + 1950;
  const yearStr = year.toString();
  for (let i = 0; i < 4; i++) {
    digits.push(parseInt(yearStr[i]));
  }

  digits.push(Math.floor(Math.random() * 3) + 1);

  for (let i = 0; i < 15; i++) {
    digits.push(Math.floor(Math.random() * 10));
  }

  let sum1 = 0;
  for (let i = 0; i < 30; i++) {
    const weight = (i % 10) + 2;
    sum1 += digits[i] * weight;
  }
  let check1 = 11 - (sum1 % 11);
  if (check1 >= 10) check1 = check1 === 10 ? 1 : 0;
  digits.push(check1);

  let sum2 = 0;
  for (let i = 0; i < 31; i++) {
    const weight = (i % 10) + 2;
    sum2 += digits[i] * weight;
  }
  let check2 = 11 - (sum2 % 11);
  if (check2 >= 10) check2 = check2 === 10 ? 1 : 0;
  digits.push(check2);

  const certidao = digits.join('');

  if (formatted) {
    return `${certidao.slice(0, 6)}.${certidao.slice(6, 8)}.${certidao.slice(8, 10)}.${certidao.slice(10, 14)}.${certidao.slice(14, 15)}.${certidao.slice(15, 20)}.${certidao.slice(20, 23)}.${certidao.slice(23, 30)}-${certidao.slice(30, 32)}`;
  }
  return certidao;
}
