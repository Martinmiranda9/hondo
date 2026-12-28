/** Una sola nube de puntos. S (0 a 4) dice entre qué dos formas está; cada grano viaja con su propio retraso. */
export const granosVert = /* glsl */ `precision highp float;
attribute vec3 position,a1,a2,a3,a4,a5,a6;attribute vec4 r;
uniform float S,T,F,asp,px,wS,hx,hr,zs,zk;uniform vec3 g1,g2,g3,gp,wg;uniform vec2 off,mou;uniform float yaw,pit,esc,mf;
varying vec3 col;varying float ang,lum;
float cal(vec2 p){vec2 d=p-vec2(.34,.08);return exp(-dot(d,d)*9.);}
vec3 termo(float t){vec3 a=vec3(.1,.4,.17),b=vec3(.52,.72,.2),c=vec3(.96,.82,.3),d=vec3(.78,.15,.07);
 return t<.35?mix(a,b,t/.35):t<.7?mix(b,c,(t-.35)/.35):mix(c,d,(t-.7)/.3);}
float gc=0.,gk=0.;
vec3 lote(){vec3 p=position*wg.x+a5*wg.y+a6*wg.z;float h=p.y+.62;
 p.x+=h*h*(.09*sin(T*1.2+p.x*1.3+p.z*.7)+.03*sin(T*2.9+p.x*4.+r.x*2.));
 float c=clamp((p.x*4.5/(4.5-p.z)/asp-hx)*7.,0.,1.);gc=c;
 if(r.w<.45){if(r.z<.22&&c>=1.){float k=fract(r.x+T*.7);gk=1.-k;return vec3(hr*asp+k*.75,-.36+.1*k-.36*k*k+(r.y-.5)*.12*k,(r.y-.5)*.5);}
  return mix(p,vec3(hx*asp+.12,-.42,.05),c*c);}
 p.y=mix(p.y,-.62+min(h,.05+.05*r.x),c);return p;}
vec3 P(int i){
 if(i==0)return lote();
 if(i==1)return a1;
 if(i==2)return a2;
 if(i==3){vec3 p=a3;vec2 d=p.xz-vec2(.3,-.05);float h=exp(-dot(d,d)*(7.-3.*F))*F;p.y=-.35+h*1.25+.03*sin(p.x*7.+T*.8)*cos(p.z*6.);return p;}
 return a4*wS;}
vec3 C(int i,vec3 p){
 if(i==0){if(r.w>=.45)return gp*(.72+.5*r.y);float q=fract(r.z*13.+r.y*7.);return q<.45?g1:q<.8?g2:g3;}
 if(i==1){if(r.w>.95)return vec3(.13,.24,.08);float l=clamp(.42+.75*p.y+.35*p.z,0.,1.);return mix(vec3(.45,.6,.56),vec3(1.),l);}
 if(i==2){if(r.w>.93)return vec3(1.);if(r.w>.86)return vec3(.96,.9,.94);float h=cal(p.xy);return mix(mix(g2*.8,mix(g2,g3,.55),r.x),mix(vec3(.82,.16,.07),vec3(.42,.05,.03),smoothstep(.55,1.,h)),smoothstep(.12,.5,h));}
 if(i==3)return termo(clamp((p.y+.4)*.95,0.,1.));
 return r.x<.72?vec3(.3,.17,.07):vec3(.88,.64,.2);}
float Z(int i){return i==0?zk*(r.w<.45?(gk>0.?.5*gk:.82*(1.-gc)):zs*(1.-.5*gc)):i==1?.84:i==2?(r.w>.93?.55:1.05):i==3?.62:clamp(wS*.45,.2,.72);}
void main(){
 int i=int(floor(min(S,3.999)));float f=clamp((min(S,4.)-float(i))*1.55-r.y*.55,0.,1.);f=f*f*(3.-2.*f);
 vec3 A,B,ca,cb;float za,zb;
 A=P(i);ca=C(i,A);za=Z(i);B=P(i+1);cb=C(i+1,B);zb=Z(i+1);
 vec3 p=mix(A,B,f);float m=f*(1.-f)*4.;
 p+=m*vec3(sin(r.x*40.+f*5.),cos(r.y*37.+f*4.)*.8+.25,sin(r.z*31.+f*6.))*.38;
 col=mix(ca,cb,f);
 float c=cos(yaw),s=sin(yaw);p.xz=mat2(c,-s,s,c)*p.xz;c=cos(pit);s=sin(pit);p.yz=mat2(c,s,-s,c)*p.yz;
 p*=esc;float d=4.5/(4.5-p.z);vec2 q=vec2(p.x*d/asp,p.y*d)+off;
 vec2 e=(q-mou)*vec2(asp,1.);float l=length(e);q+=normalize(e+1e-4)/vec2(asp,1.)*.16*mf*exp(-l*l*22.);
 gl_Position=vec4(q,-p.z*.1,1.);
 gl_PointSize=max(1.6,px*mix(za,zb,f)*d*(.75+r.z*.5));
 ang=mix(i==0?1.57+(r.w<.45?(r.x<.5?-.5:.5):0.):r.x*6.28,r.x*6.28,f)+m*6.;lum=.9+.2*r.y;}`;

export const granosFrag = /* glsl */ `precision highp float;varying vec3 col;varying float ang,lum;uniform float ov;
void main(){vec2 u=gl_PointCoord*2.-1.;float c=cos(ang),s=sin(ang);vec2 v=mat2(c,-s,s,c)*u;v.y*=ov;float d=dot(v,v);if(d>1.)discard;
 float z=sqrt(1.-d);float l=.62+.5*clamp(dot(vec3(u,z),vec3(-.4,-.6,.69)),0.,1.);gl_FragColor=vec4(col*l*lum,1.);}`;
