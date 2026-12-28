/** Atlas de 1024 px: arriba el cuerpo, abajo el molinete y la rueda. */
export function dibujarAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = 1024;
  const x = c.getContext('2d')!;
  const P = (col: string, ...q: number[]) => {
    x.fillStyle = col;
    x.beginPath();
    for (let i = 0; i < q.length; i += 2) {
      if (i) x.lineTo(q[i], q[i + 1]);
      else x.moveTo(q[0], q[1]);
    }
    x.closePath();
    x.fill();
  };
  const bl = '#f4f5ee',
    so = '#cfd6cb',
    ve = '#2f6a31',
    os = '#1c2b20';
  P(os, 470, 360, 800, 380, 800, 430, 470, 430); // chasis
  P(so, 335, 300, 400, 300, 330, 452, 215, 462, 205, 430);
  P(bl, 335, 300, 372, 300, 290, 440, 212, 446, 205, 430); // embocador
  P(bl, 420, 150, 890, 160, 935, 215, 935, 345, 870, 385, 430, 385, 400, 300); // cuerpo
  P(so, 410, 330, 935, 318, 935, 345, 870, 385, 430, 385);
  P(ve, 412, 262, 935, 250, 935, 286, 408, 302);
  P(so, 470, 92, 790, 92, 830, 160, 440, 150);
  P(bl, 470, 92, 790, 92, 797, 106, 464, 106); // tolva
  P('#d9a93f', 500, 92, 560, 70, 690, 66, 765, 92); // grano
  P(os, 560, 190, 700, 192, 700, 236, 560, 236);
  for (let i = 0; i < 6; i++) P('#51645a', 568 + i * 22, 196, 582 + i * 22, 196, 582 + i * 22, 230, 568 + i * 22, 230);
  P(bl, 480, 118, 960, 132, 1000, 152, 996, 166, 955, 150, 480, 138); // tubo de descarga
  P(os, 300, 112, 425, 104, 432, 300, 322, 300, 286, 210);
  P('#a9d3e4', 310, 122, 410, 116, 414, 286, 330, 286, 298, 208);
  P('#d8edf3', 310, 122, 350, 120, 322, 270, 298, 208);
  P(bl, 288, 96, 436, 88, 440, 112, 292, 118);
  x.strokeStyle = '#e8ece4';
  x.lineWidth = 7;
  x.beginPath();
  x.moveTo(436, 300);
  x.lineTo(396, 410);
  x.moveTo(416, 300);
  x.lineTo(374, 410);
  for (let i = 1; i < 5; i++) {
    x.moveTo(436 - i * 9, 300 + i * 24);
    x.lineTo(414 - i * 9, 300 + i * 24);
  }
  x.stroke();
  P(ve, 150, 398, 225, 390, 232, 474, 40, 484, 20, 470, 150, 452);
  P(os, 20, 470, 232, 462, 232, 478, 40, 488); // plataforma
  x.strokeStyle = so;
  x.lineWidth = 11;
  x.beginPath();
  x.moveTo(222, 398);
  x.lineTo(118, 372);
  x.stroke();
  // molinete
  x.save();
  x.translate(256, 768);
  x.strokeStyle = '#f0f2ea';
  for (let i = 0; i < 6; i++) {
    x.rotate(Math.PI / 3);
    x.lineWidth = 13;
    x.beginPath();
    x.moveTo(0, 0);
    x.lineTo(0, -215);
    x.stroke();
    x.fillStyle = '#b8321e';
    x.fillRect(-46, -232, 92, 24);
    x.lineWidth = 9;
    x.beginPath();
    x.moveTo(0, -215);
    x.lineTo(186, -108);
    x.stroke();
  }
  x.fillStyle = os;
  x.beginPath();
  x.arc(0, 0, 26, 0, 7);
  x.fill();
  x.restore();
  // rueda
  x.save();
  x.translate(768, 768);
  x.fillStyle = '#1d211e';
  x.beginPath();
  x.arc(0, 0, 232, 0, 7);
  x.fill();
  for (let i = 0; i < 22; i++) {
    x.rotate(Math.PI / 11);
    x.fillRect(-17, -250, 34, 40);
  }
  x.fillStyle = '#333a35';
  x.beginPath();
  x.arc(0, 0, 176, 0, 7);
  x.fill();
  x.fillStyle = '#e3b54b';
  x.beginPath();
  x.arc(0, 0, 128, 0, 7);
  x.fill();
  x.fillStyle = '#b98a2c';
  for (let i = 0; i < 8; i++) {
    x.rotate(Math.PI / 4);
    x.beginPath();
    x.arc(0, -82, 17, 0, 7);
    x.fill();
  }
  x.fillStyle = '#f4f5ee';
  x.beginPath();
  x.arc(0, 0, 40, 0, 7);
  x.fill();
  x.restore();
  return c;
}
