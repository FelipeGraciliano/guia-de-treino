import type { MindMap, MindMapView } from '../types/workout';
import { ANCHOR, PATTERN_META } from './mindMapsRaw';

function esc(s: unknown): string {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function limb(x1:number,y1:number,x2:number,y2:number,x3:number,y3:number,cls:string,w?:number){
  return '<polyline class="'+(cls||'')+'" points="'+x1+','+y1+' '+x2+','+y2+' '+x3+','+y3+'" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+(w||13)+'"/>';
}
function seg(x1:number,y1:number,x2:number,y2:number,cls:string,w?:number){
  return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" class="'+(cls||'')+'" stroke-linecap="round" stroke-width="'+(w||13)+'"/>';
}
function anim(px:number,py:number,cls:string,inner:string){
  return '<g class="mm-anim '+cls+'" style="transform-origin:'+px+'px '+py+'px">'+inner+'</g>';
}

export function renderMindMapSvg(m: MindMap, viewOpt?: MindMapView | null, modeOpt: 'good' | 'bad' = 'good'): string {
  var p = m.pattern;
  var meta = PATTERN_META[p] || { views:['side'], amp:'', bad:'' };
  var view = viewOpt || meta.views[0] || 'side';
  var isBad = (modeOpt === 'bad');
  var s = '';
  var skin='mm-body', prim='class="mm-primary"', sec='class="mm-secondary"', equip='class="mm-equip"';
  var showFloor = (view !== 'top');
  function head(x:number,y:number){ return '<circle cx="'+x+'" cy="'+y+'" r="16" class="'+skin+'"/>'; }
  function torso(x1:number,y1:number,x2:number,y2:number){ return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" class="'+skin+'" stroke-width="20" stroke-linecap="round"/>'; }
  function db(x:number,y:number){ return '<g '+equip+'><rect x="'+(x-14)+'" y="'+(y-5)+'" width="28" height="10" rx="4"/><rect x="'+(x-18)+'" y="'+(y-11)+'" width="8" height="22" rx="3"/><rect x="'+(x+10)+'" y="'+(y-11)+'" width="8" height="22" rx="3"/></g>'; }
  function plate(x:number,y:number,r?:number){ return '<circle cx="'+x+'" cy="'+y+'" r="'+(r||16)+'" '+equip+'/><circle cx="'+x+'" cy="'+y+'" r="5" fill="var(--card)"/>'; }
  function cable(x1:number,y1:number,x2:number,y2:number){ return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" class="mm-cable"/>'; }
  function pulley(x:number,y:number){ return '<line x1="'+x+'" y1="16" x2="'+x+'" y2="'+y+'" class="mm-cable"/><circle cx="'+x+'" cy="'+y+'" r="10" '+equip+'/>'; }
  function bench(x:number,y:number,ang:number){ return '<g transform="rotate('+ang+' '+x+' '+y+')"><rect x="'+(x-76)+'" y="'+y+'" width="152" height="13" rx="6" '+equip+'/></g><line x1="'+(x-38)+'" y1="'+(y+16)+'" x2="'+(x-50)+'" y2="216" class="mm-frame"/><line x1="'+(x+42)+'" y1="'+(y+16)+'" x2="'+(x+54)+'" y2="216" class="mm-frame"/>'; }
  function arrow(x1:number,y1:number,x2:number,y2:number){ return '<defs><marker id="mmah-'+m.id+'-'+view+'" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" class="mm-arrowhead"/></marker></defs><line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" class="mm-arrow" marker-end="url(#mmah-'+m.id+'-'+view+')"/>'; }
  function guideLine(x1:number,y1:number,x2:number,y2:number,txt?:string,tx?:number,ty?:number,anc?:string){
    var cls = isBad ? 'mm-bad-arc' : 'mm-amp-limit';
    var tcls = isBad ? 'mm-bad-txt' : 'mm-amp-txt';
    return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" class="'+cls+'"/>'
      + (txt ? '<text x="'+(tx||x2)+'" y="'+(ty||y1-4)+'" text-anchor="'+(anc||'middle')+'" class="'+tcls+'">'+esc(txt)+'</text>' : '');
  }
  function guideArc(d:string,txt?:string,tx?:number,ty?:number,anc?:string){
    var cls = isBad ? 'mm-bad-arc' : 'mm-amp-arc';
    var tcls = isBad ? 'mm-bad-txt' : 'mm-amp-txt';
    return '<path d="'+d+'" class="'+cls+'"/>'
      + (txt ? '<text x="'+tx+'" y="'+ty+'" text-anchor="'+(anc||'middle')+'" class="'+tcls+'">'+esc(txt)+'</text>' : '');
  }
  var floor = showFloor ? '<line x1="14" y1="218" x2="346" y2="218" class="mm-floor"/>' : '';
  var ax1 = 180, ay1 = 120, ax2 = 214, ay2 = 140;

  /* ==================== VISTAS SUPERIORES (DE CIMA) ==================== */
  if(view === 'top'){
    if(p === 'fly-incline' || p === 'pec-deck' || p === 'press-incline' || p === 'press-flat'){
      var isFly = (p === 'fly-incline' || p === 'pec-deck');
      s += '<rect x="154" y="46" width="52" height="156" rx="12" '+equip+' opacity=".45"/>'
        + head(180,68) + torso(180,86,180,174)
        + '<line x1="144" y1="100" x2="216" y2="100" class="'+skin+'" stroke-width="18" stroke-linecap="round"/>';
      if(isFly){
        if(!isBad){
          s += guideArc('M72,116 A78,78 0 0,1 164,46')
            + guideArc('M288,116 A78,78 0 0,0 196,46','FECHAR SEM BATER',180,42,'middle')
            + guideLine(58,108,302,108,'LIMITE: LINHA DOS OMBROS',180,192,'middle')
            + anim(144,100,'mm-anim-topfly-l', limb(144,100,104,114,72,96,skin,12)+db(68,94))
            + anim(216,100,'mm-anim-topfly-r', limb(216,100,256,114,288,96,skin,12)+db(292,94));
        } else {
          s += guideLine(58,108,302,108,'❌ NÃO PASSAR ATRÁS DA LINHA',180,192,'middle')
            + anim(144,100,'mm-anim-bad-topfly-l', limb(144,100,114,132,96,104,skin,12)+db(94,102))
            + anim(216,100,'mm-anim-bad-topfly-r', limb(216,100,246,132,264,104,skin,12)+db(266,102));
        }
        s += '<ellipse cx="164" cy="108" rx="16" ry="12" '+prim+'/><ellipse cx="196" cy="108" rx="16" ry="12" '+prim+'/>'
          + '<circle cx="144" cy="100" r="9" '+sec+'/><circle cx="216" cy="100" r="9" '+sec+'/>';
      } else {
        // Supino vista de cima: cotovelos 45-60° (correto) vs 90° em cruz (erro!)
        if(!isBad){
          s += guideLine(112,138,144,100,'45° SEGURO',92,154,'middle')
            + anim(144,100,'mm-anim-toppress-l', limb(144,100,112,134,124,102,skin,12))
            + anim(216,100,'mm-anim-toppress-r', limb(216,100,248,134,236,102,skin,12))
            + '<line x1="112" y1="102" x2="248" y2="102" class="mm-bar"/>';
        } else {
          s += guideLine(88,100,272,100,'❌ COTOVELOS A 90° MACHUCAM OMBRO',180,192,'middle')
            + anim(144,100,'mm-anim-toppress-l', limb(144,100,96,98,96,74,skin,12))
            + anim(216,100,'mm-anim-toppress-r', limb(216,100,264,98,264,74,skin,12))
            + '<line x1="88" y1="74" x2="272" y2="74" class="mm-bar"/>';
        }
        s += '<ellipse cx="164" cy="108" rx="16" ry="12" '+prim+'/><ellipse cx="196" cy="108" rx="16" ry="12" '+prim+'/>'
          + '<circle cx="144" cy="100" r="9" '+sec+'/><circle cx="216" cy="100" r="9" '+sec+'/>';
      }
      ax1=164; ay1=108; ax2=216; ay2=100;

    } else if(p === 'rear-delt'){
      s += '<rect x="154" y="54" width="52" height="148" rx="12" '+equip+' opacity=".45"/>'
        + head(180,72) + torso(180,92,180,176)
        + '<line x1="144" y1="104" x2="216" y2="104" class="'+skin+'" stroke-width="18" stroke-linecap="round"/>';
      if(!isBad){
        s += guideArc('M118,52 A76,76 0 0,0 74,114')
          + guideArc('M242,52 A76,76 0 0,1 286,114','PARAR NA LINHA DAS COSTAS',180,196,'middle')
          + anim(144,104,'mm-anim-toprev-l', limb(144,104,104,100,72,96,skin,12)+db(68,94))
          + anim(216,104,'mm-anim-toprev-r', limb(216,104,256,100,288,96,skin,12)+db(292,94));
      } else {
        s += guideLine(64,132,296,132,'❌ NÃO JOGAR PARA TRÁS (TRAPÉZIO ROUBA)',180,196,'middle')
          + anim(144,104,'mm-anim-bad-topfly-l', limb(144,104,106,134,82,148,skin,12)+db(78,150))
          + anim(216,104,'mm-anim-bad-topfly-r', limb(216,104,254,134,278,148,skin,12)+db(282,150));
      }
      s += '<circle cx="144" cy="108" r="12" '+prim+'/><circle cx="216" cy="108" r="12" '+prim+'/>'
        + '<path d="M160 100 L200 100 L180 128 Z" '+sec+'/>';
      ax1=144; ay1=108; ax2=180; ay2=110;
    }

  /* ==================== VISTAS FRONTAIS (DE FRENTE) ==================== */
  } else if(view === 'front'){
    if(p === 'fly-low' || p === 'fly-high'){
      var low = (p === 'fly-low');
      var pyF = low ? 202 : 42;
      s += pulley(48,pyF) + pulley(312,pyF)
        + head(180,68) + torso(180,86,180,152) + limb(180,152,160,188,156,216,skin,14) + limb(180,152,200,188,204,216,skin,14)
        + '<line x1="154" y1="98" x2="206" y2="98" class="'+skin+'" stroke-width="18" stroke-linecap="round"/>';
      if(!isBad){
        if(low){
          s += guideArc('M96,136 A80,80 0 0,1 168,78')
            + guideArc('M264,136 A80,80 0 0,0 192,78','SUBIR EM ARCO ATÉ QUEIXO/PEITO',180,198,'middle')
            + anim(48,pyF,'mm-anim-cable-ccw', cable(48,pyF,110,126))
            + anim(312,pyF,'mm-anim-cable-cw', cable(312,pyF,250,126))
            + anim(154,98,'mm-anim-crosslow-l', limb(154,98,124,118,100,126,skin,11)+'<circle cx="100" cy="126" r="6" '+equip+'/>')
            + anim(206,98,'mm-anim-crosslow-r', limb(206,98,236,118,260,126,skin,11)+'<circle cx="260" cy="126" r="6" '+equip+'/>');
        } else {
          s += guideArc('M98,84 A82,82 0 0,0 172,150')
            + guideArc('M262,84 A82,82 0 0,1 188,150','CRUZAR À FRENTE DO QUADRIL',180,198,'middle')
            + anim(48,pyF,'mm-anim-cable-cw', cable(48,pyF,110,112))
            + anim(312,pyF,'mm-anim-cable-ccw', cable(312,pyF,250,112))
            + anim(154,98,'mm-anim-crosshigh-l', limb(154,98,124,104,102,114,skin,11)+'<circle cx="102" cy="114" r="6" '+equip+'/>')
            + anim(206,98,'mm-anim-crosshigh-r', limb(206,98,236,104,258,114,skin,11)+'<circle cx="258" cy="114" r="6" '+equip+'/>');
        }
      } else {
        s += guideLine(110,148,250,148,'❌ NÃO DOBRAR OS COTOVELOS COMO SUPINO',180,198,'middle')
          + cable(48,pyF,124,112) + cable(312,pyF,236,112)
          + anim(154,98,'mm-anim-press', limb(154,98,124,120,124,98,skin,11)+limb(206,98,236,120,236,98,skin,11));
      }
      s += '<ellipse cx="166" cy="'+(low?106:118)+'" rx="13" ry="11" '+prim+'/><ellipse cx="194" cy="'+(low?106:118)+'" rx="13" ry="11" '+prim+'/>'
        + '<circle cx="154" cy="96" r="9" '+sec+'/><circle cx="206" cy="96" r="9" '+sec+'/>';
      ax1=166; ay1=low?106:118; ax2=206; ay2=96;

    } else if(p === 'lateral' || p === 'cable-lateral'){
      var isCab = (p === 'cable-lateral');
      s += head(180,68) + torso(180,86,180,152) + limb(180,152,162,188,158,216,skin,14) + limb(180,152,198,188,202,216,skin,14)
        + '<line x1="154" y1="98" x2="206" y2="98" class="'+skin+'" stroke-width="18" stroke-linecap="round"/>';
      if(isCab) s += pulley(72,202);
      if(!isBad){
        s += guideLine(74,98,286,98,'LIMITE 90° (ALTURA DO OMBRO)',180,198,'middle')
          + (isCab
            ? anim(72,202,'mm-anim-cable-ccw', cable(72,202,262,98))
              + limb(154,98,144,132,140,162,skin,11)
              + anim(206,98,'mm-anim-frontlat-r', limb(206,98,242,98,266,98,skin,11)+'<circle cx="268" cy="98" r="6" '+equip+'/>')
            : anim(154,98,'mm-anim-frontlat-l', limb(154,98,118,98,92,98,skin,11)+db(86,98))
              + anim(206,98,'mm-anim-frontlat-r', limb(206,98,242,98,268,98,skin,11)+db(274,98)));
      } else {
        s += guideLine(74,98,286,98,'❌ PASSOU DE 90° (TRAPÉZIO ROUBA)',180,198,'middle')
          + anim(154,98,'mm-anim-bad-lat-l', limb(154,98,120,98,96,98,skin,11)+db(90,98))
          + anim(206,98,'mm-anim-bad-lat-r', limb(206,98,240,98,264,98,skin,11)+db(270,98));
      }
      s += '<circle cx="154" cy="96" r="11" '+prim+'/><circle cx="206" cy="96" r="11" '+prim+'/>'
        + '<path d="M162 88 Q180 70 198 88 Z" '+(isBad?prim:sec)+'/>';
      ax1=206; ay1=96; ax2=180; ay2=82;

    } else if(p === 'upright-row'){
      s += pulley(180,204) + head(180,66) + torso(180,84,180,152) + limb(180,152,162,188,158,216,skin,14) + limb(180,152,198,188,202,216,skin,14)
        + '<line x1="154" y1="96" x2="206" y2="96" class="'+skin+'" stroke-width="18" stroke-linecap="round"/>';
      if(!isBad){
        s += guideLine(110,114,250,114,'PARAR NO PEITO ALTO',180,196,'middle')
          + anim(180,120,'mm-anim-upright',
              cable(180,204,180,120)
              + limb(154,96,120,92,148,120,skin,11)
              + limb(206,96,240,92,212,120,skin,11)
              + '<line x1="142" y1="120" x2="218" y2="120" class="mm-bar"/>');
      } else {
        s += guideLine(110,78,250,78,'❌ PEGADA FECHADA ATÉ O QUEIXO',180,196,'middle')
          + anim(180,110,'mm-anim-upright',
              cable(180,204,180,86)
              + limb(154,96,128,74,166,86,skin,11)
              + limb(206,96,232,74,194,86,skin,11)
              + '<line x1="160" y1="86" x2="200" y2="86" class="mm-bar"/>');
      }
      s += '<circle cx="154" cy="96" r="11" '+prim+'/><circle cx="206" cy="96" r="11" '+prim+'/>'
        + '<path d="M162 86 Q180 68 198 86 Z" '+sec+'/>';
      ax1=206; ay1=96; ax2=180; ay2=80;

    } else if(p === 'shrug'){
      s += head(180,62) + torso(180,80,180,152) + limb(180,152,162,188,158,216,skin,14) + limb(180,152,198,188,202,216,skin,14);
      s += guideLine(128,84,232,84, isBad?'❌ NÃO GIRAR OMBROS':'ELEVAR VERTICAL + PAUSA 1–2s',180,196,'middle')
        + anim(180,100, isBad?'mm-anim-bad-shrug':'mm-anim-shrug',
            '<line x1="154" y1="96" x2="206" y2="96" class="'+skin+'" stroke-width="18" stroke-linecap="round"/>'
            + seg(150,98,144,164,skin,12)+db(144,170)
            + seg(210,98,216,164,skin,12)+db(216,170)
            + '<path d="M152 94 Q180 66 208 94 L196 104 Q180 92 164 104 Z" '+prim+'/>');
      ax1=180; ay1=84; ax2=202; ay2=98;

    } else if(p === 'dip'){
      s += '<line x1="130" y1="128" x2="152" y2="128" class="mm-bar"/><line x1="208" y1="128" x2="230" y2="128" class="mm-bar"/>'
        + '<line x1="136" y1="128" x2="136" y2="216" class="mm-frame"/><line x1="224" y1="128" x2="224" y2="216" class="mm-frame"/>'
        + guideLine(112,118,248,118, isBad?'❌ OMBROS NAS ORELHAS':'OMBRO NA LINHA DO COTOVELO (90°)',180,198,'middle')
        + anim(180,120, isBad?'mm-anim-bad-halfbar':'mm-anim-dip',
            head(180,66) + torso(180,84,180,148) + limb(180,148,166,184,170,204,skin,14) + limb(180,148,194,184,190,204,skin,14)
            + limb(154,94,132,108,140,128,skin,11) + limb(206,94,228,108,220,128,skin,11)
            + '<ellipse cx="168" cy="112" rx="13" ry="10" '+prim+'/><ellipse cx="192" cy="112" rx="13" ry="10" '+prim+'/>');
      ax1=168; ay1=112; ax2=206; ay2=96;

    } else if(p === 'hercules-curl'){
      s += pulley(46,84) + pulley(314,84)
        + head(180,66) + torso(180,84,180,152) + limb(180,152,162,188,158,216,skin,14) + limb(180,152,198,188,202,216,skin,14)
        + seg(154,96,112,96,skin,12) + seg(206,96,248,96,skin,12)
        + anim(46,84,'mm-anim-cable-cw', cable(46,84,104,78))
        + anim(314,84,'mm-anim-cable-ccw', cable(314,84,256,78))
        + anim(112,96, isBad?'mm-anim-bad-halfpull':'mm-anim-herc-l', seg(112,96,104,58,skin,11)+'<circle cx="104" cy="58" r="6" '+equip+'/>')
        + anim(248,96, isBad?'mm-anim-bad-halfpull':'mm-anim-herc-r', seg(248,96,256,58,skin,11)+'<circle cx="256" cy="58" r="6" '+equip+'/>')
        + '<ellipse cx="132" cy="96" rx="13" ry="8" '+prim+'/><ellipse cx="228" cy="96" rx="13" ry="8" '+prim+'/>'
        + guideLine(88,118,272,118, isBad?'❌ NÃO BAIXAR OS COTOVELOS':'COTOVELOS ALTOS PARALELOS AO CHÃO',180,198,'middle');
      ax1=228; ay1=96; ax2=248; ay2=96;

    } else if(p === 'abductor'){
      s += '<rect x="128" y="156" width="104" height="14" rx="6" '+equip+'/><line x1="180" y1="170" x2="180" y2="216" class="mm-frame"/>'
        + head(180,68) + torso(180,86,180,150)
        + guideLine(98,176,262,176, isBad?'❌ NÃO BALANÇAR TRONCO':'ABRIR ATÉ O LIMITE + PAUSA 1s',180,200,'middle')
        + anim(164,150,'mm-anim-abd-l', limb(164,150,130,164,126,210,skin,15)+'<rect x="114" y="156" width="14" height="26" rx="5" '+equip+'/><ellipse cx="144" cy="148" rx="13" ry="9" '+prim+'/>')
        + anim(196,150,'mm-anim-abd-r', limb(196,150,230,164,234,210,skin,15)+'<rect x="232" y="156" width="14" height="26" rx="5" '+equip+'/><ellipse cx="216" cy="148" rx="13" ry="9" '+prim+'/>');
      ax1=144; ay1=148; ax2=180; ay2=144;

    } else if(p === 'pushdown-bar'){
      s += pulley(180,26) + head(180,68) + torso(180,86,180,152) + limb(180,152,162,188,158,216,skin,14) + limb(180,152,198,188,202,216,skin,14)
        + seg(156,96,150,126,skin,12) + seg(204,96,210,126,skin,12)
        + guideLine(116,152,244,152, isBad?'❌ COTOVELOS ABRINDO PARA FORA':'TRAVAR COTOVELOS E ESTENDER 100%',180,198,'middle')
        + anim(180,126, isBad?'mm-anim-bad-halfbar':'mm-anim-press', cable(180,26,180,138)+'<line x1="142" y1="138" x2="218" y2="138" class="mm-bar"/>')
        + '<ellipse cx="150" cy="112" rx="8" ry="13" '+prim+'/><ellipse cx="210" cy="112" rx="8" ry="13" '+prim+'/>';
      ax1=210; ay1=112; ax2=204; ay2=96;

    } else if(p === 'squat' || p === 'lunge'){
      if(!isBad){
        s += guideLine(120,178,240,178,'JOELHOS ALINHADOS COM OS PÉS',180,202,'middle')
          + anim(180,170,'mm-anim-squat',
              head(180,58) + torso(180,76,180,138) + '<line x1="128" y1="74" x2="232" y2="74" class="mm-bar"/>'
              + limb(166,138,146,174,148,206,skin,16) + limb(194,138,214,174,212,206,skin,16)
              + '<ellipse cx="152" cy="160" rx="11" ry="18" '+prim+'/><ellipse cx="208" cy="160" rx="11" ry="18" '+prim+'/>');
      } else {
        s += head(180,58) + torso(180,76,180,138) + '<line x1="128" y1="74" x2="232" y2="74" class="mm-bar"/>'
          + guideLine(120,178,240,178,'❌ VALGO: JOELHOS CAINDO PARA DENTRO',180,202,'middle')
          + anim(166,138,'mm-anim-bad-valgo-l', limb(166,138,172,174,148,216,skin,16))
          + anim(194,138,'mm-anim-bad-valgo-r', limb(194,138,188,174,212,216,skin,16))
          + '<ellipse cx="170" cy="174" rx="14" ry="8" '+prim+'/>';
      }
      ax1=208; ay1=160; ax2=180; ay2=138;

    } else if(p === 'curl-rev' || p === 'curl' || p === 'hammer' || p === 'conc-curl' || p === 'press-overhead' || p === 'press-overhead-machine' || p === 'arnold-press' || p === 'front-raise'){
      var isCurly = (p==='curl-rev'||p==='curl'||p==='hammer'||p==='conc-curl');
      s += head(180,64) + torso(180,82,180,152) + limb(180,152,162,188,158,216,skin,14) + limb(180,152,198,188,202,216,skin,14)
        + '<line x1="154" y1="96" x2="206" y2="96" class="'+skin+'" stroke-width="18" stroke-linecap="round"/>';
      if(isCurly){
        s += seg(154,96,148,132,skin,12) + seg(206,96,212,132,skin,12)
          + anim(180,132, isBad?'mm-anim-bad-halfbar':'mm-anim-press', '<line x1="142" y1="126" x2="218" y2="126" class="mm-bar"/>')
          + '<ellipse cx="148" cy="116" rx="8" ry="14" '+prim+'/><ellipse cx="212" cy="116" rx="8" ry="14" '+prim+'/>'
          + guideLine(112,148,248,148, isBad?'❌ COTOVELOS ABRINDO / PUNHO QUEBRADO':'COTOVELOS JUNTO AO CORPO E PUNHOS FIRMADOS',180,198,'middle');
        ax1=212; ay1=116; ax2=214; ay2=136;
      } else {
        s += anim(154,96,'mm-anim-press', limb(154,96,132,84,132,52,skin,11)+db(132,48))
          + anim(206,96,'mm-anim-press', limb(206,96,228,84,228,52,skin,11)+db(228,48))
          + '<circle cx="154" cy="96" r="11" '+prim+'/><circle cx="206" cy="96" r="11" '+prim+'/>'
          + guideLine(116,52,244,52, isBad?'❌ ARQUEANDO LOMBAR':'EMPURRAR SEM JOGAR COSTELAS À FRENTE',180,198,'middle');
        ax1=206; ay1=96; ax2=228; ay2=68;
      }
    } else {
      // fallback vista frontal genérica limpa caso venha a ser chamado
      view = 'side';
    }

  /* ==================== VISTAS DE COSTAS (DE TRÁS) ==================== */
  } else if(view === 'back'){
    if(p === 'pulldown' || p === 'pulldown-close' || p === 'pulldown-sup' || p === 'pulldown-uni'){
      var narrow = (p === 'pulldown-close' || p === 'pulldown-sup');
      var uni = (p === 'pulldown-uni');
      var gxL = narrow ? 162 : 124, gxR = narrow ? 198 : 236;
      s += '<rect x="112" y="18" width="136" height="10" rx="5" '+equip+'/>'
        + head(180,74) + torso(180,92,180,158) + '<rect x="136" y="162" width="88" height="12" rx="6" '+equip+'/>'
        + '<path d="M150 96 L210 96 L192 152 L168 152 Z" '+prim+' opacity=".85"/>'
        + '<path d="M160 88 Q180 76 200 88 L186 110 L174 110 Z" '+sec+'/>';
      if(!isBad){
        s += guideLine(104,48,256,48,'ALONGAR 100% EM CIMA',180,44,'middle')
          + guideLine(104,112,256,112,'PUXAR COTOVELOS P/ CINTURA',180,196,'middle')
          + anim(180,40,'mm-anim-backpull-bar', cable(180,22,180,58)+'<line x1="'+gxL+'" y1="58" x2="'+(uni?188:gxR)+'" y2="58" class="mm-bar"/>')
          + anim(154,96,'mm-anim-backpull-l', limb(154,96,124,84,gxL,58,skin,11))
          + (uni ? limb(206,96,214,132,208,162,skin,11) : anim(206,96,'mm-anim-backpull-r', limb(206,96,236,84,gxR,58,skin,11)));
      } else {
        s += guideLine(104,76,256,76,'❌ MEIO MOVIMENTO + OMBROS ENCOLHIDOS',180,196,'middle')
          + anim(180,40,'mm-anim-bad-halfbar', cable(180,22,180,74)+'<line x1="'+gxL+'" y1="74" x2="'+gxR+'" y2="74" class="mm-bar"/>')
          + anim(154,96,'mm-anim-bad-halfpull', limb(154,96,132,86,gxL,74,skin,11))
          + anim(206,96,'mm-anim-bad-halfpull', limb(206,96,228,86,gxR,74,skin,11));
      }
      ax1=166; ay1=124; ax2=180; ay2=92;
    } else {
      // Face pull / Rows back view: retração escapular
      s += head(180,68) + torso(180,86,180,154) + limb(180,154,162,188,158,216,skin,14) + limb(180,154,198,188,202,216,skin,14)
        + '<path d="M158 94 L202 94 L190 138 L170 138 Z" '+prim+'/>'
        + '<circle cx="152" cy="96" r="10" '+sec+'/><circle cx="208" cy="96" r="10" '+sec+'/>'
        + anim(154,96, isBad?'mm-anim-bad-halfpull':'mm-anim-backpull-l', limb(154,96,120,96,110,74,skin,11))
        + anim(206,96, isBad?'mm-anim-bad-halfpull':'mm-anim-backpull-r', limb(206,96,240,96,250,74,skin,11))
        + guideLine(112,118,248,118, isBad?'❌ NÃO JUNTAR COM TRAPÉZIO ENCOLHIDO':'ESMAGAR AS ESCÁPULAS NO CENTRO',180,196,'middle');
      ax1=180; ay1=114; ax2=208; ay2=96;
    }
  }

  /* ==================== VISTAS LATERAIS (DE LADO) ==================== */
  if(view === 'side'){
    if(p==='press-incline'||p==='press-flat'){
      var inc = p==='press-incline';
      var ang = inc ? -28 : 0, hy = inc ? 84 : 104, sx = 148, sy = hy+34, ex = 180, ey = hy+10, wx = 192, wy = hy-28;
      s += bench(168,168,ang) + head(104,hy+16) + torso(122,hy+30,196,158)
        + limb(196,158,232,178,238,214,skin,15)
        + guideLine(132,hy+24,234,hy+24, isBad?'❌ MEIA REPETIÇÃO / QUICAR':'DESCER ATÉ '+(inc?'CLAVÍCULA':'MAMILOS'),246,hy+28,'start')
        + anim(sx,sy, isBad?'mm-anim-bad-halfpull':'mm-anim-press-arm',
            seg(sx,sy,ex,ey,skin,13)
            + anim(ex,ey, isBad?'mm-anim-bad-halfpull':'mm-anim-press-fore', seg(ex,ey,wx,wy,skin,12)+db(wx,wy-4)))
        + '<ellipse cx="160" cy="'+(hy+38)+'" rx="25" ry="14" '+prim+' transform="rotate(-22 160 '+(hy+38)+')"/>'
        + '<circle cx="150" cy="'+(hy+32)+'" r="11" '+sec+'/>'
        + arrow(240,hy+8,240,hy-32);
      ax1=160; ay1=hy+38; ax2=196; ay2=hy+14;

    } else if(p==='dip'){
      s += '<line x1="138" y1="132" x2="232" y2="132" class="mm-bar"/><line x1="144" y1="132" x2="144" y2="216" class="mm-frame"/><line x1="226" y1="132" x2="226" y2="216" class="mm-frame"/>'
        + guideLine(132,108,246,108, isBad?'❌ TRONCO RETO + OMBRO ENCOLHIDO':'INCLINAR ~25° + DESCER ATÉ 90°',180,196,'middle')
        + anim(184,120, isBad?'mm-anim-bad-halfbar':'mm-anim-dip',
            head(196,64) + torso(188,80,174,140)
            + limb(174,140,166,174,174,198,skin,15) + limb(186,92,162,116,184,130,skin,12)
            + '<ellipse cx="192" cy="108" rx="18" ry="11" '+prim+' transform="rotate(20 192 108)"/>'
            + '<ellipse cx="170" cy="104" rx="11" ry="7" '+sec+'/>')
        + arrow(256,88,256,128);
      ax1=192; ay1=108; ax2=170; ay2=104;

    } else if(p==='press-overhead'||p==='arnold-press'){
      var sx2 = 180, sy2 = 104, ex2 = 212, ey2 = 90, wx2 = 216, wy2 = 52;
      s += (isBad
          ? anim(178,156,'mm-anim-bad-swing', head(178,72) + torso(178,90,178,156) + anim(sx2,sy2,'mm-anim-press-arm', seg(sx2,sy2,ex2,ey2,skin,13)+seg(ex2,ey2,wx2+14,wy2,skin,12)+db(wx2+14,wy2-6)))
            + guideLine(130,136,226,136,'❌ LOMBAR ARQUEADA / PESO À FRENTE',180,196,'middle')
          : head(178,72) + torso(178,90,178,156)
            + anim(sx2,sy2,'mm-anim-press-arm', seg(sx2,sy2,ex2,ey2,skin,13)+anim(ex2,ey2,'mm-anim-press-fore', seg(ex2,ey2,wx2,wy2,skin,12)+db(wx2,wy2-6)))
            + guideLine(136,96,240,96,'DAS ORELHAS ATÉ ACIMA DA CABEÇA',180,196,'middle'))
        + limb(178,156,162,190,160,216,skin,15) + limb(178,156,196,190,200,216,skin,15)
        + '<circle cx="194" cy="98" r="15" '+prim+'/><ellipse cx="204" cy="72" rx="9" ry="16" '+sec+'/>'
        + arrow(252,96,252,52);
      ax1=194; ay1=98; ax2=204; ay2=72;

    } else if(p==='press-overhead-machine'){
      s += '<rect x="134" y="84" width="14" height="86" rx="6" '+equip+'/><rect x="134" y="164" width="66" height="12" rx="6" '+equip+'/>'
        + '<line x1="142" y1="176" x2="142" y2="216" class="mm-frame"/>'
        + head(168,66) + torso(166,84,166,158) + limb(166,158,204,166,210,214,skin,15)
        + anim(170,96, isBad?'mm-anim-bad-halfpull':'mm-anim-press-arm',
            seg(170,96,204,84,skin,13)
            + anim(204,84, isBad?'mm-anim-bad-halfpull':'mm-anim-press-fore', seg(204,84,210,48,skin,12)+'<rect x="194" y="42" width="32" height="10" rx="5" '+equip+'/>'))
        + guideLine(130,90,248,90, isBad?'❌ DESCOLAR QUADRIL / MEIA REPETIÇÃO':'LINHA DAS ORELHAS ATÉ QUASE ESTENDER',180,198,'middle')
        + '<circle cx="182" cy="94" r="15" '+prim+'/><ellipse cx="198" cy="70" rx="9" ry="15" '+sec+'/>'
        + arrow(246,92,246,48);
      ax1=182; ay1=94; ax2=198; ay2=70;

    } else if(p==='fly-low'||p==='fly-high'||p==='fly-incline'||p==='pec-deck'){
      // Vista lateral alternativa para cruzamentos/crucifixos (mostrando inclinação / ângulo de cotovelo)
      if(p==='fly-incline'){
        s += bench(168,168,-28) + head(104,100) + torso(122,114,196,158) + limb(196,158,232,178,238,214,skin,15)
          + anim(148,118,'mm-anim-fly-arm', limb(148,118,184,104,206,74,skin,12)+db(208,68))
          + guideLine(128,128,236,128,'BANCO A 30° · COTOVELOS SEMIFLEXIONADOS',180,198,'middle')
          + '<ellipse cx="162" cy="122" rx="24" ry="13" '+prim+' transform="rotate(-24 162 122)"/><circle cx="150" cy="116" r="10" '+sec+'/>';
      } else {
        var lowS = (p==='fly-low'), pyS = lowS?202:42, hyS = lowS?102:144;
        s += head(154,66) + torso(158,84,168,152) + limb(168,152,146,188,142,216,skin,15) + limb(168,152,192,186,200,216,skin,15)
          + (p!=='pec-deck' ? anim(314,pyS, lowS?'mm-anim-cable-ccw':'mm-anim-cable-cw', cable(314,pyS,234,hyS))+pulley(314,pyS) : '')
          + anim(164,98, isBad?'mm-anim-bad-halfpull':(lowS?'mm-anim-fly':'mm-anim-fly-high'), limb(164,98,202,hyS-4,234,hyS,skin,12)+'<circle cx="234" cy="'+hyS+'" r="6" '+equip+'/>')
          + guideLine(132,hyS,260,hyS, isBad?'❌ COTOVELOS DOBRANDO':'PASSO À FRENTE · TRONCO FIRME',180,198,'middle')
          + '<ellipse cx="168" cy="'+(lowS?114:124)+'" rx="23" ry="14" '+prim+'/><circle cx="166" cy="98" r="10" '+sec+'/>';
      }
      ax1=168; ay1=118; ax2=166; ay2=98;

    } else if(p==='pullover'){
      s += pulley(308,42)
        + anim(308,42,'mm-anim-cable-ccw', cable(308,42,226,120))
        + head(142,84) + torso(152,100,180,152) + limb(180,152,162,188,158,216,skin,15) + limb(180,152,198,188,204,216,skin,15)
        + anim(160,108, isBad?'mm-anim-bad-halfpull':'mm-anim-pullover', seg(160,108,226,120,skin,12)+'<circle cx="226" cy="120" r="6" '+equip+'/>')
        + guideArc('M216,66 A70,70 0 0,1 214,164', isBad?'❌ NÃO DOBRAR COTOVELO':'ARCO ATÉ A COXA (BRAÇO QUASE RETO)',180,198,'middle')
        + '<path d="M150 112 Q184 120 176 154 Q160 146 150 112" '+prim+'/><ellipse cx="192" cy="106" rx="14" ry="8" '+sec+'/>'
        + arrow(246,82,232,146);
      ax1=172; ay1=130; ax2=192; ay2=106;

    } else if(p==='lateral'||p==='cable-lateral'||p==='front-raise'||p==='upright-row'||p==='rear-delt'||p==='shrug'){
      s += head(168,62) + torso(170,80,174,150) + limb(174,150,154,188,150,216,skin,15) + limb(174,150,196,188,202,216,skin,15)
        + anim(174,94, isBad?'mm-anim-bad-swing':'mm-anim-front', seg(174,94,238,108,skin,12)+db(244,110))
        + guideLine(134,94,264,94, isBad?'❌ SEM BALANÇO DO CORPO':'~20° À FRENTE · LIMITE 90°',180,198,'middle')
        + '<circle cx="188" cy="96" r="15" '+prim+'/><ellipse cx="166" cy="114" rx="12" ry="8" '+sec+'/>'
        + arrow(236,154,248,100);
      ax1=188; ay1=96; ax2=166; ay2=114;

    } else if(p==='face-pull'){
      s += anim(308,78,'mm-anim-cable-ccw', cable(308,78,240,84))+pulley(308,78)
        + head(150,72) + torso(156,90,182,148) + limb(182,148,162,188,158,216,skin,15) + limb(182,148,206,186,212,216,skin,15)
        + anim(162,100, isBad?'mm-anim-bad-swing':'mm-anim-rear', limb(162,100,204,90,240,84,skin,12)+'<circle cx="240" cy="84" r="7" '+equip+'/>')
        + guideLine(130,72,262,72, isBad?'❌ NÃO PUXAR BAIXO NO PEITO':'PUXAR RUMO À TESTA · COTOVELOS ALTOS',180,198,'middle')
        + '<circle cx="156" cy="98" r="15" '+prim+'/><ellipse cx="182" cy="88" rx="18" ry="10" '+sec+'/>'
        + arrow(256,118,240,84);
      ax1=156; ay1=98; ax2=182; ay2=88;

    } else if(p==='triceps-over'){
      s += anim(300,44,'mm-anim-cable-cw', cable(300,44,220,66)) + pulley(300,44)
        + head(168,72) + torso(170,90,178,154) + limb(178,154,156,190,152,216,skin,15) + limb(178,154,202,188,208,216,skin,15)
        + seg(172,96,196,66,skin,13)
        + anim(196,66, isBad?'mm-anim-bad-halfpull':'mm-anim-ext', seg(196,66,222,66,skin,12)+'<circle cx="222" cy="66" r="7" '+equip+'/>')
        + guideLine(136,52,248,52, isBad?'❌ COTOVELOS ABRINDO / MOVENDO OMBRO':'ALONGAR ATRÁS DA NUCA · TRAVAR COTOVELOS',180,198,'middle')
        + '<ellipse cx="188" cy="82" rx="10" ry="17" '+prim+' transform="rotate(34 188 82)"/><ellipse cx="180" cy="98" rx="9" ry="9" '+sec+'/>'
        + arrow(240,98,238,56);

    } else if(p==='skullcrusher'){
      s += bench(168,168,0) + head(104,132) + torso(122,144,196,158) + limb(196,158,232,178,238,214,skin,15)
        + seg(148,144,168,108,skin,13)
        + anim(168,108, isBad?'mm-anim-bad-halfpull':'mm-anim-skull', seg(168,108,146,84,skin,12)+db(144,80))
        + guideArc('M118,106 A48,48 0 0,1 180,74', isBad?'❌ OMBRO BALANÇANDO':'SÓ ANTEBRAÇO MOVE (DESCER ATRÁS DA TESTA)',180,198,'middle')
        + '<ellipse cx="164" cy="124" rx="14" ry="8" '+prim+' transform="rotate(-58 164 124)"/><circle cx="148" cy="140" r="8" '+sec+'/>'
        + arrow(186,104,168,70);

    } else if(p==='pushdown'||p==='pushdown-bar'||p==='pushdown-uni'){
      s += anim(288,42,'mm-anim-cable-ccw', cable(288,42,232,130)) + pulley(288,42)
        + head(164,64) + torso(166,82,174,150) + limb(168,94,196,120,196,122,skin,13)
        + limb(174,150,152,188,148,216,skin,15) + limb(174,150,198,186,206,216,skin,15)
        + anim(196,122, isBad?'mm-anim-bad-swing':'mm-anim-pushdown', seg(196,122,232,130,skin,12)+(p==='pushdown-bar'?'<rect x="224" y="126" width="22" height="8" rx="4" '+equip+'/>':'<circle cx="232" cy="130" r="7" '+equip+'/>'))
        + guideLine(188,158,266,158, isBad?'❌ COTOVELO SAINDO DA COSTELA':'ESTENDER TOTAL + ABRIR CORDA',180,198,'middle')
        + '<ellipse cx="188" cy="112" rx="15" ry="9" '+prim+' transform="rotate(42 188 112)"/><circle cx="174" cy="96" r="8" '+sec+'/>'
        + arrow(256,104,254,148);

    } else if(p==='kickback'){
      s += bench(150,176,0) + head(112,92) + torso(128,104,196,132) + limb(196,132,214,176,212,216,skin,15) + limb(140,112,150,150,146,176,skin,13)
        + seg(150,116,184,112,skin,13)
        + anim(184,112, isBad?'mm-anim-bad-swing':'mm-anim-kick', seg(184,112,232,114,skin,12)+db(238,114))
        + guideLine(170,96,262,96, isBad?'❌ BALANÇAR OMBRO':'PAUSA 1–2s COM BRAÇO RETO',180,202,'middle')
        + '<ellipse cx="170" cy="112" rx="14" ry="8" '+prim+'/><circle cx="152" cy="112" r="8" '+sec+'/>'
        + arrow(238,142,262,126);

    } else if(p==='pulldown'||p==='pulldown-close'||p==='pulldown-sup'||p==='pulldown-uni'){
      s += '<rect x="118" y="20" width="174" height="12" rx="6" '+equip+'/>'
        + head(168,84) + torso(170,102,174,158) + limb(174,158,210,168,218,202,skin,15) + '<rect x="136" y="162" width="96" height="12" rx="6" '+equip+'/>'
        + (isBad
            ? anim(174,158,'mm-anim-bad-swing', seg(170,102,174,158,skin,20)+head(168,84)+limb(172,110,206,96,232,76,skin,12))
              + guideLine(128,110,264,110,'❌ NÃO JOGAR TRONCO MUITO PARA TRÁS',180,198,'middle')
            : anim(172,110,'mm-anim-pull-fore', seg(172,110,206,96,skin,13)+anim(206,96,'mm-anim-press-arm', seg(206,96,232,76,skin,12)+'<rect x="204" y="70" width="60" height="10" rx="5" '+equip+'/>'+cable(234,26,234,72)))
              + guideLine(128,108,268,108,'TRONCO ~15° · BARRA ATÉ PEITO ALTO',180,198,'middle'))
        + '<circle cx="234" cy="34" r="9" '+equip+'/>'
        + '<path d="M156 108 Q194 118 186 156 Q166 148 156 108" '+prim+'/><ellipse cx="192" cy="100" rx="12" ry="7" '+sec+'/>'
        + arrow(288,58,286,104);

    } else if(p==='row-bent'||p==='tbar-row'||p==='row-cable'||p==='row-machine'||p==='row-uni'){
      if(p==='row-cable') s += pulley(314,148)+'<rect x="122" y="168" width="90" height="12" rx="6" '+equip+'/>';
      if(p==='tbar-row') s += '<circle cx="316" cy="210" r="12" '+equip+'/>';
      if(p==='row-machine') s += '<rect x="192" y="88" width="14" height="78" rx="6" '+equip+'/><rect x="148" y="162" width="60" height="12" rx="6" '+equip+'/><line x1="172" y1="174" x2="172" y2="216" class="mm-frame"/>';
      if(p==='row-uni') s += bench(166,162,0);
      var standing = (p==='row-bent'||p==='tbar-row'||p==='row-uni');
      var hxR = standing?118:156, hyR = standing?82:68;
      var tx1 = standing?134:162, ty1 = standing?94:84, tx2 = standing?202:168, ty2 = standing?128:156;
      var rsx = standing?146:168, rsy = standing?100:98, rex = standing?184:204, rey = standing?124:118, rwx = standing?222:232, rwy = standing?132:126;
      if(standing){
        s += head(hxR,hyR) + torso(tx1,ty1,tx2,ty2) + limb(tx2,ty2,216,174,214,216,skin,15)
          + (p==='row-uni' ? limb(tx1+4,ty1+6,144,132,146,162,skin,13) : limb(tx2,ty2,188,176,182,216,skin,15));
      } else {
        s += head(hxR,hyR) + torso(tx1,ty1,tx2,ty2) + limb(tx2,ty2,212,172,218,214,skin,15);
      }
      s += anim(rsx,rsy, isBad?'mm-anim-bad-swing':'mm-anim-row-arm',
        seg(rsx,rsy,rex,rey,skin,13)
        + anim(rex,rey,'mm-anim-row-fore',
            seg(rex,rey,rwx,rwy,skin,12)
            + (p==='row-cable' ? cable(rwx,rwy,314,148) : (p==='tbar-row' ? '<line x1="316" y1="210" x2="'+rwx+'" y2="'+rwy+'" class="mm-bar"/>'+plate(rwx+10,rwy+6,15) : db(rwx+4,rwy+4)))))
        + guideLine(134,134,244,134, isBad?'❌ SEM GANGORRA / LOMBAR ARREDONDADA':'PUXAR ATÉ O UMBIGO / QUADRIL',180,198,'middle')
        + '<path d="M'+tx1+' '+(ty1+4)+' Q'+(rsx+32)+' '+(rsy+2)+' '+(tx2-10)+' '+(ty2-4)+' Q'+(rsx+10)+' '+(ty2-4)+' '+tx1+' '+(ty1+4)+'" '+prim+'/>'
        + '<circle cx="'+rsx+'" cy="'+(rsy-4)+'" r="10" '+sec+'/>'
        + arrow(262,158,232,136);

    } else if(p==='curl'||p==='curl-rev'||p==='hammer'||p==='scott'||p==='conc-curl'||p==='incline-curl'||p==='hercules-curl'){
      if(p==='scott') s += '<path d="M196 216 L196 140 L260 108 L260 216 Z" '+equip+' opacity=".55"/>';
      if(p==='incline-curl') s += bench(168,168,-42);
      if(p==='conc-curl') s += bench(156,176,0);
      var hx = p==='incline-curl' ? 128 : (p==='conc-curl' ? 148 : 172);
      var hy3 = p==='incline-curl' ? 78 : (p==='conc-curl' ? 88 : 62);
      var shx = hx + 4, shy = hy3 + 34;
      var elx = p==='conc-curl' ? hx + 30 : hx + 24;
      var ely = p==='conc-curl' ? 148 : 124;
      var hnx = elx + 42, hny = ely - 6;
      s += head(hx,hy3) + torso(hx+2,hy3+18,hx+8,150) + limb(hx+8,150,hx-12,188,hx-16,216,skin,15) + limb(hx+8,150,hx+30,188,hx+36,216,skin,15)
        + seg(shx,shy,elx,ely,skin,13)
        + anim(elx,ely, isBad?'mm-anim-bad-swing':(p==='curl-rev'?'mm-anim-curl-rev':'mm-anim-curl'), seg(elx,ely,hnx,hny,skin,12)+db(hnx+4,hny-4))
        + guideLine(elx-16,ely+28,hnx+30,ely+28, isBad?'❌ COTOVELO AVANÇANDO / BALANÇO':'COTOVELO IMÓVEL + EXTENSÃO QUASE TOTAL',180,202,'middle')
        + '<ellipse cx="'+(shx+12)+'" cy="'+(shy+16)+'" rx="10" ry="16" '+prim+' transform="rotate(-18 '+(shx+12)+' '+(shy+16)+')"/>'
        + '<ellipse cx="'+(elx+22)+'" cy="'+(ely+10)+'" rx="14" ry="7" '+sec+'/>'
        + arrow(hnx+24,hny+32,hnx+18,hny-14);

    } else if(p==='leg-press'){
      s += '<path d="M84 216 L150 128 L196 150 L150 216 Z" '+equip+' opacity=".5"/>'
        + head(112,112) + torso(124,126,158,162)
        + anim(158,162, isBad?'mm-anim-bad-halfpull':'mm-anim-legpress-thigh',
            seg(158,162,202,118,skin,18)
            + anim(202,118, isBad?'mm-anim-bad-halfpull':'mm-anim-legpress-shin',
                seg(202,118,242,96,skin,16)
                + '<g transform="rotate(-38 250 100)"><rect x="238" y="32" width="24" height="142" rx="9" '+equip+'/></g>'))
        + guideLine(112,168,214,168, isBad?'❌ LOMBAR DESCOLANDO DO BANCO':'LOMBAR COLADA · NÃO TRAVAR JOELHOS',180,198,'middle')
        + '<ellipse cx="186" cy="136" rx="28" ry="14" '+prim+' transform="rotate(-42 186 136)"/>'
        + '<ellipse cx="154" cy="158" rx="18" ry="12" '+sec+'/>'
        + arrow(284,144,260,98);

    } else if(p==='squat'||p==='lunge'){
      s += anim(180,204, isBad?'mm-anim-bad-squat':'mm-anim-squat',
        head(168,54) + torso(164,72,150,136) + limb(164,84,188,78,196,64,skin,11)
        + '<line x1="146" y1="68" x2="188" y2="68" class="mm-bar"/>'
        + limb(150,136,204,158,184,204,skin,17)
        + (p==='lunge' ? limb(150,136,126,174,116,208,skin,15) : '')
        + '<ellipse cx="178" cy="148" rx="24" ry="12" '+prim+' transform="rotate(24 178 148)"/>'
        + '<circle cx="152" cy="134" r="14" '+sec+'/>')
        + guideLine(120,156,232,156, isBad?'❌ MEIO AGACHAMENTO (RASO)':'PARALELO (90°+)',258,160,'start')
        + arrow(240,94,240,148);

    } else if(p==='hack'){
      s += '<line x1="138" y1="210" x2="264" y2="54" class="mm-frame"/>'
        + anim(190,150, isBad?'mm-anim-bad-squat':'mm-anim-hack',
            '<g transform="rotate(-38 156 122)"><rect x="92" y="114" width="128" height="14" rx="6" '+equip+'/></g>'
            + head(192,66) + torso(182,82,148,142) + limb(148,142,202,148,226,198,skin,17)
            + '<ellipse cx="182" cy="146" rx="24" ry="12" '+prim+' transform="rotate(14 182 146)"/>'
            + '<circle cx="150" cy="142" r="13" '+sec+'/>')
        + '<g transform="rotate(42 232 204)"><rect x="210" y="192" width="54" height="12" rx="4" '+equip+'/></g>'
        + guideLine(124,164,228,164, isBad?'❌ LOMBAR SAINDO / CALCANHAR SOLTO':'DESCIDA PROFUNDA COM QUADRIL COLADO',180,200,'middle')
        + arrow(264,132,238,166);

    } else if(p==='hinge'||p==='rdl'){
      s += limb(198,128,204,174,202,216,skin,16) + limb(198,128,184,176,180,216,skin,16)
        + anim(198,128, isBad?'mm-anim-bad-swing':'mm-anim-hinge',
            head(114,82) + torso(130,92,198,128)
            + seg(142,100,152,164,skin,12)
            + '<line x1="126" y1="168" x2="178" y2="168" class="mm-bar"/>'
            + plate(130,168,16) + plate(174,168,16)
            + '<ellipse cx="196" cy="126" rx="18" ry="12" '+sec+'/>')
        + guideLine(112,174,236,174, isBad?'❌ LOMBAR CURVADA / BARRA LONGE':'BARRA COLADA · MEIO DA CANELA',180,202,'middle')
        + '<ellipse cx="194" cy="162" rx="12" ry="24" '+prim+'/>'
        + arrow(118,124,142,78);

    } else if(p==='hip-thrust'){
      s += bench(116,166,0)
        + limb(218,136,246,168,246,214,skin,16)
        + anim(246,168, isBad?'mm-anim-bad-swing':'mm-anim-hipthrust',
            head(106,112) + torso(124,122,208,136) + seg(208,136,246,168,skin,17)
            + plate(204,124,16)
            + '<ellipse cx="188" cy="134" rx="22" ry="14" '+prim+'/>'
            + '<ellipse cx="222" cy="152" rx="16" ry="9" '+sec+'/>')
        + guideLine(118,126,246,126, isBad?'❌ ARQUEANDO LOMBAR NO TOPO':'ALINHAR TRONCO E COXAS + PAUSA 1s',180,200,'middle')
        + arrow(212,174,212,126);

    } else if(p==='knee-ext'){
      s += '<rect x="96" y="158" width="96" height="14" rx="7" '+equip+'/><rect x="92" y="74" width="16" height="92" rx="7" '+equip+'/>'
        + head(126,64) + torso(128,82,140,150) + seg(140,150,196,154,skin,17)
        + anim(196,154, isBad?'mm-anim-bad-halfpull':'mm-anim-kneeext', seg(196,154,260,142,skin,15)+'<circle cx="264" cy="140" r="12" '+equip+'/>')
        + guideLine(196,136,276,136, isBad?'❌ CHUTE CURTO / LEVANTANDO QUADRIL':'EXTENSÃO 100% + PAUSA 1s NO TOPO',180,198,'middle')
        + '<ellipse cx="174" cy="144" rx="26" ry="13" '+prim+'/>'
        + arrow(284,180,280,134);

    } else if(p==='knee-flex'){
      s += '<rect x="70" y="150" width="180" height="14" rx="7" '+equip+'/>'
        + head(92,128) + torso(108,138,196,146) + seg(196,146,238,150,skin,16)
        + anim(238,150, isBad?'mm-anim-bad-halfpull':'mm-anim-kneeflex', seg(238,150,242,96,skin,15)+'<circle cx="242" cy="94" r="12" '+equip+'/>')
        + guideLine(146,140,264,140, isBad?'❌ QUADRIL DESCOLANDO DO BANCO':'QUADRIL COLADO · CALCANHAR AO GLÚTEO',180,198,'middle')
        + '<ellipse cx="220" cy="142" rx="24" ry="12" '+prim+'/><ellipse cx="242" cy="122" rx="9" ry="14" '+sec+'/>'
        + arrow(282,144,260,100);

    } else if(p==='seated-leg-curl'){
      s += '<rect x="116" y="88" width="14" height="80" rx="6" '+equip+'/><rect x="116" y="158" width="78" height="12" rx="6" '+equip+'/>'
        + '<line x1="126" y1="170" x2="126" y2="216" class="mm-frame"/>'
        + head(146,66) + torso(146,84,148,152) + seg(148,152,208,150,skin,17)
        + '<circle cx="198" cy="134" r="10" '+equip+'/>'
        + anim(208,150, isBad?'mm-anim-bad-halfpull':'mm-anim-seatedflex', seg(208,150,236,192,skin,15)+'<circle cx="236" cy="192" r="10" '+equip+'/>')
        + guideLine(152,196,264,196, isBad?'❌ SOLTANDO RÁPIDO SEM ALONGAR':'PUXAR TOTAL SOB O BANCO + CONTROLAR 3s',180,210,'middle')
        + '<ellipse cx="182" cy="158" rx="24" ry="11" '+prim+'/><ellipse cx="222" cy="174" rx="9" ry="13" '+sec+'/>'
        + arrow(274,160,246,198);

    } else if(p==='calf'){
      s += '<rect x="136" y="202" width="116" height="14" rx="5" '+equip+'/>'
        + anim(194,202, isBad?'mm-anim-bad-calf':'mm-anim-calf',
            head(180,54) + torso(180,72,182,134) + limb(182,134,178,172,190,202,skin,16) + limb(182,134,198,172,210,202,skin,16)
            + '<ellipse cx="188" cy="168" rx="13" ry="20" '+prim+'/><ellipse cx="194" cy="190" rx="9" ry="12" '+sec+'/>')
        + guideLine(134,198,256,198, isBad?'❌ QUICANDO RÁPIDO SEM DESCER':'PAUSA 1–2s NO ALONGAMENTO EMBAIXO',180,188,'middle')
        + arrow(258,196,258,154);

    } else if(p==='calf-seated'){
      s += '<rect x="114" y="156" width="66" height="14" rx="6" '+equip+'/><rect x="184" y="202" width="66" height="14" rx="5" '+equip+'/>'
        + '<line x1="128" y1="170" x2="128" y2="216" class="mm-frame"/>'
        + head(144,68) + torso(144,86,144,148) + seg(144,148,198,148,skin,17)
        + anim(208,200, isBad?'mm-anim-bad-calf':'mm-anim-calf',
            '<rect x="184" y="128" width="32" height="14" rx="5" '+equip+'/>'
            + seg(198,148,204,200,skin,16)
            + '<ellipse cx="206" cy="176" rx="12" ry="18" '+prim+'/><ellipse cx="196" cy="164" rx="9" ry="12" '+sec+'/>')
        + guideLine(170,198,262,198, isBad?'❌ CURTO SEM DESCER CALCANHAR':'JOELHO 90° · PAUSA 1–2s EMBAIXO',180,188,'middle')
        + arrow(260,192,260,152);

    } else if(p==='leg-raise'){
      s += '<line x1="96" y1="34" x2="300" y2="34" class="mm-bar"/><line x1="110" y1="34" x2="110" y2="216" class="mm-frame"/><line x1="286" y1="34" x2="286" y2="216" class="mm-frame"/>'
        + head(196,84) + torso(196,102,196,150) + limb(196,108,200,66,202,38,skin,12)
        + anim(196,150, isBad?'mm-anim-bad-halfpull':'mm-anim-legraise', limb(196,150,232,174,272,166,skin,16)+'<ellipse cx="218" cy="158" rx="16" ry="9" '+(isBad?prim:sec)+' transform="rotate(24 218 158)"/>')
        + guideLine(176,126,284,126, isBad?'❌ NÃO ENROLOU PELVE (SÓ COXA)':'ENROLAR PELVE PARA CIMA NO TOPO',180,198,'middle')
        + '<ellipse cx="196" cy="132" rx="15" ry="20" '+(isBad?sec:prim)+'/>'
        + arrow(294,196,290,148);

    } else if(p==='crunch'){
      s += pulley(300,40) + '<rect x="120" y="204" width="130" height="12" rx="6" '+equip+'/>'
        + limb(174,168,150,196,148,214,skin,15) + limb(174,168,204,194,210,214,skin,15)
        + anim(174,168, isBad?'mm-anim-bad-crunch':'mm-anim-crunch',
            cable(300,40,224,96)
            + head(192,98) + torso(190,114,174,168)
            + limb(188,118,210,98,224,96,skin,12)
            + '<ellipse cx="182" cy="142" rx="14" ry="22" '+prim+' transform="rotate(16 182 142)"/>')
        + guideArc('M196,104 Q216,136 186,162', isBad?'❌ COSTAS RETAS (REVERÊNCIA)':'ENROLAR COLUNA ATÉ COTOVELOS NA COXA',180,196,'middle')
        + arrow(258,150,232,110);

    } else if(p==='plank'){
      s += anim(180,156, isBad?'mm-anim-bad-plank':'mm-anim-plank',
        head(114,126) + torso(130,136,216,148) + limb(142,140,134,178,164,178,skin,13)
        + limb(216,148,256,162,286,180,skin,15)
        + '<ellipse cx="176" cy="146" rx="28" ry="12" '+prim+' transform="rotate(8 176 146)"/>'
        + '<ellipse cx="222" cy="150" rx="16" ry="10" '+sec+'/>')
        + guideLine(118,136,282,162, isBad?'❌ LOMBAR CAÍDA EM ARCO':'COLUNA RETA · GLÚTEO & CORE TRAVADOS',180,200,'middle')
        + arrow(180,174,180,148);
    }
  }

  /* rótulos com linha-guia: primário à esquerda, secundário à direita */
  var a = ANCHOR[p] || [ax1,ay1,ax2,ay2];
  if(view !== (meta.views[0] || 'side')) a = [ax1,ay1,ax2,ay2];
  function shortLbl(t:string){ return t.split('—')[0].split('(')[0].trim(); }
  var l1 = shortLbl(m.primary[0]), l2 = shortLbl(m.secondary[0]||'');
  function label(x:number,y:number,ax:number,ay:number,text:string,cls:string,anchor:string){
    return '<line x1="'+x+'" y1="'+y+'" x2="'+ax+'" y2="'+ay+'" class="mm-guide '+cls+'"/>'
      + '<circle cx="'+ax+'" cy="'+ay+'" r="4" class="mm-guide-dot '+cls+'"/>'
      + '<text x="'+x+'" y="'+(y-6)+'" text-anchor="'+anchor+'" class="mm-label '+cls+'">'+esc(text)+'</text>';
  }
  s += label(14,30,a[0],a[1],l1,'mm-lbl-primary','start');
  if(l2 && l2 !== '—') s += label(346,30,a[2],a[3],l2,'mm-lbl-secondary','end');
  return '<svg class="mm-svg" viewBox="0 0 360 240" role="img" aria-label="Ilustração animada: '+esc(m.name)+'">'+floor+s+'</svg>';
}

