/** La máquina sale de un atlas dibujado una vez; el molinete y las ruedas giran acá. */
export const cosechadoraVert = /* glsl */ `attribute vec3 position;uniform vec4 caja;varying vec2 q;void main(){vec2 p=position.xy;q=vec2(p.x*1024.,(1.-p.y)*512.);gl_Position=vec4(caja.xy+p*caja.zw,0.,1.);}`;

export const cosechadoraFrag = /* glsl */ `precision highp float;varying vec2 q;uniform sampler2D tx;uniform float gm,gd,gt,cor;
vec4 pieza(vec4 b,vec2 c,float ra,float g,vec2 o){vec2 u=(q-c)/ra;if(dot(u,u)>1.)return b;float k=cos(g),s=sin(g);u=vec2(k*u.x+s*u.y,-s*u.x+k*u.y);vec4 t=texture2D(tx,(o+256.+u*250.)/1024.);return t+b*(1.-t.a);}
void main(){if(gl_FragCoord.y<cor)discard;vec4 c=texture2D(tx,q/1024.);c=pieza(c,vec2(800.,440.),66.,gt,vec2(512.,512.));c=pieza(c,vec2(452.,398.),108.,gd,vec2(512.,512.));c=pieza(c,vec2(118.,372.),92.,gm,vec2(0.,512.));
 if(c.a<.04)discard;gl_FragColor=c;}`;
