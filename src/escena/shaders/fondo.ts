/** Un paisaje por escena. El siguiente entra detrás de un corte de tierra con pasto, pegado al borde real de cada sección (B). */
export const fondoVert = /* glsl */ `attribute vec3 position;void main(){gl_Position=vec4(position.xy,.999,1.);}`;

export const fondoFrag = /* glsl */ `precision highp float;uniform vec2 R;uniform float T,D,B[5],hz,hb,sue,hf;uniform vec3 gp;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1+3.)*.3+n(p*4.3+7.)*.15;}
vec3 cielo(vec2 v,float z){float k=clamp((v.y-z)/(1.-z),0.,1.);vec3 c=mix(vec3(.95,.95,.85),vec3(.5,.75,.87),pow(k,.75));
 c=mix(c,vec3(1.),smoothstep(.5,.72,fb(vec2(v.x*1.1+T*.012,(v.y-z)*3.4)))*.85*smoothstep(0.,.3,k));
 float m=z+.02+.045*n(vec2(v.x*5.,1.))+.02*n(vec2(v.x*22.,2.));return v.y<m?mix(vec3(.3,.47,.33),vec3(.2,.37,.23),n(v*vec2(30.,60.))):c;}
vec3 surcos(vec2 v,float z,vec3 a,vec3 b){float q=1./(z-v.y+.03),x=v.x*q*2.1;float s=smoothstep(.3,.6,abs(fract(x)-.5)*2.+.25*(n(vec2(x*5.,q*9.))-.5));
 s=mix(s,.6,smoothstep(4.,16.,q));return mix(a,b,s)*(.9+.2*n(vec2(x*2.,q*5.)));}
float molino(vec2 v,vec2 p,float e){v=(v-p)/e;float a=0.;if(v.y>0.&&v.y<1.){float w=(1.-v.y)*.2+.012;a=step(abs(abs(v.x)-w),.016);
  if(abs(v.x)<w&&abs(fract(v.y*4.)-.5)<.045)a=1.;}
 vec2 u=v-vec2(0.,1.06);float l=length(u);if(l<.3&&l>.06&&fract(atan(u.y,u.x)*1.91+T*.5)<.62)a=1.;if(l<.035)a=1.;
 if(u.x>.0&&u.x<.52&&abs(u.y)<.014)a=1.;if(u.x>.38&&u.x<.56&&abs(u.y)<.09)a=1.;return a;}
vec3 suelo(vec2 v){if(v.y>sue)return mix(vec3(.12,.27,.16),vec3(.06,.15,.1),smoothstep(sue,1.,v.y));
 float p=sue-v.y+.05*(n(vec2(v.x*4.,3.))-.5)+.02*n(v*18.);vec3 c=p<.035?vec3(.22,.4,.14):p<.2?vec3(.17,.1,.055):p<.42?vec3(.29,.18,.1):vec3(.38,.25,.14);
 c*=.86+.28*n(v*26.);vec2 g=floor(v*13.);float k=h(g);if(k>.9&&p>.12&&length(fract(v*13.)-.5)<.12+.25*h(g+4.))c*=1.35;return c;}
vec3 lotes(vec2 v){vec2 u=mat2(.96,.28,-.28,.96)*v*1.5+vec2(T*.012+4.,3.);vec2 z=vec2(1.05,.72),c=floor(u/z),f=fract(u/z);float k=h(c),j=h(c+9.);
 vec3 a=k<.3?vec3(.33,.52,.2):k<.5?vec3(.62,.52,.25):k<.7?vec3(.2,.4,.18):k<.85?vec3(.42,.29,.17):vec3(.45,.6,.24);
 a*=.93+.1*sin((j<.5?u.x:u.y)*95.);if(j>.68){float l=length((f-.5)*z);if(l<.31)a=vec3(.24,.47,.18)*(.92+.1*sin(l*130.));}
 vec2 e=min(f,1.-f)*z;if(min(e.x,e.y)<.014)a=vec3(.72,.64,.46);return a*.44*(.85+.3*n(u*5.));}
float hoja(float x,float w,float s){float c=floor(x/w),k=h(vec2(c,s));return max(1.-abs(fract(x/w)-.5-(k-.5)*.5)*2.6,0.)*(.3+.7*k);}
void main(){float y=R.y-gl_FragCoord.y,x=gl_FragCoord.x/D;vec2 v=vec2((gl_FragCoord.x/R.x*2.-1.)*R.x/R.y,gl_FragCoord.y/R.y*2.-1.);float an=R.x/R.y;
 float yy=(B[1]>0.?B[1]:B[2]>0.?B[2]:B[4])-y,cu=max(yy/D,0.);cu=cu*cu*.006*sin(x*.05);float pa=max(max(hoja(x+cu,4.,1.)*30.,hoja(x+2.-cu,6.,2.)*46.),hoja(x+cu*1.6,9.,3.)*62.)*D,ba=(34.+22.*n(vec2(x*.02,5.))+9.*n(vec2(x*.13,8.)))*D;
 int b=0;float t=-1e5;for(int i=1;i<5;i++)if(y>B[i]-pa){b=i;t=B[i];}
 vec3 k;
 if(b>0&&y<t+ba){float q=(y-t)/D;k=q<5.+4.*n(vec2(x*.2,2.))?mix(vec3(.5,.68,.26),vec3(.16,.35,.13),clamp((q+52.)/56.,0.,1.)):mix(vec3(.2,.12,.065),vec3(.34,.21,.12),clamp(q/50.,0.,1.))*(.75+.5*n(vec2(x,q)*.22));}
 else if(b==0){k=v.y>hz?cielo(v,hz):mix(gp*.82,gp*.42,clamp((hz-v.y)*1.6,0.,1.))*(.85+.3*n(v*vec2(14.,30.)));}
 else if(b==1){k=v.y>hb?cielo(v,hb):surcos(v,hb,vec3(.42,.3,.17),vec3(.4,.6,.22));k=mix(k,vec3(.2,.27,.22),molino(v,vec2(an*(an<.95?.68:.72),hb),an<.95?.2:.42));}
 else if(b==2)k=suelo(v);
 else if(b==3)k=lotes(v);
 else{k=v.y>hf?cielo(v,hf):surcos(v,hf,vec3(.1,.22,.09),vec3(.2,.4,.15));if(an>.95)k=mix(k,vec3(.2,.27,.22),molino(v,vec2(-an*.86,hf),.42));}
 gl_FragColor=vec4(k,1.);}`;
