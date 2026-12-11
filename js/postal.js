'use strict';

// Original cover illustration for the atlas, drawn on the game's native pixel grid.
// The landscape, lettering and dog are separate printing plates; only moving details
// are redrawn. No downloads or image decoding on the first frame.
const Postal = (() => {
  const ink = '#163f44', paper = '#fff0d3', warm = '#c65339', muted = '#486663';
  const rule = '#c3b79a', gold = '#ffcb68';
  const rect = (g, x, y, w, h, color) => {
    g.fillStyle = color;
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
  // Integer scan conversion: hard edges even on diagonal slopes, never antialiasing.
  function shape(g, color, pts) {
    let min = Infinity, max = -Infinity;
    for (let i = 1; i < pts.length; i += 2) { min = Math.min(min, pts[i]); max = Math.max(max, pts[i]); }
    g.fillStyle = color;
    for (let y = Math.floor(min); y < max; y++) {
      const xs = [], v = y + .5;
      for (let i = 0, j = pts.length - 2; i < pts.length; j = i, i += 2) {
        const a = pts[i + 1], b = pts[j + 1];
        if ((a > v) !== (b > v)) xs.push(pts[i] + (v - a) * (pts[j] - pts[i]) / (b - a));
      }
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2) {
        const left = Math.round(xs[i]);
        g.fillRect(left, y, Math.round(xs[i + 1]) - left, 1);
      }
    }
  }
  function oval(g, x, y, rx, ry, color) {
    g.fillStyle = color;
    for (let k = -ry; k <= ry; k++) {
      const extent = Math.round(rx * Math.sqrt(1 - k * k / (ry * ry)));
      g.fillRect(Math.round(x) - extent, Math.round(y) + k, 2 * extent + 1, 1);
    }
  }
  const plate = (w, h, paint) => {
    const c = makeCanvas(w, h);
    paint(c.getContext('2d'));
    return c;
  };
  function makeWordmark() {
    // Four custom-cut glyphs. The wedge serifs and right lean are part of the drawing.
    const mask = plate(129, 43, g => {
      const cut = pts => shape(g, ink, pts);
      cut([6,3, 39,3, 35,14, 30,14, 30,10, 26,10, 20,34, 24,34, 22,40, 4,40, 6,34, 10,34, 16,10, 12,10, 9,14, 3,14]);
      cut([42,3, 60,3, 66,9, 60,32, 54,40, 35,40, 29,34, 35,11]);
      g.globalCompositeOperation = 'destination-out';
      cut([46,11, 54,11, 55,13, 50,30, 48,32, 41,32, 40,30, 44,13]);
      g.globalCompositeOperation = 'source-over';
      cut([69,3, 86,3, 85,9, 82,9, 79,19, 91,9, 88,9, 90,3, 108,3, 106,9, 102,9, 86,23, 93,34, 97,34, 95,40, 81,40, 74,27, 72,34, 75,34, 73,40, 56,40, 58,34, 62,34, 69,9, 67,9]);
      cut([111,3, 128,3, 126,9, 123,9, 116,34, 120,34, 118,40, 99,40, 101,34, 106,34, 113,9, 109,9]);
    });
    const colorMask = color => {
      const c = makeCanvas(mask.width, mask.height), g = c.getContext('2d');
      g.drawImage(mask, 0, 0); g.globalCompositeOperation = 'source-in';
      rect(g, 0, 0, c.width, c.height, color); return c;
    };
    const rim = colorMask('#fff2ce'), side = colorMask('#a65b3b');
    return plate(136, 49, g => {
      for (let d = 0; d <= 4; d++) for (const [x, y] of [[-1,0],[1,0],[0,-1],[0,1]]) g.drawImage(rim, 1 + x + d, 1 + y + d);
      for (let d = 4; d >= 1; d--) g.drawImage(side, 1 + d, 1 + d);
      g.drawImage(rim, 2, 2); g.drawImage(mask, 1, 1);
    });
  }

  function makeDog(blink, wind) {
    // Toki in profile: white blaze, liver ears, cinnamon saddle, white boots.
    const dark = '#503e39', burnt = '#995434', tan = '#ce8044', lit = '#eaa15b';
    const milk = '#fff0d5', shade = '#d7c7ae', low = '#b9aaa0';
    return plate(85, 77, g => {
      const p = (color, pts) => shape(g, color, pts);
      const r = (x,y,w,h,c) => rect(g,x,y,w,h,c);
      // Plumed tail behind the rump.
      p(dark,[54,60, 64,61, 70,58, 75,50, 76,43, 79,46, 81,44, 81,55, 78,63, 72,69, 64,71, 52,68]);
      p(tan,[55,61, 65,62, 72,58, 77,51, 79,47, 80,54, 77,62, 71,67, 63,70, 53,67]);
      p(milk,[73,56, 76,49, 77,44, 79,49, 81,46, 79,55, 77,59, 76,56, 73,59]);
      // Rear leg, silhouette and saddle.
      p(dark,[21,31, 33,25, 42,31, 47,39, 58,44, 65,51, 68,60, 66,67, 62,70, 47,71, 43,73, 34,72, 32,70, 31,73, 24,74, 16,73, 16,70, 20,67, 20,52, 16,46, 16,39]);
      p(low,[23,47, 33,48, 37,59, 37,67, 42,68, 42,71, 33,72, 29,69, 26,55]);
      p(tan,[23,32, 34,27, 41,32, 46,40, 56,44, 63,50, 66,58, 65,65, 60,69, 48,69, 40,64, 34,55, 26,53, 18,45, 17,38]);
      p(lit,[36,30, 41,33, 47,41, 58,46, 62,50, 52,47, 46,46, 45,43, 41,43]);
      p(burnt,[66,57, 65,65, 61,69, 47,70, 44,66, 45,60, 47,56, 44,63, 48,65, 54,64, 56,62, 59,64, 64,62]);
      p(milk,[18,33, 29,30, 37,35, 38,39, 34,39, 37,44, 32,43, 33,49, 29,48, 28,56, 26,59, 26,67, 31,69, 31,72, 24,73, 17,72, 18,70, 22,68, 22,54, 18,49, 18,45, 16,45, 17,39, 15,39]);
      p(shade,[32,38, 36,40, 33,40, 35,44, 31,43, 32,48, 28,47, 27,53, 24,56, 23,66, 22,68, 24,69, 27,69, 26,71, 30,71, 30,72, 22,72, 22,70, 19,71, 21,68, 22,54, 20,51, 24,51, 26,46, 28,45]);
      p(shade,[47,64, 50,66, 60,66, 63,64, 61,68, 57,70, 43,70, 41,72, 33,72, 32,70, 35,67, 43,66]);
      p(milk,[45,67, 48,68, 55,68, 54,70, 42,70, 40,72, 33,72, 34,69, 37,68]);
      r(19,71,1,2,low); r(36,71,1,1,low);
      // Small pennant tails are the only part of the kerchief that flutters.
      const f = wind ? 2 : 0;
      p('#933e37',[33,29, 42,28, 47,25-f, 54,25-f, 50,29-f, 56,30, 49,33, 39,33, 38,37, 34,36]);
      p('#ee7848',[36,29, 43,29, 47,26-f, 53,26-f, 49,29-f, 46,30, 40,31]);
      p('#f3a955',[39,31, 46,30, 51,31, 47,32, 40,32]);
      p('#913f36',[16,29, 32,24, 39,27, 39,32, 32,34, 21,43, 19,36, 16,35]);
      p('#e1633e',[17,30, 33,26, 38,28, 36,31, 29,33, 22,40, 20,34, 17,34]);
      p('#ffc47a',[18,31, 31,27, 35,27, 31,29, 20,33]);
      // Head, cheek, far ear, broad white muzzle and near velvet ear.
      p(dark,[8,17, 13,12, 14,9, 19,5, 28,4, 33,6, 37,10, 40,11, 42,16, 40,22, 38,25, 36,29, 32,31, 23,32, 17,31, 14,28, 8,27, 4,23, 3,19, 5,17]);
      p(tan,[5,18, 12,17, 15,12, 16,9, 20,6, 28,5, 32,7, 37,12, 39,13, 39,22, 35,28, 31,30, 23,31, 17,29, 15,26, 8,25, 5,22]);
      p(lit,[14,15, 17,9, 22,7, 27,7, 23,10, 20,11, 17,15]);
      p(milk,[8,17, 13,16, 16,12, 17,8, 21,6, 23,6, 20,10, 19,14, 15,17, 14,18, 19,19, 18,22, 21,24, 25,25, 27,29, 24,31, 19,30, 16,27, 10,26, 6,23, 5,19]);
      p(shade,[6,21, 9,23, 13,24, 16,23, 18,22, 17,25, 19,27, 23,28, 25,27, 26,30, 23,31, 18,29, 16,26, 10,26, 7,24]);
      p(dark,[4,17, 8,17, 9,18, 8,21, 6,22, 3,20, 2,18]);
      r(4,17,3,1,'#716561');
      p(dark,[8,24, 13,25, 17,22, 16,26, 14,28, 11,27]);
      p('#e88578',[12,26, 15,25, 15,28, 14,29, 12,28]);
      p(burnt,[19,14, 21,12, 25,12, 26,13, 23,13, 20,15]);
      if (blink) r(19,16,5,1,dark);
      else { p(dark,[19,15, 22,14, 24,15, 24,17, 22,18, 19,17]); r(19,15,1,1,milk); }
      r(12,21,1,1,burnt); r(15,20,1,1,burnt);
      p(dark,[31,8, 36,9, 40,11, 42,15, 41,20, 38,27, 34,29, 31,26, 29,20, 27,15, 28,11]);
      p(burnt,[31,9, 35,10, 39,12, 41,15, 39,21, 36,26, 34,27, 32,25, 31,19, 28,15, 29,12]);
      p(tan,[31,10, 35,10, 38,12, 39,15, 38,18, 37,15, 33,13, 29,13]);
      r(34,12,2,1,lit); r(36,13,1,1,lit);
      p('#de9453',[40,37,44,41,48,43,47,44,43,43]);
      p('#c17240',[57,48,60,49,63,54,60,52]);
    });
  }

  const wordmark = makeWordmark();
  const dogs = [makeDog(false,false), makeDog(false,true), makeDog(true,false), makeDog(true,true)];
  function flower(g, x, y, h, face, dir) {
    const k = dir * Math.ceil(h / 4);
    shape(g, '#285951', [x,y, x+k,y-h, x+k+1,y-h, x+2,y]);
    shape(g, '#4b7461', [x+k/2,y-h/2, x+dir*6,y-h*.8, x+dir*5,y-h*.45]);
    rect(g, x+k-2,y-h-1,4,2,face); rect(g,x+k-1,y-h-2,2,4,face);
    rect(g,x+k-1,y-h-1,2,1,'#fccc73');
  }
  function landscape(width) {
    // Points are specified in a 320-wide compositional grid; vertical relief remains
    // the same at every aspect ratio, so peaks, river and ledge stay in register.
    const norm = a => a.map((v, i) => i % 2 ? v : v * width / 320);
    const sky = plate(width, 112, g => {
      rect(g,0,0,width,112,'#8dc6c0');
      for (const [y,c] of [[7,'#96c9bf'],[15,'#a1cebf'],[23,'#add2bf'],[31,'#bad6c0'],[39,'#c7d8c0'],[47,'#d5dabe'],[55,'#e1dbbb'],[63,'#eddcb6'],[72,'#f8dab0']]) rect(g,0,y,width,112-y,c);
      const x = Math.round(width * .666);
      oval(g,x,32,24,24,'#ffe6b4'); oval(g,x,32,21,21,'#ffd68b');
      rect(g,x-18,38,36,1,'#ffe1a3');
    });
    const ridges = plate(width,112,g => {
      const p = (c, a) => shape(g,c,norm(a));
      const ridge = (c, a) => p(c, [...a, 320,112, 0,112]);
      ridge('#bbb4a5',[0,65,15,62,27,58,41,59,54,53,69,56,85,49,101,48,117,43,134,48,151,47,174,54,190,52,203,46,213,45,230,37,238,38,248,33,262,36,274,31,280,31,289,36,299,35,315,38,320,36]);
      ridge('#9d9699',[0,69,12,68,28,63,47,61,60,56,75,60,94,58,109,55,120,56,136,51,151,53,170,59,186,56,199,57,215,48,224,46,236,48,249,42,262,43,274,36,286,42,300,42,313,39,320,41]);
      ridge('#d39578',[0,51,9,46,16,47,31,41,40,45,46,43,60,48,71,46,82,50,96,44,109,48,124,44,131,45,140,51,149,50,162,55,174,57,188,61,205,58,222,55,235,49,250,51,264,47,275,51,290,47,309,45,320,41]);
      p('#aa7980',[0,54,16,47,9,56,26,50,31,41,40,45,46,43,40,50,50,47,60,48,51,54,67,50,71,46,82,50,67,58,50,60,17,64,0,68]);
      p('#aa7980',[83,53,96,44,102,46,95,52,106,49,123,45,114,52,129,48,131,45,142,52,126,56,115,55,106,58,94,58,84,62,68,63]);
      p('#e5b18a',[131,45,139,51,150,51,162,56,147,54,145,55,136,52,125,50]);
      ridge('#827f87',[0,69,18,63,36,60,53,63,67,60,84,62,101,58,115,60,128,59,145,63,163,61,184,66,203,62,217,58,232,57,248,50,258,52,268,49,277,51,293,46,310,47,320,43]);
      ridge('#6c9191',[0,69,16,70,35,66,51,69,71,67,92,70,109,66,131,69,150,67,168,70,186,68,202,67,222,61,245,62,266,59,289,61,313,55,320,54]);
      ridge('#cfbd90',[0,78,33,75,52,77,83,74,107,76,138,72,167,73,191,70,212,71,236,67,260,69,287,68,320,63]);
      p('#93ada1',[0,87,46,79,72,80,89,77,110,78,128,76,156,76,175,73,188,74,169,77,133,79,108,82,66,83,36,88,0,91]);
      p('#a5c9bc',[180,70,192,70,186,72,169,74,192,75,190,77,163,80,148,82,171,84,178,86,174,89,147,93,119,98,143,102,179,104,197,112,121,112,99,105,90,100,103,95,141,89,155,86,137,84,135,81,153,78,177,76,164,75,160,74]);
      p('#f6deb3',[180,71,187,71,167,74,162,74]);
      p('#f6deb3',[138,80,160,78,149,80,140,82,157,83,136,82]);
      p('#f6deb3',[108,95,145,90,155,88,152,90,119,95,108,98,118,100,103,98]);
      // A tiny capilla serrana beside the river, with adobe walls and a bell gable.
      const chapel = Math.round(width*.48);
      rect(g,chapel-6,75,18,1,'#93a18c');
      rect(g,chapel,70,10,5,'#edd5a5');
      shape(g,'#ae705a',[chapel-2,70,chapel+2,67,chapel+7,67,chapel+11,70]);
      rect(g,chapel+1,65,3,7,'#f4ddb0'); rect(g,chapel+2,66,1,2,'#907d72');
      rect(g,chapel+2,64,1,1,'#af7866'); rect(g,chapel+6,72,2,3,'#9b8a78');
      rect(g,chapel-4,69,2,6,'#889a84'); rect(g,chapel+12,71,2,4,'#899982');
      ridge('#648979',[0,70,13,71,25,75,40,76,57,81,72,82,92,87,109,88,125,92,145,94,134,97,320,107]);
      p('#8da88a',[0,73,19,75,37,79,60,83,67,85,59,85,37,80,25,79,13,76,0,75]);
      p('#527767',[0,76,12,77,20,81,38,84,53,85,61,89,78,90,84,92,111,96,94,96,60,93,35,87,18,86,0,83]);
      // Toki's lookout: a broken ledge of Córdoba granite and a grassy crown.
      ridge('#aa705d',[0,109,12,106,28,105,47,108,68,107,89,110,132,110,155,106,171,107,184,101,196,100,189,96,192,92,198,92,195,89,203,86,213,85,221,81,238,80,249,82,258,79,280,78,289,74,306,74,320,71]);
      p('#755a58',[169,112,180,106,199,102,207,96,194,96,193,93,213,90,226,87,242,86,234,91,224,92,221,98,212,99,211,103,220,103,231,96,245,96,249,93,265,90,280,91,267,98,259,99,248,107,234,112]);
      p('#e0a26e',[193,93,207,90,221,88,213,91,214,92,201,94]);
      p('#dca173',[181,108,196,102,207,101,199,104,192,105,190,107]);
      p('#d0a069',[197,89,204,86,215,85,222,82,239,81,248,83,262,80,279,79,291,75,307,75,320,72,320,84,301,88,285,88,288,85,266,87,255,90,235,92,242,86,230,85,219,88,208,88]);
      p('#54755d',[198,89,203,85,213,84,221,81,237,79,248,81,258,78,280,77,289,73,306,72,320,70,320,77,302,78,295,81,278,81,260,83,249,85,241,84,235,82,224,84,217,86,209,86]);
      p('#a1a578',[201,87,214,84,223,81,240,80,247,82,233,82,218,85,209,85]);
      ridge('#2e5a56',[0,83,7,86,21,88,30,93,44,94,54,98,72,99,86,103,105,104,125,110,148,112,193,111,211,110,231,108,251,109,270,105,287,106,299,102,314,99,320,97]);
      // Small clusters only, leaving the central valley and silhouette quiet.
      const grass = (x,y,h,dir,col) => shape(g,col,[x-2,y,x+dir*h*.6,y-h,x+1,y-2,x+dir*6,y-h*.5,x+3,y]);
      const R = mulberry32(712);
      for (let i=0;i<35;i++) {
        const right = i > 17, u = R(), x = Math.round(width * (right ? 1 - u*.17 : u*.18));
        const y = Math.round(right ? 102 + u*10 : 86 + u*20);
        grass(x,y,Math.round(4 + R()*9),right ? -1 : 1, i%4 ? '#315951' : '#71876b');
      }
      for (const [x,y,h,d,c] of [[3,96,18,1,'#d86f55'],[8,94,11,1,'#f0ae65'],[20,101,17,-1,'#f2966e'],[28,101,8,1,'#fff0c1'],[35,106,11,-1,'#ce705c'],[310,107,18,-1,'#f0a067'],[318,103,22,-1,'#e2775f'],[298,110,11,1,'#edc576']]) flower(g,Math.round(x/320*width),y,h,c,d);
    });
    return { sky, ridges };
  }
  let vista, vistaW;
  function cloud(g,x,y,w) {
    const s = w / 37;
    shape(g,'#f4e3bf',[0,4,7,4,10,2,14,2,16,0,21,0,24,2,29,2,32,4,37,4,37,5,0,5].map((v,i)=>i%2 ? y+v : x+v*s));
  }
  function bird(g,x,y,up) {
    rect(g,x,y,2,1,'#526c68'); rect(g,x+2,y+1,2,1,'#526c68');
    rect(g,x+4,y+(up?0:1),2,1,'#526c68'); rect(g,x+6,y+(up?-1:0),2,1,'#526c68');
  }
  function paintVista(x,y,w,t) {
    if (vistaW !== w) { vista = landscape(w); vistaW = w; }
    ctx.save(); ctx.translate(x,y);
    ctx.beginPath(); ctx.rect(0,0,w,112); ctx.clip();
    ctx.drawImage(vista.sky,0,0);
    const drift = (t*1.1)%(w+52);
    cloud(ctx,(w*.41+drift)%(w+52)-45,12,43);
    cloud(ctx,(w*.99+drift*.6)%(w+52)-32,19,40);
    cloud(ctx,Math.round(w*.62+Math.sin(t*.06)*9),35,44);
    ctx.drawImage(vista.ridges,0,0);
    const bx = Math.round(w*(.59 + .026*Math.sin(t*.2)));
    bird(ctx,bx,Math.round(28+2*Math.sin(t*.65)),Math.sin(t*6)>0);
    bird(ctx,bx+10,Math.round(24+2*Math.sin(t*.65+.6)),Math.sin(t*6+.8)>0);
    const dw = w<285 ? 75 : 85, dh = Math.round(dw*77/85);
    const dx = Math.round(w*.79 - dw/2), dy = 82 - Math.round(dh*73/77);
    oval(ctx,dx+Math.round(dw*.5),82,Math.round(dw*.31),2,'#345752');
    ctx.drawImage(dogs[(t%4.5>4.33 ? 2 : 0) + (Math.sin(t*5)>0 ? 1 : 0)],dx,dy,dw,dh);
    ctx.restore();
  }
  function rosette(x,y) {
    // Club insignia: a small sun rising over two mountain peaks.
    rect(ctx,x,y+1,14,12,ink); rect(ctx,x+1,y,12,14,ink);
    oval(ctx,x+9,y+4,2,2,gold);
    shape(ctx,paper,[x+1,y+11,x+5,y+5,x+8,y+9,x+10,y+7,x+13,y+11]);
    rect(ctx,x+3,y+12,8,1,'#76a69a');
  }
  function masthead() {
    rect(ctx,0,0,W,H,paper);
    rosette(6,2); drawText('CLUB DE PASEO',26,5,ink);
    const lineX = 113, end = W-75;
    rect(ctx,lineX,8,end-lineX,1,rule);
    drawText('CBA / ARG',W-7,5,muted,{align:'right'});
  }
  function cover() {
    masthead();
    paintVista(4,18,W-8,Game.t);
    const w = Math.round(Math.min(169, Math.max(126, W*.44)));
    const h = Math.round(w*49/136);
    const x = Math.max(10, Math.round(W*.043)), y = 22;
    ctx.drawImage(wordmark,x,y,w,h);
    const sy = y+h+1;
    const tw = textWidth('ATLAS DE CÓRDOBA');
    rect(ctx,x+2,sy,tw+12,14,ink); rect(ctx,x+2,sy,2,14,gold);
    drawText('ATLAS DE CÓRDOBA',x+9,sy+4,paper);
  }

  function soundIcon(b) {
    const x = b.x + Math.floor(b.w/2)-6, y = b.y+Math.floor(b.h/2)-5;
    rect(ctx,x,y+3,3,4,ink); shape(ctx,ink,[x+2,y+3,x+7,y,x+7,y+10,x+2,y+7]);
    if (Sound.muted) {
      for (let i=0;i<4;i++) { rect(ctx,x+9+i,y+3+i,1,1,warm); rect(ctx,x+9+i,y+6-i,1,1,warm); }
    } else {
      rect(ctx,x+9,y+3,1,4,ink); rect(ctx,x+11,y+2,1,1,ink); rect(ctx,x+12,y+3,1,4,ink); rect(ctx,x+11,y+7,1,1,ink);
    }
  }
  function cta(b,label,hint='') {
    rect(ctx,b.x,b.y+2,b.w,b.h-1,'#ab593d');
    rect(ctx,b.x,b.y,b.w,b.h-2,ink);
    drawText(label,b.x+9,b.y+6,paper);
    if (!IS_TOUCH && hint && b.w >= textWidth(label)+textWidth(hint)+44) {
      const tx = b.x+b.w-25-textWidth(hint);
      rect(ctx,tx-3,b.y+3,textWidth(hint)+6,13,'#386064');
      drawText(hint,tx,b.y+6,'#f1e0bb');
    }
    const ax = b.x+b.w-15+(Math.sin(Game.t*3)>.5 ? 1 : 0), ay=b.y+9;
    rect(ctx,ax-3,ay,9,2,gold);
    shape(ctx,gold,[ax+2,ay-3,ax+8,ay+1,ax+2,ay+5]);
  }
  function secondary(b,label) {
    drawText(label,b.x+Math.floor(b.w/2),b.y+6,ink,{align:'center'});
    const tw = textWidth(label);
    rect(ctx,b.x+Math.floor((b.w-tw)/2),b.y+15,tw,1,rule);
  }
  function menu(b,save) {
    cta(b.start,save ? 'CONTINUAR' : 'JUGAR','ENTER');
    secondary(b.intro,'VER INTRO');
    if (save) secondary(b.fresh,b.fresh.w>80 ? 'NUEVA PARTIDA' : 'NUEVA');
    rect(ctx,b.sound.x-1,b.sound.y+3,1,b.sound.h-7,rule); soundIcon(b.sound);
    rect(ctx,0,160,W,20,ink);
    drawText(IS_TOUCH ? 'DER: SALTAR / IZQ: LADRAR' : 'ESP: SALTAR / X: LADRAR',8,167,paper);
    const savedStage = save && (save.name==='CASA' ? 'CASA' : 'ETAPA '+String(save.stage).padStart(2,'0'));
    const right = save ? (save.loop>1?'V'+save.loop+' / ':'')+savedStage : (W<285 ? 'RÉC ' : 'RÉCORD ') + String(Game.high).padStart(6,'0');
    drawText(right,W-8,167,gold,{align:'right'});
  }
  function card(x,y,w,h) {
    rect(ctx,x+3,y+4,w,h,'#233c3c');
    rect(ctx,x,y,w,h,paper); rect(ctx,x+3,y+3,w-6,1,rule);
    rect(ctx,x+3,y+h-4,w-6,1,rule);
  }
  function freshDialog(b,save) {
    drawDim(.72,ink);
    const w = Math.min(W-24,262), x = Math.round((W-w)/2);
    card(x,43,w,93); drawText('NUEVA PARTIDA',x+12,53,warm);
    drawText('¿VOLVER AL PRINCIPIO?',x+12,68,ink);
    const info = 'SE REEMPLAZARÁ TU ETAPA '+String(save.stage).padStart(2,'0')+'.';
    drawText(info,x+12,82,muted);
    cta(b.cancel,'VOLVER'); secondary(b.confirm,IS_TOUCH?'SÍ, REINICIAR':'N: REINICIAR');
  }
  const stamps = new Map();
  function makeStamp(theme) {
    // Miniatures have their own simple silhouettes rather than a shrunken gameplay HUD.
    return plate(55,61,g => {
      rect(g,0,0,55,61,'#d7c6a3'); rect(g,1,1,53,59,'#fffae7');
      for (let x=2;x<54;x+=5) { g.clearRect(x,0,2,2); g.clearRect(x,59,2,2); }
      for (let y=3;y<60;y+=5) { g.clearRect(0,y,2,2); g.clearRect(53,y,2,2); }
      const night = theme === 'parque' || theme === 'observatorio';
      const salt = theme === 'salinas', river = theme === 'atardecer';
      g.save(); g.beginPath(); g.rect(5,5,45,43); g.clip();
      rect(g,5,5,45,43,night ? '#435769' : river ? '#eca17c' : '#9ecbc1');
      oval(g,39,15,7,7,night ? '#ffe5ae' : '#ffe3a2');
      if (night) {
        oval(g,36,13,6,6,'#435769');
        for (const [x,y] of [[10,11],[18,8],[24,14],[46,12],[32,18]]) rect(g,x,y,1,1,'#eedfc4');
      }
      shape(g,night?'#788999':'#c6927b',[4,34,14,24,20,26,28,21,34,24,42,19,51,25,51,49,4,49]);
      shape(g,night?'#587276':'#628c81',[4,36,13,30,18,31,26,28,31,30,43,26,51,29,51,49,4,49]);
      const p = (col,a) => shape(g,col,a);
      if (salt) {
        rect(g,5,33,45,15,'#f3dbb3'); p('#fff4d8',[8,35,18,27,21,27,30,35]);
        p('#bea5a1',[18,27,21,27,30,35,25,35]); rect(g,16,39,24,1,'#b4bab1'); rect(g,33,43,16,1,'#b4bab1');
      } else if (theme === 'observatorio') {
        oval(g,24,29,11,11,'#ebd4ab'); rect(g,13,29,22,10,'#bfa588');
        p('#7b8584',[18,28,24,18,27,19,24,29]); rect(g,11,29,26,2,ink);
        rect(g,24,33,4,8,ink); p(ink,[5,43,18,39,33,39,49,36,50,48,5,48]);
      } else if (theme === 'parque') {
        p(ink,[5,33,12,22,10,23,14,14,18,24,16,23,22,34,16,33,16,41,12,41,12,33]);
        rect(g,32,28,2,16,ink); rect(g,30,24,6,4,gold);
        p(ink,[28,24,32,20,33,19,37,24]); rect(g,19,37,7,2,ink); rect(g,20,39,1,3,ink); rect(g,24,39,1,3,ink);
      } else if (theme === 'circo') {
        rect(g,27,12,1,14,ink); p(warm,[28,12,37,14,28,17]);
        p('#fff0c1',[8,35,19,28,27,20,34,28,46,35,43,36,43,44,10,44,10,36]);
        p(warm,[8,35,22,28,27,20,23,31,20,35]); p(warm,[27,20,31,29,38,35,31,35]);
        p(ink,[18,44,25,34,28,34,34,44]); rect(g,10,35,3,9,warm); rect(g,38,35,3,9,warm);
      } else if (theme === 'docta') {
        for (const [x,y,w,c] of [[8,32,14,'#e3b787'],[27,28,18,'#e9c79d']]) {
          rect(g,x,y,w,12,c); p(warm,[x-2,y,x+w/2,y-7,x+w+2,y]);
          rect(g,x+3,y+3,3,4,ink); rect(g,x+w-5,y+4,3,8,ink);
        }
        rect(g,5,42,45,6,'#648270');
      } else {
        if (!river) p('#eed2a0',[4,35,15,24,20,26,16,26,9,32]);
        p(river?'#f4c18b':'#c8d6b7',[35,29,39,29,30,33,36,35,33,38,22,41,34,45,34,48,20,48,15,43,19,40,29,37,32,35,26,33]);
        p(ink,[4,36,9,37,17,41,21,42,25,48,4,48]); p(ink,[37,45,44,40,51,39,51,48,32,48]);
      }
      g.restore();
      drawText('CBA',6,50,ink,{ctx:g}); rect(g,30,52,7,1,rule); rect(g,38,52,4,1,warm); rect(g,43,52,6,1,ink);
    });
  }
  function stamp(theme,x,y,w,h) {
    if (!stamps.has(theme)) stamps.set(theme,makeStamp(theme));
    ctx.drawImage(stamps.get(theme),x,y,w,h);
  }
  function postmark(cx,cy) {
    ctx.save(); ctx.globalAlpha=.88;
    for (let k=0;k<3;k++) {
      for (let x=0;x<18;x++) rect(ctx,cx-24+x,cy-5+k*3+Math.round(Math.sin(x*.31)),1,1,warm);
    }
    for (let y=-9;y<=9;y++) for (let x=-9;x<=9;x++) {
      const r=x*x+y*y;
      if (r<=91 && r>68) rect(ctx,cx+x,cy+y,1,1,warm);
    }
    // The club's inked paw, canceling a stamp only after the stage is finished.
    oval(ctx,cx,cy+2,3,2,warm);
    for (const [x,y] of [[-4,-1],[-1,-4],[2,-4],[4,-1]]) rect(ctx,cx+x,cy+y,2,2,warm);
    ctx.restore();
  }
  function journey(done) {
    if (done && Game.stateT<.64) return;
    const progress = clamp((Game.stateT - (done ? .64 : 0))*5,0,1);
    const w = Math.min(290,W-18), x = Math.round((W-w)/2);
    const tips = done ? [] : wrapText(L.def.tip,Math.floor((w-23)/6));
    const h = done ? 150 : Math.max(136,108+tips.length*10);
    const y = Math.round((H-h)/2+8*(1-progress)*(1-progress));
    const num = String(Game.levelIndex % TRAIL.length + 1).padStart(2,'0');
    const pad = 12, right = x+w-pad;
    drawDim(.53*progress,ink);
    card(x,y,w,h);
    drawText('CLUB DE PASEO',x+pad,y+10,ink);
    const catalog = (L.loop>0 ? 'VUELTA '+(L.loop+1)+' / ' : '') + 'POSTAL '+num;
    rect(ctx,x+96,y+13,Math.max(0,right-textWidth(catalog)-(x+102)),1,rule);
    drawText(catalog,right,y+10,warm,{align:'right'});
    rect(ctx,x+pad,y+22,w-2*pad,1,rule);
    stamp(L.def.theme,x+pad,y+27,50,56);
    if (done) postmark(x+59,y+72);
    const tx = x+74, avail = right-tx;
    const prefix = done ? 'POSTAL SELLADA' : 'DESTINO '+num;
    drawText(prefix,tx,y+30,warm);
    const name = L.def.name.toUpperCase();
    let size = 2, lines = wrapText(name,Math.floor((avail/2+1)/6));
    if (lines.length>2 || lines.some(l=>textWidth(l,2)>avail)) { size=1; lines=wrapText(name,Math.floor((avail+1)/6)); }
    const ny = y + (lines.length===1 ? 49 : 43);
    lines.forEach((s,i)=>drawText(s,tx,ny+i*(size===2?22:12),ink,{scale:size}));
    if (!done) {
      rect(ctx,x+pad,y+87,w-2*pad,1,rule);
      tips.forEach((s,i)=>drawText(s,x+pad,y+94+i*10,muted));
      const duration = clamp(Game.stateT/2.8,0,1);
      rect(ctx,x+pad,y+h-10,w-2*pad,2,rule);
      rect(ctx,x+pad,y+h-10,(w-2*pad)*duration,2,warm);
      return;
    }
    // Receipt is visible as a unit (no waiting for counters to be revealed).
    const mid = Math.floor(w/2);
    rect(ctx,x+pad,y+86,w-2*pad,1,rule);
    for (const [label,value,xx,yy] of [
      ['SOGAS',L.sogas,x+pad,y+92],['ANIMALES',L.animals,x+mid+4,y+92],
      ['EVENTOS',L.eventsWon+' / '+L.eventsTotal,x+pad,y+106],
      [L.damage?'BONO':'EN SECO','+'+L.bonus,x+mid+4,y+106],
    ]) {
      drawText(label,xx,yy,muted);
      drawText(String(value),xx+(mid-pad-10),yy,ink,{align:'right'});
    }
    rect(ctx,x+pad,y+119,w-2*pad,1,rule);
    drawText('PTS '+String(Game.score).padStart(6,'0'),x+pad,y+129,ink);
    drawText(Game.stateT>1.8 ? (IS_TOUCH?'TOCÁ PARA SEGUIR >':'SEGUIR >') : 'EN RUTA',right,y+129,warm,{align:'right'});
  }
  return { cover,menu,freshDialog,journey };
})();
