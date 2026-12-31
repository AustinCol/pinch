!function(f){typeof module!='undefined'&&typeof exports=='object'?module.exports=f():typeof define!='undefined'&&define.amd?define(f):(typeof self!='undefined'?self:this).fflate=f()}(function(){var _e={};"use strict";_e.deflate=xt,_e.deflateSync=zt,_e.inflate=St,_e.inflateSync=At,_e.gzip=Tt,_e.compress=Tt,_e.gzipSync=It,_e.compressSync=It,_e.gunzip=Ft,_e.gunzipSync=qt,_e.zlib=jt,_e.zlibSync=Gt,_e.unzlib=Bt,_e.unzlibSync=Ht,_e.gzip=Tt,_e.compress=Tt,_e.decompress=Vt,_e.decompressSync=Yt,_e.strToU8=tn,_e.strFromU8=nn,_e.zip=mn,_e.zipSync=bn,_e.unzip=Sn,_e.unzipSync=An;var t=(typeof module!='undefined'&&typeof exports=='object'?function(_f){"use strict";var e,t,r,n=";var __w=require('worker_threads');__w.parentPort.on('message',function(m){onmessage({data:m})}),postMessage=function(m,t){__w.parentPort.postMessage(m,t)},close=process.exit;self=global";try{e=require("worker_threads"),t=e.Worker,r=e.isMarkedAsUntransferable}catch(e){}_f.default=t?function(e,o,s,a){var u=!1,i=new t(e+n,{eval:!0}).on("error",function(e){return a(e,null)}).on("message",function(e){return a(null,e)}).on("exit",function(e){e&&!u&&a(Error("exited with code "+e),null)});return i.postMessage(s),i.postMessage=function(e,n){r&&n&&(n=n.filter(function(e){return!r(e)})),t.prototype.postMessage.call(i,e,n)},i.terminate=function(){return u=!0,t.prototype.terminate.call(i)},i}:function(e,t,r,n){setImmediate(function(){return n(Error("async operations unsupported - update to Node 12+ (or Node 10-11 with the --experimental-worker CLI flag)"),null)});var o=function(){};return{terminate:o,postMessage:o}};return _f}:function(_f){"use strict";var e={};_f.default=function(r,t,s,a){var n=new Worker(e[t]||(e[t]=URL.createObjectURL(new Blob([r+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return n.onmessage=function(e){var r=e.data,t=r.$e$;if(t){var s=Error(t[0]);s.code=t[1],s.stack=t[2],a(s,null)}else a(null,r)},n.postMessage(s),n};return _f})({}),n=Uint8Array,r=Uint16Array,e=Int32Array,i=new n([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),o=new n([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),s=new n([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),a=function(t,n){for(var i=new r(31),o=0;o<31;++o)i[o]=n+=1<<t[o-1];var s=new e(i[30]);for(o=1;o<30;++o)for(var a=i[o];a<i[o+1];++a)s[a]=a-i[o]<<5|o;return{b:i,r:s}},u=a(i,2),h=u.b,f=u.r;h[28]=258,f[258]=28;for(var c=a(o,0),l=c.b,p=c.r,v=new r(32768),d=0;d<32768;++d){var g=(43690&d)>>1|(21845&d)<<1;v[d]=((65280&(g=(61680&(g=(52428&g)>>2|(13107&g)<<2))>>4|(3855&g)<<4))>>8|(255&g)<<8)>>1}var y=function(t,n,e){for(var i=t.length,o=0,s=new r(n);o<i;++o)t[o]&&++s[t[o]-1];var a,u=new r(n);for(o=1;o<n;++o)u[o]=u[o-1]+s[o-1]<<1;if(e){a=new r(1<<n);var h=15-n;for(o=0;o<i;++o)if(t[o])for(var f=o<<4|t[o],c=n-t[o],l=u[t[o]-1]++<<c,p=l|(1<<c)-1;l<=p;++l)a[v[l]>>h]=f}else for(a=new r(i),o=0;o<i;++o)t[o]&&(a[o]=v[u[t[o]-1]++]>>15-t[o]);return a},m=new n(288);for(d=0;d<144;++d)m[d]=8;for(d=144;d<256;++d)m[d]=9;for(d=256;d<280;++d)m[d]=7;for(d=280;d<288;++d)m[d]=8;var b=new n(32);for(d=0;d<32;++d)b[d]=5;var w=y(m,9,0),x=y(m,9,1),z=y(b,5,0),k=y(b,5,1),M=function(t){for(var n=t[0],r=1;r<t.length;++r)t[r]>n&&(n=t[r]);return n},S=function(t,n,r){var e=n/8|0;return(t[e]|t[e+1]<<8)>>(7&n)&r},A=function(t,n){var r=n/8|0;return(t[r]|t[r+1]<<8|t[r+2]<<16)>>(7&n)},D=function(t){return(t+7)/8|0},C=function(t,r,e){return(null==r||r<0)&&(r=0),(null==e||e>t.length)&&(e=t.length),new n(t.subarray(r,e))};_e.FlateErrorCode={UnexpectedEOF:0,InvalidBlockType:1,InvalidLengthLiteral:2,InvalidDistance:3,StreamFinished:4,NoStreamHandler:5,InvalidHeader:6,NoCallback:7,InvalidUTF8:8,InvalidExtraField:9,InvalidDate:10,FilenameTooLong:11,StreamFinishing:12,InvalidZipData:13,UnknownCompressionMethod:14,CommentTooLong:15};var T=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],I=function(t,n,r){var e=Error(n||T[t]);if(e.code=t,Error.captureStackTrace&&Error.captureStackTrace(e,I),!r)throw e;return e},U=function(t,r,e,a){var u=t.length,f=a?a.length:0,c=8*u,p=!e,v=r.i,d=p||2!=v,g=r.f||0,m=r.p||0,b=r.b||0,w=r.l,z=r.d,T=r.m,U=r.n;if(!u||g&&!w)return p?new n(0):e.subarray(0,r.b||0);p&&(e=new n(3*u));var O=function(t){var r=e.length;if(t>r){var i=new n(Math.max(2*r,t));i.set(e),e=i}};do{if(!w){g=S(t,m,1);var F=S(t,m+1,3);if(m+=3,!F){var q=t[(V=D(m)+4)-4]|t[V-3]<<8,E=V+q;if(E>u){v&&I(0);break}d&&O(b+q),e.set(t.subarray(V,Math.min(E,V+e.length-b)),b),r.b=b+=q,r.p=m=8*E,r.f=g;continue}if(1==F)w=x,z=k,T=9,U=5;else if(2==F){var Z=S(t,m,31)+257,j=S(t,m+10,15)+4,G=Z+S(t,m+5,31)+1;m+=14;for(var $=new n(G),L=new n(19),B=0;B<j;++B)L[s[B]]=S(t,m+3*B,7);m+=3*j;var H=M(L),N=(1<<H)-1,P=y(L,H,1);for(B=0;B<G;){var V,Y=P[S(t,m,N)];if(m+=15&Y,(V=Y>>4)<16)$[B++]=V;else{var J=0,K=0;for(16==V?(K=3+S(t,m,3),m+=2,J=$[B-1]):17==V?(K=3+S(t,m,7),m+=3):18==V&&(K=11+S(t,m,127),m+=7);K--;)$[B++]=J}}var Q=$.subarray(0,Z),R=$.subarray(Z);T=M(Q),U=M(R),w=y(Q,T,1),z=y(R,U,1)}else I(1);if(m>c){v&&I(0);break}}d&&O(b+131072);for(var W=(1<<T)-1,X=(1<<U)-1,_=m;;_=m){var tt=(J=w[A(t,m)&W])>>4;if((m+=15&J)>c){v&&I(0);break}if(J||I(2),tt<256)e[b++]=tt;else{if(256==tt){_=m,w=null;break}var nt=tt-254;tt>264&&(nt=S(t,m,(1<<(it=i[B=tt-257]))-1)+h[B],m+=it);var rt=z[A(t,m)&X],et=rt>>4;if(rt||I(3),m+=15&rt,R=l[et],et>3){var it=o[et];R+=A(t,m)&(1<<it)-1,m+=it}if(m>c){v&&I(0);break}d&&O(b+131072);var ot=b+nt;if(b<R){var st=f-R,at=Math.min(R,ot);for(st+b<0&&I(3);b<at;++b)e[b]=a[st+b]}for(;b<ot;++b)e[b]=e[b-R]}}r.l=w,r.p=_,r.b=b,r.f=g,w&&(g=1,r.m=T,r.d=z,r.n=U)}while(!g&&(d||b<e.length));return b!=e.length&&p?C(e,0,b):e.subarray(0,b)},O=function(t,n,r){var e=n/8|0;t[e]|=r<<=7&n,t[e+1]|=r>>8},F=function(t,n,r){var e=n/8|0;t[e]|=r<<=7&n,t[e+1]|=r>>8,t[e+2]|=r>>16},q=function(t,e){for(var i=[],o=0;o<t.length;++o)t[o]&&i.push({s:o,f:t[o]});var s=i.length,a=i.slice();if(s<=1){var u=s&&i[0].s,h=new n(u+1);return h[u]=1,{t:h,l:1}}i.sort(function(t,n){return t.f-n.f}),i.push({s:-1,f:25001});var f=i[0],c=i[1],l=0,p=1,v=2;for(i[0]={s:-1,f:f.f+c.f,l:f,r:c};p!=s-1;)f=i[i[l].f<i[v].f?l++:v++],c=i[l!=p&&i[l].f<i[v].f?l++:v++],i[p++]={s:-1,f:f.f+c.f,l:f,r:c};var d=a[0].s;for(o=1;o<s;++o)a[o].s>d&&(d=a[o].s);var g=new r(d+1),y=E(i[p-1],g,0);if(y>e){o=0;var m=0,b=y-e,w=1<<b;for(a.sort(function(t,n){return g[n.s]-g[t.s]||t.f-n.f});o<s;++o){var x=a[o].s;if(!(g[x]>e))break;m+=w-(1<<y-g[x]),g[x]=e}for(m>>=b;m>0;){var z=a[o].s;g[z]<e?m-=1<<e-g[z]++-1:++o}for(;o>=0&&m;--o){var k=a[o].s;g[k]==e&&(--g[k],++m)}y=e}return{t:new n(g),l:y}},E=function(t,n,r){return-1==t.s?Math.max(E(t.l,n,r+1),E(t.r,n,r+1)):n[t.s]=r},Z=function(t){for(var n=t.length;n&&!t[--n];);for(var e=new r(++n),i=0,o=t[0],s=1,a=function(t){e[i++]=t},u=1;u<=n;++u)if(t[u]==o&&u!=n)++s;else{if(!o&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(o),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(o);s=1,o=t[u]}return{c:e.subarray(0,i),n:n}},j=function(t,n){for(var r=0,e=0;e<n.length;++e)r+=t[e]*n[e];return r},G=function(t,n,r){var e=r.length,i=D(n+2);t[i]=e,t[i+1]=e>>8,t[i+2]=255^t[i],t[i+3]=255^t[i+1];for(var o=0;o<e;++o)t[i+o+4]=r[o];return 8*(i+4+e)},$=function(t,n,e,a,u,h,f,c,l,p,v){O(n,v++,e),++u[256];for(var d=q(u,15),g=d.t,x=d.l,k=q(h,15),M=k.t,S=k.l,A=Z(g),D=A.c,C=A.n,T=Z(M),I=T.c,U=T.n,E=new r(19),$=0;$<D.length;++$)++E[31&D[$]];for($=0;$<I.length;++$)++E[31&I[$]];for(var L=q(E,7),B=L.t,H=L.l,N=19;N>4&&!B[s[N-1]];--N);var P,V,Y,J,K=p+5<<3,Q=j(u,m)+j(h,b)+f,R=j(u,g)+j(h,M)+f+14+3*N+j(E,B)+2*E[16]+3*E[17]+7*E[18];if(l>=0&&K<=Q&&K<=R)return G(n,v,t.subarray(l,l+p));if(O(n,v,1+(R<Q)),v+=2,R<Q){P=y(g,x,0),V=g,Y=y(M,S,0),J=M;var W=y(B,H,0);for(O(n,v,C-257),O(n,v+5,U-1),O(n,v+10,N-4),v+=14,$=0;$<N;++$)O(n,v+3*$,B[s[$]]);v+=3*N;for(var X=[D,I],_=0;_<2;++_){var tt=X[_];for($=0;$<tt.length;++$)O(n,v,W[rt=31&tt[$]]),v+=B[rt],rt>15&&(O(n,v,tt[$]>>5&127),v+=tt[$]>>12)}}else P=w,V=m,Y=z,J=b;for($=0;$<c;++$){var nt=a[$];if(nt>255){var rt;F(n,v,P[257+(rt=nt>>18&31)]),v+=V[rt+257],rt>7&&(O(n,v,nt>>23&31),v+=i[rt]);var et=31&nt;F(n,v,Y[et]),v+=J[et],et>3&&(F(n,v,nt>>5&8191),v+=o[et])}else F(n,v,P[nt]),v+=V[nt]}return F(n,v,P[256]),v+V[256]},L=new e([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),B=new n(0),H=function(t,s,a,u,h,c){var l=null==c.z?t.length:c.z,v=new n(u+l+5*(1+Math.ceil(l/7e3))+h),d=v.subarray(u,v.length-h),g=c.l,y=7&(c.r||0),m=c.w||0;if(s){y&&(d[0]=c.r>>3);for(var b=L[s-1],w=b>>13,x=8191&b,z=(1<<a)-1,k=c.p||new r(32768),M=c.h||new r(z+1),S=Math.ceil(a/3),A=2*S,T=function(n){return(t[n]^t[n+1]<<S^t[n+2]<<A)&z},I=new e(25e3),U=new r(288),O=new r(32),F=0,q=0,E=c.i||0,Z=0,j=m;E+2<l;++E){var B=T(E),H=32767&E,N=M[B];if(k[H]=N,M[B]=H,m<=E){var P=l-E;if((F>7e3||Z>24576)&&(P>423||!g)){y=$(t,d,0,I,U,O,q,Z,j,E-j,y),Z=F=q=0,j=E;for(var V=0;V<286;++V)U[V]=0;for(V=0;V<30;++V)O[V]=0}var Y=2,J=0,K=x,Q=H-N&32767;if(P>2&&B==T(E-Q))for(var R=Math.min(w,P)-1,W=Math.min(32767,E),X=Math.min(258,P);Q<=W&&--K&&H!=N;){if(t[E+Y]==t[E+Y-Q]){for(var _=0;_<X&&t[E+_]==t[E+_-Q];++_);if(_>Y){if(Y=_,J=Q,_>R)break;var tt=Math.min(Q,_-2),nt=0;for(V=0;V<tt;++V){var rt=E-Q+V&32767,et=rt-k[rt]&32767;et>nt&&(nt=et,N=rt)}}}Q+=(H=N)-(N=k[H])&32767}if(J){I[Z++]=268435456|f[Y]<<18|p[J];var it=31&f[Y],ot=31&p[J];q+=i[it]+o[ot],++U[257+it],++O[ot],m=E+Y,++F}else I[Z++]=t[E],++U[t[E]]}}for(E=Math.max(E,m);E<l;++E)I[Z++]=t[E],++U[t[E]];y=$(t,d,g,I,U,O,q,Z,j,E-j,y),g||(c.r=7&y|d[y/8|0]<<3,y-=7,c.h=M,c.p=k,c.i=E)}else{var st=Math.max(l,m+g);for(E=m;E<st;E+=65535){var at=E+65535;at>=l&&(d[y/8|0]=g,at=l),y=G(d,y+1,t.subarray(E,at))}c.i=l}return C(v,0,u+D(y)+h)},N=function(){for(var t=new Int32Array(256),n=0;n<256;++n){for(var r=n,e=9;--e;)r=(1&r&&-306674912)^r>>>1;t[n]=r}return t}(),P=function(){var t=-1;return{p:function(n){for(var r=t,e=0;e<n.length;++e)r=N[255&r^n[e]]^r>>>8;t=r},d:function(){return~t}}},V=function(){var t=1,n=0;return{p:function(r){for(var e=t,i=n,o=0|r.length,s=0;s!=o;){for(var a=Math.min(s+2655,o);s<a;++s)i+=e+=r[s];e=(65535&e)+15*(e>>16),i=(65535&i)+15*(i>>16)}t=e,n=i},d:function(){return(255&(t%=65521))<<24|(65280&t)<<8|(255&(n%=65521))<<8|n>>8}}},Y=function(t,r,e,i,o){if(!o&&(o={l:1},r.dictionary)){var s=r.dictionary.subarray(-32768),a=new n(s.length+t.length);a.set(s),a.set(t,s.length),t=a,o.w=s.length}return H(t,null==r.level?6:r.level,null==r.mem?o.l?Math.ceil(1.5*Math.max(8,Math.min(13,Math.log(t.length)))):20:12+r.mem,e,i,o)},J=function(t,n){var r={};for(var e in t)r[e]=t[e];for(var e in n)r[e]=n[e];return r},K=function(t,n,r){for(var e=t(),i=""+t,o=i.slice(i.indexOf("[")+1,i.lastIndexOf("]")).replace(/\s+/g,"").split(","),s=0;s<e.length;++s){var a=e[s],u=o[s];if("function"==typeof a){n+=";"+u+"=";var h=""+a;if(a.prototype)if(-1!=h.indexOf("[native code]")){var f=h.indexOf(" ",8)+1;n+=h.slice(f,h.indexOf("(",f))}else for(var c in n+=h,a.prototype)n+=";"+u+".prototype."+c+"="+a.prototype[c];else n+=h}else r[u]=a}return n},Q=[],R=function(n,r,e,i,o){if(!Q[i]){for(var s="",a={},u=0;u<n.length;++u)s=K(n[u],s,a);Q[i]={c:s,e:a}}var h=J({},Q[i].e);return(0,t.default)(Q[i].c+";$x$="+e+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];"+r+"}",i,h,o)},W=function(){return[n,r,e,i,o,s,h,l,x,k,v,T,y,M,S,A,D,C,I,U,At,et,it]},X=function(){return[n,r,e,i,o,s,f,p,w,m,z,b,v,L,B,y,O,F,q,E,Z,j,G,$,D,C,H,Y,zt,et]},_=function(){return[lt,dt,ft,P,N]},tt=function(){return[pt,vt]},nt=function(){return[gt,ft,V]},rt=function(){return[yt]},et=function(t){return postMessage(t,[t.buffer])},it=function(t){return t&&{out:t.size&&new n(t.size),dictionary:t.dictionary}},ot=function(t,n,r,e,i,o){var s=R(r,"onmessage=$x$",e,i,function(t,n){s.terminate(),o(t,n)});return s.postMessage([t,n],n.consume?[t.buffer]:[]),function(){s.terminate()}},st=function(t,n,r,e,i,o,s){var a=0,u=R(t,"var s;onmessage=function(e){var m=e.data;Array.isArray(m)?m[0]?(s.push(m[0],m[1]),postMessage([m[0].length])):s.flush(m[1]):(s=$x$(m)).ondata=function(d,f){postMessage([d,f],[d.buffer])}}",e,i,function(t,r){n.ondata||I(5),t?(u.terminate(),n.ondata(t,null,null)):Array.isArray(r)?1==r.length?(n.queuedSize-=r[0],n.ondrain&&n.ondrain(r[0]),3!=a||n.queuedSize||u.terminate()):(r[1]&&(a|=2),n.ondata(t,r[0],r[1])):s(r)});u.postMessage(r),n.queuedSize=0,n.push=function(t,r){n.ondata||I(5),a&&n.ondata(I(4,0,1),null,null),n.queuedSize+=t.length,r&&(a|=1),u.postMessage([t,r],"[object ArrayBuffer]"==Object.prototype.toString.call(t.buffer)?[t.buffer]:[])},n.terminate=function(){u.terminate()},o&&(n.flush=function(t){u.postMessage([0,t])})},at=function(t,n){return t[n]|t[n+1]<<8},ut=function(t,n){return(t[n]|t[n+1]<<8|t[n+2]<<16|t[n+3]<<24)>>>0},ht=function(t,n){return ut(t,n)+4294967296*ut(t,n+4)},ft=function(t,n,r){for(;r;++n)t[n]=r,r>>>=8},ct=function(t,n,r){for(;r;++n)r-=t[n]=r%256,r/=256},lt=function(t,n){var r=n.filename;if(t[0]=31,t[1]=139,t[2]=8,t[8]=n.level<2?4:9==n.level?2:0,t[9]=3,0!=n.mtime&&ft(t,4,Math.floor(new Date(n.mtime||Date.now())/1e3)),r){t[3]=8;for(var e=0;e<=r.length;++e)t[e+10]=r.charCodeAt(e)}},pt=function(t){31==t[0]&&139==t[1]&&8==t[2]||I(6,"invalid gzip data");var n=t[3],r=10;4&n&&(r+=2+(t[10]|t[11]<<8));for(var e=(n>>3&1)+(n>>4&1);e>0;e-=!t[r++]);return r+(2&n)},vt=function(t){var n=t.length;return(t[n-4]|t[n-3]<<8|t[n-2]<<16|t[n-1]<<24)>>>0},dt=function(t){return 10+(t.filename?t.filename.length+1:0)},gt=function(t,n){var r=n.level,e=0==r?0:r<6?1:9==r?3:2;if(t[0]=120,t[1]=e<<6|(n.dictionary&&32),t[1]|=31-(t[0]<<8|t[1])%31,n.dictionary){var i=V();i.p(n.dictionary),ft(t,2,i.d())}},yt=function(t,n){return(8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31)&&I(6,"invalid zlib data"),(t[1]>>5&1)==+!n&&I(6,"invalid zlib data: "+(32&t[1]?"need":"unexpected")+" dictionary"),2+(t[1]>>3&4)};function mt(t,n){return"function"==typeof t&&(n=t,t={}),this.ondata=n,t}var bt=function(){function t(t,r){if("function"==typeof t&&(r=t,t={}),this.ondata=r,this.o=t||{},this.s={l:0,z:0},this.b=new n(98304),this.o.dictionary){var e=this.o.dictionary.subarray(-32768);this.b.set(e),this.s.z=this.s.w=e.length}}return t.prototype.p=function(t,n){this.ondata(Y(t,this.o,0,0,this.s),n)},t.prototype.push=function(t,r){this.ondata||I(5),this.s.l&&I(4);var e=t.length+this.s.z;if(e>this.b.length){if(e>2*this.b.length-32768){var i=new n(-32768&e);i.set(this.b.subarray(0,this.s.z)),this.b=i}var o=this.b.length-this.s.z;this.b.set(t.subarray(0,o),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(t.subarray(o),32768),this.s.z=t.length-o+32768,this.s.i=32766,this.s.w=32768}else this.b.set(t,this.s.z),this.s.z+=t.length;this.s.l=1&r,(this.s.z>this.s.w+8191||r)&&(this.p(this.b,r||!1),this.s.w=this.s.i,this.s.i-=2),r&&(this.s=this.o={l:1},this.b=B)},t.prototype.flush=function(t){if(this.ondata||I(5),this.s.l&&I(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,t){var r=new n(6);r[0]=this.s.r>>3;var e=G(r,1+(7&this.s.r),B);this.s.r=0,this.ondata(r.subarray(0,e>>3),!1)}},t}();_e.Deflate=bt;var wt=function(){return function(t,n){st([X,function(){return[bt]}],this,mt.call(this,t,n),function(t){return new bt(t)},6,1)}}();function xt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),ot(t,n,[X],function(t){return et(zt(t.data[0],t.data[1]))},0,r)}function zt(t,n){return Y(t,n||{},0,0)}_e.AsyncDeflate=wt;var kt=function(){function t(t,r){"function"==typeof t&&(r=t,t={}),this.ondata=r;var e=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:e?e.length:0},this.o=new n(32768),this.p=new n(0),e&&this.o.set(e)}return t.prototype.e=function(t){if(this.ondata||I(5),this.d&&I(4),this.p.length){if(t.length){var r=new n(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}}else this.p=t},t.prototype.c=function(t){this.s.i=+(this.d=t||!1);var r=this.s.b,e=U(this.p,this.s,this.o);if(this.ondata(C(e,r,this.s.b),this.d),this.o=new n(e.buffer,e.byteOffset),this.s.b>262144){var i=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new n(524288)),this.o.set(i),this.s.b=32768}this.p=C(this.p,this.s.p/8|0),this.s.p&=7},t.prototype.push=function(t,n){this.e(t),this.c(n)},t}();_e.Inflate=kt;var Mt=function(){return function(t,n){st([W,function(){return[kt]}],this,mt.call(this,t,n),function(t){return new kt(t)},7,0)}}();function St(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),ot(t,n,[W],function(t){return et(At(t.data[0],it(t.data[1])))},1,r)}function At(t,n){return U(t,{i:2},n&&n.out,n&&n.dictionary)}_e.AsyncInflate=Mt;var Dt=function(){function t(t,n){this.c=P(),this.l=0,this.v=1,bt.call(this,t,n)}return t.prototype.push=function(t,n){this.c.p(t),this.l+=t.length,bt.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){var r=Y(t,this.o,this.v&&dt(this.o),n&&8,this.s);this.v&&(lt(r,this.o),this.v=0),n&&(ft(r,r.length-8,this.c.d()),ft(r,r.length-4,this.l)),this.ondata(r,n)},t.prototype.flush=function(t){bt.prototype.flush.call(this,t)},t}();_e.Gzip=Dt,_e.Compress=Dt;var Ct=function(){return function(t,n){st([X,_,function(){return[bt,Dt]}],this,mt.call(this,t,n),function(t){return new Dt(t)},8,1)}}();function Tt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),ot(t,n,[X,_,function(){return[It]}],function(t){return et(It(t.data[0],t.data[1]))},2,r)}function It(t,n){n||(n={});var r=P(),e=t.length;r.p(t);var i=Y(t,n,dt(n),8),o=i.length;return lt(i,n),ft(i,o-8,r.d()),ft(i,o-4,e),i}_e.AsyncGzip=Ct,_e.AsyncCompress=Ct;var Ut=function(){function t(t,n){this.v=1,this.r=0,kt.call(this,t,n)}return t.prototype.push=function(t,r){for(;;){if(kt.prototype.e.call(this,t),this.r+=t.length,this.v){var e=this.p.subarray(this.v-1),i=e.length>3?pt(e):4;if(i>e.length){if(!r)return}else this.v>1&&this.onmember&&this.onmember(this.r-e.length);this.p=e.subarray(i),this.v=0}if(kt.prototype.c.call(this,0),!this.s.f||this.s.l)break;this.v=D(this.s.p)+9,this.s={i:0},this.o=new n(0),t=new n(0)}r&&kt.prototype.c.call(this,r)},t}();_e.Gunzip=Ut;var Ot=function(){return function(t,n){var r=this;st([W,tt,function(){return[kt,Ut]}],this,mt.call(this,t,n),function(t){var n=new Ut(t);return n.onmember=function(t){return postMessage(t)},n},9,0,function(t){return r.onmember&&r.onmember(t)})}}();function Ft(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),ot(t,n,[W,tt,function(){return[qt]}],function(t){return et(qt(t.data[0],t.data[1]))},3,r)}function qt(t,r){var e=pt(t),i=t.length-e-8,o=vt(t);return(i<0||o>1032*i)&&I(6,"invalid gzip data"),U(t.subarray(e,-8),{i:2},r&&r.out||new n(o),r&&r.dictionary)}_e.AsyncGunzip=Ot;var Et=function(){function t(t,n){this.c=V(),this.v=1,bt.call(this,t,n)}return t.prototype.push=function(t,n){this.c.p(t),bt.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){var r=Y(t,this.o,this.v&&(this.o.dictionary?6:2),n&&4,this.s);this.v&&(gt(r,this.o),this.v=0),n&&ft(r,r.length-4,this.c.d()),this.ondata(r,n)},t.prototype.flush=function(t){bt.prototype.flush.call(this,t)},t}();_e.Zlib=Et;var Zt=function(){return function(t,n){st([X,nt,function(){return[bt,Et]}],this,mt.call(this,t,n),function(t){return new Et(t)},10,1)}}();function jt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),ot(t,n,[X,nt,function(){return[Gt]}],function(t){return et(Gt(t.data[0],t.data[1]))},4,r)}function Gt(t,n){n||(n={});var r=V();r.p(t);var e=Y(t,n,n.dictionary?6:2,4);return gt(e,n),ft(e,e.length-4,r.d()),e}_e.AsyncZlib=Zt;var $t=function(){function t(t,n){kt.call(this,t,n),this.v=t&&t.dictionary?2:1}return t.prototype.push=function(t,n){if(kt.prototype.e.call(this,t),this.v){if(this.p.length<6&&!n)return;this.p=this.p.subarray(yt(this.p,this.v-1)),this.v=0}n&&(this.p.length<4&&I(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),kt.prototype.c.call(this,n)},t}();_e.Unzlib=$t;var Lt=function(){return function(t,n){st([W,rt,function(){return[kt,$t]}],this,mt.call(this,t,n),function(t){return new $t(t)},11,0)}}();function Bt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),ot(t,n,[W,rt,function(){return[Ht]}],function(t){return et(Ht(t.data[0],it(t.data[1])))},5,r)}function Ht(t,n){return U(t.subarray(yt(t,n&&n.dictionary),-4),{i:2},n&&n.out,n&&n.dictionary)}_e.AsyncUnzlib=Lt;var Nt=function(){function t(t,n){this.o=mt.call(this,t,n)||{},this.G=Ut,this.I=kt,this.Z=$t}return t.prototype.i=function(){var t=this;this.s.ondata=function(n,r){t.ondata(n,r)}},t.prototype.push=function(t,r){if(this.ondata||I(5),this.s)this.s.push(t,r);else{if(this.p&&this.p.length){var e=new n(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length),this.p=e}else this.p=t;(this.p.length>2||r)&&(this.s=31==this.p[0]&&139==this.p[1]&&8==this.p[2]?new this.G(this.o):8!=(15&this.p[0])||this.p[0]>>4>7||(this.p[0]<<8|this.p[1])%31?new this.I(this.o):new this.Z(this.o),this.i(),this.s.push(this.p,r),this.p=null)}},t}();_e.Decompress=Nt;var Pt=function(){function t(t,n){Nt.call(this,t,n),this.queuedSize=0,this.G=Ot,this.I=Mt,this.Z=Lt}return t.prototype.i=function(){var t=this;this.s.ondata=function(n,r,e){t.ondata(n,r,e)},this.s.ondrain=function(n){t.queuedSize-=n,t.ondrain&&t.ondrain(n)}},t.prototype.push=function(t,n){this.queuedSize+=t.length,Nt.prototype.push.call(this,t,n)},t}();function Vt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),31==t[0]&&139==t[1]&&8==t[2]?Ft(t,n,r):8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31?St(t,n,r):Bt(t,n,r)}function Yt(t,n){return 31==t[0]&&139==t[1]&&8==t[2]?qt(t,n):8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31?At(t,n):Ht(t,n)}_e.AsyncDecompress=Pt;var Jt=function(t,r,e,i){for(var o in t){var s=t[o],a=r+o,u=i;Array.isArray(s)&&(u=J(i,s[1]),s=s[0]),ArrayBuffer.isView(s)?e[a]=[s,u]:(e[a+="/"]=[new n(0),u],Jt(s,a,e,i))}},Kt="undefined"!=typeof TextEncoder&&new TextEncoder,Qt="undefined"!=typeof TextDecoder&&new TextDecoder,Rt=0;try{Qt.decode(B,{stream:!0}),Rt=1}catch(t){}var Wt=function(t){for(var n="",r=0;;){var e=t[r++],i=(e>127)+(e>223)+(e>239);if(r+i>t.length)return{s:n,r:C(t,r-1)};i?3==i?(e=((15&e)<<18|(63&t[r++])<<12|(63&t[r++])<<6|63&t[r++])-65536,n+=String.fromCharCode(55296|e>>10,56320|1023&e)):n+=String.fromCharCode(1&i?(31&e)<<6|63&t[r++]:(15&e)<<12|(63&t[r++])<<6|63&t[r++]):n+=String.fromCharCode(e)}},Xt=function(){function t(t){this.ondata=t,Rt?this.t=new TextDecoder:this.p=B}return t.prototype.push=function(t,r){if(this.ondata||I(5),r=!!r,this.t)return this.ondata(this.t.decode(t,{stream:!0}),r),void(r&&(this.t.decode().length&&I(8),this.t=null));this.p||I(4);var e=new n(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length);var i=Wt(e),o=i.s,s=i.r;r?(s.length&&I(8),this.p=null):this.p=s,this.ondata(o,r)},t}();_e.DecodeUTF8=Xt;var _t=function(){function t(t){this.ondata=t,this.p=""}return t.prototype.push=function(t,n){if(this.ondata||I(5),this.d&&I(4),(t=this.p+t)&&!n){var r=t.length-(55296==(64512&t.charCodeAt(t.length-1)));this.p=t.slice(r),t=t.slice(0,r)}this.ondata(tn(t),this.d=n||!1)},t}();function tn(t,r){if(r){for(var e=new n(t.length),i=0;i<t.length;++i)e[i]=t.charCodeAt(i);return e}if(Kt)return Kt.encode(t);var o=t.length,s=new n(t.length+(t.length>>1)),a=0,u=function(t){s[a++]=t};for(i=0;i<o;++i){if(a+5>s.length){var h=new n(a+8+(o-i<<1));h.set(s),s=h}var f=t.charCodeAt(i);f<128||r?u(f):f<2048?(u(192|f>>6),u(128|63&f)):f>55295&&f<57344?(u(240|(f=65536+((1023&f)<<10)|1023&t.charCodeAt(++i))>>18),u(128|f>>12&63),u(128|f>>6&63),u(128|63&f)):(u(224|f>>12),u(128|f>>6&63),u(128|63&f))}return C(s,0,a)}function nn(t,n){if(n){for(var r="",e=0;e<t.length;e+=16384)r+=String.fromCharCode.apply(null,t.subarray(e,e+16384));return r}if(Qt)return Qt.decode(t);var i=Wt(t),o=i.s;return(r=i.r).length&&I(8),o}_e.EncodeUTF8=_t;var rn=function(t){return 1==t?3:t<6?2:9==t?1:0},en=function(t,n){return n+30+at(t,n+26)+at(t,n+28)},on=function(t,n,r){return n?nn(t):r?r(t):nn(t,!0)},sn=function(t){return new Date(1980+(t>>25),(t>>21&15)-1,t>>16&31,t>>11&31,t>>5&63,(31&t)<<1)},an=function(t,n,r){var e=at(t,n+28),i=at(t,n+30),o=on(t.subarray(n+46,n+46+e),2048&at(t,n+8),r),s=n+46+e,a=un(t,s,i,ut(t,n+20),ut(t,n+24),ut(t,n+42)),u=a[0],h=a[1],f=a[2];return[at(t,n+10),sn(ut(t,n+12)),u,h,o,s+i+at(t,n+32),ut(t,n+38),f]},un=function(t,n,r,e,i,o){var s=4294967295==e,a=4294967295==i,u=4294967295==o,h=n+r;if(s+a+u)for(;n+4<h;n+=4+at(t,n+2))if(1==at(t,n))return[s?ht(t,n+4+8*a):e,a?ht(t,n+4):i,u?ht(t,n+4+8*(a+s)):o,1];return[e,i,o,0]},hn=function(t){var n=0;if(t)for(var r in t)n+=t[r].length+4;return n>65535&&I(9),n},fn=function(t,n,r){return Math.max(t,n,r)>4294967295?r<0?20:28:0},cn=function(t,r,e,i,o,s,a,u){var h=i.length,f=u&&u.length,c=e.extra,l=e.size;c&&c[1]&&I(9),ft(t,r,a>=0?33639248:67324752),r+=4,a>=0&&(t[r++]=20,t[r++]=e.os),t[r]=20,r+=2,t[r++]=e.flag<<1|(s<0&&8),t[r++]=o&&8,t[r++]=e.compression,t[r++]=e.compression>>8;var p=new Date(null==e.mtime?Date.now():e.mtime),v=p.getFullYear()-1980;if((v<0||v>119)&&I(10),ft(t,r,v<<25|p.getMonth()+1<<21|p.getDate()<<16|p.getHours()<<11|p.getMinutes()<<5|p.getSeconds()>>1),r+=4,s>=0){var d=fn(l,s,a);if(d){var g=new n(d-4);c=J(c||{},{1:g}),ct(g,0,l),ct(g,8,s),a>=0&&(ct(g,16,a),a=4294967295),l=s=4294967295}ft(t,r,e.crc),ft(t,r+4,s),ft(t,r+8,l)}for(var y in ft(t,r+12,h),ft(t,r+14,hn(c)),r+=16,a>=0&&(ft(t,r,f),ft(t,r+6,e.attrs),ft(t,r+10,a),r+=14),t.set(i,r),r+=h,c){var m=c[y],b=m.length;ft(t,r,+y),ft(t,r+2,b),t.set(m,r+4),r+=4+b}return f&&(t.set(u,r),r+=f),r},ln=function(t,n){return t>65535||n>4294967295?98:22},pn=function(t,n,r,e,i,o){(e>65535||o>4294967295)&&(ft(t,n,101075792),t[n+4]=44,t[n+12]=t[n+14]=45,ct(t,n+24,e),ct(t,n+32,e),ct(t,n+40,i),ct(t,n+48,o),ft(t,n+56,117853008),ct(t,n+64,n+r),t[n+72]=1,e=65535,i=o=4294967295,n+=76),ft(t,n,101010256),ft(t,n+8,e),ft(t,n+10,e),ft(t,n+12,i),ft(t,n+16,o)},vn=function(){function t(t){this.filename=t,this.c=P(),this.size=0,this.compression=0}return t.prototype.process=function(t,n){this.ondata(null,t,n)},t.prototype.push=function(t,n){this.ondata||I(5),this.c.p(t),this.size+=t.length,n&&(this.crc=this.c.d()),this.process(t,n||!1)},t}();_e.ZipPassThrough=vn;var dn=function(){function t(t,n){var r=this;n||(n={}),vn.call(this,t),this.d=new bt(n,function(t,n){r.ondata(null,t,n)}),this.compression=8,this.flag=rn(n.level)}return t.prototype.process=function(t,n){try{this.d.push(t,n)}catch(t){this.ondata(t,null,null)}},t.prototype.push=function(t,n){vn.prototype.push.call(this,t,n)},t}();_e.ZipDeflate=dn;var gn=function(){function t(t,n){var r=this;n||(n={}),vn.call(this,t),this.d=new wt(n,function(t,n,e){r.ondata(t,n,e)}),this.compression=8,this.flag=rn(n.level),this.terminate=this.d.terminate}return t.prototype.process=function(t,n){this.d.push(t,n)},t.prototype.push=function(t,n){vn.prototype.push.call(this,t,n)},t}();_e.AsyncZipDeflate=gn;var yn=function(){function t(t){this.ondata=t,this.u=[],this.d=1}return t.prototype.add=function(t){var r=this;this.ondata||I(5);try{2&this.d&&I(4+8*(1&this.d));var e=tn(t.filename),i=e.length,o=t.comment,s=o&&tn(o),a=s?s.length:0,u=i!=t.filename.length||s&&o.length!=a,h=i+hn(t.extra)+30;i>65535&&I(11),a>65535&&I(15);var f=new n(h);cn(f,0,t,e,u,-1,-1);var c=[f],l=function(){for(var t=0,n=c;t<n.length;t++)r.ondata(null,n[t],!1);c=[]},p=this.d;this.d=0;var v=this.u.length,d=J(t,{f:e,u:u,o:s,t:function(){t.terminate&&t.terminate()},r:function(){if(l(),p){var t=r.u[v+1];t?Mn(t.r):r.d=1}p=1}}),g=0;t.ondata=function(e,i,o){if(e)r.ondata(e,i,o),r.terminate();else if(g+=i.length,c.push(i),o){var s=Math.max(g,t.size)>4294967295,a=new n(s?24:16);ft(a,0,134695760),ft(a,4,t.crc),ct(a,8,g),ct(a,s?16:12,t.size),c.push(a),d.c=g,d.b=h+g+a.length,d.crc=t.crc,d.size=t.size,p&&d.r(),p=1}else p&&l()},this.u.push(d)}catch(t){this.ondata(t,null,null)}},t.prototype.end=function(){var t=this;2&this.d?this.ondata(I(4+8*(1&this.d),0,1),null,null):(this.d?this.e():this.u.push({r:function(){1&t.d&&(t.u.splice(-1,1),t.e())},t:function(){}}),this.d=3)},t.prototype.e=function(){for(var t=0,r=0,e=0,i=0,o=0,s=this.u;o<s.length;o++)e+=46+(f=s[o]).f.length+hn(f.extra)+fn(f.size,f.c,i)+(f.o?f.o.length:0),i+=f.b;for(var a=new n(e+ln(this.u.length,i)),u=0,h=this.u;u<h.length;u++){var f;t=cn(a,t,f=h[u],f.f,f.u,f.c,r,f.o),r+=f.b}pn(a,t,i,this.u.length,e,r),this.ondata(null,a,!0),this.d=2},t.prototype.terminate=function(){for(var t=0,n=this.u;t<n.length;t++)n[t].t();this.d=2},t}();function mn(t,r,e){e||(e=r,r={}),"function"!=typeof e&&I(7);var i=Object.create(null);Jt(t,"",i,r);var o=Object.keys(i),s=o.length,a=0,u=0,h=s,f=Array(s),c=[],l=function(){for(var t=0;t<c.length;++t)c[t]()},p=function(t,n){Mn(function(){e(t,n)})};Mn(function(){p=e});var v=function(){for(var t=new n(u+ln(h,a)),r=a,e=u-a,i=0;i<h;++i){var o=f[i];try{t.set(o.c,cn(t,o.o,o,o.f,o.u,o.c.length,-1)),a=cn(t,a,o,o.f,o.u,o.c.length,o.o,o.m)}catch(t){return p(t,null)}}pn(t,a,0,f.length,e,r),p(null,t)};s||v();for(var d,g=function(t){var n=o[t],r=i[n],e=r[0],g=r[1],y=P(),m=e.length;y.p(e);var b,w=tn(n),x=w.length,z=g.comment,k=z&&tn(z),M=k?k.length:0,S=0==g.level?0:8,A=function(r,e){if(r)t=h,l(),p(r,null);else{var i=e.length;f[t]=J(g,{size:m,crc:y.d(),c:e,f:w,m:k,u:x!=n.length||k&&z.length!=M,o:a,compression:S});var o=30+x+b+fn(m,i,-1)+i;u+=o+46+x+b+fn(m,i,a)+M,a+=o,--s||v()}};try{b=hn(g.extra),x>65535&&I(11),M>65535&&I(15),S?m<16e4?Mn(function(){try{A(null,zt(e,g))}catch(t){A(t,null)}}):c.push(xt(e,g,A)):A(null,e)}catch(t){A(t,null)}d=t},y=0;y<h;++y)g(y),y=d;return l}function bn(t,r){r||(r={});var e=Object.create(null),i=[];Jt(t,"",e,r);var o=0,s=0;for(var a in e){var u=e[a],h=u[0],f=u[1],c=0==f.level?0:8,l=(S=tn(a)).length,p=f.comment,v=p&&tn(p),d=v?v.length:0,g=hn(f.extra);l>65535&&I(11),d>65535&&I(15);var y=c?zt(h,f):h,m=y.length,b=P();b.p(h),i.push(J(f,{size:h.length,crc:b.d(),c:y,f:S,m:v,u:l!=a.length||v&&p.length!=d,o:o,compression:c}));var w=30+l+g+fn(h.length,m,-1)+m;s+=w+46+l+g+fn(h.length,m,o)+d,o+=w}for(var x=new n(s+ln(i.length,o)),z=o,k=s-o,M=0;M<i.length;++M){var S;x.set((S=i[M]).c,cn(x,S.o,S,S.f,S.u,S.c.length,-1)),o=cn(x,o,S,S.f,S.u,S.c.length,S.o,S.m)}return pn(x,o,0,i.length,k,z),x}_e.Zip=yn;var wn=function(){function t(){}return t.prototype.push=function(t,n){this.ondata(null,t,n)},t.compression=0,t}();_e.UnzipPassThrough=wn;var xn=function(){function t(){var t=this;this.i=new kt(function(n,r){t.ondata(null,n,r)})}return t.prototype.push=function(t,n){try{this.i.push(t,n)}catch(t){this.ondata(t,null,null)}},t.compression=8,t}();_e.UnzipInflate=xn;var zn=function(){function t(t,n){var r=this;n<32e4?this.i=new kt(function(t,n){r.ondata(null,t,n)}):(this.i=new Mt(function(t,n,e){r.ondata(t,n,e)}),this.terminate=this.i.terminate)}return t.prototype.push=function(t,n){this.i.terminate&&(t=C(t,0));try{this.i.push(t,n)}catch(t){this.ondata(t,null,null)}},t.compression=8,t}();_e.AsyncUnzipInflate=zn;var kn=function(){function t(t){this.onfile=t,this.k=[[]],this.o={0:wn},this.c=0,this.p=B}return t.prototype.push=function(t,r){var e=this;for(this.onfile||I(5),this.p||I(4);;)if(this.c>0){var i=Math.min(this.c,t.length),o=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(o,!this.c):this.k[0].push(o),!(t=t.subarray(i)).length)break}else{var s=0,a=0,u=void 0,h=void 0;this.p.length?t.length?((h=new n(this.p.length+t.length)).set(this.p),h.set(t,this.p.length)):h=this.p:h=t;for(var f=h.length,c=this.c,l=c&&this.d,p=function(){var t=ut(h,a);if(67324752==t){s=1,u=a,v.d=null,v.c=0;var n=at(h,a+6),r=at(h,a+8),i=2048&n,o=8&n,l=at(h,a+26),p=at(h,a+28);if(f>a+30+l+p){var d=[];v.k[1]=v.k[0],v.k[0]=d,s=2;var g,y=sn(ut(h,a+10)),m=ut(h,a+18),b=ut(h,a+22),w=on(h.subarray(a+30,a+=30+l),i,v.filenameDecoder),x=un(h,a,p,m,b,0),z=x[0],k=x[1];o&&(z=-1-x[3]),a+=p,v.c=z;var M={name:w,compression:r,mtime:y,start:function(){if(M.ondata||I(5),z){var t=e.o[r];t||M.ondata(I(14,"unknown compression type "+r,1),null,null),(g=z<0?new t(w):new t(w,z,k)).ondata=function(t,n,r){M.ondata(t,n,r)};for(var n=0,i=d;n<i.length;n++)g.push(i[n],!1);e.k[0]==d&&e.c?e.d=g:g.push(B,!0)}else M.ondata(null,B,!0)},terminate:function(){g&&g.terminate&&g.terminate()}};z>=0&&(M.size=z,M.originalSize=k),v.onfile(M)}return"break"}if(c){if(134695760==t)return u=a+=12+(-2==c&&8),s=3,v.c=0,"break";if(33639248==t)return u=a,s=3,v.c=0,"break"}},v=this;a<f-4&&"break"!==p();++a);if(this.p=B,c<0){var d=h.subarray(0,s?u-12-(-2==c&&8)-(134695760==ut(h,u-16)&&4):a);l?l.push(d,!!s):this.k[+(2==s)].push(d)}if(t=h.subarray(a),s<2){this.p=t;break}}r&&(this.c&&I(13),this.p=null)},t.prototype.register=function(t){this.o[t.compression]=t},t}();_e.Unzip=kn;var Mn="function"==typeof queueMicrotask?queueMicrotask:"function"==typeof setTimeout?setTimeout:function(t){t()};function Sn(t,r,e){e||(e=r,r={}),"function"!=typeof e&&I(7);var i=[],o=function(){for(var t=0;t<i.length;++t)i[t]()},s=Object.create(null),a=function(t,n){Mn(function(){e(t,n)})};Mn(function(){a=e});for(var u=t.length,h=u-22;101010256!=ut(t,h);--h)if(h<0||u-h>65558)return a(I(13,0,1),null),o;var f=at(t,h+8),c=ut(t,h+16);if(117853008==ut(t,h-20)){var l=ht(t,h-12);101075792==ut(t,l)&&(f=ut(t,l+32),c=ht(t,l+48))}if(f)for(var p,v=f,d=r&&r.filter,g=r&&r.filenameDecoder,y=function(r){var e,h=function(t,n){t?(r=v,o(),a(t,null)):(n&&(s[e]=n),--f||a(null,s))};try{var l=an(t,c,g),y=l[0],m=l[1],b=l[2],w=l[3],x=l[4],z=l[5],k=l[6],M=en(t,l[7]);e=x,((c=z)>u||M+b>u||8==y&&w>1032*b)&&I(13),!d||d({name:e,compression:y,mtime:m,attrs:k,size:b,originalSize:w})?y?8==y?w<524288||b>.8*w?Mn(function(){try{h(null,At(t.subarray(M,M+b),{out:new n(w)}))}catch(t){h(t,null)}}):i.push(St(C(t,M,M+b),{size:w,consume:!0},h)):I(14,"unknown compression type "+y):h(null,C(t,M,M+b)):h(null,null)}catch(t){h(t,null)}p=r},m=0;m<v;++m)y(m),m=p;else a(null,s);return o}function An(t,r){for(var e=Object.create(null),i=t.length,o=i-22;101010256!=ut(t,o);--o)(o<0||i-o>65558)&&I(13);var s=at(t,o+8),a=ut(t,o+16);if(117853008==ut(t,o-20)){var u=ht(t,o-12);101075792==ut(t,u)&&(s=ut(t,u+32),a=ht(t,u+48))}if(!s)return e;for(var h=r&&r.filter,f=r&&r.filenameDecoder,c=0;c<s;++c){var l=an(t,a,f),p=l[0],v=l[1],d=l[2],g=l[3],y=l[4],m=l[5],b=l[6],w=en(t,l[7]);((a=m)>i||w+d>i||8==p&&g>1032*d)&&I(13),h&&!h({name:y,compression:p,mtime:v,attrs:b,size:d,originalSize:g})||(p?8==p?e[y]=At(t.subarray(w,w+d),{out:new n(g)}):I(14,"unknown compression type "+p):e[y]=C(t,w,w+d))}return e}return _e});
;
const categories = ['主食', '家常菜', '饮品', '烘焙', '汤羹', '甜品'];
function seed() {
  const recipes = [],
    logs = [];
  return {
    version: 2,
    recipes,
    logs,
    shopping: [],
    timers: [],
    art: {},
    links: {},
    categories: [...categories],
    theme: 'auto',
    name: 'MY LITTLE KITCHEN',
    sound: 35,
    alarm: 80,
    remind: true,
    created: Date.now(),
  };
}

;
const foodArtNames=["番茄", "胡萝卜", "土豆", "蒜", "洋葱", "白萝卜", "红薯", "姜", "南瓜", "茄子", "辣椒", "小米辣", "青辣椒", "青椒", "彩椒", "黄瓜", "西葫芦", "玉米", "莲藕", "山药", "芋头", "菠菜", "生菜", "小白菜", "油菜", "香菜", "芹菜", "大白菜", "羽衣甘蓝", "芥菜", "葱", "韭菜", "蒜苗", "芦笋", "四季豆", "豆角", "西兰花", "菜花", "包菜", "紫甘蓝", "酸菜", "豌豆", "香菇", "口蘑", "杏鲍菇", "金针菇", "木耳", "豆芽", "鸡蛋", "鸭蛋", "咸蛋黄", "鸡腿", "鸡翅", "鸡胸肉", "鸡肉", "猪肉", "五花肉", "培根", "牛肉", "牛排", "羊肉", "排骨", "火腿", "香肠", "午餐肉", "猪肉馅", "牛肉馅", "鱼", "鱼片", "三文鱼", "虾", "虾仁", "鱿鱼", "蛤蜊", "蟹柳", "海带", "紫菜", "大米", "小米", "燕麦片", "糯米", "红豆", "绿豆", "芝麻", "花生", "黄豆", "米饭", "玉米粒", "黑米", "豆腐", "黄油", "奶酪", "咖喱块", "巧克力", "冰糖", "花生酱", "意面", "面条", "米粉", "吐司", "面包", "面粉", "玉米淀粉", "白糖", "红糖", "盐", "黑胡椒", "可可粉", "抹茶粉", "红茶", "酵母", "辣椒粉", "孜然粉", "咖喱粉", "奶粉", "泡打粉", "牛奶", "淡奶油", "酸奶", "椰浆", "水", "油", "橄榄油", "花生油", "香油", "生抽", "老抽", "蚝油", "料酒", "米醋", "陈醋", "鱼露", "蜂蜜", "番茄酱", "番茄膏", "沙拉酱", "豆瓣酱", "辣椒油", "炼乳", "苹果", "橙子", "梨", "柠檬", "香蕉", "草莓", "蓝莓", "葡萄", "牛油果", "芒果", "菠萝", "西瓜", "桃子", "猕猴桃", "樱桃", "杏仁", "腰果", "核桃", "白芝麻"];const dishArtNames=["番茄肉酱意面", "浓香玉米汁", "抹茶拿铁", "红茶奶茶", "黄豆花生豆浆", "酸菜鱼", "日式咖喱鸡", "酸菜炒肉末", "咖喱排骨", "家常菜", "主食", "饮品", "烘焙", "汤羹", "甜品"];const ART={"番茄": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#d94429\" d=\"M49 23Q78 9 90 40L92 62 78 85 56 92 24 87 8 70 6 47Q10 16 49 23Z\"/><g transform=\"translate(9 1) scale(0.8) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#d94429\" d=\"M1 39L98 20Q97 99 32 85L9 69Z\"/><path fill=\"#ed9372\" d=\"M10 44L90 28Q79 84 35 76L16 65Z\"/><path fill=\"#d94429\" d=\"M33 38L62 32 55 60Z\"/><g transform=\"translate(26 54) scale(0.06 0.06) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(65 48) scale(0.06 0.06) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "胡萝卜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(-3 0) scale(0.95) rotate(-10 50 50)\"><path fill=\"#e99c36\" d=\"M14 90L31 38Q42 17 66 31L73 47 23 93Z\"/><path fill=\"#61772f\" d=\"M50 33L51 13 64 3 66 17 86 6 91 24 71 32 82 42 67 43Z\"/><path fill=\"#dc6923\" d=\"M29 52L44 57 42 63 27 58ZM49 65L61 60 56 69 48 70Z\"/></g><g transform=\"translate(30 9) scale(0.85) rotate(10 50 50)\"><path fill=\"#f78d26\" d=\"M14 90L31 38Q42 17 66 31L73 47 23 93Z\"/><path fill=\"#a5ad50\" d=\"M50 33L51 13 64 3 66 17 86 6 91 24 71 32 82 42 67 43Z\"/><path fill=\"#dc6923\" d=\"M29 52L44 57 42 63 27 58ZM49 65L61 60 56 69 48 70Z\"/></g></svg>", "土豆": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#d49b67\" d=\"M8 48Q12 26 39 24L67 13Q96 14 95 49L82 74 58 83 29 89 8 77Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><g transform=\"translate(2 14) scale(0.96 0.72) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(8 14) scale(0.88 0.64) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "蒜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#edd1a3\" d=\"M42 8L58 6 58 24Q96 43 89 70L71 87 35 91Q-15 74 27 35L43 24Z\"/><path fill=\"#fce9c3\" d=\"M44 30L34 61 42 86 27 79 25 59ZM58 31L68 58 59 88 74 80 77 60Z\"/></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#ffdf94\" d=\"M5 41Q44 69 81 15L95 46 77 81 33 91Q4 77 5 41Z\"/></g></svg>", "洋葱": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#ba6270\" d=\"M42 8L58 6 58 24Q96 43 89 70L71 87 35 91Q-15 74 27 35L43 24Z\"/><path fill=\"#fce9c3\" d=\"M44 30L34 61 42 86 27 79 25 59ZM58 31L68 58 59 88 74 80 77 60Z\"/></svg>", "白萝卜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#fce9c3\" d=\"M14 90L31 38Q42 17 66 31L73 47 23 93Z\"/><path fill=\"#61772f\" d=\"M50 33L51 13 64 3 66 17 86 6 91 24 71 32 82 42 67 43Z\"/><path fill=\"#ffdf94\" d=\"M29 52L44 57 42 63 27 58ZM49 65L61 60 56 69 48 70Z\"/></svg>", "红薯": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#993e38\" d=\"M8 48Q12 26 39 24L67 13Q96 14 95 49L82 74 58 83 29 89 8 77Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><g transform=\"translate(3 15) scale(0.94 0.7) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(6 17) scale(0.86 0.6) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "姜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 18) scale(0.65) rotate(-27 50 50)\"><path fill=\"#dba950\" d=\"M8 48Q12 26 39 24L67 13Q96 14 95 49L82 74 58 83 29 89 8 77Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(31 1) scale(0.72) rotate(19 50 50)\"><path fill=\"#dba950\" d=\"M8 48Q12 26 39 24L67 13Q96 14 95 49L82 74 58 83 29 89 8 77Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(37 41) scale(0.59) rotate(47 50 50)\"><path fill=\"#dba950\" d=\"M8 48Q12 26 39 24L67 13Q96 14 95 49L82 74 58 83 29 89 8 77Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "南瓜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(4 24) scale(0.88 0.64) rotate(0 50 50)\"><path fill=\"#f47340\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(18 18) scale(0.56 0.72) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(31 18) scale(0.28 0.72) rotate(0 50 50)\"><path fill=\"#f88722\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#61772f\" d=\"M36 23L46 6 57 9 51 24Z\"/></svg>", "茄子": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#705074\" d=\"M8 66Q14 44 39 41L64 22 83 36 72 69Q36 109 10 83Z\"/><g transform=\"translate(48 2) scale(0.54) rotate(47 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></svg>", "辣椒": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#d94429\" d=\"M8 88Q48 79 54 32Q81 11 86 42L72 65Q36 92 8 88Z\"/><path fill=\"#61772f\" d=\"M54 32L62 20 73 21 83 4 91 8 82 23 87 41 73 32 65 43Z\"/></svg>", "小米辣": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 18) scale(0.65) rotate(-27 50 50)\"><path fill=\"#d94429\" d=\"M8 88Q48 79 54 32Q81 11 86 42L72 65Q36 92 8 88Z\"/><path fill=\"#61772f\" d=\"M54 32L62 20 73 21 83 4 91 8 82 23 87 41 73 32 65 43Z\"/></g><g transform=\"translate(31 1) scale(0.72) rotate(19 50 50)\"><path fill=\"#d94429\" d=\"M8 88Q48 79 54 32Q81 11 86 42L72 65Q36 92 8 88Z\"/><path fill=\"#61772f\" d=\"M54 32L62 20 73 21 83 4 91 8 82 23 87 41 73 32 65 43Z\"/></g><g transform=\"translate(37 41) scale(0.59) rotate(47 50 50)\"><path fill=\"#d94429\" d=\"M8 88Q48 79 54 32Q81 11 86 42L72 65Q36 92 8 88Z\"/><path fill=\"#61772f\" d=\"M54 32L62 20 73 21 83 4 91 8 82 23 87 41 73 32 65 43Z\"/></g></svg>", "青辣椒": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#61772f\" d=\"M8 88Q48 79 54 32Q81 11 86 42L72 65Q36 92 8 88Z\"/><path fill=\"#61772f\" d=\"M54 32L62 20 73 21 83 4 91 8 82 23 87 41 73 32 65 43Z\"/></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#61772f\" d=\"M8 88Q48 79 54 32Q81 11 86 42L72 65Q36 92 8 88Z\"/><path fill=\"#61772f\" d=\"M54 32L62 20 73 21 83 4 91 8 82 23 87 41 73 32 65 43Z\"/></g></svg>", "青椒": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(10 19) scale(0.44 0.7) rotate(0 50 50)\"><path fill=\"#779042\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 18) scale(0.46 0.66) rotate(0 50 50)\"><path fill=\"#779042\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(29 20) scale(0.46 0.74) rotate(0 50 50)\"><path fill=\"#779042\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#465f39\" d=\"M31 31L47 21 53 5 63 8 58 22 73 27 60 36 46 29Z\"/></svg>", "彩椒": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><g transform=\"translate(10 19) scale(0.44 0.7) rotate(0 50 50)\"><path fill=\"#d94429\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 18) scale(0.46 0.66) rotate(0 50 50)\"><path fill=\"#d94429\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(29 20) scale(0.46 0.74) rotate(0 50 50)\"><path fill=\"#d94429\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#465f39\" d=\"M31 31L47 21 53 5 63 8 58 22 73 27 60 36 46 29Z\"/></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><g transform=\"translate(10 19) scale(0.44 0.7) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 18) scale(0.46 0.66) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(29 20) scale(0.46 0.74) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#465f39\" d=\"M31 31L47 21 53 5 63 8 58 22 73 27 60 36 46 29Z\"/></g></svg>", "黄瓜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#61772f\" d=\"M13 76L64 11 78 7 88 25 35 92 18 92Z\"/><g transform=\"translate(13 71) scale(0.24 0.2) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(20 75) scale(0.12 0.1) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><g transform=\"translate(9 8) scale(0.84 0.82) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(13 14) scale(0.74 0.7) rotate(0 50 50)\"><path fill=\"#cddb88\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "西葫芦": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#83a14d\" d=\"M13 76L64 11 78 7 88 25 35 92 18 92Z\"/><g transform=\"translate(13 71) scale(0.24 0.2) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(20 75) scale(0.12 0.1) rotate(0 50 50)\"><path fill=\"#83a14d\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "玉米": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#fac547\" d=\"M13 69L46 15Q74 -7 88 25L80 54 30 90Z\"/><g transform=\"translate(33 48) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 55) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(51 62) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(43 36) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(52 43) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(61 50) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(53 24) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(62 31) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 38) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(63 12) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(72 19) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(81 26) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#61772f\" d=\"M7 90L11 41 26 77 72 66 40 91Z\"/></svg>", "莲藕": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#d49b67\" d=\"M13 76L64 11 78 7 88 25 35 92 18 92Z\"/><g transform=\"translate(13 71) scale(0.24 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(20 75) scale(0.12 0.1) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><g transform=\"translate(3 3) scale(0.94 0.94) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(7 5) scale(0.88 0.88) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(0 50 50)\"><g transform=\"translate(44 11) scale(0.12 0.22) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(0 0) scale(1) rotate(51.42857142857143 50 50)\"><g transform=\"translate(44 11) scale(0.12 0.22) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(0 0) scale(1) rotate(102.85714285714286 50 50)\"><g transform=\"translate(44 11) scale(0.12 0.22) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(0 0) scale(1) rotate(154.28571428571428 50 50)\"><g transform=\"translate(44 11) scale(0.12 0.22) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(0 0) scale(1) rotate(205.71428571428572 50 50)\"><g transform=\"translate(44 11) scale(0.12 0.22) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(0 0) scale(1) rotate(257.14285714285717 50 50)\"><g transform=\"translate(44 11) scale(0.12 0.22) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(0 0) scale(1) rotate(308.57142857142856 50 50)\"><g transform=\"translate(44 11) scale(0.12 0.22) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></g></svg>", "山药": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#d49b67\" d=\"M13 76L64 11 78 7 88 25 35 92 18 92Z\"/><g transform=\"translate(13 71) scale(0.24 0.2) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(20 75) scale(0.12 0.1) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#d49b67\" d=\"M13 76L64 11 78 7 88 25 35 92 18 92Z\"/><g transform=\"translate(13 71) scale(0.24 0.2) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(20 75) scale(0.12 0.1) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "芋头": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#a66338\" d=\"M8 48Q12 26 39 24L67 13Q96 14 95 49L82 74 58 83 29 89 8 77Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><g transform=\"translate(5 5) scale(0.9 0.9) rotate(0 50 50)\"><path fill=\"#705074\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(10 8) scale(0.8 0.8) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#705074\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#705074\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#705074\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#705074\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#705074\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "菠菜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#ed9372\" d=\"M42 94L33 57 40 40 58 57 58 96Z\"/><path fill=\"#487d43\" d=\"M38 79Q13 74 6 45L8 29 34 41 25 19 34 5 56 10 65 40 77 18 96 24 92 46 61 81 49 63Z\"/></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#ed9372\" d=\"M42 94L33 57 40 40 58 57 58 96Z\"/><path fill=\"#61772f\" d=\"M38 79Q13 74 6 45L8 29 34 41 25 19 34 5 56 10 65 40 77 18 96 24 92 46 61 81 49 63Z\"/></g></svg>", "生菜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#a5ad50\" d=\"M6 35L22 33 18 9 37 6 50 20 66 6 85 9 82 23 98 29 86 53 96 64 73 77 46 94 18 71 20 60 5 55Z\"/><path fill=\"#61772f\" d=\"M12 35L41 60 34 23 57 53 75 28 62 66 86 54 63 78 48 88Z\"/></svg>", "小白菜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(-8 50 50)\"><path fill=\"#fce9c3\" d=\"M26 90L50 41 68 52 42 95Z\"/><path fill=\"#53874a\" d=\"M45 54L30 31 35 15 52 25 55 9 75 3 83 13 78 27 95 29 84 48 60 60Z\"/></g></svg>", "油菜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(-5 50 50)\"><g transform=\"translate(1 18) scale(0.65) rotate(-27 50 50)\"><path fill=\"#a5ad50\" d=\"M26 90L50 41 68 52 42 95Z\"/><path fill=\"#465f39\" d=\"M45 54L30 31 35 15 52 25 55 9 75 3 83 13 78 27 95 29 84 48 60 60Z\"/></g><g transform=\"translate(31 1) scale(0.72) rotate(19 50 50)\"><path fill=\"#a5ad50\" d=\"M26 90L50 41 68 52 42 95Z\"/><path fill=\"#465f39\" d=\"M45 54L30 31 35 15 52 25 55 9 75 3 83 13 78 27 95 29 84 48 60 60Z\"/></g><g transform=\"translate(37 41) scale(0.59) rotate(47 50 50)\"><path fill=\"#a5ad50\" d=\"M26 90L50 41 68 52 42 95Z\"/><path fill=\"#465f39\" d=\"M45 54L30 31 35 15 52 25 55 9 75 3 83 13 78 27 95 29 84 48 60 60Z\"/></g></g></svg>", "香菜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(-2 50 50)\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#fce9c3\" d=\"M26 90L50 41 68 52 42 95Z\"/><path fill=\"#96ac3c\" d=\"M45 54L30 31 35 15 52 25 55 9 75 3 83 13 78 27 95 29 84 48 60 60Z\"/></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#fce9c3\" d=\"M26 90L50 41 68 52 42 95Z\"/><path fill=\"#96ac3c\" d=\"M45 54L30 31 35 15 52 25 55 9 75 3 83 13 78 27 95 29 84 48 60 60Z\"/></g></g></svg>", "芹菜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(1 50 50)\"><path fill=\"#a5ad50\" d=\"M26 90L50 41 68 52 42 95Z\"/><path fill=\"#abc466\" d=\"M45 54L30 31 35 15 52 25 55 9 75 3 83 13 78 27 95 29 84 48 60 60Z\"/></g></svg>", "大白菜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(27 50 50)\"><g transform=\"translate(18 8) scale(0.68 0.88) rotate(0 50 50)\"><path fill=\"#dfdf93\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#a5ad50\" d=\"M20 41L15 26 26 22 29 8 45 13 52 2 68 10 68 18 83 17 86 36 75 63 39 69Z\"/><path fill=\"#f5dfae\" d=\"M38 88L25 38 48 73 48 20 61 72 76 42 68 90 53 97Z\"/></g></svg>", "羽衣甘蓝": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(7 50 50)\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#a5ad50\" d=\"M26 90L50 41 68 52 42 95Z\"/><path fill=\"#487855\" d=\"M45 54L30 31 35 15 52 25 55 9 75 3 83 13 78 27 95 29 84 48 60 60Z\"/></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#a5ad50\" d=\"M26 90L50 41 68 52 42 95Z\"/><path fill=\"#487855\" d=\"M45 54L30 31 35 15 52 25 55 9 75 3 83 13 78 27 95 29 84 48 60 60Z\"/></g></g></svg>", "芥菜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(10 50 50)\"><path fill=\"#fce9c3\" d=\"M26 90L50 41 68 52 42 95Z\"/><path fill=\"#7fa840\" d=\"M45 54L30 31 35 15 52 25 55 9 75 3 83 13 78 27 95 29 84 48 60 60Z\"/></g></svg>", "葱": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 2) scale(0.87) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M16 77L65 8 76 5 74 17 25 84Z\"/><path fill=\"#fce9c3\" d=\"M16 77L36 49 46 57 24 88Z\"/></g><g transform=\"translate(7 2) scale(0.87) rotate(9 50 50)\"><path fill=\"#61772f\" d=\"M16 77L65 8 76 5 74 17 25 84Z\"/><path fill=\"#fce9c3\" d=\"M16 77L36 49 46 57 24 88Z\"/></g><g transform=\"translate(14 2) scale(0.87) rotate(18 50 50)\"><path fill=\"#61772f\" d=\"M16 77L65 8 76 5 74 17 25 84Z\"/><path fill=\"#fce9c3\" d=\"M16 77L36 49 46 57 24 88Z\"/></g><g transform=\"translate(21 2) scale(0.87) rotate(27 50 50)\"><path fill=\"#61772f\" d=\"M16 77L65 8 76 5 74 17 25 84Z\"/><path fill=\"#fce9c3\" d=\"M16 77L36 49 46 57 24 88Z\"/></g></svg>", "韭菜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 3) scale(0.87) rotate(-7 50 50)\"><path fill=\"#465f39\" d=\"M16 77L65 8 76 5 74 17 25 84Z\"/><path fill=\"#61772f\" d=\"M16 77L36 49 46 57 24 88Z\"/></g><g transform=\"translate(7 3) scale(0.87) rotate(2 50 50)\"><path fill=\"#465f39\" d=\"M16 77L65 8 76 5 74 17 25 84Z\"/><path fill=\"#61772f\" d=\"M16 77L36 49 46 57 24 88Z\"/></g><g transform=\"translate(14 3) scale(0.87) rotate(11 50 50)\"><path fill=\"#465f39\" d=\"M16 77L65 8 76 5 74 17 25 84Z\"/><path fill=\"#61772f\" d=\"M16 77L36 49 46 57 24 88Z\"/></g><g transform=\"translate(21 3) scale(0.87) rotate(20 50 50)\"><path fill=\"#465f39\" d=\"M16 77L65 8 76 5 74 17 25 84Z\"/><path fill=\"#61772f\" d=\"M16 77L36 49 46 57 24 88Z\"/></g></svg>", "蒜苗": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 4) scale(0.87) rotate(-14 50 50)\"><path fill=\"#a5ad50\" d=\"M16 77L65 8 76 5 74 17 25 84Z\"/><path fill=\"#fff6dd\" d=\"M16 77L36 49 46 57 24 88Z\"/></g><g transform=\"translate(7 4) scale(0.87) rotate(-5 50 50)\"><path fill=\"#a5ad50\" d=\"M16 77L65 8 76 5 74 17 25 84Z\"/><path fill=\"#fff6dd\" d=\"M16 77L36 49 46 57 24 88Z\"/></g><g transform=\"translate(14 4) scale(0.87) rotate(4 50 50)\"><path fill=\"#a5ad50\" d=\"M16 77L65 8 76 5 74 17 25 84Z\"/><path fill=\"#fff6dd\" d=\"M16 77L36 49 46 57 24 88Z\"/></g><g transform=\"translate(21 4) scale(0.87) rotate(13 50 50)\"><path fill=\"#a5ad50\" d=\"M16 77L65 8 76 5 74 17 25 84Z\"/><path fill=\"#fff6dd\" d=\"M16 77L36 49 46 57 24 88Z\"/></g></svg>", "芦笋": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(0.9) rotate(-11 50 50)\"><path fill=\"#80a048\" d=\"M10 86L63 23 63 17 82 5 86 18 78 34 23 92Z\"/><path fill=\"#465f39\" d=\"M64 23L77 17 73 9 86 5 79 31 67 34Z\"/></g><g transform=\"translate(10 3) scale(0.9) rotate(-2 50 50)\"><path fill=\"#80a048\" d=\"M10 86L63 23 63 17 82 5 86 18 78 34 23 92Z\"/><path fill=\"#465f39\" d=\"M64 23L77 17 73 9 86 5 79 31 67 34Z\"/></g><g transform=\"translate(20 6) scale(0.9) rotate(7 50 50)\"><path fill=\"#80a048\" d=\"M10 86L63 23 63 17 82 5 86 18 78 34 23 92Z\"/><path fill=\"#465f39\" d=\"M64 23L77 17 73 9 86 5 79 31 67 34Z\"/></g></svg>", "四季豆": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#61772f\" d=\"M6 82L21 77 42 51 65 17 78 9 89 16 75 19 63 46 25 89 10 90Z\"/><g transform=\"translate(24 69) scale(0.12 0.12) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(35 55) scale(0.12 0.12) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(46 41) scale(0.12 0.12) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(57 27) scale(0.12 0.12) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#61772f\" d=\"M6 82L21 77 42 51 65 17 78 9 89 16 75 19 63 46 25 89 10 90Z\"/><g transform=\"translate(24 69) scale(0.12 0.12) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(35 55) scale(0.12 0.12) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(46 41) scale(0.12 0.12) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(57 27) scale(0.12 0.12) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "豆角": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(-12 50 50)\"><path fill=\"#819546\" d=\"M5 79Q72 76 69 15L81 9 82 35Q69 89 10 90Z\"/></g><g transform=\"translate(3 -4) scale(1) rotate(6 50 50)\"><path fill=\"#819546\" d=\"M5 79Q72 76 69 15L81 9 82 35Q69 89 10 90Z\"/></g><g transform=\"translate(6 -8) scale(1) rotate(24 50 50)\"><path fill=\"#819546\" d=\"M5 79Q72 76 69 15L81 9 82 35Q69 89 10 90Z\"/></g></svg>", "西兰花": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#8aab48\" d=\"M41 91L39 63 17 47 26 39 49 58 75 33 85 46 60 65 59 94Z\"/><g transform=\"translate(7 26) scale(0.34 0.32) rotate(0 50 50)\"><path fill=\"#8aab48\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(19 10) scale(0.34 0.32) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(36 4) scale(0.34 0.32) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 14) scale(0.34 0.32) rotate(0 50 50)\"><path fill=\"#8aab48\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(64 31) scale(0.34 0.32) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(35 27) scale(0.34 0.32) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "菜花": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#cfce84\" d=\"M41 91L39 63 17 47 26 39 49 58 75 33 85 46 60 65 59 94Z\"/><g transform=\"translate(7 26) scale(0.34 0.32) rotate(0 50 50)\"><path fill=\"#cfce84\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(19 10) scale(0.34 0.32) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(36 4) scale(0.34 0.32) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 14) scale(0.34 0.32) rotate(0 50 50)\"><path fill=\"#cfce84\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(64 31) scale(0.34 0.32) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(35 27) scale(0.34 0.32) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "包菜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#aaba59\" d=\"M49 23Q78 9 90 40L92 62 78 85 56 92 24 87 8 70 6 47Q10 16 49 23Z\"/><g transform=\"translate(9 1) scale(0.8) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g><path fill=\"#61772f\" d=\"M9 48L48 69 87 37 80 78 55 92 27 86Z\"/></svg>", "紫甘蓝": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#985277\" d=\"M49 23Q78 9 90 40L92 62 78 85 56 92 24 87 8 70 6 47Q10 16 49 23Z\"/><g transform=\"translate(9 1) scale(0.8) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g><path fill=\"#705074\" d=\"M7 40L57 74 89 39 83 72 59 92 23 84Z\"/></svg>", "酸菜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 18) scale(0.65) rotate(-27 50 50)\"><path fill=\"#ffdf94\" d=\"M26 90L50 41 68 52 42 95Z\"/><path fill=\"#959039\" d=\"M45 54L30 31 35 15 52 25 55 9 75 3 83 13 78 27 95 29 84 48 60 60Z\"/></g><g transform=\"translate(31 1) scale(0.72) rotate(19 50 50)\"><path fill=\"#ffdf94\" d=\"M26 90L50 41 68 52 42 95Z\"/><path fill=\"#959039\" d=\"M45 54L30 31 35 15 52 25 55 9 75 3 83 13 78 27 95 29 84 48 60 60Z\"/></g><g transform=\"translate(37 41) scale(0.59) rotate(47 50 50)\"><path fill=\"#ffdf94\" d=\"M26 90L50 41 68 52 42 95Z\"/><path fill=\"#959039\" d=\"M45 54L30 31 35 15 52 25 55 9 75 3 83 13 78 27 95 29 84 48 60 60Z\"/></g></svg>", "豌豆": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#61772f\" d=\"M5 73Q20 14 97 24Q73 89 5 73Z\"/><g transform=\"translate(13 55) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(30 45) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(47 35) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(64 25) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "香菇": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#ffdf94\" d=\"M36 41L62 39 73 83 56 94 33 86Z\"/><path fill=\"#784239\" d=\"M6 48Q12 9 51 9Q88 10 96 45L89 54 61 58 21 55Z\"/><g transform=\"translate(23 12) scale(0.52) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#ffdf94\" d=\"M36 41L62 39 73 83 56 94 33 86Z\"/><path fill=\"#784239\" d=\"M6 48Q12 9 51 9Q88 10 96 45L89 54 61 58 21 55Z\"/><g transform=\"translate(23 12) scale(0.52) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></g></svg>", "口蘑": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#e5bc8d\" d=\"M36 41L62 39 73 83 56 94 33 86Z\"/><path fill=\"#fce9c3\" d=\"M6 48Q12 9 51 9Q88 10 96 45L89 54 61 58 21 55Z\"/></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#e5bc8d\" d=\"M36 41L62 39 73 83 56 94 33 86Z\"/><path fill=\"#fce9c3\" d=\"M6 48Q12 9 51 9Q88 10 96 45L89 54 61 58 21 55Z\"/></g></svg>", "杏鲍菇": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(7 0) scale(0.93) rotate(25 50 50)\"><path fill=\"#fce9c3\" d=\"M36 41L62 39 73 83 56 94 33 86Z\"/><path fill=\"#a66338\" d=\"M6 48Q12 9 51 9Q88 10 96 45L89 54 61 58 21 55Z\"/></g></svg>", "金针菇": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 7) scale(0.85) rotate(-15 50 50)\"><path fill=\"#fce9c3\" d=\"M30 95L40 15 49 20 43 94Z\"/><g transform=\"translate(31 5) scale(0.26 0.26) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(9 13) scale(0.85) rotate(-8 50 50)\"><path fill=\"#fce9c3\" d=\"M30 95L40 15 49 20 43 94Z\"/><g transform=\"translate(31 5) scale(0.26 0.26) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(18 7) scale(0.85) rotate(-1 50 50)\"><path fill=\"#fce9c3\" d=\"M30 95L40 15 49 20 43 94Z\"/><g transform=\"translate(31 5) scale(0.26 0.26) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(27 13) scale(0.85) rotate(6 50 50)\"><path fill=\"#fce9c3\" d=\"M30 95L40 15 49 20 43 94Z\"/><g transform=\"translate(31 5) scale(0.26 0.26) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(36 7) scale(0.85) rotate(13 50 50)\"><path fill=\"#fce9c3\" d=\"M30 95L40 15 49 20 43 94Z\"/><g transform=\"translate(31 5) scale(0.26 0.26) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(45 13) scale(0.85) rotate(20 50 50)\"><path fill=\"#fce9c3\" d=\"M30 95L40 15 49 20 43 94Z\"/><g transform=\"translate(31 5) scale(0.26 0.26) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "木耳": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 18) scale(0.65) rotate(-27 50 50)\"><path fill=\"#533730\" d=\"M5 31L24 15 44 28 68 7 86 25 80 49 95 70 74 91 59 80 40 93 18 80 19 59Z\"/><path fill=\"#874f41\" d=\"M24 27Q66 32 60 72L47 51 33 60Z\"/></g><g transform=\"translate(31 1) scale(0.72) rotate(19 50 50)\"><path fill=\"#533730\" d=\"M5 31L24 15 44 28 68 7 86 25 80 49 95 70 74 91 59 80 40 93 18 80 19 59Z\"/><path fill=\"#874f41\" d=\"M24 27Q66 32 60 72L47 51 33 60Z\"/></g><g transform=\"translate(37 41) scale(0.59) rotate(47 50 50)\"><path fill=\"#533730\" d=\"M5 31L24 15 44 28 68 7 86 25 80 49 95 70 74 91 59 80 40 93 18 80 19 59Z\"/><path fill=\"#874f41\" d=\"M24 27Q66 32 60 72L47 51 33 60Z\"/></g></svg>", "豆芽": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 18) scale(0.65) rotate(-27 50 50)\"><path fill=\"#fce9c3\" d=\"M5 80Q76 69 57 24L68 16Q95 77 6 89Z\"/><g transform=\"translate(35 14) scale(0.4 0.24) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(31 1) scale(0.72) rotate(19 50 50)\"><path fill=\"#fce9c3\" d=\"M5 80Q76 69 57 24L68 16Q95 77 6 89Z\"/><g transform=\"translate(35 14) scale(0.4 0.24) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(37 41) scale(0.59) rotate(47 50 50)\"><path fill=\"#fce9c3\" d=\"M5 80Q76 69 57 24L68 16Q95 77 6 89Z\"/><g transform=\"translate(35 14) scale(0.4 0.24) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "鸡蛋": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#d49b67\" d=\"M10 75Q6 49 34 16Q54 -4 72 25L89 64Q88 91 47 93L21 88Z\"/><path fill=\"#fce9c3\" d=\"M12 48L31 59 46 44 57 58 82 48 89 74 78 90 38 94 12 78Z\"/></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#fff6dd\" d=\"M4 50L22 20 47 15 71 25 98 53 89 74 53 85 26 80 8 70Z\"/><g transform=\"translate(25 28) scale(0.48 0.4) rotate(0 50 50)\"><path fill=\"#f8a91b\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "鸭蛋": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#b1cab0\" d=\"M10 75Q6 49 34 16Q54 -4 72 25L89 64Q88 91 47 93L21 88Z\"/></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#b1cab0\" d=\"M10 75Q6 49 34 16Q54 -4 72 25L89 64Q88 91 47 93L21 88Z\"/></g></svg>", "咸蛋黄": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 18) scale(0.65) rotate(-27 50 50)\"><g transform=\"translate(14 14) scale(0.72 0.72) rotate(0 50 50)\"><path fill=\"#ef832b\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(31 1) scale(0.72) rotate(19 50 50)\"><g transform=\"translate(14 14) scale(0.72 0.72) rotate(0 50 50)\"><path fill=\"#ef832b\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(37 41) scale(0.59) rotate(47 50 50)\"><g transform=\"translate(14 14) scale(0.72 0.72) rotate(0 50 50)\"><path fill=\"#ef832b\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "鸡腿": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#ffdf94\" d=\"M54 36L70 18Q70 1 80 8L85 15Q99 14 94 25L82 29 64 51Z\"/><path fill=\"#ed9372\" d=\"M9 58L23 39 53 29 72 46 64 70 46 89 19 88 9 78Z\"/><path fill=\"#d36343\" d=\"M20 66L32 77 57 65 50 80 28 84 17 75Z\"/></svg>", "鸡翅": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><g transform=\"translate(0 0) scale(1) rotate(25 50 50)\"><path fill=\"#ffdf94\" d=\"M54 36L70 18Q70 1 80 8L85 15Q99 14 94 25L82 29 64 51Z\"/><path fill=\"#ed9372\" d=\"M9 58L23 39 53 29 72 46 64 70 46 89 19 88 9 78Z\"/><path fill=\"#d36343\" d=\"M20 66L32 77 57 65 50 80 28 84 17 75Z\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><g transform=\"translate(0 0) scale(1) rotate(25 50 50)\"><path fill=\"#ffdf94\" d=\"M54 36L70 18Q70 1 80 8L85 15Q99 14 94 25L82 29 64 51Z\"/><path fill=\"#ed9372\" d=\"M9 58L23 39 53 29 72 46 64 70 46 89 19 88 9 78Z\"/><path fill=\"#d36343\" d=\"M20 66L32 77 57 65 50 80 28 84 17 75Z\"/></g></g></svg>", "鸡胸肉": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#ed9372\" d=\"M8 48Q19 17 47 25L79 15Q104 46 87 70L69 87 33 82 8 65Z\"/><path fill=\"#fce9c3\" d=\"M18 36Q42 47 73 21L62 40 41 51 38 71 32 55Z\"/></svg>", "鸡肉": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 18) scale(0.65) rotate(-27 50 50)\"><path fill=\"#ed9372\" d=\"M8 42L52 18 92 34 91 66 49 87 8 70Z\"/><path fill=\"#ffb697\" d=\"M8 42L52 18 92 34 48 56Z\"/><path fill=\"#fce9c3\" d=\"M48 56L92 34 91 66 49 87Z\"/></g><g transform=\"translate(31 1) scale(0.72) rotate(19 50 50)\"><path fill=\"#ed9372\" d=\"M8 42L52 18 92 34 91 66 49 87 8 70Z\"/><path fill=\"#ffb697\" d=\"M8 42L52 18 92 34 48 56Z\"/><path fill=\"#fce9c3\" d=\"M48 56L92 34 91 66 49 87Z\"/></g><g transform=\"translate(37 41) scale(0.59) rotate(47 50 50)\"><path fill=\"#ed9372\" d=\"M8 42L52 18 92 34 91 66 49 87 8 70Z\"/><path fill=\"#ffb697\" d=\"M8 42L52 18 92 34 48 56Z\"/><path fill=\"#fce9c3\" d=\"M48 56L92 34 91 66 49 87Z\"/></g></svg>", "猪肉": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#df7064\" d=\"M8 48Q19 17 47 25L79 15Q104 46 87 70L69 87 33 82 8 65Z\"/><path fill=\"#fce9c3\" d=\"M18 36Q42 47 73 21L62 40 41 51 38 71 32 55Z\"/></svg>", "五花肉": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#df7368\" d=\"M8 47L74 10 94 49 27 91Z\"/><path fill=\"#fce9c3\" d=\"M12 55L79 18 82 25 16 63ZM20 71L86 33 89 39 24 79Z\"/></svg>", "培根": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#993e38\" d=\"M8 47L74 10 94 49 27 91Z\"/><path fill=\"#fce9c3\" d=\"M12 55L79 18 82 25 16 63ZM20 71L86 33 89 39 24 79Z\"/></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#993e38\" d=\"M8 47L74 10 94 49 27 91Z\"/><path fill=\"#fce9c3\" d=\"M12 55L79 18 82 25 16 63ZM20 71L86 33 89 39 24 79Z\"/></g></svg>", "牛肉": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#993e38\" d=\"M8 48Q19 17 47 25L79 15Q104 46 87 70L69 87 33 82 8 65Z\"/><path fill=\"#fce9c3\" d=\"M18 36Q42 47 73 21L62 40 41 51 38 71 32 55Z\"/></svg>", "牛排": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(38 50 50)\"><path fill=\"#a2302c\" d=\"M8 48Q19 17 47 25L79 15Q104 46 87 70L69 87 33 82 8 65Z\"/><path fill=\"#fce9c3\" d=\"M18 36Q42 47 73 21L62 40 41 51 38 71 32 55Z\"/></g></svg>", "羊肉": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#bf5549\" d=\"M8 48Q19 17 47 25L79 15Q104 46 87 70L69 87 33 82 8 65Z\"/><path fill=\"#fce9c3\" d=\"M18 36Q42 47 73 21L62 40 41 51 38 71 32 55Z\"/></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#bf5549\" d=\"M8 48Q19 17 47 25L79 15Q104 46 87 70L69 87 33 82 8 65Z\"/><path fill=\"#fce9c3\" d=\"M18 36Q42 47 73 21L62 40 41 51 38 71 32 55Z\"/></g></svg>", "排骨": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 18) scale(0.65) rotate(-27 50 50)\"><path fill=\"#c26556\" d=\"M8 47L74 10 94 49 27 91Z\"/><path fill=\"#fce9c3\" d=\"M12 55L79 18 82 25 16 63ZM20 71L86 33 89 39 24 79Z\"/></g><g transform=\"translate(31 1) scale(0.72) rotate(19 50 50)\"><path fill=\"#c26556\" d=\"M8 47L74 10 94 49 27 91Z\"/><path fill=\"#fce9c3\" d=\"M12 55L79 18 82 25 16 63ZM20 71L86 33 89 39 24 79Z\"/></g><g transform=\"translate(37 41) scale(0.59) rotate(47 50 50)\"><path fill=\"#c26556\" d=\"M8 47L74 10 94 49 27 91Z\"/><path fill=\"#fce9c3\" d=\"M12 55L79 18 82 25 16 63ZM20 71L86 33 89 39 24 79Z\"/></g></svg>", "火腿": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#dc786a\" d=\"M13 76L64 11 78 7 88 25 35 92 18 92Z\"/><g transform=\"translate(13 71) scale(0.24 0.2) rotate(0 50 50)\"><path fill=\"#ed9372\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(20 75) scale(0.12 0.1) rotate(0 50 50)\"><path fill=\"#dc786a\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "香肠": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#993e38\" d=\"M13 76L64 11 78 7 88 25 35 92 18 92Z\"/><g transform=\"translate(13 71) scale(0.24 0.2) rotate(0 50 50)\"><path fill=\"#d94429\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(20 75) scale(0.12 0.1) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#993e38\" d=\"M13 76L64 11 78 7 88 25 35 92 18 92Z\"/><g transform=\"translate(13 71) scale(0.24 0.2) rotate(0 50 50)\"><path fill=\"#d94429\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(20 75) scale(0.12 0.1) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "午餐肉": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#dc7967\" d=\"M8 42L52 18 92 34 91 66 49 87 8 70Z\"/><path fill=\"#ed9372\" d=\"M8 42L52 18 92 34 48 56Z\"/><path fill=\"#fce9c3\" d=\"M48 56L92 34 91 66 49 87Z\"/></svg>", "猪肉馅": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 18) scale(0.65) rotate(-27 50 50)\"><path fill=\"#df7164\" d=\"M8 48Q19 17 47 25L79 15Q104 46 87 70L69 87 33 82 8 65Z\"/><path fill=\"#fce9c3\" d=\"M18 36Q42 47 73 21L62 40 41 51 38 71 32 55Z\"/></g><g transform=\"translate(31 1) scale(0.72) rotate(19 50 50)\"><path fill=\"#df7164\" d=\"M8 48Q19 17 47 25L79 15Q104 46 87 70L69 87 33 82 8 65Z\"/><path fill=\"#fce9c3\" d=\"M18 36Q42 47 73 21L62 40 41 51 38 71 32 55Z\"/></g><g transform=\"translate(37 41) scale(0.59) rotate(47 50 50)\"><path fill=\"#df7164\" d=\"M8 48Q19 17 47 25L79 15Q104 46 87 70L69 87 33 82 8 65Z\"/><path fill=\"#fce9c3\" d=\"M18 36Q42 47 73 21L62 40 41 51 38 71 32 55Z\"/></g></svg>", "牛肉馅": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 18) scale(0.65) rotate(-27 50 50)\"><path fill=\"#993e38\" d=\"M8 48Q19 17 47 25L79 15Q104 46 87 70L69 87 33 82 8 65Z\"/><path fill=\"#fce9c3\" d=\"M18 36Q42 47 73 21L62 40 41 51 38 71 32 55Z\"/></g><g transform=\"translate(31 1) scale(0.72) rotate(19 50 50)\"><path fill=\"#993e38\" d=\"M8 48Q19 17 47 25L79 15Q104 46 87 70L69 87 33 82 8 65Z\"/><path fill=\"#fce9c3\" d=\"M18 36Q42 47 73 21L62 40 41 51 38 71 32 55Z\"/></g><g transform=\"translate(37 41) scale(0.59) rotate(47 50 50)\"><path fill=\"#993e38\" d=\"M8 48Q19 17 47 25L79 15Q104 46 87 70L69 87 33 82 8 65Z\"/><path fill=\"#fce9c3\" d=\"M18 36Q42 47 73 21L62 40 41 51 38 71 32 55Z\"/></g></svg>", "鱼": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#83a9c8\" d=\"M5 49Q36 7 77 42L97 25 95 73 75 59Q41 92 5 49Z\"/><g transform=\"translate(20 41) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fce9c3\" d=\"M43 51L60 42 55 58Z\"/></svg>", "鱼片": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#eac7a0\" d=\"M8 47L74 10 94 49 27 91Z\"/><path fill=\"#fce9c3\" d=\"M12 55L79 18 82 25 16 63ZM20 71L86 33 89 39 24 79Z\"/></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#eac7a0\" d=\"M8 47L74 10 94 49 27 91Z\"/><path fill=\"#fce9c3\" d=\"M12 55L79 18 82 25 16 63ZM20 71L86 33 89 39 24 79Z\"/></g></svg>", "三文鱼": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#f47340\" d=\"M8 47L74 10 94 49 27 91Z\"/><path fill=\"#fce9c3\" d=\"M12 55L79 18 82 25 16 63ZM20 71L86 33 89 39 24 79Z\"/></svg>", "虾": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#f47340\" d=\"M24 18Q96 4 91 58L74 84 42 85 22 95 16 72 40 78Q89 59 48 44L9 28Z\"/><path fill=\"#ffdf94\" d=\"M50 44L62 19 65 23 56 48ZM62 56L90 48 89 54 61 62Z\"/><g transform=\"translate(31 23) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "虾仁": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#f47340\" d=\"M24 18Q96 4 91 58L74 84 42 85 22 95 16 72 40 78Q89 59 48 44L9 28Z\"/><path fill=\"#ffdf94\" d=\"M50 44L62 19 65 23 56 48ZM62 56L90 48 89 54 61 62Z\"/><g transform=\"translate(31 23) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#f47340\" d=\"M24 18Q96 4 91 58L74 84 42 85 22 95 16 72 40 78Q89 59 48 44L9 28Z\"/><path fill=\"#ffdf94\" d=\"M50 44L62 19 65 23 56 48ZM62 56L90 48 89 54 61 62Z\"/><g transform=\"translate(31 23) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "鱿鱼": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#de9e86\" d=\"M8 67L21 41 65 8 93 32 69 77 30 89 54 66 15 80 44 51Z\"/><g transform=\"translate(62 27) scale(0.12 0.12) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "蛤蜊": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><g transform=\"translate(5 14) scale(0.9 0.72) rotate(0 50 50)\"><path fill=\"#aa917b\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 19) scale(0.74 0.58) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(22 32) scale(0.52 0.34) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><g transform=\"translate(5 14) scale(0.9 0.72) rotate(0 50 50)\"><path fill=\"#aa917b\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 19) scale(0.74 0.58) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(22 32) scale(0.52 0.34) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "蟹柳": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 18) scale(0.65) rotate(-27 50 50)\"><path fill=\"#f47340\" d=\"M13 76L64 11 78 7 88 25 35 92 18 92Z\"/><g transform=\"translate(13 71) scale(0.24 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(20 75) scale(0.12 0.1) rotate(0 50 50)\"><path fill=\"#f47340\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(31 1) scale(0.72) rotate(19 50 50)\"><path fill=\"#f47340\" d=\"M13 76L64 11 78 7 88 25 35 92 18 92Z\"/><g transform=\"translate(13 71) scale(0.24 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(20 75) scale(0.12 0.1) rotate(0 50 50)\"><path fill=\"#f47340\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(37 41) scale(0.59) rotate(47 50 50)\"><path fill=\"#f47340\" d=\"M13 76L64 11 78 7 88 25 35 92 18 92Z\"/><g transform=\"translate(13 71) scale(0.24 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(20 75) scale(0.12 0.1) rotate(0 50 50)\"><path fill=\"#f47340\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "海带": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#465f39\" d=\"M8 47L74 10 94 49 27 91Z\"/><path fill=\"#61772f\" d=\"M12 55L79 18 82 25 16 63ZM20 71L86 33 89 39 24 79Z\"/></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#465f39\" d=\"M8 47L74 10 94 49 27 91Z\"/><path fill=\"#61772f\" d=\"M12 55L79 18 82 25 16 63ZM20 71L86 33 89 39 24 79Z\"/></g></svg>", "紫菜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#384637\" d=\"M8 47L74 10 94 49 27 91Z\"/><path fill=\"#4a5642\" d=\"M12 55L79 18 82 25 16 63ZM20 71L86 33 89 39 24 79Z\"/></svg>", "大米": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#83a9c8\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(12 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 34) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 33) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 32) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 31) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 30) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 43) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 42) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 41) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 40) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 39) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 52) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 51) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 50) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 49) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 54) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "小米": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#d94429\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(12 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 34) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 33) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 32) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 31) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 30) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 43) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 42) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 41) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 40) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 39) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 52) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 51) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 50) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 49) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 54) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "燕麦片": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#83a9c8\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(12 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 34) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 33) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 32) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 31) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 30) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 43) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 42) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 41) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 40) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 39) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 52) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 51) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 50) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 49) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 54) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "糯米": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#61772f\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(12 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 34) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 33) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 32) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 31) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 30) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 43) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 42) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 41) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 40) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 39) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 52) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 51) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 50) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 49) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 54) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "红豆": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#d49b67\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(12 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 34) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 33) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 32) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 31) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 30) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 43) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 42) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 41) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 40) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 39) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 52) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 51) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 50) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 49) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 54) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "绿豆": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#ffdf94\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(12 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 34) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 33) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 32) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 31) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 30) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 43) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 42) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 41) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 40) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 39) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 52) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 51) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 50) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 49) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 54) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "芝麻": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#83a9c8\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(12 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 34) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 33) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 32) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 31) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 30) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 43) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 42) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 41) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 40) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 39) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 52) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 51) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 50) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 49) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 54) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "花生": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#784239\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(12 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 34) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 33) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 32) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 31) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 30) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 43) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 42) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 41) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 40) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 39) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 52) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 51) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 50) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 49) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 54) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "黄豆": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#a66338\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(12 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 34) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 33) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 32) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 31) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 30) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 43) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 42) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 41) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 40) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 39) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 52) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 51) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 50) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 49) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 54) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "米饭": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#395f94\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(12 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 34) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 33) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 32) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 31) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 30) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 43) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 42) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 41) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 40) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 39) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 52) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 51) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 50) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 49) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 54) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "玉米粒": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#61772f\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(12 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 34) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 33) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 32) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 31) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 30) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 43) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 42) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 41) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 40) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 39) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 52) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 51) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 50) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 49) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 54) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "黑米": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#d94429\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(12 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 34) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 33) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 32) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 31) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 30) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 43) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 42) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 41) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 40) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 39) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 52) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 51) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 50) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 49) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 54) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#584755\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "豆腐": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#e4bd85\" d=\"M8 42L52 18 92 34 91 66 49 87 8 70Z\"/><path fill=\"#fff6dd\" d=\"M8 42L52 18 92 34 48 56Z\"/><path fill=\"#fce9c3\" d=\"M48 56L92 34 91 66 49 87Z\"/></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#e4bd85\" d=\"M8 42L52 18 92 34 91 66 49 87 8 70Z\"/><path fill=\"#fff6dd\" d=\"M8 42L52 18 92 34 48 56Z\"/><path fill=\"#fce9c3\" d=\"M48 56L92 34 91 66 49 87Z\"/></g></svg>", "黄油": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#fac547\" d=\"M8 42L52 18 92 34 91 66 49 87 8 70Z\"/><path fill=\"#ffdf94\" d=\"M8 42L52 18 92 34 48 56Z\"/><path fill=\"#fce9c3\" d=\"M48 56L92 34 91 66 49 87Z\"/></svg>", "奶酪": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#e99c36\" d=\"M8 42L52 18 92 34 91 66 49 87 8 70Z\"/><path fill=\"#fac547\" d=\"M8 42L52 18 92 34 48 56Z\"/><path fill=\"#fce9c3\" d=\"M48 56L92 34 91 66 49 87Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#f59621\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#f59621\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#f59621\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#f59621\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#f59621\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "咖喱块": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#784239\" d=\"M8 42L52 18 92 34 91 66 49 87 8 70Z\"/><path fill=\"#a66338\" d=\"M8 42L52 18 92 34 48 56Z\"/><path fill=\"#fce9c3\" d=\"M48 56L92 34 91 66 49 87Z\"/></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#784239\" d=\"M8 42L52 18 92 34 91 66 49 87 8 70Z\"/><path fill=\"#a66338\" d=\"M8 42L52 18 92 34 48 56Z\"/><path fill=\"#fce9c3\" d=\"M48 56L92 34 91 66 49 87Z\"/></g></svg>", "巧克力": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 18) scale(0.65) rotate(-27 50 50)\"><path fill=\"#532b22\" d=\"M8 42L52 18 92 34 91 66 49 87 8 70Z\"/><path fill=\"#784239\" d=\"M8 42L52 18 92 34 48 56Z\"/><path fill=\"#fce9c3\" d=\"M48 56L92 34 91 66 49 87Z\"/></g><g transform=\"translate(31 1) scale(0.72) rotate(19 50 50)\"><path fill=\"#532b22\" d=\"M8 42L52 18 92 34 91 66 49 87 8 70Z\"/><path fill=\"#784239\" d=\"M8 42L52 18 92 34 48 56Z\"/><path fill=\"#fce9c3\" d=\"M48 56L92 34 91 66 49 87Z\"/></g><g transform=\"translate(37 41) scale(0.59) rotate(47 50 50)\"><path fill=\"#532b22\" d=\"M8 42L52 18 92 34 91 66 49 87 8 70Z\"/><path fill=\"#784239\" d=\"M8 42L52 18 92 34 48 56Z\"/><path fill=\"#fce9c3\" d=\"M48 56L92 34 91 66 49 87Z\"/></g></svg>", "冰糖": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 18) scale(0.65) rotate(-27 50 50)\"><path fill=\"#f8cc70\" d=\"M8 42L52 18 92 34 91 66 49 87 8 70Z\"/><path fill=\"#fce9c3\" d=\"M8 42L52 18 92 34 48 56Z\"/><path fill=\"#fce9c3\" d=\"M48 56L92 34 91 66 49 87Z\"/></g><g transform=\"translate(31 1) scale(0.72) rotate(19 50 50)\"><path fill=\"#f8cc70\" d=\"M8 42L52 18 92 34 91 66 49 87 8 70Z\"/><path fill=\"#fce9c3\" d=\"M8 42L52 18 92 34 48 56Z\"/><path fill=\"#fce9c3\" d=\"M48 56L92 34 91 66 49 87Z\"/></g><g transform=\"translate(37 41) scale(0.59) rotate(47 50 50)\"><path fill=\"#f8cc70\" d=\"M8 42L52 18 92 34 91 66 49 87 8 70Z\"/><path fill=\"#fce9c3\" d=\"M8 42L52 18 92 34 48 56Z\"/><path fill=\"#fce9c3\" d=\"M48 56L92 34 91 66 49 87Z\"/></g></svg>", "花生酱": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#d49b67\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#a66338\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "意面": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(15 50 50)\"><path fill=\"#fac547\" d=\"M10 84l22 -72 5 2 -21 74Z\"/><path fill=\"#fac547\" d=\"M18 84l22 -72 5 2 -21 74Z\"/><path fill=\"#fac547\" d=\"M26 84l22 -72 5 2 -21 74Z\"/><path fill=\"#fac547\" d=\"M34 84l22 -72 5 2 -21 74Z\"/><path fill=\"#fac547\" d=\"M42 84l22 -72 5 2 -21 74Z\"/><path fill=\"#fac547\" d=\"M50 84l22 -72 5 2 -21 74Z\"/><path fill=\"#fac547\" d=\"M58 84l22 -72 5 2 -21 74Z\"/><path fill=\"#d94429\" d=\"M17 54L77 54 73 67 14 67Z\"/></g></svg>", "面条": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#fce9c3\" d=\"M10 84l22 -72 5 2 -21 74Z\"/><path fill=\"#fce9c3\" d=\"M18 84l22 -72 5 2 -21 74Z\"/><path fill=\"#fce9c3\" d=\"M26 84l22 -72 5 2 -21 74Z\"/><path fill=\"#fce9c3\" d=\"M34 84l22 -72 5 2 -21 74Z\"/><path fill=\"#fce9c3\" d=\"M42 84l22 -72 5 2 -21 74Z\"/><path fill=\"#fce9c3\" d=\"M50 84l22 -72 5 2 -21 74Z\"/><path fill=\"#fce9c3\" d=\"M58 84l22 -72 5 2 -21 74Z\"/><path fill=\"#f47340\" d=\"M17 54L77 54 73 67 14 67Z\"/></svg>", "米粉": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#83a9c8\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#f6d493\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><path fill=\"#fff6dd\" d=\"M15 45q10 -39 23 1l-4 0q-10 -19 -14 2Z\"/><path fill=\"#fff6dd\" d=\"M24 45q10 -39 23 1l-4 0q-10 -19 -14 2Z\"/><path fill=\"#fff6dd\" d=\"M33 45q10 -39 23 1l-4 0q-10 -19 -14 2Z\"/><path fill=\"#fff6dd\" d=\"M42 45q10 -39 23 1l-4 0q-10 -19 -14 2Z\"/><path fill=\"#fff6dd\" d=\"M51 45q10 -39 23 1l-4 0q-10 -19 -14 2Z\"/><path fill=\"#fff6dd\" d=\"M60 45q10 -39 23 1l-4 0q-10 -19 -14 2Z\"/></svg>", "吐司": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#a66338\" d=\"M14 43Q-5 6 51 6Q103 7 85 43L81 87 15 88Z\"/><path fill=\"#ffdf94\" d=\"M21 39Q8 13 50 13Q93 14 77 40L75 81 22 81Z\"/></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#a66338\" d=\"M14 43Q-5 6 51 6Q103 7 85 43L81 87 15 88Z\"/><path fill=\"#ffdf94\" d=\"M21 39Q8 13 50 13Q93 14 77 40L75 81 22 81Z\"/></g></svg>", "面包": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(41 50 50)\"><g transform=\"translate(19 5) scale(0.6 0.96) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M24 35L69 23 72 34 29 45Z\"/></g><g transform=\"translate(0 18) scale(1) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M24 35L69 23 72 34 29 45Z\"/></g><g transform=\"translate(0 36) scale(1) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M24 35L69 23 72 34 29 45Z\"/></g></g></svg>", "面粉": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#d94429\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><path fill=\"#fce9c3\" d=\"M13 42L44 17 59 19 87 44Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "玉米淀粉": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#395f94\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><path fill=\"#fff6dd\" d=\"M13 42L44 17 59 19 87 44Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "白糖": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#61772f\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><path fill=\"#fff6dd\" d=\"M13 42L44 17 59 19 87 44Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "红糖": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#a66338\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><path fill=\"#a66338\" d=\"M13 42L44 17 59 19 87 44Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "盐": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#83a9c8\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><path fill=\"#fff6dd\" d=\"M13 42L44 17 59 19 87 44Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "黑胡椒": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#784239\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><path fill=\"#784239\" d=\"M13 42L44 17 59 19 87 44Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "可可粉": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#d94429\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><path fill=\"#784239\" d=\"M13 42L44 17 59 19 87 44Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "抹茶粉": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#a66338\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><path fill=\"#61772f\" d=\"M13 42L44 17 59 19 87 44Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "红茶": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(6 50 50)\"><path fill=\"#784239\" d=\"M17 28L75 10 88 66 32 91Z\"/><path fill=\"#d94429\" d=\"M15 26L79 9 85 17 20 34 33 84 86 62 90 70 29 95Z\"/><g transform=\"translate(22 25) scale(0.55) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></g></svg>", "酵母": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(32 50 50)\"><path fill=\"#ac7751\" d=\"M8 42L52 18 92 34 91 66 49 87 8 70Z\"/><path fill=\"#ffdf94\" d=\"M8 42L52 18 92 34 48 56Z\"/><path fill=\"#fce9c3\" d=\"M48 56L92 34 91 66 49 87Z\"/><g transform=\"translate(14 7) scale(0.5) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></g></svg>", "辣椒粉": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#fac547\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#d94429\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><path fill=\"#d94429\" d=\"M13 42L44 17 59 19 87 44Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#f47340\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#f47340\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#f47340\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#f47340\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#f47340\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "孜然粉": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#784239\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><path fill=\"#d49b67\" d=\"M13 42L44 17 59 19 87 44Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "咖喱粉": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#83a9c8\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><path fill=\"#fac547\" d=\"M13 42L44 17 59 19 87 44Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "奶粉": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#f47340\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><path fill=\"#fce9c3\" d=\"M13 42L44 17 59 19 87 44Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "泡打粉": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#705074\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><path fill=\"#fce9c3\" d=\"M13 42L44 17 59 19 87 44Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "牛奶": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#fce9c3\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#d94429\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#83a9c8\" d=\"M14 20L87 20 78 92 24 92Z\"/><path fill=\"#fce9c3\" d=\"M20 29L81 29 74 86 28 86Z\"/><g transform=\"translate(14 16) scale(0.72 0.2) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "淡奶油": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#fff6dd\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#83a9c8\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#83a9c8\" d=\"M14 20L87 20 78 92 24 92Z\"/><path fill=\"#fff6dd\" d=\"M20 29L81 29 74 86 28 86Z\"/><g transform=\"translate(14 16) scale(0.72 0.2) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "酸奶": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#fff6dd\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#61772f\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#83a9c8\" d=\"M14 20L87 20 78 92 24 92Z\"/><path fill=\"#fff6dd\" d=\"M20 29L81 29 74 86 28 86Z\"/><g transform=\"translate(14 16) scale(0.72 0.2) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "椰浆": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#fce9c3\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#a5ad50\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#83a9c8\" d=\"M14 20L87 20 78 92 24 92Z\"/><path fill=\"#fce9c3\" d=\"M20 29L81 29 74 86 28 86Z\"/><g transform=\"translate(14 16) scale(0.72 0.2) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "水": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#83a9c8\" d=\"M14 20L87 20 78 92 24 92Z\"/><path fill=\"#b5d6e4\" d=\"M20 29L81 29 74 86 28 86Z\"/><g transform=\"translate(14 16) scale(0.72 0.2) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "油": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(10 50 50)\"><path fill=\"#fac547\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#e99c36\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "橄榄油": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(-8 50 50)\"><path fill=\"#a5ad50\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#465f39\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "花生油": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(10 50 50)\"><path fill=\"#f7b041\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#d94429\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "香油": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(-8 50 50)\"><path fill=\"#d49b67\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#784239\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "生抽": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(10 50 50)\"><path fill=\"#784239\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#d94429\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "老抽": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(-8 50 50)\"><path fill=\"#502d23\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#ffdf94\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "蚝油": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(10 50 50)\"><path fill=\"#863f29\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#61772f\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "料酒": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(-8 50 50)\"><path fill=\"#ffdf94\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#d94429\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "米醋": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(10 50 50)\"><path fill=\"#e5c987\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#a66338\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "陈醋": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(-8 50 50)\"><path fill=\"#61352c\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#fac547\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "鱼露": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(10 50 50)\"><path fill=\"#a66338\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#a5ad50\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "蜂蜜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(-8 50 50)\"><path fill=\"#fac547\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#d49b67\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "番茄酱": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(10 50 50)\"><path fill=\"#d94429\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#61772f\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "番茄膏": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(-8 50 50)\"><path fill=\"#b92718\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#fce9c3\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "沙拉酱": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#f4deb5\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#a5ad50\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "豆瓣酱": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(-8 50 50)\"><path fill=\"#993e38\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#ffdf94\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "辣椒油": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(10 50 50)\"><path fill=\"#f47340\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#d94429\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "炼乳": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(-8 50 50)\"><path fill=\"#fce9c3\" d=\"M36 12L64 12 67 30 80 44 78 88 68 92 24 89 21 44 34 29Z\"/><path fill=\"#395f94\" d=\"M33 8L68 8 68 18 32 18ZM22 47L79 47 78 75 22 75Z\"/><g transform=\"translate(40 51) scale(0.2 0.2) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "苹果": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#cf3934\" d=\"M49 23Q78 9 90 40L92 62 78 85 56 92 24 87 8 70 6 47Q10 16 49 23Z\"/><g transform=\"translate(9 1) scale(0.8) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></svg>", "橙子": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#e99c36\" d=\"M49 23Q78 9 90 40L92 62 78 85 56 92 24 87 8 70 6 47Q10 16 49 23Z\"/><g transform=\"translate(9 1) scale(0.8) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></svg>", "梨": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#cebc5c\" d=\"M42 8L58 6 58 24Q96 43 89 70L71 87 35 91Q-15 74 27 35L43 24Z\"/><path fill=\"#fce9c3\" d=\"M44 30L34 61 42 86 27 79 25 59ZM58 31L68 58 59 88 74 80 77 60Z\"/></svg>", "柠檬": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><g transform=\"translate(0 0) scale(1) rotate(-28 50 50)\"><g transform=\"translate(3 11) scale(0.92 0.68) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><g transform=\"translate(2 2) scale(0.96 0.96) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(6 6) scale(0.88 0.88) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M48 44L31 16 54 11Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(51.42857142857143 50 50)\"><path fill=\"#fac547\" d=\"M48 44L31 16 54 11Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(102.85714285714286 50 50)\"><path fill=\"#fac547\" d=\"M48 44L31 16 54 11Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(154.28571428571428 50 50)\"><path fill=\"#fac547\" d=\"M48 44L31 16 54 11Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(205.71428571428572 50 50)\"><path fill=\"#fac547\" d=\"M48 44L31 16 54 11Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(257.14285714285717 50 50)\"><path fill=\"#fac547\" d=\"M48 44L31 16 54 11Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(308.57142857142856 50 50)\"><path fill=\"#fac547\" d=\"M48 44L31 16 54 11Z\"/></g></g></svg>", "香蕉": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#fac547\" d=\"M4 45Q63 83 78 13L89 19Q86 99 27 81L5 59Z\"/><path fill=\"#a66338\" d=\"M77 15L82 6 92 12 88 24Z\"/></svg>", "草莓": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#d94429\" d=\"M10 39Q19 7 77 26Q99 45 51 94L39 88Z\"/><g transform=\"translate(16 0) scale(0.7) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#d94429\" d=\"M10 39Q19 7 77 26Q99 45 51 94L39 88Z\"/><g transform=\"translate(16 0) scale(0.7) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "蓝莓": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 18) scale(0.65) rotate(-27 50 50)\"><g transform=\"translate(11 11) scale(0.78 0.78) rotate(0 50 50)\"><path fill=\"#395f94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(20 18) scale(0.6) rotate(0 50 50)\"><path fill=\"#263c6d\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></g><g transform=\"translate(31 1) scale(0.72) rotate(19 50 50)\"><g transform=\"translate(11 11) scale(0.78 0.78) rotate(0 50 50)\"><path fill=\"#395f94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(20 18) scale(0.6) rotate(0 50 50)\"><path fill=\"#263c6d\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></g><g transform=\"translate(37 41) scale(0.59) rotate(47 50 50)\"><g transform=\"translate(11 11) scale(0.78 0.78) rotate(0 50 50)\"><path fill=\"#395f94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(20 18) scale(0.6) rotate(0 50 50)\"><path fill=\"#263c6d\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></g></svg>", "葡萄": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(11 16) scale(0.26 0.26) rotate(0 50 50)\"><path fill=\"#935785\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(36 17) scale(0.26 0.26) rotate(0 50 50)\"><path fill=\"#705074\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(62 16) scale(0.26 0.26) rotate(0 50 50)\"><path fill=\"#935785\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(25 35) scale(0.26 0.26) rotate(0 50 50)\"><path fill=\"#705074\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(49 38) scale(0.26 0.26) rotate(0 50 50)\"><path fill=\"#935785\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 59) scale(0.26 0.26) rotate(0 50 50)\"><path fill=\"#705074\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(48 73) scale(0.26 0.26) rotate(0 50 50)\"><path fill=\"#935785\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 0) scale(0.5) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></svg>", "牛油果": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(32 50 50)\"><g transform=\"translate(16 4) scale(0.68 0.92) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(21 9) scale(0.58 0.82) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(33 47) scale(0.34 0.34) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "芒果": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(-25 50 50)\"><path fill=\"#e99c36\" d=\"M8 48Q12 26 39 24L67 13Q96 14 95 49L82 74 58 83 29 89 8 77Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "菠萝": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(0 0) scale(1) rotate(19 50 50)\"><g transform=\"translate(19 22) scale(0.62 0.74) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(11 -2) scale(0.8) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></g></svg>", "西瓜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#61772f\" d=\"M2 28L98 28Q61 141 2 28Z\"/><path fill=\"#d94429\" d=\"M8 28L91 28Q52 125 8 28Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "桃子": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#ee9080\" d=\"M49 23Q78 9 90 40L92 62 78 85 56 92 24 87 8 70 6 47Q10 16 49 23Z\"/><g transform=\"translate(9 1) scale(0.8) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></svg>", "猕猴桃": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#a66338\" d=\"M8 48Q12 26 39 24L67 13Q96 14 95 49L82 74 58 83 29 89 8 77Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><g transform=\"translate(3 3) scale(0.94 0.94) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(8 8) scale(0.84 0.84) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(36 36) scale(0.28 0.28) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "樱桃": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#61772f\" d=\"M18 59L49 7 64 8 84 66 74 62 55 15 26 66Z\"/><g transform=\"translate(3 41) scale(0.44 0.44) rotate(0 50 50)\"><path fill=\"#993e38\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(50 46) scale(0.46 0.46) rotate(0 50 50)\"><path fill=\"#d94429\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "杏仁": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 18) scale(0.65) rotate(-27 50 50)\"><g transform=\"translate(19 10) scale(0.62 0.8) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(36 37) scale(0.1 0.24) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(31 1) scale(0.72) rotate(19 50 50)\"><g transform=\"translate(19 10) scale(0.62 0.8) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(36 37) scale(0.1 0.24) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(37 41) scale(0.59) rotate(47 50 50)\"><g transform=\"translate(19 10) scale(0.62 0.8) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(36 37) scale(0.1 0.24) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "腰果": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 18) scale(0.65) rotate(-27 50 50)\"><g transform=\"translate(19 10) scale(0.62 0.8) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(36 37) scale(0.1 0.24) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(31 1) scale(0.72) rotate(19 50 50)\"><g transform=\"translate(19 10) scale(0.62 0.8) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(36 37) scale(0.1 0.24) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(37 41) scale(0.59) rotate(47 50 50)\"><g transform=\"translate(19 10) scale(0.62 0.8) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(36 37) scale(0.1 0.24) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "核桃": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><g transform=\"translate(9 7) scale(0.78 0.82) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#d49b67\" d=\"M25 15L39 20 43 44 31 52 44 55 39 87 20 73 12 50ZM52 15L74 21 84 54 61 47 79 63 59 85 49 82 55 62 47 40Z\"/></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><g transform=\"translate(9 7) scale(0.78 0.82) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#d49b67\" d=\"M25 15L39 20 43 44 31 52 44 55 39 87 20 73 12 50ZM52 15L74 21 84 54 61 47 79 63 59 85 49 82 55 62 47 40Z\"/></g></svg>", "白芝麻": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#a66338\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(12 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 34) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 33) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 32) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 31) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 30) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 29) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 43) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 42) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 41) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 40) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 39) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 44) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(12 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(23 52) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(34 51) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(45 50) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 49) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(67 54) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(78 53) scale(0.1 0.08) rotate(0 50 50)\"><path fill=\"#f4deb1\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></svg>", "未匹配食材": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#d7af7a\" d=\"M17 31L68 20 85 37 76 81 24 83Z\"/><path fill=\"#fce9c3\" d=\"M17 31L24 22 61 15 69 22 21 42Z\"/><path fill=\"#aa784d\" d=\"M34 52L63 47 69 64 39 68Z\"/></svg>", "番茄肉酱意面": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 14) scale(0.98 0.78) rotate(0 50 50)\"><path fill=\"#395f94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(5 17) scale(0.9 0.68) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(13 24) scale(0.74 0.52) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(0 50 50)\"><path fill=\"#ed8a26\" d=\"M17 42Q50 68 83 39L81 46Q51 72 16 49Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(27 50 50)\"><path fill=\"#ed8a26\" d=\"M17 42Q50 68 83 39L81 46Q51 72 16 49Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(54 50 50)\"><path fill=\"#ed8a26\" d=\"M17 42Q50 68 83 39L81 46Q51 72 16 49Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(81 50 50)\"><path fill=\"#ed8a26\" d=\"M17 42Q50 68 83 39L81 46Q51 72 16 49Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(108 50 50)\"><path fill=\"#ed8a26\" d=\"M17 42Q50 68 83 39L81 46Q51 72 16 49Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(135 50 50)\"><path fill=\"#ed8a26\" d=\"M17 42Q50 68 83 39L81 46Q51 72 16 49Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(162 50 50)\"><path fill=\"#ed8a26\" d=\"M17 42Q50 68 83 39L81 46Q51 72 16 49Z\"/></g><path fill=\"#ce3521\" d=\"M18 43L31 31 43 33 55 24 79 37 74 50 60 53 47 65 19 59Z\"/><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#f47340\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#f47340\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#f47340\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#f47340\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#f47340\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(36 17) scale(0.4) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></svg>", "浓香玉米汁": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(2 0) scale(0.89) rotate(0 50 50)\"><path fill=\"#83a9c8\" d=\"M14 20L87 20 78 92 24 92Z\"/><path fill=\"#fac547\" d=\"M20 29L81 29 74 86 28 86Z\"/><g transform=\"translate(14 16) scale(0.72 0.2) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(47 48) scale(0.52) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M13 69L46 15Q74 -7 88 25L80 54 30 90Z\"/><g transform=\"translate(33 48) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 55) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(51 62) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(43 36) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(52 43) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(61 50) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(53 24) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(62 31) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 38) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(63 12) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(72 19) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(81 26) scale(0.08 0.08) rotate(0 50 50)\"><path fill=\"#f39829\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#61772f\" d=\"M7 90L11 41 26 77 72 66 40 91Z\"/></g></svg>", "抹茶拿铁": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#83a9c8\" d=\"M14 20L87 20 78 92 24 92Z\"/><path fill=\"#96ac5b\" d=\"M20 29L81 29 74 86 28 86Z\"/><g transform=\"translate(14 16) scale(0.72 0.2) rotate(0 50 50)\"><path fill=\"#c4ce82\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M25 57L48 60 77 48 73 85 29 85Z\"/><g transform=\"translate(59 58) scale(0.4) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></svg>", "红茶奶茶": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#83a9c8\" d=\"M14 20L87 20 78 92 24 92Z\"/><path fill=\"#d49b67\" d=\"M20 29L81 29 74 86 28 86Z\"/><g transform=\"translate(14 16) scale(0.72 0.2) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.4) rotate(0 50 50)\"><path fill=\"#a66338\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></svg>", "黄豆花生豆浆": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#83a9c8\" d=\"M14 20L87 20 78 92 24 92Z\"/><path fill=\"#fce9c3\" d=\"M20 29L81 29 74 86 28 86Z\"/><g transform=\"translate(14 16) scale(0.72 0.2) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(56 56) scale(0.41) rotate(0 50 50)\"><g transform=\"translate(1 18) scale(0.65) rotate(-27 50 50)\"><g transform=\"translate(19 10) scale(0.62 0.8) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(36 37) scale(0.1 0.24) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(31 1) scale(0.72) rotate(19 50 50)\"><g transform=\"translate(19 10) scale(0.62 0.8) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(36 37) scale(0.1 0.24) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(37 41) scale(0.59) rotate(47 50 50)\"><g transform=\"translate(19 10) scale(0.62 0.8) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(36 37) scale(0.1 0.24) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></g></svg>", "酸菜鱼": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#d94429\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#e5bd43\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(14 9) scale(0.47) rotate(-20 50 50)\"><path fill=\"#fce9c3\" d=\"M8 47L74 10 94 49 27 91Z\"/><path fill=\"#fce9c3\" d=\"M12 55L79 18 82 25 16 63ZM20 71L86 33 89 39 24 79Z\"/></g><g transform=\"translate(46 12) scale(0.44) rotate(28 50 50)\"><path fill=\"#fce9c3\" d=\"M8 47L74 10 94 49 27 91Z\"/><path fill=\"#fce9c3\" d=\"M12 55L79 18 82 25 16 63ZM20 71L86 33 89 39 24 79Z\"/></g><g transform=\"translate(37 10) scale(0.38) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></svg>", "日式咖喱鸡": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#395f94\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(14 9) scale(0.47) rotate(-20 50 50)\"><path fill=\"#a66338\" d=\"M8 42L52 18 92 34 91 66 49 87 8 70Z\"/><path fill=\"#e99c36\" d=\"M8 42L52 18 92 34 48 56Z\"/><path fill=\"#fce9c3\" d=\"M48 56L92 34 91 66 49 87Z\"/></g><g transform=\"translate(46 12) scale(0.44) rotate(28 50 50)\"><path fill=\"#a66338\" d=\"M8 42L52 18 92 34 91 66 49 87 8 70Z\"/><path fill=\"#e99c36\" d=\"M8 42L52 18 92 34 48 56Z\"/><path fill=\"#fce9c3\" d=\"M48 56L92 34 91 66 49 87Z\"/></g><g transform=\"translate(37 10) scale(0.38) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g><g transform=\"translate(50 20) scale(0.39) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M4 50L22 20 47 15 71 25 98 53 89 74 53 85 26 80 8 70Z\"/><g transform=\"translate(25 28) scale(0.48 0.4) rotate(0 50 50)\"><path fill=\"#f8a91b\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "酸菜炒肉末": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#83a9c8\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#a5ad50\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(14 9) scale(0.47) rotate(-20 50 50)\"><path fill=\"#a66338\" d=\"M8 48Q19 17 47 25L79 15Q104 46 87 70L69 87 33 82 8 65Z\"/><path fill=\"#fce9c3\" d=\"M18 36Q42 47 73 21L62 40 41 51 38 71 32 55Z\"/></g><g transform=\"translate(46 12) scale(0.44) rotate(28 50 50)\"><path fill=\"#a66338\" d=\"M8 48Q19 17 47 25L79 15Q104 46 87 70L69 87 33 82 8 65Z\"/><path fill=\"#fce9c3\" d=\"M18 36Q42 47 73 21L62 40 41 51 38 71 32 55Z\"/></g><g transform=\"translate(37 10) scale(0.38) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></svg>", "咖喱排骨": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#61772f\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(14 9) scale(0.47) rotate(-20 50 50)\"><path fill=\"#a66338\" d=\"M8 47L74 10 94 49 27 91Z\"/><path fill=\"#fce9c3\" d=\"M12 55L79 18 82 25 16 63ZM20 71L86 33 89 39 24 79Z\"/></g><g transform=\"translate(46 12) scale(0.44) rotate(28 50 50)\"><path fill=\"#a66338\" d=\"M8 47L74 10 94 49 27 91Z\"/><path fill=\"#fce9c3\" d=\"M12 55L79 18 82 25 16 63ZM20 71L86 33 89 39 24 79Z\"/></g><g transform=\"translate(37 10) scale(0.38) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></svg>", "家常菜": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#395f94\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#ed9372\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(14 9) scale(0.47) rotate(-20 50 50)\"><path fill=\"#fce9c3\" d=\"M26 90L50 41 68 52 42 95Z\"/><path fill=\"#61772f\" d=\"M45 54L30 31 35 15 52 25 55 9 75 3 83 13 78 27 95 29 84 48 60 60Z\"/></g><g transform=\"translate(46 12) scale(0.44) rotate(28 50 50)\"><path fill=\"#fce9c3\" d=\"M26 90L50 41 68 52 42 95Z\"/><path fill=\"#61772f\" d=\"M45 54L30 31 35 15 52 25 55 9 75 3 83 13 78 27 95 29 84 48 60 60Z\"/></g><g transform=\"translate(37 10) scale(0.38) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></svg>", "主食": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#d94429\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(14 9) scale(0.47) rotate(-20 50 50)\"><path fill=\"#fff6dd\" d=\"M4 50L22 20 47 15 71 25 98 53 89 74 53 85 26 80 8 70Z\"/><g transform=\"translate(25 28) scale(0.48 0.4) rotate(0 50 50)\"><path fill=\"#f8a91b\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(46 12) scale(0.44) rotate(28 50 50)\"><path fill=\"#fff6dd\" d=\"M4 50L22 20 47 15 71 25 98 53 89 74 53 85 26 80 8 70Z\"/><g transform=\"translate(25 28) scale(0.48 0.4) rotate(0 50 50)\"><path fill=\"#f8a91b\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(37 10) scale(0.38) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></svg>", "饮品": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#83a9c8\" d=\"M14 20L87 20 78 92 24 92Z\"/><path fill=\"#f47340\" d=\"M20 29L81 29 74 86 28 86Z\"/><g transform=\"translate(14 16) scale(0.72 0.2) rotate(0 50 50)\"><path fill=\"#fff6dd\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(52 4) scale(0.44) rotate(0 50 50)\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><g transform=\"translate(0 0) scale(1) rotate(-28 50 50)\"><g transform=\"translate(3 11) scale(0.92 0.68) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><g transform=\"translate(2 2) scale(0.96 0.96) rotate(0 50 50)\"><path fill=\"#e99c36\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(6 6) scale(0.88 0.88) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(0 50 50)\"><path fill=\"#fac547\" d=\"M48 44L31 16 54 11Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(51.42857142857143 50 50)\"><path fill=\"#fac547\" d=\"M48 44L31 16 54 11Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(102.85714285714286 50 50)\"><path fill=\"#fac547\" d=\"M48 44L31 16 54 11Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(154.28571428571428 50 50)\"><path fill=\"#fac547\" d=\"M48 44L31 16 54 11Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(205.71428571428572 50 50)\"><path fill=\"#fac547\" d=\"M48 44L31 16 54 11Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(257.14285714285717 50 50)\"><path fill=\"#fac547\" d=\"M48 44L31 16 54 11Z\"/></g><g transform=\"translate(0 0) scale(1) rotate(308.57142857142856 50 50)\"><path fill=\"#fac547\" d=\"M48 44L31 16 54 11Z\"/></g></g></g></svg>", "烘焙": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g transform=\"translate(1 18) scale(0.65) rotate(-27 50 50)\"><g transform=\"translate(11 11) scale(0.78 0.78) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(31 1) scale(0.72) rotate(19 50 50)\"><g transform=\"translate(11 11) scale(0.78 0.78) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(37 41) scale(0.59) rotate(47 50 50)\"><g transform=\"translate(11 11) scale(0.78 0.78) rotate(0 50 50)\"><path fill=\"#d49b67\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#784239\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></svg>", "汤羹": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#61772f\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(14 9) scale(0.47) rotate(-20 50 50)\"><path fill=\"#fce9c3\" d=\"M36 41L62 39 73 83 56 94 33 86Z\"/><path fill=\"#a66338\" d=\"M6 48Q12 9 51 9Q88 10 96 45L89 54 61 58 21 55Z\"/></g><g transform=\"translate(46 12) scale(0.44) rotate(28 50 50)\"><path fill=\"#fce9c3\" d=\"M36 41L62 39 73 83 56 94 33 86Z\"/><path fill=\"#a66338\" d=\"M6 48Q12 9 51 9Q88 10 96 45L89 54 61 58 21 55Z\"/></g><g transform=\"translate(37 10) scale(0.38) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g></svg>", "甜品": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path fill=\"#83a9c8\" d=\"M4 45L96 45 85 72 67 88 30 88 13 70Z\"/><g transform=\"translate(4 25) scale(0.92 0.38) rotate(0 50 50)\"><path fill=\"#fce9c3\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><path fill=\"#fff6dd\" d=\"M13 65L88 65 85 70 16 70Z\"/><g transform=\"translate(20 0) scale(0.56) rotate(0 50 50)\"><g transform=\"translate(1 1) scale(0.8) rotate(-13 50 50)\"><path fill=\"#d94429\" d=\"M10 39Q19 7 77 26Q99 45 51 94L39 88Z\"/><g transform=\"translate(16 0) scale(0.7) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g><g transform=\"translate(45 40) scale(0.54) rotate(14 50 50)\"><path fill=\"#d94429\" d=\"M10 39Q19 7 77 26Q99 45 51 94L39 88Z\"/><g transform=\"translate(16 0) scale(0.7) rotate(0 50 50)\"><path fill=\"#61772f\" d=\"M45 52L16 47 34 36 27 17 47 29 58 6 61 30 86 23 68 45 79 56 54 49 42 65ZZ\"/></g><g transform=\"translate(24 47) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(42 27) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(59 58) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(38 70) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g><g transform=\"translate(71 35) scale(0.06 0.08) rotate(0 50 50)\"><path fill=\"#ffdf94\" d=\"M47 1Q78 -2 93 24L99 52Q94 92 63 98L30 96Q0 86 1 49L7 26Q14 5 47 1Z\"/></g></g></g></svg>"};
const artCache=new Map();function artSrc(n){if(!artCache.has(n))artCache.set(n,"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(ART[n]));return artCache.get(n)}
;
const USDA={"白萝卜":["168451","Radishes, oriental, raw",18.0,0.6,4.1,0.1,1.6,2.5,21.0,0.03],"蒜":["169230","Garlic, raw",149.0,6.36,33.06,0.5,2.1,1.0,17.0,0.089],"金针菇":["169382","Mushrooms, enoki, raw",37.0,2.66,7.81,0.29,2.7,0.22,3.0,0.027],"白糖":["169655","Sugars, granulated",387.0,0.0,99.98,0.0,0.0,99.8,1.0,0.0],"小米":["169702","Millet, raw",378.0,11.02,72.85,4.22,8.5,null,5.0,0.723],"大米":["169756","Rice, white, long-grain, regular, raw, unenriched",365.0,7.13,79.95,0.66,1.3,0.12,5.0,0.18],"大白菜":["169979","Cabbage, chinese (pe-tsai), raw",16.0,1.2,3.23,0.2,1.2,1.41,9.0,0.043],"玉米":["169998","Corn, sweet, yellow, raw",86.0,3.27,18.7,1.35,2.0,6.26,15.0,0.325],"洋葱":["170000","Onions, raw",40.0,1.1,9.34,0.1,1.7,4.24,4.0,0.042],"胡萝卜":["170393","Carrots, raw",41.0,0.93,9.58,0.24,2.8,4.74,69.0,0.032],"番茄":["170457","Tomatoes, red, ripe, raw, year round average",18.0,0.88,3.89,0.2,1.2,2.63,5.0,0.028],"番茄膏":["170459","Tomato products, canned, paste, without salt added (Includes foods for USDA's Food Distribution Program)",82.0,4.32,18.91,0.47,4.1,12.18,59.0,0.1],"淡奶油":["170859","Cream, fluid, heavy whipping",340.0,2.84,2.84,36.08,0.0,2.92,27.0,23.032],"鸡蛋":["171287","Egg, whole, raw, fresh",143.0,12.56,0.72,9.51,0.0,0.37,142.0,3.126],"牛奶":["172217","Milk, whole, 3.25% milkfat, without added vitamin A and vitamin D",61.0,3.15,4.78,3.27,0.0,5.05,43.0,1.865],"花生":["172430","Peanuts, all types, raw",567.0,25.8,16.13,49.24,8.5,4.72,18.0,6.279],"盐":["173468","Salt, table",0.0,0.0,0.0,0.0,0.0,0.0,38758.0,0.0],"黄豆":["174270","Soybeans, mature seeds, raw",446.0,36.49,30.16,19.94,9.3,7.33,2.0,2.884],"蚝油":["174529","Sauce, oyster, ready-to-serve",51.0,1.35,10.92,0.25,0.3,0.0,2733.0,0.043],"柠檬汁":["167747","Lemon juice, raw",22.0,0.35,6.9,0.24,0.3,2.52,1.0,0.04],"草莓":["167762","Strawberries, raw",32.0,0.67,7.68,0.3,2.0,4.89,1.0,0.015],"猪肉馅":["167902","Pork, fresh, ground, raw",263.0,16.88,0.0,21.19,0.0,null,56.0,7.87],"黄瓜":["168409","Cucumber, with peel, raw",15.0,0.65,3.63,0.11,0.5,1.67,2.0,0.037],"南瓜":["168448","Pumpkin, raw",26.0,1.0,6.5,0.1,0.5,2.76,1.0,0.052],"菠菜":["168462","Spinach, raw",23.0,2.86,3.63,0.39,2.2,0.42,79.0,0.063],"红薯":["168482","Sweet potato, raw, unprepared (Includes foods for USDA's Food Distribution Program)",86.0,1.57,20.12,0.05,3.0,4.18,55.0,0.018],"红糖":["168833","Sugars, brown",380.0,0.12,98.09,0.0,0.0,97.02,28.0,0.0],"米饭":["168882","Rice, white, short-grain, enriched, cooked",130.0,2.36,28.73,0.19,null,null,0.0,0.051],"意面":["168927","Pasta, dry, unenriched",371.0,13.04,74.67,1.51,3.2,2.67,6.0,0.277],"菠萝":["169124","Pineapple, raw, all varieties",50.0,0.54,13.12,0.12,1.4,9.85,1.0,0.009],"茄子":["169228","Eggplant, raw",25.0,0.98,5.88,0.18,3.0,3.53,2.0,0.034],"姜":["169231","Ginger root, raw",80.0,1.82,17.77,0.75,2.0,1.7,13.0,0.203],"生菜":["169249","Lettuce, green leaf, raw",15.0,1.36,2.87,0.15,1.3,0.78,28.0,0.02],"口蘑":["169251","Mushrooms, white, raw",22.0,3.09,3.26,0.34,1.0,1.98,5.0,0.05],"蜂蜜":["169640","Honey",304.0,0.3,82.4,0.0,0.2,82.12,4.0,0.0],"玉米淀粉":["169698","Cornstarch",381.0,0.26,91.27,0.05,0.9,0.0,9.0,0.009],"面粉":["169761","Wheat flour, white, all-purpose, unenriched",364.0,10.33,76.31,0.98,2.7,0.27,2.0,0.155],"芒果":["169910","Mangos, raw",60.0,0.82,14.98,0.38,1.6,13.66,1.0,0.092],"芹菜":["169988","Celery, raw",14.0,0.69,2.97,0.17,1.6,1.34,80.0,0.042],"土豆":["170026","Potatoes, flesh and skin, raw",77.0,2.05,17.49,0.09,2.1,0.82,6.0,0.025],"西兰花":["170379","Broccoli, raw",34.0,2.82,6.64,0.37,2.6,1.7,33.0,0.114],"青椒":["170427","Peppers, sweet, green, raw",20.0,0.86,4.64,0.17,1.7,2.4,3.0,0.058],"黑胡椒":["170931","Spices, pepper, black",251.0,10.39,63.95,3.26,25.3,0.64,20.0,1.392],"香油":["171016","Oil, sesame, salad or cooking",884.0,0.0,0.0,100.0,0.0,0.0,0.0,14.2],"酸奶":["171284","Yogurt, plain, whole milk",61.0,3.47,4.66,3.25,0.0,4.66,46.0,2.096],"花生油":["171410","Oil, peanut, salad or cooking",884.0,0.0,0.0,100.0,0.0,0.0,0.0,16.9],"橄榄油":["171413","Oil, olive, salad or cooking",884.0,0.0,0.0,100.0,0.0,0.0,2.0,13.808],"苹果":["171688","Apples, raw, with skin (Includes foods for USDA's Food Distribution Program)",52.0,0.26,13.81,0.17,2.4,10.39,1.0,0.028],"牛油果":["171705","Avocados, raw, all commercial varieties",160.0,2.0,8.53,14.66,6.7,0.66,7.0,2.126],"蓝莓":["171711","Blueberries, raw",57.0,0.74,14.49,0.33,2.4,9.96,1.0,0.028],"豆腐":["172475","Tofu, raw, firm, prepared with calcium sulfate",144.0,17.27,2.78,8.72,2.3,null,14.0,1.261],"苹果醋":["173469","Vinegar, cider",21.0,0.0,0.93,0.0,0.0,0.4,5.0,0.0],"水":["173647","Beverages, water, tap, drinking",0.0,0.0,0.0,0.0,0.0,0.0,4.0,0.0],"香蕉":["173944","Bananas, raw",89.0,1.09,22.84,0.33,2.6,12.23,1.0,0.112],"大豆油":["171411","Oil, soybean, salad or cooking",884.0,0.0,0.0,100.0,0.0,0.0,0.0,15.65],"罐装德式酸菜":["169279","Sauerkraut, canned, solids and liquids",19.0,0.91,4.28,0.14,2.9,1.78,661.0,0.034],"日式酱油":["174277","Soy sauce made from soy and wheat (shoyu)",53.0,8.14,4.93,0.57,0.8,0.4,5493.0,0.073],"无盐黄油":["173430","Butter, without salt",717.0,0.85,0.06,81.11,0.0,0.06,11.0,50.489],"五花肉":["167812","Pork, fresh, belly, raw",518.0,9.34,0.0,53.01,0.0,0.0,32.0,19.33],"猪里脊":["168249","Pork, fresh, loin, tenderloin, separable lean only, raw",109.0,20.95,0.0,2.17,0.0,0.0,53.0,0.698],"猪后腿瘦肉":["168224","Pork, fresh, leg (ham), whole, separable lean only, raw",136.0,20.48,0.0,5.41,0.0,0.0,55.0,1.87],"猪排骨肉":["167853","Pork, fresh, spareribs, separable lean and fat, raw",277.0,15.47,0.0,23.4,0.0,0.0,81.0,7.529],"牛腩":["168666","Beef, brisket, flat half, separable lean and fat, trimmed to 1/8\" fat, all grades, raw",277.0,17.94,0.0,22.18,0.0,0.0,59.0,8.951],"牛肩肉":["171206","Beef, chuck for stew, separable lean and fat, all grades, raw",128.0,21.75,0.16,4.48,0.0,0.0,80.0,1.86],"牛肉馅九成瘦":["174030","Beef, ground, 90% lean meat / 10% fat, raw",176.0,20.0,0.0,10.0,0.0,0.0,66.0,3.927],"鸡胸肉":["171077","Chicken, broiler or fryers, breast, skinless, boneless, meat only, raw",120.0,22.5,0.0,2.62,0.0,0.0,45.0,0.563],"去皮鸡腿肉":["173627","Chicken, broilers or fryers, dark meat, thigh, meat only, raw",121.0,19.66,0.0,4.12,0.0,0.0,95.0,1.097],"带皮去骨鸡腿肉":["172385","Chicken, broilers or fryers, thigh, meat and skin, raw",221.0,16.52,0.25,16.61,0.0,0.0,81.0,4.524],"带皮鸡翅肉":["172390","Chicken, broilers or fryers, wing, meat and skin, raw",191.0,17.52,0.0,12.85,0.0,0.0,84.0,3.535],"虾仁":["175179","Crustaceans, shrimp, raw",85.0,20.1,0.0,0.51,null,null,119.0,0.101],"生扇贝":["174220","Mollusks, scallop, mixed species, raw",69.0,12.06,3.18,0.49,0.0,0.0,392.0,0.128],"鱼露":["174531","Sauce, fish, ready-to-serve",35.0,5.06,3.64,0.01,0.0,3.64,7851.0,0.003],"水煮蛋":["173424","Egg, whole, cooked, hard-boiled",155.0,12.58,1.12,10.61,0.0,1.12,124.0,3.267],"糙米":["169703","Rice, brown, long-grain, raw (Includes foods for USDA's Food Distribution Program)",367.0,7.54,76.25,3.2,3.6,0.66,5.0,0.591],"梨":["169118","Pears, raw",57.0,0.36,15.23,0.14,3.1,9.75,1.0,0.022],"卷心菜":["169975","Cabbage, raw",25.0,1.28,5.8,0.1,2.5,3.2,18.0,0.034],"葱":["170005","Onions, spring or scallions (includes tops and bulb), raw",32.0,1.83,7.34,0.19,2.6,2.33,16.0,0.032],"芝麻":["170150","Seeds, sesame seeds, whole, dried",573.0,17.73,23.45,49.67,11.8,0.3,11.0,6.957],"小白菜":["170390","Cabbage, chinese (pak-choi), raw",13.0,1.5,2.18,0.2,1.0,1.18,65.0,0.027],"青豌豆":["170419","Peas, green, raw",81.0,5.42,14.45,0.4,5.7,5.67,5.0,0.071],"绿豆":["174256","Mung beans, mature seeds, raw",347.0,23.86,62.62,1.15,16.3,6.6,15.0,0.348],"西瓜":["167765","Watermelon, raw",30.0,0.61,7.55,0.15,0.4,6.2,1.0,0.016],"去骨猪扒":["168286","Pork, fresh, loin, center loin (chops), boneless, separable lean and fat, raw",201.0,21.14,0.0,12.96,0.0,0.0,82.0,4.413],"短粒米":["168931","Rice, white, short-grain, raw, unenriched",358.0,6.5,79.15,0.52,null,null,1.0,0.14],"橙子":["169097","Oranges, raw, all commercial varieties",47.0,0.94,11.75,0.12,2.4,9.35,0.0,0.015],"去皮黄瓜":["169225","Cucumber, peeled, raw",10.0,0.59,2.16,0.16,0.7,1.38,2.0,0.078],"玉米油":["171029","Oil, corn, industrial and retail, all purpose salad or cooking",900.0,0.0,0.0,100.0,0.0,0.0,0.0,12.948],"低芥酸菜籽油":["172336","Oil, canola",884.0,0.0,0.0,100.0,0.0,0.0,0.0,7.365],"嫩豆腐":["172449","Tofu, soft, prepared with calcium sulfate and magnesium chloride (nigari)",61.0,7.17,1.18,3.69,0.2,0.7,8.0,0.533],"低钠日式酱油":["172473","Soy sauce made from soy and wheat (shoyu), low sodium",57.0,9.05,5.59,0.3,0.7,0.5,3598.0,0.035],"有盐黄油":["173410","Butter, salted",717.0,0.85,0.06,81.11,0.0,0.06,643.0,51.368],"红腰豆":["173744","Beans, kidney, red, mature seeds, raw",337.0,22.53,61.29,1.06,15.2,2.1,12.0,0.154],"葡萄":["174683","Grapes, red or green (European type, such as Thompson seedless), raw",69.0,0.72,18.1,0.16,0.9,15.48,2.0,0.054],"瑶柱":["JP10314","ほたてがい / 貝柱 / 煮干し",301,65.7,7.6,1.4,null,null,2500,null],"虾米":["JP10330","えび類 / 干しえび",213,48.6,0.3,2.8,null,null,1500,null]};
const portions={"柠檬汁":[["杯","杯",244.0,1.0,"cup","81887"]],"白萝卜":[["根/个","约 18 cm 长",338.0,1.0,"radish (7\" long)","83116"]],"菠菜":[["杯","杯",30.0,1.0,"cup","83132"]],"米饭":[["杯","杯",186.0,1.0,"cup","83932"]],"短粒米":[["杯","杯",200.0,1.0,"cup","84019"]],"梨":[["个/颗/枚","小",148.0,1.0,"small","84274"],["个/颗/枚","中",178.0,1.0,"medium","84275"],["个/颗/枚","大",230.0,1.0,"large","84276"]],"蒜":[["杯","杯",136.0,1.0,"cup","84478"],["茶匙","茶匙",2.8,1.0,"tsp","84479"],["瓣","蒜瓣",3.0,1.0,"clove","84480"]],"姜":[["茶匙","茶匙",2.0,1.0,"tsp","84482"],["片","直径约 2.54 cm",11.0,5.0,"slices (1\" dia)","84484"]],"罐装德式酸菜":[["杯","杯",142.0,1.0,"cup","84590"]],"蜂蜜":[["杯","杯",339.0,1.0,"cup","85264"],["汤匙","汤匙",21.0,1.0,"tbsp","85265"]],"白糖":[["茶匙","茶匙",4.2,1.0,"tsp","85287"],["杯","杯",200.0,1.0,"cup","85288"],["块","方糖",2.3,1.0,"serving 1 cube","85289"]],"玉米淀粉":[["杯","杯",128.0,1.0,"cup","85370"]],"小米":[["杯","杯",200.0,1.0,"cup","85376"]],"糙米":[["杯","杯",185.0,1.0,"cup","85377"]],"大米":[["杯","杯",185.0,1.0,"cup","85461"]],"面粉":[["杯","杯",125.0,1.0,"cup","85466"]],"芹菜":[["汤匙","汤匙",7.5,1.0,"tbsp","85826"]],"玉米":[["杯","杯",145.0,1.0,"cup","85846"]],"土豆":[["个/颗/枚","大",369.0,1.0,"Potato large (3\" to 4-1/4\" dia)","85918"],["个/颗/枚","中",213.0,1.0,"Potato medium (2-1/4\" to 3-1/4\" dia)","85919"],["个/颗/枚","小",170.0,1.0,"Potato small (1-3/4\" to 2-1/2\" dia)","85920"]],"芝麻":[["杯","杯",144.0,1.0,"cup","86135"],["汤匙","汤匙",9.0,1.0,"tbsp","86136"]],"胡萝卜":[["根/个","大",72.0,1.0,"large (7-1/4\" to 8-/1/2\" long)","86558"],["根/个","中",61.0,1.0,"medium","86559"],["根/个","小",50.0,1.0,"small (5-1/2\" long)","86560"],["片","切片",3.0,1.0,"slice","86561"]],"青豌豆":[["杯","杯",145.0,1.0,"cup","86613"]],"青椒":[["汤匙","汤匙",9.3,1.0,"tbsp","86625"]],"番茄":[["个/颗/枚","大",182.0,1.0,"large whole (3\" dia)","86685"],["个/颗/枚","中",123.0,1.0,"medium whole (2-3/5\" dia)","86686"],["片","厚片",20.0,1.0,"slice, medium (1/4\" thick)","86687"],["个/颗/枚","小",91.0,1.0,"small whole (2-2/5\" dia)","86689"],["片","厚片",27.0,1.0,"slice, thick/large (1/2\" thick)","86690"],["片","薄片",15.0,1.0,"slice, thin/small","86692"]],"番茄膏":[["杯","杯",66.0,0.25,"cup","86696"],["杯","杯",262.0,1.0,"cup","86697"],["汤匙","汤匙",16.0,1.0,"tbsp","86698"]],"淡奶油":[["汤匙","汤匙",15.0,1.0,"tbsp","87434"]],"香油":[["汤匙","汤匙",13.6,1.0,"tablespoon","87777"],["杯","杯",218.0,1.0,"cup","87778"],["茶匙","茶匙",4.5,1.0,"tsp","87779"]],"玉米油":[["汤匙","汤匙",13.6,1.0,"tbsp","87809"],["杯","杯",218.0,1.0,"cup","87810"],["茶匙","茶匙",4.5,1.0,"tsp","87811"]],"鸡蛋":[["个/颗/枚","大",50.0,1.0,"large","88374"],["个/颗/枚","特大",56.0,1.0,"extra large","88375"],["个/颗/枚","超大",63.0,1.0,"jumbo","88376"],["个/颗/枚","中",44.0,1.0,"medium","88378"],["个/颗/枚","小",38.0,1.0,"small","88379"]],"花生油":[["汤匙","汤匙",13.5,1.0,"tbsp","88658"],["杯","杯",216.0,1.0,"cup","88659"],["茶匙","茶匙",4.5,1.0,"tsp","88660"]],"大豆油":[["汤匙","汤匙",13.6,1.0,"tbsp","88661"],["杯","杯",218.0,1.0,"cup","88662"],["茶匙","茶匙",4.5,1.0,"tsp","88663"]],"橄榄油":[["汤匙","汤匙",13.5,1.0,"tablespoon","88667"],["杯","杯",216.0,1.0,"cup","88668"],["茶匙","茶匙",4.5,1.0,"tsp","88669"]],"苹果":[["个/颗/枚","大",223.0,1.0,"large (3-1/4\" dia)","89192"],["个/颗/枚","中",182.0,1.0,"medium (3\" dia)","89193"],["个/颗/枚","小",149.0,1.0,"small (2-3/4\" dia)","89194"],["个/颗/枚","特小",101.0,1.0,"extra small (2-1/2\" dia)","89195"]],"蓝莓":[["杯","杯",148.0,1.0,"cup","89238"]],"牛奶":[["杯","杯",244.0,1.0,"cup","90101"],["汤匙","汤匙",15.0,1.0,"tbsp","90102"]],"低芥酸菜籽油":[["汤匙","汤匙",14.0,1.0,"tbsp","90374"],["杯","杯",218.0,1.0,"cup","90375"],["茶匙","茶匙",4.5,1.0,"tsp","90376"]],"花生":[["杯","杯",146.0,1.0,"cup","90609"]],"低钠日式酱油":[["汤匙","汤匙",14.2,1.0,"tbsp","90677"],["茶匙","茶匙",4.5,1.0,"tsp","90678"],["杯","杯",255.0,1.0,"cup","90679"]],"豆腐":[["杯","杯",126.0,0.5,"cup","90683"]],"有盐黄油":[["汤匙","汤匙",14.2,1.0,"tbsp","92457"],["杯","杯",227.0,1.0,"cup","92458"]],"水煮蛋":[["汤匙","汤匙",8.5,1.0,"tbsp","92499"],["个/颗/枚","大",50.0,1.0,"large","92500"]],"无盐黄油":[["汤匙","汤匙",14.2,1.0,"tbsp","92512"],["杯","杯",227.0,1.0,"cup","92513"]],"盐":[["茶匙","茶匙",6.0,1.0,"tsp","92594"],["汤匙","汤匙",18.0,1.0,"tbsp","92595"],["杯","杯",292.0,1.0,"cup","92596"]],"苹果醋":[["汤匙","汤匙",14.9,1.0,"tbsp","92598"],["杯","杯",239.0,1.0,"cup","92599"],["茶匙","茶匙",5.0,1.0,"tsp","92600"]],"红腰豆":[["杯","杯",184.0,1.0,"cup","93210"],["汤匙","汤匙",12.2,1.0,"tbsp","93211"]],"香蕉":[["根/个","特小",81.0,1.0,"extra small (less than 6\" long)","93513"],["根/个","小",101.0,1.0,"small (6\" to 6-7/8\" long)","93514"],["根/个","中",118.0,1.0,"medium (7\" to 7-7/8\" long)","93515"],["根/个","大",136.0,1.0,"large (8\" to 8-7/8\" long)","93516"],["根/个","特大",152.0,1.0,"extra large (9\" or longer)","93517"]],"绿豆":[["杯","杯",207.0,1.0,"cup","94030"],["汤匙","汤匙",13.0,1.0,"tbsp","94031"]],"黄豆":[["杯","杯",186.0,1.0,"cup","94058"]],"日式酱油":[["汤匙","汤匙",16.0,1.0,"tbsp","94068"],["茶匙","茶匙",5.3,1.0,"tsp","94069"],["杯","杯",255.0,1.0,"cup","94070"]],"蚝油":[["汤匙","汤匙",18.0,1.0,"tbsp","94524"]],"鱼露":[["汤匙","汤匙",18.0,1.0,"tbsp","94526"]],"葡萄":[["杯","杯",151.0,1.0,"cup","94748"]]};

;
// Portions refer to edible food at the stated preparation stage. Never use artwork aliases.
const foodAliases = {
  大蒜: '蒜',
  蒜头: '蒜',
  蒜瓣: '蒜',
  生姜: '姜',
  姜片: '姜',
  生姜片: '姜',
  西红柿: '番茄',
  洋芋: '土豆',
  马铃薯: '土豆',
  奶白菜: '小白菜',
  包菜: '卷心菜',
  圆白菜: '卷心菜',
  清水: '水',
  开水: '水',
  热水: '水',
  饮用水: '水',
  食盐: '盐',
  精盐: '盐',
  白砂糖: '白糖',
  方糖: '白糖',
  芝麻油: '香油',
  麻油: '香油',
  全脂牛奶: '牛奶',
  纯牛奶: '牛奶',
  白芝麻: '芝麻',
  熟米饭: '米饭',
  白米饭: '米饭',
  干贝: '瑶柱',
  干瑶柱: '瑶柱',
  海米: '虾米',
  干虾仁: '虾米',
  猪五花: '五花肉',
  猪里脊肉: '猪里脊',
  鸡胸: '鸡胸肉',
  去皮去骨鸡腿肉: '去皮鸡腿肉',
  去皮鸡胸肉: '鸡胸肉',
  生鸡蛋: '鸡蛋',
  熟鸡蛋: '水煮蛋',
  鲜虾仁: '虾仁',
  橙: '橙子',
  小葱: '葱',
  原味全脂酸奶: '酸奶',
  生花生: '花生',
  egg: '鸡蛋',
  eggs: '鸡蛋',
  daikon: '白萝卜',
  garlic: '蒜',
  ginger: '姜',
  tomato: '番茄',
  salt: '盐',
  sugar: '白糖',
  honey: '蜂蜜',
  milk: '牛奶',
  'olive oil': '橄榄油',
  carrot: '胡萝卜',
  water: '水',
  'chicken breast': '鸡胸肉',
  'dried scallop': '瑶柱',
};
const foodChoices = {
  油: ['大豆油', '花生油', '玉米油', '橄榄油', '低芥酸菜籽油'],
  鸡腿肉: ['去皮鸡腿肉', '带皮去骨鸡腿肉'],
  黄油: ['无盐黄油', '有盐黄油'],
  猪肉: ['五花肉', '猪里脊', '猪后腿瘦肉', '猪肉馅'],
  牛肉: ['牛腩', '牛肩肉', '牛肉馅九成瘦'],
  鸡翅: ['带皮鸡翅肉'],
  猪排骨: ['猪排骨肉'],
};
foodChoices.食用油 = foodChoices.油;
foodChoices.去骨鸡腿肉 = foodChoices.鸡腿肉;
foodChoices.鸡中翅 = foodChoices.鸡翅中 = foodChoices.鸡翅;
foodChoices.排骨 = foodChoices.猪排骨;
const foodState = {
  鸡蛋: '生全蛋，不含壳',
  白萝卜: '生，可食部',
  米饭: '熟短粒白米饭',
  牛奶: '全脂 3.25%',
  大米: '生长粒白米',
  鸡胸肉: '生，去皮去骨',
  黄瓜: '生，带皮',
  豆腐: '硫酸钙硬豆腐',
  盐: '餐桌盐',
  酸奶: '原味全脂',
  苹果: '生，带皮可食部',
  猪排骨肉: '生，去骨含脂',
  牛腩: '生，胸肉平切含脂',
  瑶柱: '煮干扇贝柱',
  虾米: '干虾',
  水: '饮用自来水',
  面粉: '中筋白面粉',
  黄豆: '干生豆',
  意面: '干重',
};
const gramsText = (w) => (!w ? '待定' : estimateRange(w) + ' g');
function estimateRange(w) {
  const fmt = (v) => (v > 0 && v < 0.01 ? '＜0.01' : String(+v.toFixed(2)));
  return w[0] === w[1] ? fmt(w[0]) : w.map(fmt).join('–');
}
function foodSignature(i) {
  return JSON.stringify([i.name, i.amount, i.unit, i.amountNote].map((x) => String(x ?? '').trim()));
}
function storedBasis(i) {
  const a = i.estimate;
  return a?.for === foodSignature(i) ? a : {};
}
function parseMeasure(i) {
  const raw = String(i.amount ?? '')
    .normalize('NFKC')
    .trim()
    .replace(/^约\s*/, '');
  const m = raw.match(/^(\d*\.?\d+(?:\/\d+)?|半)(?:\s*[-–—~至]\s*(\d*\.?\d+))?\s*([a-zA-Z一-龥]*)$/);
  let unit = String(i.unit || '')
    .trim()
    .toLowerCase();
  if (!m || (m[3] && unit && m[3].toLowerCase() !== unit)) return { unit };
  unit = unit || m[3].toLowerCase();
  const [n, d = 1] = m[1].split('/'),
    lo = n === '半' ? 0.5 : +n / d,
    hi = m[2] ? +m[2] : lo;
  return { unit, q: lo > 0 && hi >= lo && hi < 1e10 ? [lo, hi] : null };
}
function portionOptions(key, unit, i) {
  const vol =
    ['ml', '毫升', 'l', '升', '公升'].includes(unit) &&
    [
      '牛奶',
      '大豆油',
      '香油',
      '花生油',
      '橄榄油',
      '玉米油',
      '低芥酸菜籽油',
      '日式酱油',
      '柠檬汁',
      '苹果醋',
      '水',
    ].includes(key);
  const generic = ['勺', '平勺'].includes(unit);
  const target = vol
    ? '杯'
    : new Map([
        ['小匙', '茶匙'],
        ['大匙', '汤匙'],
        ['平汤匙', '汤匙'],
        ['平茶匙', '茶匙'],
        ['量杯', '杯'],
      ]).get(unit) || unit;
  const options = [];
  if (/满勺|堆尖|满匙|冒尖/.test(unit + (i.amountNote || ''))) return options;
  for (const [units, label, g, n, en, id] of Object.hasOwn(portions, key) ? portions[key] : []) {
    if (!(generic ? ['茶匙', '汤匙'].includes(units) : units.split('/').includes(target))) continue;
    if (label === '方糖' && i.name !== '方糖') continue;
    const factor = (g / n) * (vol ? (['ml', '毫升'].includes(unit) ? 1 : 1000) / 237 : 1);
    options.push({
      id,
      label: vol ? '每 ' + unit : label,
      factor,
      info:
        'USDA #' + id + ' · ' + n + ' ' + en + ' = ' + g + ' g' + (vol ? ' · 美制杯约 237 ml (NIST)' : ''),
    });
  }
  return options.sort((a, b) => a.factor - b.factor);
}
function foodLine(i, b = storedBasis(i)) {
  const name = String(i.name || '')
      .trim()
      .toLowerCase(),
    choices = Object.hasOwn(foodChoices, name) ? foodChoices[name] : [];
  const key = choices.includes(b.food) ? b.food : Object.hasOwn(foodAliases, name) ? foodAliases[name] : name;
  const food = Object.hasOwn(USDA, key) ? USDA[key] : null;
  const label = i.nut?.some((x) => Number.isFinite(x)),
    values = label ? i.nut : food?.slice(2);
  const { unit, q } = parseMeasure(i),
    options = portionOptions(key, unit, i);
  const direct = new Map([
    ['g', 1],
    ['克', 1],
    ['千克', 1000],
    ['公斤', 1000],
    ['kg', 1000],
    ['mg', 0.001],
    ['毫克', 0.001],
  ]).get(unit);
  let grams = null,
    method = '',
    reason = '';
  const selected = options.find((x) => x.id === b.ref);
  const note = String(i.amountNote || '');
  if (b.skip) reason = '已清除估算重量';
  else if (Number.isFinite(b.grams) && b.grams > 0) {
    grams = [b.grams, b.grams];
    method = '手动填写可食重量';
  } else if (
    /带骨|含骨|连骨|带壳|含壳|连壳|毛重|带皮称|净重未知|鸡翅中|鸡中翅|^鸡翅 |^猪排骨 |^排骨 |猪骨|骨头/.test(
      name + ' ' + note
    )
  )
    reason = '请只填去骨、去壳后的可食重量';
  else if (!q) reason = '没有明确数量，请补充可食重量';
  else if (direct) {
    grams = q.map((x) => x * direct);
    method = '原方重量 · 按可食部';
  } else if (!options.length) reason = '该规格或单位没有可靠换算';
  else if (!selected && ['勺', '平勺'].includes(unit)) reason = '勺的容量不明确，请选择茶匙或汤匙';
  else {
    const size = note.match(/^(特大|特小|超大|大|小|中|薄片|厚片)(?:号|个|型|码)?$/)?.[1];
    const ref =
      selected || options.find((x) => x.label === size) || (options.length === 1 ? options[0] : null);
    grams = [q[0] * (ref || options[0]).factor, q[1] * (ref || options.at(-1)).factor];
    method = ref
      ? '参考估算 · ' + ref.info
      : '参考规格区间 · ' + options[0].label + ' 至 ' + options.at(-1).label;
  }
  if (!values)
    reason = [reason, choices.length ? '请选对应部位或品种' : '未收录此状态，可在编辑菜谱时填包装数据']
      .filter(Boolean)
      .join(' · ');
  return {
    i,
    key,
    choices,
    food,
    label,
    values,
    grams,
    method,
    options,
    q,
    reason,
    used: !!(grams && values),
    water: key === '水' && !label,
  };
}
function foodTotals(r, mult = 1) {
  const lines = r.ingredients.map((i) => foodLine(i)),
    used = lines.filter((x) => x.used);
  const totals = nutNames.map((_, j) => {
    const v = used.filter((x) => Number.isFinite(x.values[j]));
    return {
      range: v.length
        ? [0, 1].map((n) => v.reduce((s, x) => s + (x.values[j] * x.grams[n] * mult) / 100, 0))
        : null,
      missing: used.length - v.length,
    };
  });
  const excluded = lines.filter((x) => !x.used);
  const status = !used.length ? '暂时无法估算' : excluded.length ? '部分食材已计入' : '全部食材已计入';
  const special = /汤|焯水|过滤|油炸|炸制|沥油|弃水|骨头|排骨|猪骨|炸鸡/.test(
    [r.name, r.category, r.notes, ...r.steps.map((x) => x.text), ...r.ingredients.map((x) => x.name)].join(
      ' '
    )
  );
  return {
    lines,
    totals,
    status,
    used,
    special,
    servings: +r.servings > 0 ? r.servings * mult : null,
    weight: +r.weight > 0 ? r.weight * mult : null,
  };
}
function foodSource(x) {
  const f = x.food,
    jp = f?.[0].startsWith('JP');
  const url =
    f &&
    (jp
      ? 'https://fooddb.mext.go.jp/details/details.pl?ITEM_NO=10_' + f[0].slice(2) + '_8&MODE=0'
      : 'https://fdc.nal.usda.gov/food-details/' + f[0] + '/nutrients');
  return (
    (x.label ? '营养来自你的包装数据 · 每 100 g<br>' : '') +
    (!f
      ? x.label
        ? ''
        : '未匹配'
      : (x.label ? '仅参考规格 · ' : '') +
        esc(Object.hasOwn(foodState, x.key) ? foodState[x.key] : x.key) +
        ' · <a target="_blank" rel="noreferrer" href="' +
        url +
        '">' +
        (jp ? '日本文科省 ' : 'USDA ') +
        f[0] +
        '</a> · ' +
        esc(f[1]))
  );
}
function nutrition(r) {
  const { lines, totals, status, used, special, servings, weight } = foodTotals(r, scale);
  const val = (v, k) =>
    !k || !v.range ? '—' : estimateRange(v.range.map((x) => x / k)) + (v.missing ? '*' : '');
  const show = (x) =>
    '<li><b>' +
    esc(x.i.name) +
    '</b>　' +
    (x.grams ? gramsText(x.grams.map((n) => n * scale)) + ' · ' : '') +
    esc(x.reason || x.method.split(' · USDA')[0]) +
    '</li>';
  return `<details class="paper facts" id="nutrition"><summary>营养估算 · ${used.length}/${lines.length} ${totals[0].range ? (used.length < lines.length || totals[0].missing ? '　部分约 ' : '　约 ') + val(totals[0], 1) + ' kcal' : status}</summary>
 <div class="bar"><b>${status}</b>${btn('调整估算依据', 'editBasis()', 'plain red')}</div>
 <p class="meta">${special ? '仅列可食原料，无法据此确定汤汁或实际摄入量。未推算溶出、吸油、过滤或弃汤损失。' : '按已计入的可食原料合计，未扣除烹调损耗。'}${weight ? '成品按 ' + estimateRange([weight, weight]) + ' g 折算。' : '未填成品净重，每 100 g 暂不计算。'}${!servings ? '未填人数。' : ''}</p>
 <table><thead><tr><th>原料估算</th><th>${used.length === lines.length ? '整道' : '已计入'}</th><th>每人份</th><th>成品 100 g</th></tr></thead><tbody>${totals.map((v, j) => '<tr><th>' + nutNames[j] + ' ' + (j === 0 ? 'kcal' : j === 6 ? 'mg' : 'g') + '</th><td>' + val(v, 1) + '</td><td>' + val(v, servings) + '</td><td>' + val(v, weight / 100) + '</td></tr>').join('')}</tbody></table>
 <p class="meta">— 缺少依据${totals.some((x) => x.missing) ? '　* 此项仅汇总有数据的食材' : ''}。范围保留上下限。${lines.some((x) => x.water && !x.used) ? '水不贡献热量，未知用水量不计钠。' : ''}</p>
 ${[true, false]
   .map((b) =>
     lines.some((x) => x.used === b)
       ? '<b>' +
         (b ? '已计入' : '未计入') +
         '</b><ul>' +
         lines
           .filter((x) => x.used === b)
           .map(show)
           .join('') +
         '</ul>'
       : ''
   )
   .join('')}
 <small>每 100 g 可食部 · USDA SR Legacy 2018 · 出典：日本食品標準成分表（八訂）増補2023年。点调整查看来源。</small></details>`;
}
let basisRecipe,
  basisDraft,
  basisSaving = false;
function editBasis() {
  basisRecipe = get();
  basisDraft = basisRecipe.ingredients.map((i) => ({ ...storedBasis(i) }));
  modal(
    `<h2>调整估算依据</h2><p class="meta">填写原配方的可食重量，份量变化时自动按比例计算。原方、步骤和购物清单保持不变。杯指美制杯，匙按平量匙，满勺请单独填写。</p><form onsubmit="commitBasis(event)">${basisDraft.map((_, j) => '<section class="basis" id="basis' + j + '">' + basisRow(j) + '</section>').join('')}<div class="pair basis-footer">${btn('取消', 'closeModal()')}<button class="primary">保存依据</button></div></form>`
  );
}
function basisRow(j) {
  const i = basisRecipe.ingredients[j],
    b = basisDraft[j],
    x = foodLine(i, b);
  return `<div class="bar"><b>${esc(i.name)} · ${esc(formatQuantity(i, 1) || '未填写')}</b><b class="red" data-grams>${gramsText(x.grams)}</b></div>
 <div class="meta" data-method>${esc([x.method, x.reason].filter(Boolean).join(' · '))}</div>
 <div class="row">${x.choices.map((s, n) => btn(s, 'setBasis(' + j + ',"food",' + n + ')', x.key === s ? 'blue' : '')).join('')}</div>
 <div class="row">${x.q ? x.options.map((v) => btn(esc(v.label) + ' ' + gramsText([v.factor, v.factor]), 'setBasis(' + j + ',"ref","' + v.id + '")', v.id === b.ref ? 'basis-ref blue' : 'basis-ref')).join('') : ''}</div>
 ${field('e' + j, '原方可食重量 / g', b.grams ?? '', num.replace('min="0"', 'min="0.000001"') + ' placeholder="可选" inputmode="decimal" oninput="setBasis(' + j + ',&quot;grams&quot;,this.value)"')}
 <div class="bar">${btn('恢复默认', 'setBasis(' + j + ',"reset")', 'plain')}${btn('清除重量', 'setBasis(' + j + ',"skip")', 'plain red')}</div>
 <details><summary>${x.values ? '已匹配' : '未匹配'} · 数据来源</summary><small>${foodSource(x)}${x.options.map((v) => '<br>参考 #' + v.id + ' · ' + esc(v.n + ' ' + v.en + ' = ' + v.g + ' g')).join('')}</small></details>`;
}
function setBasis(j, k, v) {
  const i = basisRecipe.ingredients[j],
    b = basisDraft[j],
    root = $('#basis' + j);
  const next = {};
  if (b.food) next.food = b.food;
  if (k === 'food') {
    next.food = foodLine(i, b).choices[v];
    if (b.grams) next.grams = b.grams;
  }
  if (k === 'ref') next.ref = v;
  if (k === 'skip') next.skip = true;
  if (k === 'grams' && +v > 0) next.grams = +v;
  basisDraft[j] = k === 'reset' ? {} : next;
  if (k !== 'grams') {
    root.innerHTML = basisRow(j);
    return;
  }
  const x = foodLine(i, next);
  root.querySelector('[data-grams]').textContent = gramsText(x.grams);
  root.querySelector('[data-method]').textContent = [x.method, x.reason].filter(Boolean).join(' · ');
  root.querySelectorAll('.basis-ref').forEach((el) => el.classList.remove('blue'));
}
async function commitBasis(e) {
  e.preventDefault();
  if (basisSaving || basisRecipe !== get()) return;
  const r = basisRecipe,
    old = r.ingredients;
  basisSaving = true;
  try {
    r.ingredients = old.map((i, j) => {
      const v = { ...i },
        b = basisDraft[j];
      if (Object.keys(b).length) v.estimate = { ...b, for: foodSignature(i) };
      else delete v.estimate;
      return v;
    });
    if (!(await save())) {
      r.ingredients = old;
      return;
    }
    closeModal();
    const box = $('#nutrition');
    if (box) {
      box.outerHTML = nutrition(r);
      $('#nutrition').open = true;
    }
    notice('已保存估算依据');
  } finally {
    basisSaving = false;
  }
}

;
'use strict';
const $ = (q) => document.querySelector(q),
  all = (q) => Array.from(document.querySelectorAll(q)),
  uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 9),
  esc = (v) =>
    String(v ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
    ),
  clone = (v) => JSON.parse(JSON.stringify(v)),
  today = (d = new Date()) => new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
let db,
  conn,
  rev = 0,
  queue = Promise.resolve(),
  blocked = false,
  offline = false;
const assert = (b, s = '文件内容不完整或版本不兼容') => {
    if (!b) throw Error(s);
  },
  idOK = (s) => typeof s === 'string' && /^[\w-]{1,80}$/.test(s),
  imgOK = (s) =>
    typeof s === 'string' &&
    /^data:image\/(png|jpe?g|webp|gif|avif|heic|bmp);base64,[A-Za-z0-9+/=]+$/i.test(s);
function validate(x) {
  assert(x && typeof x === 'object' && !Array.isArray(x));
  for (let k of ['recipes', 'logs', 'shopping']) assert(Array.isArray(x[k]));
  assert(x.version === 2 || x.version === undefined, '暂不支持此存档版本');
  if (x.version === 2) for (let k of ['art', 'links', 'timers', 'categories']) assert(Object.hasOwn(x, k));
  const a = { ...seed(), ...x, theme: x.theme || (x.dark ? 'dark' : 'auto') };
  assert(
    Array.isArray(a.categories) && a.categories.every((n) => typeof n === 'string') && Array.isArray(a.timers)
  );
  if (a.draftShelf !== undefined) {
    assert(
      Array.isArray(a.draftShelf) &&
        a.draftShelf.every(
          (e) => e && idOK(e.key) && (e.value || (typeof e.raw === 'string' && typeof e.source === 'string'))
        )
    );
  }
  for (const d of [a.draft, ...(a.draftShelf || []).map((x) => x.value)].filter(Boolean)) {
    assert(d.ingredients?.every?.((v) => v && (!v.nut || Array.isArray(v.nut))));
    assert(
      typeof d.name === 'string' &&
        (!d.id || idOK(d.id)) &&
        Array.isArray(d.steps) &&
        Array.isArray(d.ingredients) &&
        d.steps.every((v) => v && typeof v === 'object' && validatePhases(v)) &&
        d.ingredients.every((v) => v && typeof v === 'object')
    );
  }
  let seen = new Set();
  for (let r of a.recipes) {
    assert(
      idOK(r.id) &&
        !seen.has(r.id) &&
        typeof r.name === 'string' &&
        r.name.trim() &&
        Array.isArray(r.ingredients) &&
        Array.isArray(r.steps)
    );
    seen.add(r.id);
    assert(!r.photo || imgOK(r.photo));
    assert(!r.illustration || dishImageURL(r.illustration), '成品插画须为本地 PNG 或 WebP');
    for (let i of r.ingredients)
      assert(
        i &&
          typeof i.name === 'string' &&
          (!i.nut ||
            (Array.isArray(i.nut) &&
              i.nut.length === 8 &&
              i.nut.every((v) => v === null || (Number.isFinite(v) && v >= 0))))
      );
    r.steps = r.steps.map((s) => (typeof s === 'string' ? { text: s } : s));
    for (let s of r.steps)
      assert(
        s && typeof s.text === 'string' && (!s.photo || imgOK(s.photo)) && tempValid(s) && validatePhases(s)
      );
    if (!r.status)
      r.status = r.later ? '待尝试' : x.logs.some((l) => l.id === r.id) ? '已实做' : '资料待补全';
    if (r.time && !r.prep && !r.cook) r.total = r.time;
    if (r.category && !a.categories.includes(r.category)) a.categories.push(String(r.category));
  }
  const reserved = new Set(a.logs.map((l) => l?.key)),
    logSeen = new Set();
  for (const [index, l] of a.logs.entries()) {
    assert(l && typeof l === 'object' && !Array.isArray(l));
    if (!idOK(l.id)) {
      if (l.id != null) l.previousRecipeId = l.id;
      l.id = 'unlinked-' + index;
      let suffix = 0;
      while (seen.has(l.id)) l.id = 'unlinked-' + index + '-' + ++suffix;
    }
    assert((!l.photo || imgOK(l.photo)) && (!l.date || /^\d{4}-\d\d-\d\d$/.test(l.date)));
    if (!idOK(l.key) || logSeen.has(l.key)) {
      if (l.key != null) l.previousLogKey = l.key;
      let suffix = 0;
      do {
        l.key = `legacy-log-${index}-${suffix++}`;
      } while (reserved.has(l.key) || logSeen.has(l.key));
    }
    logSeen.add(l.key);
  }
  for (let i of [...a.shopping, ...a.timers]) assert(idOK(i.id) && typeof i.name === 'string');
  for (let t of a.timers) assert(Number.isFinite(t.duration) && t.duration > 0 && Number.isFinite(t.end));
  for (let k of ['art', 'links']) {
    assert(typeof a[k] === 'object' && a[k] && !Array.isArray(a[k]));
    for (let [n, s] of Object.entries(a[k])) assert(k === 'art' ? imgOK(s) : typeof s === 'string');
  }
  for (const field of ['preferences', 'cuisines']) if (a[field] != null) assert(Array.isArray(a[field]));
  if (a.preferences)
    assert(
      a.preferences.every(
        (p) =>
          p &&
          typeof p.name === 'string' &&
          typeof p.kind === 'string' &&
          (!p.alt || typeof p.alt === 'string') &&
          (!p.note || typeof p.note === 'string')
      )
    );
  if (a.cuisines) assert(a.cuisines.every((c) => typeof c === 'string'));
  a.version = 2;
  return a;
}
function read(k) {
  return new Promise((ok, no) => {
    let r = conn.transaction('data').objectStore('data').get(k);
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
  });
}
function trackConnection(c) {
  c.onclose = () => {
    if (conn === c) conn = null;
  };
}
function save(force = false, snapshotKey = '') {
  let copy = typeof structuredClone === 'function' ? structuredClone(db) : clone(db);
  queue = queue
    .then(async () => {
      if (!conn && !blocked && appReady) {
        conn = await openKitchen();
        trackConnection(conn);
      }
    })
    .then(
      () =>
        new Promise((ok, no) => {
          if (blocked || !conn) return no(Error('未写入，请先导出备份'));
          let t = conn.transaction('data', 'readwrite'),
            s = t.objectStore('data'),
            r = s.get('live');
          r.onsuccess = () => {
            let old = r.result;
            if ((old?.rev || 0) !== rev) {
              blocked = true;
              t.abort();
              return;
            }
            if (snapshotKey) {
              if (!old) {
                t.abort();
                return;
              }
              s.add(old, snapshotKey);
            }
            if (old && (force || old.day !== today())) s.put(old, 'backup');
            s.put({ day: today(), data: copy, rev: rev + 1 }, 'live');
          };
          t.oncomplete = () => {
            rev++;
            ok(true);
          };
          t.onabort = () =>
            no(
              Error(
                blocked
                  ? '另一窗口已修改数据，请导出本页备份并刷新'
                  : '存储空间不足或访问受限，请立即导出备份'
              )
            );
        })
    )
    .catch((e) => {
      warn(e.message);
      return false;
    });
  return queue;
}
async function boot() {
  try {
    const early = await earlyKitchen;
    earlyKitchen = null;
    conn = early?.c || (await openKitchen());
    trackConnection(conn);
    let saved = early ? early.saved : await read('live');
    rev = saved?.rev || 0;
    if (saved) db = validate(saved.data);
    else {
      let old;
      try {
        old = localStorage.getItem('pinch-v1');
      } catch {}
      db = seed();
      if (old) {
        let d;
        try {
          d = validate(JSON.parse(old));
        } catch {
          warn('旧存档未能自动迁移，原始数据仍保留。可从「我的」手动导入。');
          d = { ...db, recipes: [], logs: [] };
        }
        d.recipes.push(...db.recipes.filter((r) => !d.recipes.some((p) => r.id === p.id)));
        d.logs.push(...db.logs);
        db = d;
      }
      await save();
    }
  } catch (e) {
    $('#app').innerHTML =
      '<h2>暂时无法安全打开存档</h2><p>请使用普通浏览窗口或完整版启动。原数据没有被覆盖。</p>' +
      esc(e.message);
    finishSplash();
    return;
  }
  setupSalt();
  if (!restoreView()) render();
  finishSplash();
  tick();
  setInterval(() => {
    if (!document.hidden && !lastHide) tick();
  }, 500);
  useOffline();
}
function download(name, content, type = 'application/json') {
  let a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
function pack(data, name) {
  let raw = fflate.strToU8(JSON.stringify(data));
  let zip = fflate.zipSync({ 'pinch.json': raw }, { level: 1 });
  download(name + '.zip', zip, 'application/zip');
}
async function unpack(file) {
  assert(file && file.size < 300 * 1024 * 1024, '请选择小于 300 MB 的文件');
  let bytes = new Uint8Array(await file.arrayBuffer());
  if (bytes[0] === 80 && bytes[1] === 75) {
    let z = fflate.unzipSync(bytes, {
      filter: (f) => f.name === 'pinch.json' && f.originalSize < 400 * 1024 * 1024,
    });
    assert(z['pinch.json']);
    bytes = z['pinch.json'];
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}
function backup() {
  try {
    pack(db, 'PINCH-' + today());
    db.lastBackup = Date.now();
    save();
    notice('已生成完整备份，请确认文件已保存');
  } catch {
    notice('导出失败，请检查剩余空间');
  }
}
let pending;
async function previewBackup(file, slot = 'backup') {
  try {
    let b = file ? await unpack(file) : (await read(slot))?.data;
    assert(b, '还没有上一份自动备份');
    pending = validate(b);
    modal(
      '<h2>恢复前预览</h2><p>' +
        esc(pending.name) +
        '</p><p>' +
        pending.recipes.length +
        ' 道菜谱 · ' +
        pending.logs.length +
        ' 条记录 · ' +
        pending.shopping.length +
        ' 项采购 · ' +
        (Object.keys(pending.art).length + pending.recipes.filter((r) => r.illustration).length) +
        ' 张自定义图</p><p>' +
        pending.recipes
          .slice(0, 5)
          .map((r) => esc(r.name))
          .join('、') +
        '</p><p>恢复会替换当前数据，并把当前内容留作上一份自动备份。</p>' +
        btn('确认恢复', 'applyRestore()', 'primary')
    );
  } catch (e) {
    warn('没有恢复数据。' + e.message);
  }
}
async function applyRestore() {
  let prev = db;
  db = pending;
  if (await save(true)) {
    closeModal();
    resetFilters();
    go('home');
    notice('已恢复');
  } else db = prev;
}
async function photoFile(f) {
  if (!f?.size) return '';
  assert(f.size < 40000000, '图片过大');
  let im = new Image(),
    url = URL.createObjectURL(f);
  try {
    im.src = url;
    await im.decode();
    let k = Math.min(1, 1440 / Math.max(im.width, im.height)),
      c = document.createElement('canvas');
    c.width = im.width * k;
    c.height = im.height * k;
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    return c.toDataURL(f.type === 'image/png' ? 'image/png' : 'image/jpeg', 0.85);
  } finally {
    URL.revokeObjectURL(url);
  }
}

;
'use strict';
let page = 'home',
  id = '',
  prev = 'home',
  scale = 1,
  check = new Set(),
  step = 0,
  draft,
  logDraft = {},
  q = {},
  noticeTimer,
  wake;
const paths = {
  checkStage: 'M4 12l5 5L20 6',
  home: 'M5 3h15v18H5Q3 21 3 19V5q0-2 2-2M8 3v18m4-13h5m-5 4h4',
  later: 'M5 3h14v18l-7-5-7 5Z',
  add: 'M12 4v16M4 12h16',
  tools: 'M4 3v6q0 3 4 3t4-3V3M8 3v18M20 21V3q-5 1-5 11h5',
  me: 'M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21v-2a8 6 0 0 1 16 0v2',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6',
  filter: 'M3 7h6m4 0h8M3 17h10m4 0h4M9 4v6m8 4v6',
  back: 'M20 12H4m7-7-7 7 7 7',
  cart: 'M2 3h3l3 13h11l3-9H6M8 20h2m7 0h2',
  time: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v7l4 2',
  dice: 'M3 3h18v18H3ZM7 7h1m4 5h1m3 5h1',
  cal: 'M3 5h18v16H3ZM3 10h18M8 3v4m8-4v4M8 14h2m4 0h2m-8 3h2',
  art: 'M3 3h18v18H3ZM3 18l6-7 4 4 3-3 5 6M15 7h1',
  chart: 'M3 20h18M6 15v-5m6 5V4m6 11V8',
  x: 'M6 6l12 12M6 18 18 6',
  down: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  star: 'M12 2l3 7 7 .5-5 5 1.5 7L12 18 5.5 21.5l1.5-7-5-5L9 9Z',
};
const icon = (k) =>
    `<svg class="${k === 'later' ? 'bookmark' : ''}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`,
  btn = (t, fn, c = '', a = '') =>
    `<button type="button" class="${c}" onclick="${esc(fn)}" ${a}>${t}</button>`,
  ib = (k, n, fn, active = false) =>
    btn(icon(k), fn, 'ico ' + (active ? 'active' : ''), 'aria-label="' + esc(n) + '" title="' + esc(n) + '"'),
  field = (n, label, v = '', extra = '') =>
    `<label>${label}<input name="${n}" value="${esc(v)}" ${extra}></label>`,
  ta = (n, label, v = '', extra = '') =>
    `<label>${label}<textarea name="${n}" ${extra}>${esc(v)}</textarea></label>`,
  sel = (n, label, opts, v, extra) => brandedSelect(n, label, opts, v, extra),
  cb = (n, label, b) =>
    `<label class="line"><input type="checkbox" name="${n}" ${b ? 'checked' : ''}>${label}</label>`,
  empty = (t) => '<p class="empty meta">' + t + '</p>',
  title = (en, t) => `<div class="heading"><div class="en">${en}</div><h1>${t}</h1></div>`,
  cut = (t) => '<h2 class="cut">' + t + '</h2>',
  back = (p = 'tools') => btn(icon('back') + ' 返回', "go('" + p + "')", 'plain'),
  get = () => db.recipes.find((r) => r.id === id),
  logs = (r) => db.logs.filter((l) => l.id === r.id),
  avg = (r, key = 'rating') => {
    let a = logs(r)
      .map((l) => +l[key])
      .filter((x) => x > 0);
    return a.length ? +(a.reduce((a, b) => a + b) / a.length).toFixed(1) : 0;
  },
  time = (r) => +r.total || Math.round(((+r.prep || 0) + (+r.cook || 0)) * 100) / 100 || knownSeconds(r) / 60,
  statuses = ['已实做', '待尝试', '资料待补全'],
  num = 'type="number" min="0" step="any"',
  fileInput = (label, accept, fn) =>
    `<label class="file">${label}<input type="file" accept="${accept}" onchange="${fn};this.value=''"></label>`;
function notice(msg) {
  let n = $('#toast');
  n.textContent = msg;
  n.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => (n.hidden = true), 3200);
}
function modal(s) {
  let d = $('#modal');
  d.innerHTML =
    '<div class="bar"><b class="en">PINCH!</b>' +
    ib('x', '关闭', 'closeModal()') +
    '</div><div class="stack">' +
    s +
    '</div>';
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}
function closeModal() {
  $('#modal').close();
}
const alias = {
  西红柿: '番茄',
  蒜头: '蒜',
  大蒜: '蒜',
  甜玉米粒: '玉米',
  玉米粒: '玉米',
  清水: '水',
  温水: '水',
  热水: '水',
  干黄豆: '黄豆',
  糖: '白糖',
  白砂糖: '白糖',
  食盐: '盐',
  带骨鸡腿肉: '鸡腿',
  水煮蛋: '鸡蛋',
  鸡腿肉: '鸡腿',
  肉末: '猪肉馅',
  意大利面: '意面',
  马铃薯: '土豆',
  生姜: '姜',
  纯牛奶: '牛奶',
};
Object.assign(alias, {
  去骨鸡腿肉: '鸡腿',
  去皮鸡腿肉: '鸡腿',
  无骨鸡腿肉: '鸡腿',
  带皮鸡腿肉: '鸡腿',
  琵琶腿: '鸡腿',
  熟米饭: '米饭',
  白米饭: '米饭',
  剩米饭: '米饭',
  白饭: '米饭',
  熟饭: '米饭',
  食用油: '油',
  植物油: '油',
  烹调油: '油',
  熟白芝麻: '白芝麻',
  熟芝麻: '芝麻',
  麻油: '香油',
  芝麻油: '香油',
  洋芋: '土豆',
  蒜末: '蒜',
  蒜蓉: '蒜',
  蒜瓣: '蒜',
  姜片: '姜',
  姜末: '姜',
  鸡胸: '鸡胸肉',
  鸡脯肉: '鸡胸肉',
  猪绞肉: '猪肉馅',
  小葱: '葱',
  葱花: '葱',
  香葱: '葱',
  小番茄: '番茄',
  圣女果: '番茄',
  大葱: '葱',
  生粉: '玉米淀粉',
  香菇片: '香菇',
  黑胡椒粉: '黑胡椒',
  鸡蛋液: '鸡蛋',
});
function canonical(name) {
  const raw = String(name || '')
    .normalize('NFKC')
    .replace(/\s/g, '')
    .trim();
  const n = raw.replace(/\((?:去皮|去骨|熟|切片|切丁|解冻)\)$/, '');
  // Explicit matches take priority over stripping a preparation suffix.
  if (Object.hasOwn(alias, n)) return alias[n];
  if (foodArtNames.includes(n) || Object.hasOwn(ART, n)) return n;
  const stem = n.replace(/(?:切片|切丁|切块|切段|去骨|已煮熟|已解冻)$/, '');
  return Object.hasOwn(alias, stem) ? alias[stem] : stem;
}
function artURL(n, f = '家常菜') {
  for (let k of [n, canonical(n), f, '家常菜']) {
    if (Object.hasOwn(db.art, k)) return db.art[k];
    if (Object.hasOwn(ART, k)) return artSrc(k);
  }
}
const cover = recipeArt,
  pic = (url, c = 'thumb') =>
    url ? '<img class="' + c + '" alt="" loading="lazy" decoding="async" src="' + esc(url) + '">' : '',
  ingArt = (n) => {
    const key = ingredientArtName(n);
    const custom = Object.hasOwn(db.art, n) ? db.art[n] : Object.hasOwn(db.art, key) ? db.art[key] : '';
    return pic(custom || artSrc(foodArtNames.includes(key) ? key : '未匹配食材'));
  };
function ingredientArtName(n) {
  const name = canonical(n);
  return { 鸡翅中: '鸡翅', 鸡中翅: '鸡翅', 翅中: '鸡翅', 鸡翅根: '鸡翅', 鸡全翅: '鸡翅' }[name] || name;
}
function theme() {
  document.documentElement.classList.toggle('nav-guard', !!db.navGuard);
  document.documentElement.classList.toggle('less-motion', !!db.reduceMotion);
  document.documentElement.classList.toggle(
    'dark',
    db.theme === 'dark' || (db.theme === 'auto' && matchMedia('(prefers-color-scheme:dark)').matches)
  );
  $('meta[name=theme-color]').content = getComputedStyle(document.documentElement)
    .getPropertyValue('--bg')
    .trim();
  try {
    localStorage.setItem('pinch-display', db.theme);
    localStorage.setItem('pinch-motion', db.reduceMotion ? '1' : '0');
  } catch {}
}
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => db && theme());
function go(p) {
  return routePage({ page: p });
}
function done(p) {
  return routePage({ page: p }, true);
}
function openR(k, confirmed = false) {
  logIndex = 0;
  photoMode = false;
  const from = ['home', 'later', 'reverse', 'me', 'calendar', 'random', 'stats'].includes(page)
    ? page
    : 'home';
  return routePage({ page: 'detail', id: k, prev: from, step: 0, scale: 1, check: [] }, confirmed);
}
function render() {
  if (actor.host) stopVisit();
  if (page !== 'cook' && wake) {
    wake.release().catch(() => {});
    wake = null;
  }
  theme();
  $('#kitchen').textContent = db.name;
  document.body.dataset.page = page;
  $('nav').innerHTML = ['home', 'later', 'add', 'tools', 'me']
    .map(
      (p, i) =>
        `<button data-go="${p}" aria-label="${['菜谱', '待尝试', '新增', '厨房工具', '我的'][i]}" class="${p !== 'add' && (page === p || (page === 'detail' && prev === p)) ? 'active' : ''}">${icon(p)}</button>`
    )
    .join('');
  $('#app').innerHTML = {
    home: list,
    later: list,
    detail,
    edit,
    add: imports,
    tools: toolsPage,
    shop,
    timers: timerUI,
    cook,
    record,
    me,
    stats,
    calendar,
    reverse,
    random,
    gallery,
    share,
  }[page]();
  if (page === 'home' && db.remind && Date.now() - (db.lastBackup || db.created) > 604800000)
    $('#app').insertAdjacentHTML(
      'afterbegin',
      '<div class="bar note">已有一周没有备份' + btn('导出 ZIP', 'backup();render()', 'plain') + '</div>'
    );
  if (page === 'add') hints();
  $('#returnBand')?.remove();
  if (recipeFormPages.has(page))
    $('main').insertAdjacentHTML('afterbegin', '<div id="returnBand">' + formBackControl() + '</div>');
  if (page === 'add') showDrafts();
  if (page === 'edit' && !editorBaseline) editorBaseline = formStamp();
  showUpdate();
  if (page === 'share') drawShare();
  if (page === 'cook') stayAwake();
  if (page === 'detail' && celebrateSaved) {
    celebrateSaved = false;
    $('#app .line.pad')?.insertAdjacentHTML('beforeend', saltSlot('saved'));
    saltAction('done');
  }
  updateTimerRegions();
  tick();
}
document.addEventListener('click', (e) => {
  let p = e.target.closest('[data-go]')?.dataset.go;
  if (p) {
    if (['home', 'later'].includes(p)) resetFilters();
    go(p);
  }
});
function resetFilters() {
  q = {};
}
function list() {
  let later = page === 'later';
  return `<div class="bar heading"><div><div class="title">${later ? 'To try' : 'My recipes'}</div><b>${later ? '待尝试' : '我的菜谱'} · <span id="count">${filtered().length}</span></b></div>${ib('dice', '从筛选结果随机选菜', 'pick(filtered())')}</div>
<div class="search line">${icon('search')}<input type="search" placeholder="搜索菜名、食材或分类" value="${esc(q.text)}" oninput="q.text=this.value;results()">${ib('filter', '筛选', 'filters()', !!q.filtered)}</div>
<div class="tabs">${['全部', '收藏', '常做', ...db.categories].map((n, i) => btn(esc(n), 'q.tab=' + i + ';render()', (+q.tab || 0) === i ? 'active' : '')).join('')}</div>
${q.filtered ? btn('清空筛选 ×', 'resetFilters();render()', 'red plain') : ''}<div class="results" id="results">${rows(filtered())}</div>`;
}
function filtered() {
  let s = (x) => String(x || '').toLowerCase();
  return db.recipes.filter(
    (r) =>
      (page !== 'later' || r.status === '待尝试') &&
      (!q.tab ||
        (q.tab === 1 ? r.favorite : q.tab === 2 ? r.often : r.category === db.categories[q.tab - 3])) &&
      [r.name, r.category, r.cuisine, ...r.ingredients.map((i) => i.name)].some((x) =>
        s(x).includes(s(q.text))
      ) &&
      (!q.ing || r.ingredients.some((i) => s(i.name).includes(s(q.ing)))) &&
      (!q.cat || q.cat === r.category) &&
      (!q.max || (time(r) > 0 && time(r) <= +q.max)) &&
      (!q.rating || avg(r) >= +q.rating) &&
      (!q.times || logs(r).length >= +q.times) &&
      (!q.fav || !!r.favorite === (q.fav === '收藏')) &&
      (!q.status || q.status === r.status) &&
      (!q.day || logs(r).some((l) => l.date === q.day))
  );
}
function results() {
  $('#results').innerHTML = rows(filtered());
  $('#count').textContent = filtered().length;
}
function rows(rs) {
  return (
    rs
      .map(
        (r, i) =>
          `<article class="line listrow"><button class="item" onclick="openR('${r.id}')">${pic(cover(r), 'cover')}<span class="grow"><span class="stamp">Nº ${String(i + 1).padStart(2, '0')} &nbsp; ${esc(r.category || '未分类')}</span><span class="name">${esc(r.name)}</span><small>${[r.status, time(r) ? time(r) + ' 分钟' : '', logs(r).length ? logs(r).length + ' 次' : '', r.often ? '常做' : '', avg(r) ? avg(r) + ' 分' : ''].filter(Boolean).map(esc).join(' · ')}</small></span></button>${ib('later', r.favorite ? '取消收藏' : '收藏', "fav('" + r.id + "')", r.favorite)}</article>`
      )
      .join('') || empty('没有匹配的菜谱')
  );
}
function fav(k) {
  let r = db.recipes.find((r) => r.id === k);
  r.favorite = !r.favorite;
  save();
  render();
}
function filters() {
  let any = ['', '不限'];
  modal(
    '<h2>筛选菜谱</h2><form class="stack" onsubmit="event.preventDefault();Object.assign(q,Object.fromEntries(new FormData(this)),{filtered:true,tab:0});closeModal();render()">' +
      field('text', '菜名或关键词', q.text) +
      field('ing', '食材', q.ing) +
      '<div class="matrix">' +
      sel('cat', '分类', [any, ...db.categories], q.cat) +
      field('max', '最多分钟', q.max, num) +
      field('rating', '口味至少', q.rating, num + ' max="5"') +
      field('times', '至少做过几次', q.times, num) +
      sel('fav', '收藏', [any, '收藏', '未收藏'], q.fav) +
      sel('status', '制作状态', [any, ...statuses], q.status) +
      '</div>' +
      field('day', '制作日期', q.day, 'type="date"') +
      '<div class="pair">' +
      btn('清空', 'resetFilters();closeModal();render()') +
      '<button class="primary">应用</button></div></form>'
  );
}
function startEdit(r, isBatch = false) {
  beginDraft();
  editorFromAdd = page === 'add';
  batchEditing = isBatch;
  draft = clone(r || { name: '', status: '待尝试', partial: false, ingredients: [{}], steps: [{}] });
  draftDirty = !!(r?.imported || isBatch);
  go('edit');
}
const upload = (label, n, obj) =>
  `<label>${label}<input type="file" accept="image/*" onchange="loadPhoto(this,'${n}')"></label><div id="pv${n}">${obj.photo ? pic(obj.photo) + btn('移除', 'removePhoto("' + n + '")', 'plain red') : ''}</div>`;
const photoObj = (n) => (n === 'log' ? logDraft : n === 'cover' ? draft : stepPath(draft, n));
function removePhoto(n) {
  markRecipeDraft();
  photoObj(n).photo = '';
  $('#pv' + n).innerHTML = '';
}
async function loadPhoto(el, n) {
  if (!el.files.length) return;
  let form = el.form,
    ob = photoObj(n);
  form.dataset.loading = +form.dataset.loading + 1 || 1;
  try {
    ob.photo = await photoFile(el.files[0]);
    markRecipeDraft();
    $('#pv' + n).innerHTML = pic(ob.photo) + btn('移除', 'removePhoto("' + n + '")', 'plain red');
  } catch {
    warn('无法读取图片');
  } finally {
    form.dataset.loading--;
    if (page === 'edit') saveDraft();
  }
}
function edit() {
  let r = draft;
  return (
    title('RECIPE FILE', r.id ? '编辑菜谱' : '新增菜谱') +
    `<form id="editor" onsubmit="storeRecipe(event)" class="stack">
${field('name', '菜名', r.name, 'required')}${upload('成品照片', 'cover', r)}${dishUpload(r)}
<div class="matrix">${pickerField('category', '分类', r.category, 'category')}${pickerField('cuisine', '菜系', r.cuisine, 'cuisine')}${durField('prep', '准备时间', r.prep, true)}${durField('cook', '烹饪时间', r.cook, true)}${field('servings', '适用人数', r.servings, 'type="number" min="0.01" step="any"')}${field('yield', '成品份量，如 8 块', r.yield)}${field('weight', '成品净重 / g', r.weight, num)}${brandedSelect('status', '制作状态', statuses, r.status)}</div>
<details><summary>腌制、冷藏和静置</summary><div class="matrix">${Object.entries(holdNames)
      .map(([n, l]) => durField(n, l, r[n]))
      .join('')}</div></details>
${r.imported ? importReviewNotes(r) : ''}${recordFields(r)}
${cb('partial', '资料仍待补全', r.partial)}${cb('often', '常做', r.often)}${cb('favorite', '收藏', r.favorite)}
${cut('食材与调味料')}<div id="ings">${ingFields()}</div>${btn('＋ 加一项食材', "alter('ingredients',-1)")}
${cut('制作步骤')}<div id="steps">${stepFields()}</div>${btn('＋ 加一步', "alter('steps',-1)")}
${field('source', '来源或链接', r.source)}${ta('notes', '配方说明', r.notes)}
<div class="pair">${btn('取消', 'closeRecipePage()')}<button class="primary">${batchEditing ? '保存预览修改' : '保存菜谱'}</button></div></form>`
  );
}
function ingFields() {
  return draft.ingredients.map(ingredientField).join('');
}
function readDraft() {
  let form = $('#editor');
  if (+form.dataset.loading) {
    notice('图片处理中，请稍候');
    return false;
  }
  let data = new FormData(form),
    val = (k) => String(data.get(k) || '').trim();
  for (let n of [
    'name',
    'category',
    'cuisine',
    'prep',
    'cook',
    'marinate',
    'chill',
    'rest',
    'yield',
    'servings',
    'weight',
    'status',
    'source',
    'notes',
  ])
    draft[n] = val(n);
  for (let n of ['partial', 'favorite', 'often']) draft[n] = data.has(n);
  readRecords(draft, data, val);
  draft.ingredients.forEach((v, i) =>
    Object.assign(v, {
      name: val('ingredient' + i),
      season: data.has('season' + i),
      amount: val('amount' + i),
      unit: val('unit' + i),
      amountNote: val('amountNote' + i),
      alt: val('alt' + i),
      nut: nutNames.map((_, j) => (val('nut' + i + '_' + j) === '' ? null : +val('nut' + i + '_' + j))),
    })
  );
  draft.steps.forEach((v, i) => {
    readStage(v, i, val);
    v.phases?.forEach((p, j) => readStage(p, i + '-' + j, val));
  });
  return true;
}
function alter(k, i, up) {
  if (!readDraft()) return;
  markRecipeDraft();
  const hasActiveStep =
    k === 'steps' &&
    i >= 0 &&
    draft.id &&
    db.timers.some(
      (t) => t.key?.startsWith(draft.id + ':') && t.state !== 'done' && (!t.rang || t.state === 'waiting')
    );
  if (hasActiveStep) {
    notice('先结束这道菜正在运行的计时，再调整步骤顺序或删除步骤。');
    return;
  }
  let a = draft[k];
  if (i < 0) a.push({});
  else if (up) [a[i - 1], a[i]] = [a[i], a[i - 1]];
  else a.splice(i, 1);
  if (k === 'steps') $('#steps').innerHTML = stepFields();
  else $('#ings').innerHTML = ingFields();
  saveDraft();
}
async function storeRecipe(e) {
  e.preventDefault();
  if (batchEditing) return storeBatchDraft();
  if (!readDraft()) return;
  let r = clone(draft);
  if (!r.name) return notice('请输入菜名');
  if (
    r.ingredients.some((v) => !v.name && (v.amount || v.alt || v.unit)) ||
    r.steps.some(
      (v) => (!v.text && !v.phases?.length && (v.heat || v.photo || v.sec)) || v.phases?.some((p) => !p.text)
    )
  )
    return notice('请补齐食材名或步骤文字');
  r.ingredients = r.ingredients.filter((v) => v.name);
  r.steps = r.steps.filter((v) => v.text || v.phases?.length);
  delete r.imported;
  if (!r.ingredients.length || !r.steps.length || r.status === statuses[2]) r.partial = true;
  if (r.prep || r.cook) {
    delete r.total;
    delete r.time;
  }
  if (!r.id) r.id = uid();
  const entries = await confirmRecords([r]);
  if (!entries) return;
  const previousState = { ...db, categories: [...db.categories] };
  db.logs = [...entries, ...db.logs];
  db.recipes = [r, ...db.recipes.filter((x) => x.id !== r.id)];
  if (r.category && !db.categories.includes(r.category)) db.categories.push(r.category);
  clearTimeout(draftTimeout);
  clearCurrentDraft();
  if (await save()) {
    addDraftKey = '';
    if (originalImage) {
      URL.revokeObjectURL(originalImage);
      originalImage = '';
    }
    importSource = importText = '';
    draftDirty = addDirty = false;
    resetFilters();
    celebrateSaved = true;
    openR(r.id, true);
    notice('菜谱已保存');
    beep(false, 'done');
  } else {
    db = previousState;
    draftDirty = true;
  }
}
async function delRecipe() {
  if (await ask('删除此菜谱？已有制作记录会保留，可从上一次自动备份恢复。')) {
    for (let l of logs(get())) l.name = get().name;
    db.recipes = db.recipes.filter((r) => r.id !== id);

    delete db.links[id];
    save(true);
    go('home');
  }
}
const round = (n) => Math.round(n * 1000) / 1000,
  scaled = (a, k = scale) =>
    String(a ?? '').replace(
      /^(约?)(\d*\.?\d+)(?:\s*([–~至—-])\s*(\d*\.?\d+))?$/,
      (_, p, a, s, b) => p + round(a * k) + (s ? s + round(b * k) : '')
    ),
  qty = (v) => esc(formatQuantity(v, scale));
function adjust(k) {
  if (k > 0 && k <= 1000) {
    scale = round(k);
    render();
  } else notice('倍率需大于 0 且不超过 1000');
}
function ingredients(r) {
  return [false, true]
    .map((b) =>
      r.ingredients.some((x) => !!x.season === b)
        ? cut(b ? '调味料' : '食材') +
          r.ingredients
            .map((x, i) =>
              !!x.season !== b
                ? ''
                : `<label class="line panel"><input type="checkbox" onchange="this.checked?check.add(${i}):check.delete(${i})" ${check.has(i) ? 'checked' : ''}>${ingArt(x.name)}<span class="grow">${esc(x.name)}${preferenceHint(x.name)}${x.alt ? '<br><small>可替换 · ' + esc(x.alt) + '</small>' : ''}</span><b>${qty(x)}</b></label>`
            )
            .join('')
        : ''
    )
    .join('');
}
function detail() {
  let r = get(),
    n = +r.servings || 1;
  return `<div class="bar">${back(prev)}<div class="row">${ib('later', '收藏', 'fav(get().id)', r.favorite)}${btn('编辑', 'startEdit(get())', 'plain')}</div></div>
<div class="line pad"><div class="grow"><div class="en">${esc([r.cuisine, r.category].filter(Boolean).join(' / '))}</div><h1>${esc(r.name)}</h1><p class="meta">${esc(r.status)}${r.partial && r.status !== statuses[2] ? ' · 资料待补全' : ''}${r.often ? ' · 常做' : ''}</p><p class="meta">${[r.prep ? '准备 ' + durationText(r.prep * 60) : '', r.cook ? '烹饪 ' + durationText(r.cook * 60) : '', ...Object.entries(holdNames).map(([k, t]) => (r[k] ? t + ' ' + durationText(r[k]) : '')), !r.cook && !r.total && knownSeconds(r) ? '已计时 ' + round(knownSeconds(r) / 60) + ' 分' : '', r.total ? '合计 ' + r.total + ' 分' : '', r.yield].filter(Boolean).map(esc).join(' · ')}</p></div>${cover(r) ? '<div class="hero">' + pic(cover(r), 'photo') + '</div>' : ''}</div>
${r.photo ? pic(r.photo, 'photo') : ''}${r.notes ? '<div class="note pre">' + esc(r.notes) + '</div>' : ''}
<div class="row">${r.steps.length ? btn('开始烹饪', "step=0;go('cook');saltAction('prep')", 'primary grow') : ''}${btn('记一次', 'startLog()', 'grow')}${btn('分享', "go('share')", 'grow')}</div>
${repairCandidates(r).some((c) => c.enabled) ? '<div class="note bar">发现可能误放的用料' + btn('预览修复', 'openRepair(id)') + '</div>' : ''}
${r.ingredients.length ? `<div class="line sp portion">${btn('−', 'adjust(scale-1/' + n + ')', '', 'aria-label="减少"')}<input aria-label="份量" type="number" step="any" value="${round(n * scale)}" onchange="adjust(+this.value/${n})"><b class="grow" style="flex:none">${+r.servings ? '人份' : '倍'}</b>${btn('＋', 'adjust(scale+1/' + n + ')')}${btn('还原', 'adjust(1)', 'plain')}</div>${ingredients(r)}<div class="bar sp">${btn('未勾选项加入购物清单', 'toCart()', 'blue')}${btn('购物清单', "go('shop')", 'plain')}</div>${nutrition(r)}` : ''}
${cut('制作步骤')}${r.steps.map((s, i) => '<div class="panel"><b class="num">' + String(i + 1).padStart(2, '0') + '</b> ' + stepText(s, i) + '</div>').join('') || empty('还没有步骤，可在编辑页补全')}
${r.source ? '<p class="meta pad">来源 · ' + (/^https?:\/\//i.test(r.source) ? '<a target="_blank" rel="noreferrer" href="' + esc(r.source) + '">' + esc(r.source) + '</a>' : esc(r.source)) + '</p>' : ''}
${cut('制作记录 · ' + logs(r).length)}${logRows(logs(r))}
<div class="row cut">${btn('成品插画', 'artSelect()')}${repairCandidates(r).length ? btn('检查旧版误识别', 'openRepair(id)') : ''}${btn('导出菜谱', 'exportRecipe()')}${btn('删除', 'delRecipe()', 'plain red')}</div>`;
}
const nutNames = ['热量', '蛋白质', '碳水', '脂肪', '膳食纤维', '糖', '钠', '饱和脂肪'];
function nutritionFields(v, i) {
  return (
    '<details ' +
    (v.nut?.some((x) => x !== null) ? 'open' : '') +
    '><summary>录入营养标签（可选）</summary><p class="meta">填每 100g 食品的包装标示值，空白表示未知。整组优先于数据库参考值。</p><div class="matrix">' +
    nutNames
      .map((n, j) =>
        field(
          'nut' + i + '_' + j,
          n + (j === 0 ? ' / kcal' : j === 6 ? ' / mg' : ' / g'),
          v.nut?.[j] ?? '',
          num
        )
      )
      .join('') +
    '</div></details>'
  );
}
function toCart() {
  let count = 0;
  get().ingredients.forEach((v, i) => {
    if (check.has(i)) return;
    let amount = scaled(v.amount),
      a = db.shopping.find(
        (x) => !x.done && x.name === v.name && x.unit === v.unit && +x.amount > 0 && +amount > 0
      );
    if (a && !a.amountNote && !v.amountNote) a.amount = round(+a.amount + +amount);
    else db.shopping.push({ ...v, id: uid(), amount, done: false });
    count++;
  });
  save();
  notice(count ? '已添加 ' + count + ' 项' : '没有未勾选的食材');
}
function shop() {
  return (
    back() +
    title('MARKET LIST', '购物清单') +
    `<form class="line" onsubmit="addItem(event)"><input class="grow" name="item" placeholder="添加食材和用量" required><button class="primary">加入</button></form>` +
    [...db.shopping]
      .sort((a, b) => a.done - b.done)
      .map(
        (x) =>
          `<div class="line panel"><label class="line grow ${x.done ? 'done' : ''}"><input type="checkbox" ${x.done ? 'checked' : ''} onchange="db.shopping.find(a=>a.id==='${x.id}').done=this.checked;save();render()">${ingArt(x.name)}<span class="grow">${esc(x.name)}${preferenceHint(x.name)}</span>${esc(formatQuantity(x, 1))}</label>${ib('x', '删除', "db.shopping=db.shopping.filter(a=>a.id!=='" + x.id + "');save();render()")}</div>`
      )
      .join('') +
    (db.shopping.length
      ? btn('清除已买', 'db.shopping=db.shopping.filter(x=>!x.done);save();render()', 'sp')
      : empty('购物清单是空的'))
  );
}
function addItem(e) {
  e.preventDefault();
  let v = e.target.item.value.trim();
  if (!v) return;
  db.shopping.push({ id: uid(), name: v, done: false });
  save();
  render();
}
function toolsPage() {
  return (
    title('KITCHEN TOOLS', '厨房工具') +
    '<div class="matrix">' +
    [
      ['cart', '购物清单', db.shopping.filter((x) => !x.done).length + ' 项待买', 'shop'],
      ['time', '计时器', db.timers.length + ' 个计时器', 'timers'],
      ['search', '食材找菜', '用手头的食材', 'reverse'],
      ['dice', '随机选菜', '今天吃什么', 'random'],
      ['cal', '烹饪日历', '按日期回看', 'calendar'],
      ['chart', '厨房统计', '我的烹饪习惯', 'stats'],
      ['art', '插画管理', '替换与导入', 'gallery'],
      ['down', '导入菜谱', '文字、链接、文件', 'add'],
    ]
      .map(([k, t, s, p]) =>
        btn(icon(k) + '<span>' + t + '<small>' + s + '</small></span>', "go('" + p + "')", 'tool')
      )
      .join('') +
    '</div>'
  );
}
let pantry = '',
  includeAll = false,
  rand = '',
  randCat = '';
function reverse() {
  return (
    back() +
    title('IN THE FRIDGE', '食材找菜') +
    field(
      'pantry',
      '多个食材用空格隔开',
      pantry,
      'oninput="pantry=this.value;findFood()" placeholder="番茄 洋葱"'
    ) +
    `<label class="line"><input type="checkbox" ${includeAll ? 'checked' : ''} onchange="includeAll=this.checked;findFood()">必须包含所有输入的食材</label><div id="matches">${matchRows()}</div>`
  );
}
function matchRows() {
  let terms = pantry
    .trim()
    .split(/[\s,，、]+/)
    .filter(Boolean)
    .map(canonical);
  return !terms.length
    ? ''
    : db.recipes
        .map((r) => [
          r,
          terms.filter((t) =>
            r.ingredients.some(
              (i) => String(canonical(i.name)).includes(t) || String(i.alt || '').includes(t)
            )
          ).length,
        ])
        .filter(([, m]) => (includeAll ? m === terms.length : m))
        .sort((a, b) => b[1] - a[1])
        .map(([r, m]) => '<div class="en sp">匹配 ' + m + ' / ' + terms.length + '</div>' + rows([r]))
        .join('') || empty('没找到匹配的菜谱');
}
function findFood() {
  $('#matches').innerHTML = matchRows();
}
function pick(a) {
  if (!a.length) return notice('当前没有可选菜谱');
  openR(a[Math.floor(Math.random() * a.length)].id);
}
function random() {
  return (
    back() +
    saltHeading(title('PICK ONE', '今天吃什么？'), 'random') +
    sel(
      'random',
      '分类',
      [['', '全部'], ...db.categories],
      randCat,
      'onchange="randCat=this.value;rand=\'\';render()"'
    ) +
    btn('抽一道', 'drawRandom()', 'sp primary') +
    (rand ? rows(db.recipes.filter((r) => r.id === rand)) : '')
  );
}
function drawRandom() {
  let a = db.recipes.filter((r) => !randCat || r.category === randCat);
  if (!a.length) return notice('该分类还没有菜谱');
  if (a.length > 1) a = a.filter((r) => r.id !== rand);
  rand = a[Math.floor(Math.random() * a.length)].id;
  render();
  saltAction('random');
  beep();
}
async function stayAwake() {
  if (wake) return;
  try {
    let w = await navigator.wakeLock.request('screen');
    if (page !== 'cook') return w.release();
    wake = w;
    w.onrelease = () => {
      if (wake === w) wake = null;
    };
    if ($('#wake')) $('#wake').textContent = '已请求保持亮屏';
  } catch {}
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && page === 'cook') stayAwake();
});
function cook() {
  let r = get(),
    s = r.steps[step];
  return (
    back('detail') +
    saltHeading(title('STEP ' + (step + 1) + ' / ' + r.steps.length, esc(r.name)), 'cook') +
    '<progress value="' +
    (step + 1) +
    '" max="' +
    r.steps.length +
    '"></progress><p id="wake" class="meta">' +
    (wake ? '已请求保持亮屏' : '保持亮屏取决于浏览器与系统设置') +
    '</p><div class="big">' +
    stepText(s, step) +
    '</div><div class="pair">' +
    btn('上一步', 'step--;render()', '', !step ? 'disabled' : '') +
    (step === r.steps.length - 1
      ? btn('完成并记录', "beep(false,'done');startLog();saltAction('done')", 'primary')
      : btn('下一步', 'step++;render()', 'primary')) +
    '</div><details><summary>查看食材 · ' +
    scale +
    ' 倍</summary>' +
    ingredients(r) +
    '</details>' +
    '<div data-free-timers>' +
    freeTimerList() +
    '</div>'
  );
}
function startLog(key) {
  returnToDiary = page === 'calendar';
  const old = key && db.logs.find((l) => l.key === key);
  if (old) id = old.id;
  if (key && !old) return notice('记录已变化，请重新打开');
  if (!old && !get()) return notice('找不到关联菜谱');
  if (!get()) returnToDiary = true;
  logDraft = clone(old || { id, date: returnToDiary && day && day <= today() ? day : today() });
  go('record');
}
function record() {
  let l = logDraft,
    rate = [['', '暂不评分'], 5, 4, 3, 2, 1];
  return (
    saltHeading(title('COOKING NOTES', esc(logName(l) || '历史制作记录')), 'record') +
    `<form class="stack" onsubmit="storeLog(event)"><div class="matrix">${field('date', '制作日期', l.date, 'type="date" max="' + today() + '"')}${field('mins', '实际用时 / 分钟', l.mins, num)}${sel('rating', '口味', rate, l.rating)}${sel('satisfaction', '满意度', rate, l.satisfaction)}</div>${ta('notes', '这次怎么做的', l.notes)}${ta('fail', '失败原因', l.fail)}${ta('improve', '下次改进', l.improve)}${upload('这次的成品', 'log', l)}<div class="pair">${btn('取消', "go(returnToDiary?'calendar':'detail')")}<button class="primary">保存记录</button></div>${l.key ? btn('删除这条记录', 'delLog()', 'plain red') : ''}</form>`
  );
}
async function delLog(key = logDraft?.key) {
  const row = db.logs.find((x) => x.key === key);
  if (logSaving || !row) return;
  logSaving = true;
  try {
    if (
      !(await ask(
        '删除这条制作记录？仅删除单条记录，菜谱和其他记录会保留。\n' +
          [row.date, logName(row) || '未关联菜谱', row.mins && row.mins + ' 分钟', row.notes]
            .filter(Boolean)
            .join(' · ')
      ))
    )
      return;
    const old = db.logs;
    if (!old.includes(row)) return notice('记录已变化，请重新打开');
    db.logs = old.filter((x) => x !== row);
    if (await save(true)) {
      if (page === 'record') leaveLog();
      else render();
      notice('已删除一条制作记录');
    } else db.logs = old;
  } finally {
    logSaving = false;
  }
}
async function storeLog(e) {
  e.preventDefault();
  if (+e.target.dataset.loading) return notice('图片处理中');
  let l = { ...logDraft, ...Object.fromEntries(new FormData(e.target)), key: logDraft.key || uid() };
  if (logSaving) return;
  logSaving = true;
  try {
    if (!logDraft.key && possibleRepeat(l) && !(await ask('同一道菜当天已有记录。确认再记一次？'))) return;
    if (
      logDraft.key &&
      l.date !== logDraft.date &&
      possibleRepeat(l) &&
      !(await ask('目标日期已有同一道菜的记录。确认保留两条？'))
    )
      return;
    const old = db.logs,
      recipe = get(),
      status = recipe?.status;
    db.logs = [l, ...db.logs.filter((v) => v.key !== l.key)];
    if (recipe && !logDraft.key) recipe.status = '已实做';
    if (await save()) {
      leaveLog(l);
      if (returnToDiary) {
        notice('已保存制作记录');
        saltAction('done');
        return;
      }
      const description = $('#app .line.pad');
      if (description && !description.querySelector('[data-salt-scene]')) {
        description.insertAdjacentHTML('beforeend', saltSlot('detail'));
      }
      saltAction('done');
      beep(false, 'done');
    } else {
      db.logs = old;
      if (recipe) recipe.status = status;
    }
  } finally {
    logSaving = false;
  }
}
function logRows(ls) {
  const byId = new Map(db.recipes.map((r) => [r.id, r]));
  const dayCounts = new Map();
  const label = (l) =>
    JSON.stringify([l.date, (byId.get(l.id)?.name || l.name || '').normalize('NFKC').replace(/\s/g, '')]);
  for (const l of db.logs)
    if (l.date) {
      const key = label(l);
      dayCounts.set(key, (dayCounts.get(key) || 0) + 1);
    }
  return (
    ls
      .slice()
      .sort((a, b) => String(b.date).localeCompare(String(a.date)))
      .map((l) => {
        let r = byId.get(l.id);
        return (
          '<div class="panel"><div class="bar"><b>' +
          esc(l.date || '日期未记') +
          '</b>' +
          (r
            ? page === 'detail'
              ? btn('编辑记录', "startLog('" + l.key + "')", 'plain')
              : btn(esc(r.name), "openR('" + r.id + "')", 'plain red')
            : esc(l.name || '原菜谱已删除')) +
          '</div>' +
          (dayCounts.get(label(l)) > 1 ? '<small class="red">同日同名有多条记录，请核对</small>' : '') +
          (page !== 'detail'
            ? (!r ? '<small style="display:block">未关联现有菜谱</small>' : '') +
              '<div class="history-actions">' +
              btn('编辑记录', "startLog('" + l.key + "')") +
              btn('删除记录', "delLog('" + l.key + "')", 'plain red') +
              '</div>'
            : '') +
          '<p class="meta">' +
          [
            l.rating ? '口味 ' + l.rating + '/5' : '',
            l.satisfaction ? '满意度 ' + l.satisfaction + '/5' : '',
            l.mins ? l.mins + ' 分钟' : '',
          ]
            .filter(Boolean)
            .map(esc)
            .join(' · ') +
          '</p>' +
          [l.notes, l.fail ? '失败原因 · ' + l.fail : '', l.improve ? '下次改进 · ' + l.improve : '']
            .filter(Boolean)
            .map((v) => '<p class="pre">' + esc(v) + '</p>')
            .join('') +
          (l.photo ? pic(l.photo, 'photo') : '') +
          '</div>'
        );
      })
      .join('') || empty('暂无制作记录')
  );
}
let month = today().slice(0, 7),
  day = '';
function turnMonth(delta) {
  let d = new Date(month + '-01T12:00:00');
  d.setMonth(d.getMonth() + delta);
  month = today(d).slice(0, 7);
  day = '';
  render();
}
function calendar() {
  let d = new Date(month + '-01T12:00:00'),
    n = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(),
    book = new Map(db.recipes.map((r) => [r.id, r])),
    a = db.logs.filter((l) => l.date?.startsWith(month));
  return (
    back() +
    title('COOKING DIARY', '烹饪日历') +
    '<div class="bar sp">' +
    btn('上月', 'turnMonth(-1)') +
    '<b>' +
    month +
    '</b>' +
    btn('下月', 'turnMonth(1)') +
    '</div><div class="calendar">' +
    '一二三四五六日'
      .split('')
      .map((x) => '<span>' + x + '</span>')
      .join('') +
    '<span></span>'.repeat((d.getDay() + 6) % 7) +
    Array.from({ length: n }, (_, i) => {
      let k = month + '-' + String(i + 1).padStart(2, '0'),
        rows = a.filter((l) => l.date === k);
      return dateTile(k, i + 1, rows, book);
    }).join('') +
    '</div><section id="diaryRows">' +
    diaryRows(a) +
    '</section>'
  );
}
function diaryRows(a) {
  return (
    cut(day || '当月记录') +
    (day > today() ? '' : btn(day ? '补记当天' : '新增制作记录', 'chooseDish()', 'sp')) +
    logRows(day ? a.filter((l) => l.date === day) : a) +
    '<details><summary>日期未记的记录</summary>' +
    logRows(db.logs.filter((l) => !l.date)) +
    '</details>'
  );
}
function stats() {
  let rs = db.recipes,
    ls = db.logs,
    top = (f) => {
      let m = Math.max(0, ...rs.map(f));
      return m
        ? rs
            .filter((r) => f(r) === m)
            .map((r) => esc(r.name))
            .join('、') +
            ' · ' +
            m
        : '暂无';
    },
    timed = ls.filter((l) => +l.mins > 0);
  function group(a) {
    let counts = new Map();
    for (let n of a) counts.set(n, (counts.get(n) || 0) + 1);
    return (
      [...counts]
        .sort()
        .reverse()
        .map(
          ([k, v]) =>
            '<div class="line panel"><span>' +
            esc(k) +
            '</span><progress class="grow" max="' +
            a.length +
            '" value="' +
            v +
            '"></progress><b>' +
            v +
            '</b></div>'
        )
        .join('') || empty('尚未记录')
    );
  }
  return (
    back() +
    title('KITCHEN REPORT', '厨房统计') +
    '<div class="matrix">' +
    [
      ['菜谱总数', rs.length],
      ['已收藏', rs.filter((r) => r.favorite).length],
      ['累计制作', ls.length + ' 次'],
      ['待尝试', rs.filter((r) => r.status === statuses[1]).length],
      ['最常做', top((r) => logs(r).length)],
      ['口味最高', top((r) => avg(r))],
      ['累计烹饪时长', timed.length ? round(timed.reduce((s, l) => s + +l.mins, 0)) + ' 分钟' : '暂无'],
    ]
      .map(([k, v]) => '<div class="panel"><small>' + k + '</small><h2>' + v + '</h2></div>')
      .join('') +
    '</div><p class="meta sp">按制作记录计算。' +
    (ls.length - timed.length) +
    ' 次未填用时，不计入总时长。评分取已填写的口味平均分。</p>' +
    cut('每月烹饪次数') +
    group(ls.map((l) => l.date?.slice(0, 7) || '日期未记')) +
    cut('菜谱分类分布') +
    group(rs.map((r) => r.category || '未分类'))
  );
}
function me() {
  return (
    title('MY KITCHEN', '我的厨房') +
    `<div class="row">${btn('厨房统计', "go('stats')")}${btn('烹饪日历', "go('calendar')")}${btn('插画管理', "go('gallery')")}</div>
${cut('偏好设置')}${field('kitchenTitle', '厨房名称', db.name, 'maxlength="36" onchange="db.name=this.value;save();render()"')}
${sel(
  'theme',
  '显示模式',
  [
    ['auto', '跟随系统'],
    ['light', '浅色'],
    ['dark', '深色'],
  ],
  db.theme,
  'onchange="db.theme=this.value;save();theme()"'
)}
<label class="line sp"><input type="checkbox" ${db.navGuard ? 'checked' : ''} onchange="db.navGuard=this.checked;theme();save()">底栏预留完整手势区</label>
${soundControls()}${studio()}
${preferencesUI()}
<details><summary>自定义分类</summary><form class="line" onsubmit="event.preventDefault();newCat(this.elements.cat.value)"><input name="cat" required><button>添加</button></form>${db.categories.map((n, i) => '<div class="line"><span class="grow">' + esc(n) + '</span>' + btn('改名', 'changeCat(' + i + ')', 'plain') + ib('x', '移除分类', 'changeCat(' + i + ',true)') + '</div>').join('')}</details>
${cut('存档与恢复')}<div class="row">${btn('导出完整 ZIP', 'backup()', 'primary')}${fileInput('恢复备份', '.zip,.json', 'previewBackup(this.files[0])')}${btn('查看自动备份', 'previewBackup()')}</div>
${btn('检查与修复旧菜谱', 'openRepair()', 'plain red')}${btn('查看修复前备份', 'listRepairs()', 'plain')}
<label class="line sp"><input type="checkbox" ${db.remind ? 'checked' : ''} onchange="db.remind=this.checked;save();render()">每隔 7 天在应用内提醒备份</label>
<p class="meta">上次生成备份 · ${db.lastBackup ? today(new Date(db.lastBackup)) : '尚未导出'}<br>本机自动保存。每天首次修改前或删除及恢复前，保留一份上次快照。清除浏览器数据会同时删除快照。</p>
${offlineStatusHTML()}
${cut('制作记录')}${logRows(db.logs)}<p class="meta sp">PINCH! 0.9.9 · 数据格式 2</p>`
  );
}
function newCat(v) {
  v = v.trim();
  if (v && !db.categories.includes(v)) {
    db.categories.push(v);
    save();
    render();
  }
}
async function changeCat(i, del = false) {
  let n = db.categories[i],
    v = del ? '' : (await ask('新的分类名', undefined, n))?.trim();
  if (del ? !(await ask('移除分类并保留其中的菜谱？')) : !v || db.categories.includes(v)) return;
  db.recipes.filter((r) => r.category === n).forEach((r) => (r.category = v));
  db.categories.splice(i, 1, ...(v ? [v] : []));
  resetFilters();
  save();
  render();
}
let artQuery = '',
  artNames = [];
function gallery() {
  return (
    back() +
    title('PANTRY ART', '插画管理') +
    '<div class="row">' +
    btn('添加插画', 'manageArt(-1)') +
    btn('导出资源包', 'exportArt()') +
    fileInput('导入资源包', '.zip,.json', 'importArt(this.files[0])') +
    '</div><p class="meta sp">食材采用抽象色块。点图可替换或恢复默认。成品插画在对应菜谱里管理。</p>' +
    artBrowser(false)
  );
}
function artBrowser(pick) {
  return (
    field(
      'artSearch',
      '查找插画',
      artQuery,
      "oninput=\"artQuery=this.value;$('#grid').innerHTML=artGrid(" + pick + ')"'
    ) +
    '<div class="grid" id="grid">' +
    artGrid(pick) +
    '</div>'
  );
}
function artGrid(pick) {
  artNames = [...new Set([...Object.keys(db.art), ...foodArtNames])].filter((n) => n.includes(artQuery));
  return artNames.map((n, i) => btn(pic(artURL(n)) + esc(n), 'manageArt(' + i + ')')).join('');
}
function manageArt(i) {
  let n = artNames[i] || '';
  modal(
    '<h2>' +
      esc(n || '新插画') +
      '</h2><form class="stack" onsubmit="writeArt(event)">' +
      field('artName', '食材或料理名称', n, 'required ' + (n ? 'readonly' : '')) +
      '<input type="file" accept="image/*" name="img" required><button class="primary">保存插画</button></form>' +
      (Object.hasOwn(db.art, n) ? btn('移除自定义图并恢复默认', 'clearArt(' + i + ')') : '')
  );
}
async function writeArt(e) {
  e.preventDefault();
  const form = e.target,
    button = form.querySelector('button.primary');
  if (button.disabled) return;
  const f = new FormData(form),
    n = f.get('artName').trim();
  if (!n || n === '__proto__') return warn('请换一个名称');
  button.disabled = true;
  const old = db.art;
  try {
    const image = await photoFile(f.get('img'));
    if (!form.isConnected || !$('#modal').open) return;
    assert(image, '图片无效');
    db.art = { ...old, [n]: image };
    if (!(await save())) {
      db.art = old;
      return;
    }
    artQuery = '';
    if (form.isConnected && $('#modal').open) closeModal();
    const search = $('[name=artSearch]');
    if (search && $('#grid')) {
      search.value = '';
      $('#grid').innerHTML = artGrid(false);
    }
    notice(form.elements.artName.readOnly || Object.hasOwn(old, n) ? '已替换插画' : '已添加插画');
  } catch {
    db.art = old;
    warn('未能保存，请检查图片后重试');
  } finally {
    button.disabled = false;
  }
}
async function clearArt(i) {
  if (!(await ask('恢复默认食材插画？'))) return;
  let n = artNames[i];
  delete db.art[n];
  save(true);
  closeModal();
  render();
}
function exportArt() {
  pack({ kind: 'pinch-art', version: 2, art: db.art, links: db.links, builtins: ART }, 'PINCH-Art');
}
async function importArt(file) {
  try {
    let a = await unpack(file);
    assert(a.kind === 'pinch-art' && a.art && a.links);
    let d = validate({ ...clone(db), art: { ...db.art, ...a.art }, links: { ...db.links, ...a.links } });
    if (
      await ask(
        '导入 ' + Object.keys(a.art).length + ' 张自定义图及封面关联？同名图会被替换。内置图使用本机版本。'
      )
    ) {
      db = d;
      save(true);
      render();
    }
  } catch {
    warn('无法读取资源包');
  }
}
async function exportRecipe() {
  if (
    !(await ask(
      '完整菜谱包包括相关的照片、制作记录和备注。只想分享图片时，请选择分享页的保存 PNG。继续导出？'
    ))
  )
    return;
  let r = get(),
    names = [
      r.name,
      r.category,
      db.links[id],
      ...r.ingredients.flatMap((i) => [i.name, ingredientArtName(i.name)]),
    ];
  pack(
    {
      kind: 'pinch-recipe',
      recipe: r,
      art: Object.fromEntries(Object.entries(db.art).filter(([k]) => names.includes(k))),
      link: db.links[id],
      logs: logs(r),
    },
    'PINCH-Recipe'
  );
}

;
'use strict';
let originalImage = '',
  lang = 'chi_sim',
  importText = '',
  importSource = '',
  working = false;
function imports() {
  return (
    title('NEW RECIPE', '添加菜谱') +
    btn(icon('add') + ' 手动填写', 'startEdit()', 'primary') +
    '<div class="row sp">' +
    btn('粘贴完整菜谱', "$('#raw').focus()") +
    fileInput('导入 JSON 或批量菜谱', '.json,.zip', 'importFile(this.files[0])') +
    '</div>' +
    cut('导入菜谱') +
    `<div class="stack">
<div>${field('url', '原网页链接', importSource, 'id="url" type="url" placeholder="https://" oninput="importSource=this.value"')}<div class="bar">${btn('读取链接', 'importLink()')}<small>只访问指定页面，无转发代理</small></div></div>
${brandedSelect(
  'lang',
  '图片识别语言',
  [
    ['chi_sim', '简体中文'],
    ['eng', '英文'],
    ['chi_sim+eng', '中英混合'],
  ],
  lang,
  'onchange="lang=this.value"'
)}
<div class="row">${fileInput('截图识字', 'image/*', 'importFile(this.files[0])')}${fileInput('导入 PDF', 'application/pdf', 'importFile(this.files[0])')}${fileInput('导入 TXT 或菜谱包', '.txt,.json,.zip', 'importFile(this.files[0])')}</div>
<img id="scan" class="photo" alt="待核对的原图" ${originalImage ? 'src="' + esc(originalImage) + '"' : 'hidden'}><div id="progress" role="status" class="meta">文件在本机读取。请核对数字、单位和步骤。</div>
${ta('content', '粘贴或核对文字', importText, 'id="raw" oninput="importText=this.value;hints()" style="min-height:210px" placeholder="第一行写菜名&#10;食材&#10;番茄 200g&#10;调味料&#10;盐 2g&#10;步骤&#10;1. …"')}
<div id="hints"></div><div class="pair">${btn('清空', "originalImage=importSource=importText='';render()")}${btn('解析并核对', 'review()', 'primary')}</div></div>`
  );
}
function progress(s) {
  if ($('#progress')) $('#progress').textContent = s;
}
async function importLink() {
  if (working) return;
  let u;
  try {
    u = new URL(importSource);
    assert(/^https?:$/.test(u.protocol) && !u.username && !u.password);
  } catch {
    return progress('请输入 HTTP 或 HTTPS 网址');
  }
  working = true;
  if (originalImage) {
    URL.revokeObjectURL(originalImage);
    originalImage = '';
    $('#scan').hidden = true;
  }
  progress('正在读取原网页…');
  try {
    let c = new AbortController(),
      t = setTimeout(() => c.abort(), 15000),
      r = await fetch(u, { credentials: 'omit', referrerPolicy: 'no-referrer', signal: c.signal });
    assert(r.ok);
    let html = await r.text();
    clearTimeout(t);
    let found;
    function walk(a) {
      if (!a || typeof a !== 'object' || found) return;
      if ([a['@type']].flat().includes('Recipe')) found = a;
      else Object.values(a).forEach(walk);
    }
    for (let m of html.matchAll(
      /<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
    )) {
      try {
        walk(JSON.parse(m[1]));
      } catch {}
    }
    let flatten = (a) =>
      Array.isArray(a)
        ? a.map(flatten).join('\n')
        : typeof a === 'string'
          ? a
          : flatten(a?.itemListElement || a?.text || '');
    let text = found
      ? [found.name, '食材', flatten(found.recipeIngredient), '步骤', flatten(found.recipeInstructions)].join(
          '\n'
        )
      : html
          .replace(/<(script|style|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
          .replace(/<[^>]*>/g, '\n')
          .replace(/&nbsp;/g, ' ')
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean)
          .join('\n');
    assert(text.trim());
    setRaw(text);
  } catch {
    progress('网站限制读取或网络不可用。已保留网址，可粘贴正文或使用截图。');
  } finally {
    working = false;
  }
}
function hints() {
  let list = $('#hints');
  if (!list) return;
  let words = importText.match(/[\u4e00-\u9fff]{2,5}(?=\s*\d)/g) || [];
  let choices = [];
  for (let w of new Set(words)) {
    if (Object.hasOwn(ART, w) || Object.hasOwn(alias, w)) continue;
    let similar = Object.keys(ART)
      .slice(0, 157)
      .filter((n) => n.length === w.length && [...n].filter((c, i) => c !== w[i]).length === 1);
    if (similar.length && similar.length <= 5)
      choices.push(
        '<p class="meta">请核对「' +
          esc(w) +
          '」</p><div class="row">' +
          similar.map((n) => btn(esc(n), "correctWord('" + w + "','" + n + "')")).join('') +
          '</div>'
      );
  }
  list.innerHTML = choices.join('');
}
function correctWord(w, n) {
  importText = importText.replaceAll(w, n);
  $('#raw').value = importText;
  hints();
}
function setRaw(v) {
  addDirty = true;
  assert(v.trim(), '未识别到文字，请选择清晰图片');
  importText = v;
  if ($('#raw')) $('#raw').value = v;
  hints();
  progress('文字已读入，核对后点击「解析并核对」。');
}
function review() {
  if (working) return progress('正在识别，请稍候');
  if (!importText.trim() && !importSource) return progress('先输入菜谱内容');
  startEdit({ ...parseText(importText, importSource), imported: true });
}
const resource = (name) => new URL('lib-' + name, location.href).href;
let ocrWorker, pdf;
async function recognize(src) {
  if (!window.Tesseract)
    await new Promise((ok, no) => {
      let s = document.createElement('script');
      s.src = resource('tesseract.min.js');
      s.onload = ok;
      s.onerror = no;
      document.head.append(s);
    });
  if (!ocrWorker) {
    ocrWorker = await Tesseract.createWorker(lang, 1, {
      workerPath: resource('worker.min.js'),
      workerBlobURL: false,
      corePath: resource('tesseract-core-lstm.wasm.js'),
      langPath: new URL('./', location.href).href,
      cacheMethod: 'none',
      logger: (m) => {
        if (m.status === 'recognizing text') progress('本机识别中 · ' + Math.round(m.progress * 100) + '%');
      },
    });
  }
  return (await ocrWorker.recognize(src)).data.text.replace(/([\u4e00-\u9fff]) +(?=[\u4e00-\u9fff])/g, '$1');
}
async function readPDF(f) {
  if (!pdf) {
    pdf = await import(resource('pdf.min.mjs'));
    pdf.GlobalWorkerOptions.workerSrc = resource('pdf.worker.min.mjs');
  }
  let doc = await pdf.getDocument({
    data: new Uint8Array(await f.arrayBuffer()),
    isEvalSupported: false,
    useSystemFonts: true,
  }).promise;
  let out = [];
  try {
    for (let n = 1; n <= doc.numPages; n++) {
      progress('读取 PDF · ' + n + ' / ' + doc.numPages);
      let p = await doc.getPage(n),
        s = (await p.getTextContent()).items.map((x) => (x.str || '') + (x.hasEOL ? '\n' : ' ')).join('');
      if (!s.trim()) {
        let c = document.createElement('canvas'),
          base = p.getViewport({ scale: 1 }),
          viewport = p.getViewport({ scale: 1800 / Math.max(base.width, base.height) });
        c.width = viewport.width;
        c.height = viewport.height;
        await p.render({ canvasContext: c.getContext('2d'), viewport }).promise;
        s = await recognize(c);
        c.width = c.height = 1;
      }
      out.push(s);
      p.cleanup();
    }
  } finally {
    await doc.destroy();
  }
  return out.join('\n');
}
async function importFile(f) {
  if (!f || working) return;
  if (originalImage) {
    URL.revokeObjectURL(originalImage);
    originalImage = '';
    if ($('#scan')) $('#scan').hidden = true;
  }
  working = true;
  progress('正在本机读取…');
  try {
    if (/\.(zip|json)$/i.test(f.name)) {
      await importJSON(await readRecipeImport(f));
    } else if (/\.pdf$/i.test(f.name)) setRaw(await readPDF(f));
    else if (/\.txt$/i.test(f.name)) setRaw(await f.text());
    else {
      if (originalImage) URL.revokeObjectURL(originalImage);
      originalImage = URL.createObjectURL(f);
      if ($('#scan')) {
        $('#scan').src = originalImage;
        $('#scan').hidden = false;
      }
      setRaw(await recognize(f));
    }
  } catch (e) {
    progress('读取失败，请尝试粘贴文字。' + (e.message || ''));
  } finally {
    if (ocrWorker) {
      ocrWorker.terminate();
      ocrWorker = null;
    }
    working = false;
  }
}

;
let layout = 'A',
  ratio = '3:4',
  photoMode = false,
  logIndex = 0,
  renderId = 0;
function share() {
  let l = logs(get());
  return (
    back('detail') +
    title('SHARE', '分享预览') +
    '<div class="pair">' +
    sel(
      'layout',
      '模板',
      [
        ['A', '料理海报'],
        ['B', '复古菜谱卡'],
        ['C', '烹饪纪念卡'],
      ],
      layout,
      'onchange="layout=this.value;render()"'
    ) +
    sel('ratio', '比例', ['1:1', '3:4', '9:16'], ratio, 'onchange="ratio=this.value;drawShare()"') +
    '</div>' +
    (layout === 'C' && l.length
      ? sel(
          'log',
          '制作记录',
          l.map((v, i) => [i, (v.date || '日期未记') + ' · ' + (i + 1)]),
          logIndex,
          'onchange="logIndex=+this.value;render()"'
        )
      : '') +
    (get().photo || (layout === 'C' && l[logIndex]?.photo)
      ? '<label class="line sp"><input type="checkbox" ' +
        (photoMode ? 'checked' : '') +
        ' onchange="photoMode=this.checked;drawShare()">用实拍图</label>'
      : '') +
    '<div class="pad"><canvas id="poster"></canvas></div><p class="meta" id="desc">只导出预览画面，文字过长会省略。完整内容可导出菜谱包。</p><div class="pair sp">' +
    btn('保存 PNG', 'savePoster()', 'primary', 'id="png" disabled') +
    btn('完整菜谱包', 'exportRecipe()') +
    '</div>'
  );
}
async function drawShare() {
  let run = ++renderId,
    r = get(),
    l = logs(r)[logIndex] || logs(r)[0],
    c = $('#poster'),
    im = new Image();
  $('#png').disabled = true;
  try {
    const src = (photoMode && ((layout === 'C' && l?.photo) || r.photo)) || cover(r);
    if (src) im.src = src;
    await Promise.all([src ? im.decode() : Promise.resolve(), document.fonts.load('italic 60px Pin')]);
    if (run !== renderId || !c.isConnected) return;
    const w = (c.width = 1080),
      h = (c.height = { '1:1': 1080, '3:4': 1440, '9:16': 1920 }[ratio]),
      ctx = c.getContext('2d'),
      red = '#bd3024',
      blue = '#1d4386',
      bg = '#fff2d8',
      ink = layout === 'C' ? red : blue;
    function box(x, y, a, b, color) {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, a, b);
    }
    function txt(text, x, y, size, color = ink, max = 912, center = true, font = 'system-ui') {
      ctx.fillStyle = color;
      ctx.textAlign = center ? 'center' : 'left';
      ctx.font = (font === 'Pin' ? 'italic ' : 'bold ') + size + 'px ' + font;
      let s = String(text || '').replace(/\s+/g, ' ');
      while (s && ctx.measureText(s).width > max) s = s.slice(0, -2) + '…';
      ctx.fillText(s, x, y);
    }
    function draw(x, y, a, b) {
      if (!src) return;
      let k = Math.min(a / im.naturalWidth, b / im.naturalHeight),
        iw = im.naturalWidth * k,
        ih = im.naturalHeight * k;
      ctx.drawImage(im, x + (a - iw) / 2, y + (b - ih) / 2, iw, ih);
    }
    function band(y) {
      for (let i = 0; i < 40; i++) box(60 + i * 24, y + (i % 2) * 24, 24, 24, ink);
    }
    box(0, 0, w, h, bg);
    for (let p of [25, 39]) {
      ctx.strokeStyle = ink;
      ctx.lineWidth = p === 25 ? 7 : 2;
      ctx.strokeRect(p, p, w - 2 * p, h - 2 * p);
    }
    band(59);
    txt('PINCH!', 540, 201, 97, red, 850, true, 'Pin');
    if (layout === 'A') {
      draw(100, 232, 880, h - 590);
      txt(r.name, 540, h - 220, 84, red);
      txt(
        [r.category, r.cuisine, time(r) ? time(r) + ' MIN' : '', r.yield].filter(Boolean).join('   /   ') ||
          db.name,
        540,
        h - 145,
        38
      );
    }
    if (layout === 'B') {
      txt(r.name, 540, 302, 63, red);
      draw(94, 332, 892, h - 793);
      box(90, h - 434, 900, 4, blue);
      txt('Ingredients', 540, h - 370, 51, red, 880, true, 'Pin');
      r.ingredients
        .slice(0, 8)
        .forEach((v, i) =>
          txt(
            v.name + '  ' + (v.amount || '') + (v.unit || ''),
            110 + (i % 2) * 461,
            h - 302 + Math.floor(i / 2) * 52,
            34,
            blue,
            410,
            false
          )
        );
      if (r.ingredients.length > 8) txt('…', 540, h - 125, 28);
    }
    if (layout === 'C') {
      txt(l?.date || 'Cooking notes', 540, 271, 46, blue, 860, true, 'Pin');
      draw(92, 304, 896, h - 689);
      txt(r.name, 540, h - 296, 62, blue);
      txt(
        l
          ? [
              l.rating ? '口味 ' + l.rating + ' / 5' : '',
              l.satisfaction ? '满意度 ' + l.satisfaction + ' / 5' : '',
              l.mins ? l.mins + ' 分钟' : '',
            ]
              .filter(Boolean)
              .join('   ·   ')
          : '待记录',
        540,
        h - 228,
        34
      );
      txt(l?.notes || l?.improve || db.name, 540, h - 154, 37, blue);
    }
    band(h - 107);
    $('#png').disabled = false;
  } catch {
    if (!c.isConnected || run !== renderId) return;
    $('#desc').textContent = '预览生成失败，请改用默认插画。';
  }
}
function savePoster() {
  $('#poster').toBlob((b) => {
    if (b) download('PINCH-' + layout + '-' + ratio.replace(':', 'x') + '.png', b, 'image/png');
    else notice('图片生成失败');
  });
}

;
const cuisineNames = ['中式', '粤菜', '川菜', '日式', '韩式', '意式', '法式', '美式', '东南亚'];
const fire = ['大火', '中大火', '中火', '中小火', '小火', '微火', '关火'];
const conditions = {
  炉灶: fire,
  烤箱: ['上下火', '上火', '下火', '热风', '预热'],
  空气炸锅: ['加热', '预热'],
  蒸煮: ['蒸', '煮', '焯水'],
  水浴: ['恒温', '隔水加热'],
  静置: ['室温静置', '冷藏', '冷冻', '解冻'],
  自定义: [],
};
function pickerField(name, label, value, type) {
  return (
    '<div class="fieldlike"><span>' +
    label +
    '</span><input type="hidden" name="' +
    name +
    '" value="' +
    esc(value) +
    '">' +
    btn(
      esc(value || '请选择'),
      "pickField('" + name + "','" + type + "')",
      'choose',
      'aria-label="' + esc(label) + '"'
    ) +
    '</div>'
  );
}
function brandedSelect(name, label, opts, value = '', extra = '') {
  const options = opts.map((v) => (Array.isArray(v) ? v : [v, v])),
    selected = options.find((x) => String(x[0]) === String(value)) || options[0];
  return (
    '<div class="fieldlike"><span>' +
    label +
    '</span><input type="hidden" name="' +
    name +
    '" value="' +
    esc(selected?.[0] ?? '') +
    '" ' +
    extra +
    '>' +
    '<button type="button" class="choose" data-options="' +
    esc(JSON.stringify(options)) +
    '" onclick="chooseOptions(this)" aria-label="' +
    esc(label) +
    '">' +
    esc(selected?.[1] || '请选择') +
    '</button></div>'
  );
}
function setChoice(input, v, label = v) {
  input.value = v;
  input.nextElementSibling.textContent = label || '请选择';
  input.dispatchEvent(new Event('change', { bubbles: true }));
  input.dispatchEvent(new Event('input', { bubbles: true }));
}
function openPicker(s) {
  const d = $('#picker');
  d.innerHTML =
    '<div class="bar"><b class="en">PINCH!</b>' + ib('x', '关闭', "$('#picker').close()") + '</div>' + s;
  if (!d.open) d.showModal();
}
function chooseOptions(button) {
  const input = button.previousElementSibling,
    options = JSON.parse(button.dataset.options);
  openPicker(
    '<h2>' +
      esc(button.getAttribute('aria-label')) +
      '</h2><div class="scroll-options">' +
      options
        .map(([v, label], i) =>
          btn(esc(label), 'chooseOption(' + i + ')', String(v) === input.value ? 'primary' : '')
        )
        .join('') +
      '</div>'
  );
  choice = (i) => {
    $('#picker').close();
    setChoice(input, ...options[i]);
  };
}
let choice;
function chooseOption(i) {
  choice(i);
}
function pickField(name, type) {
  const input = $('#editor').elements.namedItem(name);
  if (type === 'condition') return conditionPicker(input);
  const options =
    type === 'category'
      ? db.categories
      : [
          ...new Set([
            ...cuisineNames,
            ...(db.cuisines || []),
            ...db.recipes.map((r) => r.cuisine).filter(Boolean),
          ]),
        ];
  openPicker(
    '<h2>' +
      (type === 'category' ? '分类' : '菜系') +
      '</h2><div class="scroll-options">' +
      [['', '清空'], ...options.map((v) => [v, v])]
        .map(([v, l], i) => btn(esc(l), 'chooseOption(' + i + ')', v === input.value ? 'primary' : ''))
        .join('') +
      '</div><form id="newChoice" class="stack">' +
      field('custom', '新增', options.includes(input.value) ? '' : input.value, 'maxlength="60" required') +
      '<button class="primary">使用并加入选项</button></form>'
  );
  choice = (i) => {
    $('#picker').close();
    setChoice(input, i ? options[i - 1] : '');
  };
  $('#newChoice').onsubmit = (e) => {
    e.preventDefault();
    const v = e.target.elements.custom.value.trim();
    if (!v) return;
    const list = type === 'category' ? db.categories : (db.cuisines ??= []);
    if (!list.includes(v)) list.push(v);
    $('#picker').close();
    setChoice(input, v);
    save();
  };
}
function conditionPicker(input, type = '炉灶') {
  openPicker(
    '<h2>烹饪条件</h2><div class="tabs">' +
      Object.keys(conditions)
        .map((k) => btn(k, "conditionTab('" + k + "')", k === type ? 'active' : ''))
        .join('') +
      '</div><div id="conditionBody"></div>'
  );
  conditionTab = (key) => conditionOptions(input, key);
  conditionOptions(input, type);
}
let conditionTab;
function conditionOptions(input, key) {
  all('#picker .tabs button').forEach((b) => b.classList.toggle('active', b.textContent === key));
  const needsTemp = ['烤箱', '空气炸锅', '水浴'].includes(key);
  $('#conditionBody').innerHTML =
    '<form id="cond" class="stack pad">' +
    (conditions[key].length
      ? '<div class="scroll-options">' +
        conditions[key]
          .map(
            (v, i) =>
              '<label class="line swatch"><input type="radio" name="mode" ' +
              (!i ? 'checked' : '') +
              ' value="' +
              v +
              '">' +
              v +
              '</label>'
          )
          .join('') +
        '</div>'
      : '') +
    (needsTemp
      ? field('temp', '温度 / °C', '', 'inputmode="decimal" type="number" step="any" min="0" max="350"')
      : '') +
    field('other', '自定义条件或补充', input.value, 'maxlength="160"') +
    '<div class="pair">' +
    btn('清空约束', 'chooseOption(0)') +
    '<button class="primary">应用</button></div></form>';
  choice = () => {
    $('#picker').close();
    setChoice(input, '');
  };
  $('#cond').onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target),
      other = f.get('other').trim();
    let v = [
      key === '炉灶' || key === '静置' || key === '自定义' ? '' : key,
      f.get('mode'),
      f.get('temp') ? f.get('temp') + '°C' : '',
      other,
    ]
      .filter(Boolean)
      .join(' · ');
    if (other && other === input.value && other.includes(f.get('mode') || key) && !f.get('temp')) v = other;
    $('#picker').close();
    setChoice(input, v);
  };
}
const durationText = (seconds) => {
  const s = Math.round(+seconds || 0),
    h = Math.floor(s / 3600),
    m = Math.floor(s / 60) % 60,
    r = s % 60;
  return [h && h + ' 小时', m && m + ' 分', r && r + ' 秒'].filter(Boolean).join(' ') || '未设置';
};
function durField(name, label, value, minutes = false) {
  return (
    '<div class="fieldlike"><span>' +
    label +
    '</span><input type="hidden" name="' +
    name +
    '" value="' +
    esc(value) +
    '">' +
    btn(
      durationText(Number(value) * (minutes ? 60 : 1)),
      'pickDuration(this,' + minutes + ')',
      'choose',
      'aria-label="' + label + '"'
    ) +
    '</div>'
  );
}
function pickDuration(button, minutes) {
  const input = button.previousElementSibling;
  const s = Math.round((+input.value || 0) * (minutes ? 60 : 1)),
    values = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60];
  const labels = ['小时', '分钟', '秒'];
  openPicker(
    '<h2>' +
      esc(button.getAttribute('aria-label')) +
      '</h2><form id="durationForm" class="stack"><div class="three">' +
      labels
        .map(
          (label, i) =>
            '<div>' +
            field(
              'd' + i,
              label,
              values[i],
              'inputmode="numeric" type="number" min="0" max="' + (i ? 59 : 999) + '" required'
            ) +
            '<div class="wheel" role="group" aria-label="' +
            label +
            '滚动列表">' +
            Array.from({ length: i ? 60 : 100 }, (_, k) =>
              btn(String(k), 'wheelValue(' + i + ',' + k + ')', k === values[i] ? 'active' : '')
            ).join('') +
            '</div></div>'
        )
        .join('') +
      '</div><div class="pair">' +
      btn('未设置', 'chooseOption(0)') +
      '<button class="primary">应用</button></div></form>'
  );
  all('#picker .wheel').forEach((w) => {
    const a = w.querySelector('.active');
    if (a) w.scrollTop = a.offsetTop - w.offsetTop;
  });
  choice = () => {
    $('#picker').close();
    setChoice(input, '', '未设置');
  };
  $('#durationForm').onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target),
      v = +f.get('d0') * 3600 + +f.get('d1') * 60 + +f.get('d2');
    $('#picker').close();
    setChoice(input, v ? (minutes ? v / 60 : v) : '', durationText(v));
  };
}
function wheelValue(i, k) {
  const form = $('#durationForm'),
    input = form.elements['d' + i];
  input.value = k;
  [...all('#picker .wheel')[i].children].forEach((b) => b.classList.toggle('active', +b.textContent === k));
}
let ingredientMatches = [];
function suggest(el, i) {
  const q = el.value.trim(),
    target = $('#suggest' + i);
  if (!target) return;
  const frequent = db.recipes.flatMap((r) => r.ingredients.map((v) => v.name));
  const source = [
    ...new Set([
      ...frequent,
      ...(q
        ? [...Object.keys(alias), ...foodArtNames]
        : ['鸡蛋', '鸡腿', '米饭', '番茄', '油', '盐', '蒜', '生抽']),
    ]),
  ];
  ingredientMatches = source.filter((k) => !q || k.includes(q) || canonical(k).includes(q)).slice(0, 8);
  target.innerHTML = ingredientMatches
    .map((n, j) =>
      btn(
        esc(n) + (canonical(n) !== n ? ' · ' + esc(canonical(n)) : ''),
        'chooseIngredient(' + i + ',' + j + ')',
        'small'
      )
    )
    .join('');
  const hint = $('#pref' + i);
  if (hint) hint.innerHTML = preferenceHint(q);
}
function chooseIngredient(i, j) {
  const el = $('#editor').elements['ingredient' + i];
  el.value = ingredientMatches[j];
  $('#suggest' + i).innerHTML = '';
  $('#pref' + i).innerHTML = preferenceHint(el.value);
  saveDraft();
}

;
const prefKinds = ['不喜欢的食材', '不用的调味料', '优先替代', '食物过敏'];
const ingredientsOf = (text) =>
  String(text || '')
    .split(/[、,，；;\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
function preferencesUI() {
  return (
    cut('个人饮食偏好') +
    '<p class="meta">建议保留原食材。过敏项会独立提示，烹饪前需核对配料及交叉接触。</p>' +
    (db.preferences || [])
      .map(
        (p, i) =>
          '<div class="panel bar"><span class="grow">' +
          esc(p.kind) +
          ' · ' +
          esc(p.name) +
          (p.alt ? '<br><small>' + esc(p.alt) + '</small>' : '') +
          '</span>' +
          btn('编辑', 'prefEdit(' + i + ')', 'plain') +
          ib('x', '删除偏好', 'prefRemove(' + i + ')') +
          '</div>'
      )
      .join('') +
    btn('添加饮食偏好', 'prefEdit(-1)', 'sp')
  );
}
function prefEdit(i) {
  const p = db.preferences?.[i] || {};
  modal(
    '<h2>饮食偏好</h2><form id="prefForm" class="stack">' +
      brandedSelect('kind', '偏好类型', prefKinds, p.kind) +
      field('name', '食材名称（可用顿号分隔）', p.name, 'required maxlength="120"') +
      field('alt', '优先替代食材', p.alt, 'maxlength="120"') +
      ta('note', '个人说明', p.note, 'maxlength="400"') +
      '<button class="primary">保存</button></form>'
  );
  $('#prefForm').onsubmit = (e) => {
    e.preventDefault();
    const p = Object.fromEntries(new FormData(e.target));
    if (!ingredientsOf(p.name).length) return;
    db.preferences ??= [];
    if (i < 0) db.preferences.push(p);
    else db.preferences[i] = p;
    save();
    closeModal();
    render();
  };
}
function prefRemove(i) {
  db.preferences.splice(i, 1);
  save();
  render();
}
const roleNotes = {
  料酒: '若只用于增香，可酌情省略。腌料需要补液时可少量用水，先试味。',
  陈皮: '若只用于提香，可酌情省略，汤的陈皮香会减弱。',
  盐: '先核对调味、腌制和发酵用途。腌制或保存配方不能直接减量。',
  鸡蛋: '先核对是否用于粘结、乳化或膨松，按菜谱用途选择替代。',
  白糖: '先核对是否用于上色、发酵或凝固，不能只按甜度判断。',
  油: '先核对传热、乳化或口感需求。煎炸用油和拌菜用油需要分别考虑。',
};
const allergenGroups = {
  蛋: ['鸡蛋', '鸭蛋', '咸蛋黄', '蛋黄', '蛋白'],
  奶: ['牛奶', '乳粉', '奶粉', '奶酪', '黄油', '淡奶油', '炼乳', '酸奶', '乳清', '酪蛋白'],
  大豆: ['黄豆', '豆腐', '酱油', '生抽', '老抽', '豆浆'],
  小麦: ['面粉', '意面', '面条', '吐司', '面包', '小麦粉'],
  花生: ['花生', '花生酱', '花生油'],
  芝麻: ['芝麻', '白芝麻', '黑芝麻', '香油', '芝麻油'],
  虾: ['虾', '虾仁', '虾皮', '虾酱'],
  贝类: ['蛤蜊', '蚝油', '牡蛎', '扇贝'],
};
function preferenceHint(name) {
  if (!name?.trim()) return '';
  const n = canonical(name),
    normName = name.replace(/\s+/g, '');
  const hits = (db.preferences || []).filter((p) =>
    ingredientsOf(p.name).some((x) => {
      if (canonical(x) === n) return true;
      if (p.kind !== '食物过敏') return false;
      const key = Object.keys(allergenGroups).find((k) => k === x || allergenGroups[k].includes(x));
      return normName.includes(x) || !!allergenGroups[key]?.some((a) => normName.includes(a) || n === a);
    })
  );
  return hits
    .map((p) =>
      p.kind === '食物过敏'
        ? '<small class="pref-alert"><strong>过敏核对</strong> · ' +
          esc(p.name) +
          (p.note ? ' · ' + esc(p.note) : '') +
          '。确认原料、调味配料与交叉接触安全后再制作。</small>'
        : '<small class="pref-hint">' +
          esc(p.kind) +
          ' · ' +
          esc(p.name) +
          (p.alt ? '，可考虑 ' + esc(p.alt) : '') +
          '。' +
          esc(roleNotes[n] || '先核对它在调味、质地或结构中的作用，再决定是否替换或省略。') +
          (p.note ? ' ' + esc(p.note) : '') +
          '</small>'
    )
    .join('');
}

;
let audioCtx,
  lastTap = 0,
  activeTone = null;
function unlock(create = true) {
  try {
    if (!audioCtx && create) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx?.state !== 'running') audioCtx?.resume().catch(() => {});
  } catch {}
}
let soundSequence = 0;
function beep(alarm = false, kind = 'tap', preview = false) {
  const ctx = audioCtx;
  if (!ctx || !db || document.hidden) return;
  if (ctx.state === 'running') {
    soundSequence++;
    return playTone(alarm, kind, preview);
  }
  const key = ++soundSequence;
  ctx
    .resume()
    .then(() => {
      if (key === soundSequence && ctx.state === 'running') playTone(alarm, kind, preview);
    })
    .catch(() => {});
}
function playTone(alarm = false, kind = 'tap', preview = false) {
  if (!db || document.hidden) return;
  const channel = alarm ? 'alarm' : 'sound',
    volume = (+db[channel] || 0) / 100;
  if (!volume || (!preview && db[channel + 'On'] === false) || !audioCtx) return;
  if (!alarm && ((!preview && kind !== 'done' && performance.now() - lastTap < 105) || activeTone?.alarm))
    return;
  if (alarm && activeTone?.alarm && kind === 'three') return;
  if (!alarm) lastTap = performance.now();
  const notes =
    kind === 'three'
      ? [880]
      : alarm
        ? [880, 1046]
        : kind === 'done'
          ? [494, 659]
          : kind === 'start'
            ? [526, 704]
            : [620];
  if (activeTone) activeTone.stop();
  const now = audioCtx.currentTime,
    nodes = [];
  let token = {
    alarm,
    stop: () =>
      nodes.forEach((o) => {
        try {
          o.stop();
        } catch {}
      }),
  };
  activeTone = token;
  notes.forEach((f, i) => {
    const start = now + i * 0.15,
      end = start + (alarm ? 0.12 : 0.105);
    const o = audioCtx.createOscillator(),
      g = audioCtx.createGain();
    nodes.push(o);
    o.type = 'sine';
    o.frequency.setValueAtTime(f, start);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(volume * (alarm ? 0.48 : 0.52), start + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, end);
    o.connect(g).connect(audioCtx.destination);
    o.start(start);
    o.stop(end + 0.01);
    o.onended = () => {
      o.disconnect();
      g.disconnect();
      if (i === notes.length - 1 && activeTone === token) activeTone = null;
    };
  });
}
document.addEventListener(
  'click',
  (e) => {
    unlock();
    if (
      e.target.closest('button:not(:disabled),.file') &&
      !e.target.closest(
        '[data-silent],#salt,[onclick*="startTimer"],[onclick*="startStep"],[onclick*="timerAct"]'
      )
    )
      beep();
  },
  true
);
document.addEventListener('change', (e) => {
  if (e.target.matches('input[type=checkbox]')) {
    unlock();
    beep();
  }
});
function soundControls() {
  return (
    ['sound', 'alarm']
      .map((k, i) => {
        const t = i ? '计时器音效' : '交互音效';
        return (
          '<section class="panel">' +
          '<label class="line"><input type="checkbox" ' +
          (db[k + 'On'] === false ? '' : 'checked') +
          ' onchange="db.' +
          k +
          'On=this.checked;save()">' +
          t +
          '</label>' +
          '<div class="line">' +
          field(
            k,
            '音量',
            db[k],
            'type="range" min="0" max="100" onchange="db.' + k + '=+this.value;save()"'
          ) +
          btn('试听', 'unlock();beep(' + !!i + ",'preview',true)", '', 'data-silent') +
          '</div></section>'
        );
      })
      .join('') +
    '<label class="line sp"><input type="checkbox" ' +
    (db.reduceMotion ? 'checked' : '') +
    ' onchange="db.reduceMotion=this.checked;save();theme()">减少动画</label>'
  );
}
const clock = (seconds) => {
  const s = Math.max(0, Math.ceil(seconds || 0)),
    p = (n) => String(n).padStart(2, '0');
  return (s >= 3600 ? p(Math.floor(s / 3600)) + ':' : '') + p(Math.floor(s / 60) % 60) + ':' + p(s % 60);
};
const left = (t) => (t.end ? Math.max(0, Math.ceil((t.end - Date.now()) / 1000)) : t.left);
const timerFor = (key) => db.timers.find((t) => t.key === key);
function stageSnapshot(t) {
  if (!t.phases?.length) return null;
  const index = Math.max(0, Math.min(t.phases.length - 1, Number.isInteger(t.phase) ? t.phase : 0));
  const later = t.state === 'done' ? [] : t.phases.slice(index + 1);
  const current = t.phases[index];
  const remaining =
    t.state === 'done' ? 0 : Math.max(0, left(t) || 0) + later.reduce((n, p) => n + (Number(p.sec) || 0), 0);
  const manual = t.state === 'done' ? 0 : (!+current.sec ? 1 : 0) + later.filter((p) => !+p.sec).length;
  return { index, later, current, remaining, manual };
}
function phaseSummary(t) {
  const info = stageSnapshot(t);
  if (!info) return '';
  const { index, later, current, remaining } = info,
    done = t.state === 'done',
    waiting = t.state === 'waiting';
  const label = done ? '完成' : waiting ? '等待确认' : t.end ? '进行中' : '已暂停';
  return (
    '<div class="timer-summary"><div class="bar"><b>' +
    (index + 1) +
    ' / ' +
    t.phases.length +
    ' · ' +
    esc(current.text) +
    '</b><small>' +
    label +
    '</small></div>' +
    '<div class="time-pair"><div><small>本阶段</small>' +
    (waiting
      ? '<b class="red">待确认</b>'
      : '<b class="clock" data-clock="' + t.id + '">' + clock(left(t)) + '</b>') +
    '</div><div><small>总剩余</small><b data-total-clock="' +
    t.id +
    '">' +
    clock(remaining) +
    '</b></div></div>' +
    (t.key && t.key.startsWith(id + ':') && get()?.steps[+t.key.split(':')[1]]?.phases?.[index]
      ? showStep({ ...get().steps[+t.key.split(':')[1]].phases[index], text: '' })
      : '') +
    '<progress aria-label="阶段进度" max="' +
    t.phases.length +
    '" value="' +
    (index + (done ? 1 : 0)) +
    '"></progress>' +
    (later.length ? '<small>下一步 · ' + esc(later[0].text) + '</small>' : '') +
    '<details><summary>完整阶段列表</summary><ol class="rail">' +
    t.phases
      .map(
        (p, i) =>
          '<li class="' +
          (done || i < index ? 'past' : i === index ? 'now' : 'later') +
          '">' +
          icon(+p.sec ? 'time' : 'checkStage') +
          '<span>' +
          esc(p.text) +
          '</span><small>' +
          (+p.sec ? clock(+p.sec) : '手动确认') +
          '</small></li>'
      )
      .join('') +
    '</ol></details></div>'
  );
}
function timerControls(t, compact = false) {
  return (
    '<div class="timer-controls ' +
    (compact ? 'compact' : '') +
    '" data-timer="' +
    t.id +
    '">' +
    (t.phases?.length
      ? phaseSummary(t)
      : '<b class="clock" data-clock="' + t.id + '">' + clock(left(t)) + '</b>') +
    '<div class="row actions">' +
    (t.state === 'waiting'
      ? btn('重置', "timerAct('" + t.id + "','reset')") +
        btn('确认完成 · 下一阶段', "timerAct('" + t.id + "','next')", 'primary')
      : btn(t.end ? '暂停' : left(t) ? '继续' : '重新开始', "timerAct('" + t.id + "','toggle')") +
        btn('重置', "timerAct('" + t.id + "','reset')") +
        btn('+1 分', "timerAct('" + t.id + "','extend')")) +
    (t.phases?.length &&
    t.state !== 'done' &&
    (t.end || !t.rang || (t.state === 'waiting' && !+t.phases[t.phase].sec))
      ? btn('跳过阶段', "timerAct('" + t.id + "','skip')", 'plain')
      : '') +
    btn('取消', "timerAct('" + t.id + "','cancel')") +
    '</div>' +
    (!t.phases?.length && t.state === 'done' ? '<p class="meta">已结束</p>' : '') +
    '</div>'
  );
}
function timerUI() {
  return (
    (page === 'cook' ? cut('计时器') : back() + title('TIMERS', '多计时器')) +
    '<form class="stack" onsubmit="addTime(event)">' +
    field('label', '名称', '', 'placeholder="厨房计时"') +
    '<div class="pair">' +
    durField('timerSeconds', '时长', 300) +
    '<button class="primary">启动</button></div></form>' +
    '<p class="meta sp">锁屏或后台时 iOS 可能暂停网页与声音，返回时按实际时间校准。</p>' +
    '<div id="allTimers">' +
    timerList() +
    '</div>'
  );
}
function timerList() {
  return db.timers
    .map(
      (t) =>
        '<section class="panel"><b>' + esc(t.baseName || t.name) + '</b>' + timerControls(t) + '</section>'
    )
    .join('');
}
function addTime(e) {
  e.preventDefault();
  const f = new FormData(e.target);
  startTimer(f.get('label') || '厨房计时', +f.get('timerSeconds'));
}
function startTimer(name, duration, key, phases) {
  if (key && timerFor(key)) return;
  if (!(duration > 0) && !phases?.length) return notice('请先设置计时时长');
  unlock();
  beep(false, 'start');
  if (page !== 'cook') saltAction('prep');
  const t = {
    id: uid(),
    name,
    duration: duration || 1,
    end: duration ? Date.now() + duration * 1000 : 0,
    left: duration,
    key,
    ...(phases ? { phases, phase: 0, baseName: name } : {}),
  };
  if (phases?.length) initPhase(t, 0);
  else if (!duration) t.state = 'waiting';
  db.timers.push(t);
  save();
  updateTimerRegions();
}
function initPhase(t, index) {
  const p = t.phases[index];
  t.phase = index;
  delete t.warned;
  t.duration = +p.sec || 1;
  t.left = +p.sec || 0;
  t.name = t.baseName + ' · ' + (index + 1) + '/' + t.phases.length + ' ' + p.text;
  t.end = +p.sec ? Date.now() + p.sec * 1000 : 0;
  t.state = +p.sec ? '' : 'waiting';
  t.rang = false;
}
async function timerAct(id, action) {
  const t = db.timers.find((t) => t.id === id);
  if (!t) return;
  unlock();
  beep();
  if (['cancel', 'reset', 'skip'].includes(action)) {
    const oldPhase = t.phase,
      oldState = t.state;
    if (
      !(await ask(
        { cancel: '取消这项计时？', reset: '重置计时并返回起点？', skip: '跳过当前阶段？' }[action]
      ))
    )
      return;
    if (!db.timers.includes(t) || oldPhase !== t.phase || oldState !== t.state)
      return notice('计时状态已变化，请重新操作');
  }
  if (actor.host?.id === 'barSalt') stopVisit();
  clearAlarm(id);
  const v = left(t);
  t.rang = false;
  delete t.warned;
  if (action === 'cancel') db.timers = db.timers.filter((x) => x !== t);
  if (action === 'toggle' && t.state === 'done' && t.phases?.length) {
    initPhase(t, 0);
  } else if (action === 'toggle') {
    if (t.end) {
      t.end = 0;
      t.left = v;
    } else {
      t.end = Date.now() + (v || t.duration) * 1000;
      t.state = '';
    }
  }
  if (action === 'reset' && t.phases?.length) {
    initPhase(t, 0);
    if (t.end) t.end = 0;
  } else if (action === 'reset') {
    t.end = 0;
    t.left = t.duration;
    t.state = '';
  }
  if (action === 'extend') {
    if (t.end || !v) t.end = Date.now() + (v + 60) * 1000;
    else t.left = v + 60;
    t.state = '';
  }
  if (action === 'next' || action === 'skip') {
    if (t.phase + 1 < t.phases.length) {
      initPhase(t, t.phase + 1);
      if (page !== 'cook') saltAction('prep');
    } else {
      t.state = 'done';
      t.rang = true;
      t.end = 0;
      t.left = 0;
    }
  }
  save();
  updateTimerRegions();
}
function startStep(i, seconds) {
  if (timerFor(id + ':' + i)) return;
  const r = get(),
    s = r.steps[i],
    phases = s.phases?.length ? s.phases.map(({ text, sec }) => ({ text, sec })) : null;
  const key = r.id + ':' + i;
  startTimer(r.name + ' · 步骤 ' + (i + 1), phases ? +phases[0].sec || 0 : +seconds || +s.sec, key, phases);
}
function stepRegion(i) {
  const s = get().steps[i];
  return (
    (s.phases?.length && !timerFor(id + ':' + i)
      ? '<details class="stage-guide" ' +
        (!s.text ? 'open' : '') +
        '><summary>' +
        s.phases.length +
        ' 个阶段 · ' +
        clock(knownSeconds({ steps: [s] })) +
        '</summary>' +
        s.phases
          .map(
            (p, j) =>
              '<div class="guide-row"><small>' +
              (j + 1) +
              ' · ' +
              (+p.sec ? clock(p.sec) : '手动确认') +
              '</small>' +
              showStep(p) +
              '</div>'
          )
          .join('') +
        '</details>'
      : '') +
    '<div class="step-actions">' +
    stepButtons(i) +
    '</div>'
  );
}
function stepButtons(i) {
  const s = get().steps[i],
    key = id + ':' + i,
    t = timerFor(key);
  const setup =
    !s.phases?.length && potentialPlan(s, get()) ? btn('核对阶段计时', 'planStep(' + i + ')', 'sp') : '';
  if (t)
    return (
      timerControls(t, true) +
      setup +
      (s.phases?.length &&
      JSON.stringify(t.phases) !== JSON.stringify(s.phases.map(({ text, sec }) => ({ text, sec })))
        ? btn('改用已保存阶段', 'replaceClock(' + i + ')', 'primary sp')
        : '')
    );
  if (s.phases?.length) return btn(icon('time') + ' 开始阶段计时', 'startStep(' + i + ')');
  if (+s.sec > 0) return btn(icon('time') + ' ' + clock(s.sec), 'startStep(' + i + ')') + setup;
  if (setup) return setup;
  const m = s.text.match(/(\d+)\s*[-–~至]\s*(\d+)\s*分钟/);
  return m
    ? '<div class="row">' +
        [m[1], m[2]].map((v) => btn(v + ' 分钟', 'startStep(' + i + ',' + v * 60 + ')')).join('') +
        '</div>'
    : '';
}
function updateTimerRegions() {
  showUpdate();
  // Patch only timer controls while someone is typing, reading or checking ingredients.
  if (page === 'timers' && $('#allTimers')) $('#allTimers').innerHTML = timerList();
  all('[data-step-timer]').forEach((el) => (el.innerHTML = stepRegion(+el.dataset.stepTimer)));
  all('[data-free-timers]').forEach((el) => (el.innerHTML = freeTimerList()));
  const bar = $('#timerbar'),
    active = db.timers.filter((t) => t.end || !t.rang || t.state === 'waiting');
  if (bar) {
    bar.hidden = !active.length;
    const first = active.find((t) => t.state === 'waiting') || active.find((t) => t.end) || active[0];
    const ph = first && stageSnapshot(first);
    $('#barName').textContent = first
      ? (ph ? ph.index + 1 + '/' + first.phases.length + ' ' + ph.current.text : first.name) +
        ' · ' +
        active.length +
        ' 个计时'
      : '';
    $('#timerbar').classList.toggle('phased', !!ph);
    $('#barTotal').textContent = ph ? clock(ph.remaining) : '';
    $('#barTotal').dataset.totalClock = ph ? first.id : '';
    $('#barClock').textContent = first ? (first.state === 'waiting' ? '待确认' : clock(left(first))) : '';
    if (first) $('#barClock').dataset.clock = first.state === 'waiting' ? '' : first.id;
    document.body.classList.toggle('has-timer', !bar.hidden);
    $('#salt').classList.toggle(
      'counting',
      active.some((t) => t.end)
    );
  }
}
function freeTimerList() {
  return db.timers
    .filter((t) => !t.key)
    .map(
      (t) =>
        '<section class="panel"><b>' + esc(t.baseName || t.name) + '</b>' + timerControls(t) + '</section>'
    )
    .join('');
}
function ring(t) {
  let a = $('#alarm');
  if (!a) {
    a = document.createElement('aside');
    a.id = 'alarm';
    a.setAttribute('role', 'status');
    a.innerHTML = '<div class="salt-with-scene"><div data-alarm-list></div>' + saltSlot('timer') + '</div>';
    $('#app').before(a);
  }
  const msg = t.state === 'waiting' ? '阶段到时，确认后继续' : '计时结束';
  const notices = a.querySelector('[data-alarm-list]');
  const old = [...notices.children].find((el) => el.dataset.notice === t.id);
  if (old) old.remove();
  notices.insertAdjacentHTML(
    'beforeend',
    '<div class="bar" data-notice="' +
      esc(t.id) +
      '"><span class="grow">' +
      esc(t.name) +
      ' · ' +
      msg +
      '</span>' +
      btn(
        '知道了',
        'let a=this.parentNode.parentNode;this.parentNode.remove();if(!a.children.length)a.closest("#alarm").remove()'
      ) +
      '</div>'
  );
}
function tick() {
  if (!db) return;
  let changed = false;
  const vals = new Map();
  const totals = new Map();
  for (let t of db.timers) {
    const v = left(t);
    vals.set(t.id, clock(v));
    const phase = stageSnapshot(t);
    if (phase) totals.set(t.id, clock(phase.remaining));
    if (!t.end) continue;
    if (v > 0 && v <= 3 && t.warned !== v && !document.hidden) {
      t.warned = v;
      beep(true, 'three');
    }
    if (v === 0) {
      const next = t.phases?.[t.phase + 1];
      t.end = 0;
      t.left = 0;
      t.rang = true;
      t.state = next ? 'waiting' : 'done';
      if (next && !+next.sec) initPhase(t, t.phase + 1);
      changed = true;
      if (!document.hidden) {
        beep(true, 'done');
      }
      ring(t);
      if (!document.hidden) changed = 'alarm';
    }
  }
  if (changed) {
    save();
    updateTimerRegions();
    if (changed === 'alarm') saltAction('alert');
    return;
  }
  all('[data-clock], [data-total-clock]').forEach((el) => {
    const v = el.dataset.totalClock ? totals.get(el.dataset.totalClock) : vals.get(el.dataset.clock);
    if (v && el.textContent !== v) el.textContent = v;
  });
}

;
const holdNames = { marinate: '腌制时间', chill: '冷藏时间', rest: '静置时间' };
function stepPath(v, index) {
  const indices = String(index).split('-').map(Number);
  return indices.length === 1 ? v.steps[indices[0]] : v.steps[indices[0]].phases[indices[1]];
}
const temperatureLabels = { ovenC: '烤箱设定', coreC: '食物中心', chillC: '冷藏条件' };
function tempValid(s) {
  return Object.keys(temperatureLabels).every(
    (k) => s[k] === '' || s[k] == null || (Number.isFinite(+s[k]) && +s[k] >= -80 && +s[k] <= 550)
  );
}
function stageFields(v, index, phase = false) {
  return (
    ta('text' + index, phase ? '阶段操作' : '做法', v.text) +
    '<div class="pair">' +
    pickerField('heat' + index, '火候或条件', v.heat, 'condition') +
    durField('sec' + index, '时间', v.sec) +
    '</div>' +
    '<details ' +
    (Object.keys(temperatureLabels).some((k) => v[k] !== '' && v[k] != null) ? 'open' : '') +
    '><summary>温度详情</summary><div class="matrix">' +
    Object.entries(temperatureLabels)
      .map(([k, l]) =>
        field(
          k + index,
          l + ' / °C',
          v[k],
          'inputmode="decimal" type="number" min="-80" max="550" step="any"'
        )
      )
      .join('') +
    '</div></details>' +
    upload(phase ? '阶段图片' : '步骤图片', index, v)
  );
}
function stepFields() {
  return draft.steps
    .map(
      (v, i) =>
        '<section class="panel"><div class="bar"><b>STEP ' +
        (i + 1) +
        '</b><div>' +
        (i ? btn('上移', "alter('steps'," + i + ',true)', 'plain') : '') +
        ib('x', '删除步骤', "alter('steps'," + i + ')') +
        '</div></div>' +
        stageFields(v, i) +
        '<details class="advanced" ' +
        (v.phases?.length ? 'open' : '') +
        '><summary>高级计时设置</summary>' +
        (v.phases || [])
          .map(
            (p, j) =>
              '<div class="phase-edit paper"><div class="bar"><b>阶段 ' +
              (j + 1) +
              '</b><div>' +
              (j ? btn('上移', 'alterPhase(' + i + ',' + j + ',true)', 'plain') : '') +
              ib('x', '删除阶段', 'alterPhase(' + i + ',' + j + ')') +
              '</div></div>' +
              stageFields(p, i + '-' + j, true) +
              '</div>'
          )
          .join('') +
        (v.phases?.length
          ? btn('＋ 增加阶段', 'alterPhase(' + i + ',-1)', 'sp')
          : btn('设置多阶段计时', 'splitExistingStep(' + i + ')', 'sp')) +
        '</details></section>'
    )
    .join('');
}
function splitExistingStep(i) {
  if (!readDraft()) return;
  const v = draft.steps[i];
  if (v.phases?.length) return alterPhase(i, -1);
  if (!v.text) {
    notice('先写下第一段操作。');
    return;
  }
  const first = { text: v.text };
  for (const k of ['heat', 'sec', 'photo', ...Object.keys(temperatureLabels)]) {
    if (v[k] !== undefined) {
      first[k] = v[k];
      delete v[k];
    }
  }
  v.phases = [first, { text: '' }];
  markRecipeDraft();
  $('#steps').innerHTML = stepFields();
  saveDraft();
}
function alterPhase(i, j, up = false) {
  if (!readDraft()) return;
  markRecipeDraft();
  const p = (draft.steps[i].phases ??= []);
  if (j < 0) p.push({ text: '' });
  else if (up) [p[j - 1], p[j]] = [p[j], p[j - 1]];
  else p.splice(j, 1);
  $('#steps').innerHTML = stepFields();
  saveDraft();
}
function readStage(v, kIndex, val) {
  for (const k of Object.keys(temperatureLabels)) {
    const v0 = val(k + kIndex);
    v[k] = v0 === '' ? '' : +v0;
  }
  Object.assign(v, { text: val('text' + kIndex), heat: val('heat' + kIndex), sec: val('sec' + kIndex) });
}
function validatePhases(s) {
  return (
    !s.phases ||
    (Array.isArray(s.phases) &&
      s.phases.every(
        (p) =>
          p &&
          typeof p.text === 'string' &&
          (!p.photo || imgOK(p.photo)) &&
          tempValid(p) &&
          (!p.sec || (Number.isFinite(+p.sec) && +p.sec >= 0))
      ))
  );
}
function showStep(s) {
  return (
    '<span class="pre">' +
    esc(s.text) +
    '</span>' +
    (s.heat ? '<p class="meta red">' + esc(s.heat) + '</p>' : '') +
    Object.entries(temperatureLabels)
      .filter(([k]) => s[k] !== '' && s[k] != null)
      .map(([k, l]) => '<p class="meta red">' + l + ' · ' + esc(s[k]) + ' °C</p>')
      .join('') +
    (s.photo ? pic(s.photo, 'photo') : '')
  );
}
function stepText(s, i) {
  return showStep(s) + '<div class="step-timer" data-step-timer="' + i + '">' + stepRegion(i) + '</div>';
}
function ingredientField(v, i) {
  return (
    '<div class="ingredient-editor panel"><div class="bar">' +
    cb('season' + i, '调味料', v.season) +
    ib('x', '删除食材', "alter('ingredients'," + i + ')') +
    '</div>' +
    field(
      'ingredient' + i,
      '食材名称',
      v.name,
      'autocomplete="off" onfocus="suggest(this,' + i + ')" oninput="suggest(this,' + i + ')"'
    ) +
    '<div class="row suggestions" id="suggest' +
    i +
    '"></div><div id="pref' +
    i +
    '">' +
    preferenceHint(v.name) +
    '</div>' +
    '<div class="pair">' +
    field('amount' + i, '数量或范围', v.amount, 'placeholder="5–10 或 适量"') +
    field('unit' + i, '单位', v.unit, 'placeholder="g、片、汤匙…"') +
    '</div>' +
    field('amountNote' + i, '用量说明', v.amountNote, 'placeholder="可选"') +
    field('alt' + i, '替换材料、比例和影响', v.alt) +
    nutritionFields(v, i) +
    '</div>'
  );
}
function formatQuantity(v, k) {
  const amount = String(v.amount ?? '').trim(),
    unit = String(v.unit ?? '').trim();
  const fraction = amount.match(/^(\d+)\/(\d+)$/);
  const q =
    fraction && +fraction[2]
      ? k === 1
        ? amount
        : round((fraction[1] / fraction[2]) * k)
      : scaled(amount, k);
  const shown = String(q).toLowerCase().endsWith(unit.toLowerCase()) ? q : q + unit;
  return shown + (v.amountNote ? ' · ' + v.amountNote : '');
}
function importReviewNotes(r) {
  const missing = [
    !r.name && '菜名',
    !r.category && '分类',
    !r.cuisine && '菜系',
    !r.servings && '份量',
    !r.ingredients.length && '食材',
    !r.steps.length && '步骤',
  ].filter(Boolean);
  return (
    '<div class="paper"><b>导入预览</b><p>' +
    r.steps.length +
    ' 步 · ' +
    (knownSeconds(r) ? '已明确计时 ' + round(knownSeconds(r) / 60) + ' 分钟' : '计时未设置') +
    ' · ' +
    (r.records?.length || 0) +
    ' 条记录</p><p class="meta">' +
    (missing.length ? '待补全 · ' + missing.join('、') : '请核对用量、火候和时间') +
    '</p>' +
    (r.review?.length
      ? '<p class="meta red">请核对下面 ' +
        r.review.length +
        ' 项原文。</p><ul>' +
        r.review.map((v) => '<li>' + esc(v) + '</li>').join('') +
        '</ul>'
      : '') +
    r.ingredients.map((v) => preferenceHint(v.name)).join('') +
    '</div>'
  );
}

;
const dishCatalog = Object.freeze({
  日式咖喱饭: 'dish-curry.png',
  蜂蜜烤鸡翅: 'dish-wings.png',
});
function defaultDish(name) {
  if (/咖[喱哩]/.test(name) && /饭|咖[喱哩]鸡/.test(name)) return dishCatalog['日式咖喱饭'];
  if (/鸡翅|中翅|翅中/.test(name) && /烤|蜂蜜|蜜汁/.test(name)) return dishCatalog['蜂蜜烤鸡翅'];
  return '';
}
function recipeArt(r) {
  if (r.illustration) return r.illustration;
  if (r.defaultIllustration) return defaultDish(r.name);
  const linked = db.links[r.id];
  if (linked && Object.hasOwn(dishCatalog, linked)) return dishCatalog[linked];
  if (linked && Object.hasOwn(db.art, linked)) return db.art[linked];
  if (linked && Object.hasOwn(ART, linked)) return artSrc(linked);
  if (Object.hasOwn(db.art, r.name)) return db.art[r.name];
  return defaultDish(r.name);
}
const dishImageTypes = ['image/png', 'image/webp'];
const dishImageURL = (s) =>
  typeof s === 'string' && /^data:image\/(?:png|webp);base64,[A-Za-z0-9+/]+={0,2}$/i.test(s);
function dishMediaType(bytes) {
  if (bytes.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every((x, i) => bytes[i] === x))
    return 'image/png';
  if (
    bytes.length >= 16 &&
    String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF' &&
    String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP'
  )
    return 'image/webp';
  return '';
}
async function importDishImage(file) {
  assert(file?.size > 0 && file.size <= 12 * 1024 * 1024, '插画需小于或等于 12 MB');
  const mime = dishMediaType(new Uint8Array(await file.slice(0, 32).arrayBuffer()));
  assert(dishImageTypes.includes(mime), '请选择有效的 PNG 或 WebP 插画');
  const url = URL.createObjectURL(new Blob([file], { type: mime }));
  try {
    const im = new Image();
    im.src = url;
    await im.decode();
    assert(im.naturalWidth * im.naturalHeight <= 16000000, '插画像素总数需小于或等于 1600 万');
    if (Math.max(im.naturalWidth, im.naturalHeight) <= 1440) {
      return await new Promise((ok, no) => {
        const reader = new FileReader();
        reader.onload = () => ok(reader.result);
        reader.onerror = () => no(reader.error);
        reader.readAsDataURL(new Blob([file], { type: mime }));
      });
    }
    const size = 1440 / Math.max(im.naturalWidth, im.naturalHeight);
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(im.naturalWidth * size));
    c.height = Math.max(1, Math.round(im.naturalHeight * size));
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    // PNG fallback preserves transparency where WebP encoding is unavailable.
    return c.toDataURL(mime, 0.9);
  } finally {
    URL.revokeObjectURL(url);
  }
}
function artSelect() {
  const r = get();
  modal(
    '<h2>成品插画</h2>' +
      (recipeArt(r) ? pic(recipeArt(r), 'photo') : '<p class="meta">还没有专属插画</p>') +
      '<div class="row">' +
      fileInput('上传或替换插画', '.png,.webp,image/png,image/webp', 'writeDishIllustration(this.files[0])') +
      btn('恢复默认插画', "setDishIllustration('',true)") +
      '</div>' +
      '<details><summary>选用已有插画</summary><div class="scroll-options">' +
      dishChoices()
        .map((name, i) => btn(esc(name), 'chooseExistingDish(' + i + ')'))
        .join('') +
      '</div></details>' +
      (defaultDish(r.name) ? '' : '<p class="meta">这道菜暂无对应定稿。恢复默认后留空。</p>')
  );
}
function dishChoices() {
  return [...new Set([...Object.keys(dishCatalog), ...dishArtNames, ...Object.keys(db.art)])];
}
function chooseExistingDish(i) {
  const name = dishChoices()[i];
  if (name) setDishIllustration('', false, name);
}
async function writeDishIllustration(file) {
  if (!file) return;
  const recipeId = id;
  try {
    const data = await importDishImage(file);
    if (page === 'detail' && id === recipeId) await setDishIllustration(data);
  } catch (e) {
    notice(e.message || '插画读取失败');
  }
}
async function setDishIllustration(data, reset = false, name = '') {
  if (reset && !(await ask('恢复默认成品插画？成品照片会保留。'))) return;
  const r = get(),
    old = r.illustration,
    linked = db.links[r.id],
    oldDefault = r.defaultIllustration;
  if (data) r.illustration = data;
  else delete r.illustration;
  if (reset) {
    delete db.links[r.id];
    r.defaultIllustration = true;
  }
  if (name) {
    db.links[r.id] = name;
    r.defaultIllustration = false;
  }
  if (await save()) {
    closeModal();
    render();
    notice(data || name ? '插画已保存' : '已恢复默认');
  } else {
    if (old) r.illustration = old;
    else delete r.illustration;
    if (linked) db.links[r.id] = linked;
    else delete db.links[r.id];
    r.defaultIllustration = oldDefault;
  }
}
function dishUpload(r) {
  return (
    '<div class="stack"><label>成品插画 · PNG / WebP<input type="file" accept=".png,.webp,image/png,image/webp" onchange="draftIllustration(this)"></label>' +
    '<div id="dishDraft">' +
    dishDraftPreview(r) +
    '</div></div>'
  );
}
function dishDraftPreview(r) {
  return r.illustration
    ? pic(r.illustration, 'thumb') + btn('移除上传的插画', 'clearDraftIllustration()', 'plain')
    : '';
}
async function clearDraftIllustration() {
  if (!(await ask('移除草稿里的插画？'))) return;
  markRecipeDraft();
  delete draft.illustration;
  $('#dishDraft').innerHTML = '';
  saveDraft();
}
async function draftIllustration(el) {
  if (!el.files.length) return;
  const r = draft,
    form = el.form;
  form.dataset.loading = (+form.dataset.loading || 0) + 1;
  try {
    r.illustration = await importDishImage(el.files[0]);
    if (draft === r && form.isConnected) $('#dishDraft').innerHTML = dishDraftPreview(r);
  } catch (e) {
    notice(e.message || '插画读取失败');
  } finally {
    form.dataset.loading--;
    if (draft === r && form.isConnected && !+form.dataset.loading) saveDraft();
  }
}

;
const durationTokens = () =>
  /(\d+(?:\.\d+)?)\s*(小时|分钟|分(?!钟)|秒钟|秒|hours?|hrs?|minutes?|mins?|seconds?|secs?)/gi;
const stageWords = /^(?:提醒|取出|翻面|刷(?:蜂蜜|酱|油|蛋液)|涂(?:抹)?蜂蜜|手动确认)/;
const stageNext = /^(?:然后|随后|再|接着|继续|返回|取出后|放回)/;
const metadata = {
  菜名: 'name',
  名称: 'name',
  分类: 'category',
  菜系: 'cuisine',
  成品分量: 'yield',
  成品份量: 'yield',
  成品产量: 'yield',
  产量: 'yield',
  人数: 'servings',
  适用人数: 'servings',
  份量: 'servings',
  准备时间: 'prep',
  烹饪时间: 'cook',
  腌制时间: 'marinate',
  冷藏时间: 'chill',
  静置时间: 'rest',
  成品净重: 'weight',
  来源: 'source',
};
const sections = {
  食材: 'ing',
  用料: 'ing',
  原料: 'ing',
  材料: 'ing',
  主料: 'ing',
  配料: 'ing',
  准备食材: 'ing',
  Ingredients: 'ing',
  调味料: 'season',
  调料: 'season',
  辅料: 'season',
  做法: 'step',
  步骤: 'step',
  制作: 'step',
  制作方法: 'step',
  制作步骤: 'step',
  烹饪步骤: 'step',
  Directions: 'step',
  Instructions: 'step',
  Method: 'step',
  小贴士: 'notes',
  备注: 'notes',
  说明: 'notes',
  替代说明: 'sub',
  替代: 'sub',
  替代方案: 'sub',
  可替代: 'sub',
};
const recipeHeads = [...Object.keys(metadata), ...Object.keys(sections)]
  .sort((a, b) => b.length - a.length)
  .join('|');
const headPattern = new RegExp(
  '^(?:[【\\[])?(' + recipeHeads + ')(?:[】\\]])?(?:\\s*[:：]\\s*(.*)|\\s*$)',
  'i'
);
const inlineHeads = new RegExp('(?<=\\s|[;；。])(?=(?:' + recipeHeads + ')\\s*[:：])', 'i');

function temperatureFields(text, warnings) {
  const result = {};
  const re =
    /(?:(食物中心温度|鸡肉中心温度|内部温度|中心温度|中心|内部|烤箱(?:设定|温度)?|冷藏(?:温度)?|冰箱(?:温度)?)\s*(?:调至|达到|至|为|设为|预热至|预热|[:：=])?\s*)?([-−]?\d+(?:\.\d+)?)\s*(?:°\s*C|℃|摄氏度)/gi;
  for (const m of text.matchAll(re)) {
    const prefix = text.slice(Math.max(0, m.index - 22), m.index);
    const label =
      m[1] ||
      (/(?:核心|中心|内部)(?:的?温度)?\s*(?:至少|达到|不低于|应为|到|需达)?\s*$/i.test(prefix)
        ? '中心'
        : /烤箱[^。；;]{0,12}(?:预热|设定|温度)[^。；;]{0,6}$/.test(prefix)
          ? '烤箱'
          : /(?:冷藏|冰箱)[^。；;]{0,5}$/.test(prefix)
            ? '冷藏'
            : '');
    if (/^[-–~至]\s*\d+/.test(text.slice(m.index + m[0].length)) || /\d+\s*[-–~至]\s*$/.test(prefix)) {
      warnings.push('温度范围需确认 · ' + text);
      continue;
    }
    const key = /中心|内部/.test(label)
      ? 'coreC'
      : /烤箱/.test(label)
        ? 'ovenC'
        : /冷藏|冰箱/.test(label)
          ? 'chillC'
          : '';
    if (!key) {
      warnings.push('温度用途未确认 · ' + text);
      continue;
    }
    const n = +m[2].replace('−', '-');
    if (result[key] != null && n !== result[key]) {
      warnings.push('同一阶段有多个温度 · ' + text);
      delete result[key];
    } else result[key] = n;
  }
  return result;
}
function stepFromText(text, warnings = []) {
  const heat = [
    ...new Set(
      text.match(
        /中大火|中小火|大火|中火|小火|微火|关火|上下火|上火|下火|热风|空气炸锅|水浴|冷藏|冷冻|室温静置|解冻/g
      ) || []
    ),
  ].join(' · ');
  const tokens = [...text.matchAll(durationTokens())];
  const timingRemainder =
    tokens.length > 1 ? text.slice(tokens[0].index + tokens[0][0].length, tokens.at(-1).index) : '';
  const uncertain = /\d\s*[-–—~至]\s*\d|约\s*\d|\d\s*(?:秒|分|小时)\s*左右/.test(text);
  const ungrouped = !!timingRemainder.replace(new RegExp(durationTokens().source, 'gi'), '').trim();
  const sec = uncertain || ungrouped ? '' : durationSeconds(text) || '';
  if (tokens.length && !sec) warnings.push('时长需确认 · ' + text);
  return { text, heat, sec, ...temperatureFields(text, warnings) };
}
function splitStep(text, warnings) {
  return text
    .replace(/(翻面|刷蜂蜜|刷蜜|刷酱)(?:后|并)?\s*(?=(?:再|继续|烤制?|煎|煮|蒸)\s*[^，。；]{0,8}\d)/g, '$1；')
    .replace(/((?:分钟|小时|秒钟|秒))\s*(?=翻面|刷蜂蜜|刷酱)/g, '$1；')
    .split(
      /\s*[。；;]\s*|[，,]\s*(?=(?:继续|提醒|取出|翻面|刷|涂|再(?:烤|蒸|煮|放)|接着|随后|然后|返回|放回|(?:烤|蒸|煮|煎)\s*\d))/
    )
    .map((x) => x.trim())
    .filter(Boolean)
    .map((x) => stepFromText(x, warnings));
}
function combineStep(stageList) {
  if (stageList.length === 1) return stageList[0];
  const overall = { text: '', phases: stageList };
  return overall;
}
// Structural pass. Explicit numbers delimit a step, not a line break.
const unknownValue =
  /^(?:未(?:称重|称量|记录|评分|设置|提供|知|填写|测量)|不详|未知|无记录|不确定|暂无|[-—]+)$/;
const logHeader = /^(?:实际)?(?:烹饪|制作|实做|烹调|实践|实操)记录(?:\s*\(.*?\))?\s*:?\s*(.*)$/;
const logKey =
  /^(制作次数|烹饪次数|实做次数|次数|制作日期|烹饪日期|实做日期|日期|评分|口味评分|实际(?:烹饪|煲汤|制作|煲制|烹调)?(?:时间|时长|用时)|实际耗时|制作耗时|记录备注|失败原因|改进备注|满意度)\s*[: ]\s*(.*)$/;
const suggestion = /^(?:建议|推荐|参考|可选|提示|预计|估计|可根据|也可|可以考虑)/;
const ordinalStep =
  /^(?:(?:步骤|STEP)\s*[一二三四五六七八九十\d]+|第[一二三四五六七八九十\d]+步|\(\d+\)|(?:\d+|[一二三四五六七八九十]+)[、.):](?!\d))\s*[.、:)]?\s*(.*)$/i;
const recipeLabels = {
  ...metadata,
  菜谱名称: 'name',
  菜品名称: 'name',
  菜谱名: 'name',
  类型: 'category',
  菜谱分类: 'category',
  口味菜系: 'cuisine',
  用餐人数: 'servings',
  制作状态: 'status',
  状态: 'status',
  总时长: 'total',
  烹饪总时长: 'cook',
  煲制时间: 'cook',
  烹饪时长: 'cook',
  总煲制时间: 'cook',
  总煲制时长: 'cook',
  总烹饪时间: 'cook',
  总烹饪时长: 'cook',
};
const groups = {
  ...sections,
  制作过程: 'step',
  烹饪方法: 'step',
  操作步骤: 'step',
  制作流程: 'step',
  步骤说明: 'step',
  食材清单: 'ing',
  主要食材: 'ing',
  调味: 'season',
  注意事项: 'notes',
  补充说明: 'notes',
  菜谱备注: 'notes',
  配方说明: 'notes',
  基本信息: 'meta',
  菜谱信息: 'meta',
  菜谱基本信息: 'meta',
};
const cleanLine = (s) =>
  s
    .normalize('NFKC')
    .trim()
    .replace(/^#{1,6}\s*|^>\s*/, '')
    .replace(/\*\*|__|`/g, '')
    .replace(/^[-*•·]\s*/, '')
    .replace(/^【([^】]+)】/, '$1:')
    .replace(/^\[([^\]]+)\]/, '$1:')
    .replace(/::+/g, ':')
    .trim();
function asMinutes(s) {
  if (!s || unknownValue.test(s) || /约|左右|建议|预计|[-~至]/.test(s)) return '';
  const explicit = s.match(/(?:共计?|合计|总计)\s*(\d+(?:\.\d+)?\s*(?:分钟|小时|分|秒))/);
  if (explicit) return durationSeconds(explicit[1]) / 60;
  const body = s.replace(/\([^)]*\)/g, '').trim();
  if (body.replace(durationTokens(), '').replace(/[\s+、,。]/g, '')) return '';
  return durationSeconds(body) / 60 || '';
}
function cleanDate(v) {
  const m = v.match(/^(\d{4})[-年/.](\d{1,2})[-月/.](\d{1,2})日?$/);
  if (!m) return '';
  const date = m[1] + '-' + m[2].padStart(2, '0') + '-' + m[3].padStart(2, '0');
  return !isNaN(Date.parse(date)) && new Date(date).toISOString().slice(0, 10) === date ? date : '';
}
function extractLogs(lines, review) {
  const list = [];
  let entry = {},
    count;
  function flush() {
    if (Object.keys(entry).length) list.push(entry);
    entry = {};
  }
  for (const raw of lines) {
    const line = cleanLine(raw);
    if (!line) continue;
    const match = line.replace(/^\d+[.)、]\s*/, '').match(logKey);
    if (!match) {
      review.push('记录待核对 · ' + raw);
      continue;
    }
    let [, key, value] = match;
    value = value.trim();
    if (unknownValue.test(value)) continue;
    if (/次数/.test(key)) {
      if (/^\d+\s*次?$/.test(value)) count = parseInt(value);
      else review.push(raw);
      continue;
    }
    const k = /日期/.test(key)
      ? 'date'
      : /评分/.test(key)
        ? 'rating'
        : /满意度/.test(key)
          ? 'satisfaction'
          : /失败/.test(key)
            ? 'fail'
            : /改进/.test(key)
              ? 'improve'
              : /备注/.test(key)
                ? 'notes'
                : 'mins';
    let val =
      k === 'date'
        ? cleanDate(value)
        : k === 'mins'
          ? asMinutes(value)
          : ['rating', 'satisfaction'].includes(k)
            ? Number(value.match(/^([1-5])(?:\s*分|\s*\/\s*5)?$/)?.[1])
            : value;
    if (!val) {
      review.push('记录待核对 · ' + raw);
      continue;
    }
    if (entry[k] !== undefined) {
      if (k === 'date') flush();
      else {
        review.push('重复记录字段 · ' + raw);
        continue;
      }
    }
    entry[k] = val;
  }
  flush();
  if (count === 1 && !list.length) list.push({});
  if (count != null && count !== list.length)
    review.push('原文制作次数 ' + count + '，可核对记录 ' + list.length + ' 条，不补造其余记录');
  return list;
}
function currentOperation(text, review, prior = []) {
  const clean = text
    .replace(
      /(?:^|[。;；,，\n])[^。;；,，\n]{0,18}?\d+\s*(?:小时|分钟|秒钟?)\s*(?:之)?后(?=[,，\s]*(?:再|加入|放入|继续|转|将|取出|倒入)[^。；;\n]*?\d+\s*(?:分钟|小时|秒))/g,
      (x, at, source) => {
        // Preserve explicit new actions. A leading elapsed condition may refer to another step.
        if (/(?:先|开始|再|继续|然后|接着)/.test(x)) return x;
        if (!prior.includes(durationSeconds(x)) && !/(?:此前|已|经过|前一步|前段)/.test(x)) return x;
        review.push('时间引用待确认，未累加 · ' + x.trim());
        return '；';
      }
    )
    .replace(/(?:^|[，,；;。\n])\s*(?:建议|推荐|可选|预计|参考|约需|最好)[^，,；;。\n]*/g, (x) => {
      review.push('建议未应用 · ' + x);
      return '；';
    })
    .replace(
      /(?:共计?|合计|总计|全程|累计|总时长|总用时|总计时)\s*[:约]?\s*\d+(?:\.\d+)?\s*(?:分钟|分|秒钟?|小时)/g,
      ''
    )
    .replace(
      /(?:(?:待|在|已|之前|先前|前面|前一步|上一步|经过|前段|此前|前序|第[一二三四五六七八九十\d]+步)[^，,。；;\n\d]{0,12})?\d+\s*(?:分钟|分|秒钟?|小时)\s*(?:结束|完成|过去|到时|之后|后|时)(?=[，,；;。\s]*(?:再|加入|放入|继续|转|将|取出|倒入))/g,
      (x, pos, str) => {
        if (/^(已|上一步|前|之前|经过|此前|第)/.test(x) || !str.slice(0, pos).trim()) return '';
        return x;
      }
    )
    .replace(/(?:已(?:经)?|之前|上一步|前一步|此前|前面|前段)[^，,。；;\n]*?\d+\s*(?:小时|分钟|秒钟?)/g, '');
  return clean.trim();
}
function timedStep(text, review, prior = []) {
  const clean = currentOperation(text, review, prior);
  const tokens = [...clean.matchAll(durationTokens())];
  if (/(?:大?约|大概|左右|预计|建议|推荐|参考|可选|视情况|酌情)/.test(clean) && tokens.length) {
    review.push('非确定时长，未应用 · ' + text);
    return { text, sec: '', needsPlan: tokens.length > 1 };
  }
  if (/(?:建议|推荐|可选|预计|参考|最好)/.test(clean)) {
    review.push('建议待核对 · ' + text);
    return { text, sec: '' };
  }
  if (ambiguousTime(clean) || /\d+\s*(?:分钟|小时|秒)\s*(?:或|到|至|~|-)\s*\d/.test(clean)) {
    review.push('末段或时长需核对 · ' + text);
    return { text, needsPlan: tokens.length > 1 };
  }
  const separated = clean
    .replace(/(翻面|刷蜂蜜|刷蜜|刷酱)(?:后|并)?\s*(?=(?:再|继续|烤|蒸|煎|煮))/g, '$1；')
    .replace(/(分钟|小时|秒)后?(?=翻面|刷蜂蜜|刷酱)/g, '$1；');
  const parts = splitStep(separated.replace(/\n/g, '；'), review);
  const timed = parts.filter((p) => +p.sec);
  if (timed.length >= 2) {
    const useful = parts.filter((p) => +p.sec || stageWords.test(p.text));
    if (timed.length === tokens.length && !/或|再次提到|约|左右/.test(clean)) {
      return { text, phases: useful };
    }
  }
  const s = stepFromText(clean, review);
  if (tokens.length > 1 && !s.sec) s.needsPlan = true;
  return { ...s, text };
}
function parseText(raw, source = '') {
  const r = {
    name: '',
    category: '',
    cuisine: '',
    servings: '',
    source,
    ingredients: [],
    steps: [],
    notes: '',
    partial: true,
    status: '待尝试',
    review: [],
  };
  const notes = [],
    blocks = [],
    logsRaw = [],
    subs = [],
    check = r.review;
  let mode = '',
    block = null,
    numbered = false;
  const lines = raw
    .normalize('NFKC')
    .replace(/\*\*|__/g, '')
    .split(/\r?\n/)
    .flatMap((l) => l.split(inlineHeads));
  const addBlock = (line, marked) => {
    block = { parts: line ? [line] : [], marked };
    blocks.push(block);
  };
  for (let rawLine of lines) {
    let line = cleanLine(rawLine);
    if (!line || /^[-=_*]{3,}$/.test(line)) continue;
    const heading = /^\s*#/.test(rawLine);
    const label = line
      .replace(/^(?:[一二三四五六七八九十]+|\d+)[.、)]\s*/, '')
      .replace(/\s*\((?:未称重|实际用量|实际使用量|共\d+步)\)/, '');
    const [key, ...tail] = label.split(':');
    const k = key.trim(),
      v = tail.join(':').trim();
    const rec = label.match(logHeader);
    if (rec) {
      mode = 'log';
      block = null;
      if (rec[1]) logsRaw.push(rec[1]);
      continue;
    }
    if (logKey.test(label)) {
      mode = 'log';
      logsRaw.push(label);
      block = null;
      continue;
    }
    if (Object.hasOwn(groups, k) && !(mode === 'step' && ordinalStep.test(line) && k === '调味')) {
      mode = groups[k];
      block = null;
      numbered = false;
      line = v;
      if (!line) continue;
    } else if (Object.hasOwn(recipeLabels, k) && tail.length) {
      const dest = recipeLabels[k];
      if (!v || unknownValue.test(v)) continue;
      let val = v;
      if (['prep', 'cook', 'total', 'chill', 'marinate', 'rest'].includes(dest)) {
        val = asMinutes(v);
        if (val && ['chill', 'marinate', 'rest'].includes(dest)) val *= 60;
      } else if (dest === 'servings') val = v.match(/^(\d+(?:\.\d+)?)\s*(?:人份|人|份)?$/)?.[1];
      else if (dest === 'weight') val = v.match(/^(\d+(?:\.\d+)?)\s*(?:g|克)?$/i)?.[1];
      else if (dest === 'status' && !statuses.includes(v)) val = '';
      if (!val || (r[dest] && r[dest] != val && dest !== 'status')) check.push('字段待核对 · ' + line);
      else r[dest] = val;
      continue;
    } else if (suggestion.test(line.match(ordinalStep)?.[1] || line)) {
      check.push('建议未应用 · ' + line);
      continue;
    } else if (
      (heading || /^[^:]{1,14}:/.test(line)) &&
      r.name &&
      !ordinalStep.test(line) &&
      !/^步骤\s*\d/.test(line) &&
      !(mode === 'step' && block && heading && /^###/.test(rawLine)) &&
      (!['ing', 'season'].includes(mode) || heading)
    ) {
      mode = 'review';
      check.push(line);
      continue;
    }
    if (mode === 'log') {
      logsRaw.push(line);
      continue;
    }
    if (mode === 'notes') {
      notes.push(line);
      continue;
    }
    if (mode === 'sub') {
      subs.push(line);
      continue;
    }
    if (/^无需(?:加|放|使用)/.test(line)) {
      notes.push(line);
      continue;
    }
    const num = line.match(ordinalStep);
    if (mode === 'step' && /^(?:总计|合计|总用时|总耗时|共计|总共|共需|一共|总时间)/.test(line)) {
      check.push('总时长未加入步骤 · ' + line);
      continue;
    }
    if (
      num &&
      (!['ing', 'season', 'review'].includes(mode) ||
        /^(步骤|第|STEP)/i.test(line) ||
        /^(将|加入|先|取出|烤|煮|切|把|放入)/.test(num[1]))
    ) {
      mode = 'step';
      numbered = true;
      addBlock(num[1], true);
      continue;
    }
    if (mode === 'step' && !num && /^(?:已制作|做过|共做|已做|实做了?)\s*\d+次/.test(line)) {
      mode = 'log';
      check.push('制作次数待核对 · ' + line);
      continue;
    }
    if (!r.name && (!mode || mode === 'meta') && !parseIngredient(line).amount && line.length < 100) {
      const title = line.match(/^(.+?)\s*\((\d+)\s*(?:人份|份|人)\)$/);
      r.name = title ? title[1] : line;
      if (title) r.servings = title[2];
      continue;
    }
    if (!mode && parseIngredient(line).amount) mode = 'ing';
    if (mode === 'step') {
      if (!numbered && !heading && /^(?:建议|记录时间|总计|合计|总用时|一共|总共|实际用时)/.test(line)) {
        check.push(line);
        continue;
      }
      if (!block || heading || (!numbered && !block.marked && !block.isTitle)) addBlock(line, heading);
      else block.parts.push(line);
      block.isTitle = block.parts.length === 1 && line.length <= 10 && !/[。,.，；\d]/.test(line);
      continue;
    }
    if (mode === 'ing' || mode === 'season') {
      const parts = (num ? num[1] : line).split(/[,、;，；]/);
      if (parts.length === 3 && /^\d+(?:\.\d+)?$/.test(parts[1].trim())) parts.splice(0, 3, parts.join(','));
      for (const rawItem of parts) {
        const x = rawItem.trim().replace(/[。;]$/, '');
        if (!x) continue;
        const unweighed = x
          .replace(/\s*(?::|\()?\s*(?:未称重|未记录|未称量|用量未知|不详|未知)\)?$/, '')
          .trim();
        if (/吃什么看情况|待定|不确定|不知道|^待补/.test(x)) {
          check.push('用料待确认 · ' + x);
          continue;
        }
        const item = parseIngredient(unweighed, mode === 'season');
        if (
          !item.name ||
          item.name.length > 38 ||
          /[。:，]/.test(item.name) ||
          /^(?:建议|可选|大约|制作|第\d+步)/.test(item.name) ||
          (!item.amount &&
            unweighed === x &&
            !foodArtNames.includes(canonical(x)) &&
            !/^[\u4e00-\u9fff]{1,8}$/.test(x))
        )
          check.push('用料待确认 · ' + x);
        else {
          if (x !== unweighed) item.amountNote = '未称重或未记录';
          r.ingredients.push(item);
        }
      }
    } else check.push(line);
  }
  for (const line of subs) {
    const target = subTarget(r, { value: line });
    if (target) target.alt = [target.alt, line].filter(Boolean).join('；');
    else check.push('替代待核对 · ' + line);
  }
  for (let i = 0; i < blocks.length; i++) {
    const text = blocks[i].parts.join('\n');
    if (!text) {
      check.push('空白步骤');
      continue;
    }
    const s = timedStep(
      text,
      check,
      r.steps
        .flatMap((s) => s.phases || [s])
        .map((p) => +p.sec)
        .filter(Boolean)
    );
    // Explicit alternating instructions form a chain only with a timed action on either side.
    if (!s.phases && +s.sec && stageWords.test(blocks[i + 1]?.parts.join('') || '')) {
      const chain = [s];
      let j = i + 1;
      while (j + 1 < blocks.length && stageWords.test(blocks[j].parts.join(''))) {
        const manual = blocks[j].parts.join('\n'),
          next = timedStep(blocks[j + 1].parts.join('\n'), check);
        if (durationSeconds(manual) || !next.sec || !stageNext.test(next.text)) break;
        chain.push({ text: manual, sec: 0 }, next);
        j += 2;
      }
      if (chain.length > 1) {
        r.steps.push({ text: '', phases: chain });
        i = j - 1;
        continue;
      }
    }
    r.steps.push(s);
  }

  r.records = extractLogs(logsRaw, check);
  const unresolved = [...new Set(check)].filter((x) => !x.startsWith('建议未应用'));
  if (unresolved.length) notes.push('待核对原文\n' + unresolved.join('\n'));
  r.notes = notes.join('\n');
  return normalizeImport(r);
}

;
const recipeFormat = 'pinch-recipes';
function validateStructuredRecipes(x) {
  assert(x && x.format === recipeFormat && [1, 2].includes(x.version), '菜谱 JSON 协议版本不支持');
  assert(Array.isArray(x.recipes) && x.recipes.length > 0 && x.recipes.length <= 250, '请提供 1～250 道菜谱');
  const text = (v, max = 8000) => v === undefined || (typeof v === 'string' && v.length <= max);
  const number = (v, min, max) =>
    v === undefined || (typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max);
  function stage(s) {
    assert(
      s &&
        typeof s.text === 'string' &&
        s.text.trim() &&
        text(s.text) &&
        text(s.heat, 160) &&
        number(s.sec, 0, 3599999) &&
        number(s.ovenC, 0, 550) &&
        number(s.coreC, -80, 550) &&
        number(s.chillC, -80, 30),
      '步骤、温度或计时字段格式不正确'
    );
  }
  for (const r of x.recipes) {
    verifyRecords(r?.records);
    assert(r && typeof r.name === 'string' && r.name.trim() && text(r.name, 150), '菜谱需要名称');
    assert(
      ['category', 'cuisine', 'yield', 'notes', 'source'].every((k) => text(r[k])),
      '分类、菜系、成品份量、说明和来源须为文字'
    );
    assert(
      number(r.servings, 0.01, 10000) &&
        number(r.weight, 0, 1000000) &&
        ['prep', 'cook', 'marinate', 'chill', 'rest'].every((k) => number(r[k], 0, 3599999)),
      '份量或时长格式不正确'
    );
    assert(Array.isArray(r.ingredients) && Array.isArray(r.steps), '食材和步骤须为数组');
    assert(
      !r.illustration || dishImageURL(r.illustration) || dishAssetPath(r.illustration),
      '成品插画格式不正确'
    );
    for (const i of r.ingredients)
      assert(
        i &&
          typeof i.name === 'string' &&
          i.name.trim() &&
          text(i.name, 100) &&
          (text(i.amount, 80) || number(i.amount, 0, 1000000)) &&
          text(i.unit, 24) &&
          text(i.amountNote, 400) &&
          text(i.alt, 500) &&
          (i.season === undefined || typeof i.season === 'boolean'),
        '食材字段格式不正确'
      );
    for (const s of r.steps) {
      stage(s);
      if (s.phases !== undefined) {
        assert(
          Array.isArray(s.phases) && s.phases.length > 0 && s.phases.length <= 60 && !(s.sec > 0),
          '有阶段的步骤请逐阶段设时长'
        );
        for (const p of s.phases) {
          stage(p);
          assert(p.phases === undefined, '阶段只支持一层');
        }
      }
    }
  }
}
const dishAssetPath = (s) =>
  typeof s === 'string' &&
  /^(?:illustrations\/)?[A-Za-z0-9][A-Za-z0-9_.-]{0,79}\.(png|webp)$/i.test(s) &&
  !s.includes('..');
async function readRecipeImport(file) {
  if (!/\.zip$/i.test(file.name)) return unpack(file);
  assert(file.size <= 96 * 1024 * 1024, '联合导入 ZIP 需小于或等于 96 MB');
  const bytes = new Uint8Array(await file.arrayBuffer());
  let total = 0,
    count = 0;
  const files = fflate.unzipSync(bytes, {
    filter: (f) => {
      if (f.name !== 'pinch.json' && !dishAssetPath(f.name)) return false;
      const max = f.name === 'pinch.json' ? 72 : 12;
      total += f.originalSize;
      count++;
      assert(
        f.originalSize <= max * 1024 * 1024 && total <= 112 * 1024 * 1024 && count <= 251,
        '菜谱 ZIP 资源过大'
      );
      return true;
    },
  });
  assert(Object.hasOwn(files, 'pinch.json'), 'ZIP 根目录缺少 pinch.json');
  const x = JSON.parse(new TextDecoder().decode(files['pinch.json']));
  if (x.format !== recipeFormat) return x;
  validateStructuredRecipes(x);
  const images = new Map();
  for (const r of x.recipes) {
    const key = r.illustration;
    if (!dishAssetPath(key)) continue;
    assert(Object.hasOwn(files, key), 'ZIP 缺少插画 ' + key);
    if (!images.has(key)) images.set(key, await importDishImage(new Blob([files[key]])));
    r.illustration = images.get(key);
  }
  return x;
}
async function validateImportedArt(r) {
  if (!r.illustration) return;
  assert(
    dishImageURL(r.illustration) && r.illustration.length < 17 * 1024 * 1024,
    '成品插画需使用 PNG 或 WebP 数据，或放进 ZIP 联合导入'
  );
  const img = new Image();
  img.src = r.illustration;
  await img.decode();
  assert(img.naturalWidth * img.naturalHeight <= 16000000, '插画像素总数需小于或等于 1600 万');
}

;
function knownSeconds(r) {
  return r.steps
    .flatMap((s) => (s.phases?.length ? s.phases : [s]))
    .reduce((sum, s) => sum + (+s.sec || 0), 0);
}
function verifyRecords(records) {
  if (records === undefined) return;
  assert(Array.isArray(records) && records.length <= 500, 'records 须为不超过 500 条的数组');
  for (const l of records) {
    assert(
      l && typeof l === 'object' && !Array.isArray(l) && (!l.date || cleanDate(l.date) === l.date),
      '记录日期请使用 YYYY-MM-DD'
    );
    for (const k of ['rating', 'satisfaction'])
      assert(
        l[k] == null || l[k] === '' || (Number.isInteger(+l[k]) && +l[k] >= 1 && +l[k] <= 5),
        '评分为 1 至 5 的整数'
      );
    assert(l.mins == null || l.mins === '' || (Number.isFinite(+l.mins) && +l.mins > 0), '请核对实际用时');
    for (const k of ['notes', 'fail', 'improve'])
      assert(l[k] == null || typeof l[k] === 'string', '记录说明需为文字');
    assert(!l.photo || imgOK(l.photo), '制作记录图片无效');
  }
}
function recordFields(r) {
  if (!r.records?.length) return '';
  return (
    cut('真实制作记录 · ' + r.records.length + ' 次') +
    '<p class="meta">未记录的内容留空。保存时会再确认，取消勾选只保存菜谱。</p>' +
    r.records
      .map(
        (l, i) =>
          '<section class="panel">' +
          cb('include' + i, '导入记录 ' + (i + 1), l.selected !== false) +
          '<div class="matrix">' +
          field('dateLog' + i, '制作日期', l.date, 'type="date"') +
          field('minsLog' + i, '实际分钟', l.mins, num) +
          field('ratingLog' + i, '评分 / 5', l.rating, 'type="number" min="1" max="5"') +
          field('satisfactionLog' + i, '满意度 / 5', l.satisfaction, 'type="number" min="1" max="5"') +
          '</div>' +
          ['notes', 'fail', 'improve']
            .map((k, j) => ta(k + 'Log' + i, ['记录备注', '失败原因', '改进'][j], l[k]))
            .join('') +
          '</section>'
      )
      .join('')
  );
}
function readRecords(r, data, val) {
  r.records?.forEach((l, i) => {
    l.selected = data.has('include' + i);
    for (const k of ['date', 'mins', 'rating', 'satisfaction', 'notes', 'fail', 'improve'])
      l[k] = val(k + 'Log' + i);
  });
}
const recordKey = (name, l) =>
  JSON.stringify([
    name.normalize('NFKC').replace(/\s/g, ''),
    l.date || '',
    +l.mins || '',
    +l.rating || '',
    +l.satisfaction || '',
    l.notes || '',
    l.fail || '',
    l.improve || '',
    l.photo || '',
  ]);
async function confirmRecords(list) {
  const names = new Map(db.recipes.map((r) => [r.id, r.name]));
  const keys = new Set(db.logs.map((l) => recordKey(names.get(l.id) || l.name || '', l)));
  const pending = [];
  let dup = 0,
    similar = 0;
  for (const r of list) {
    try {
      verifyRecords(r.records);
    } catch (e) {
      warn(e.message);
      return null;
    }
    for (const l of r.records || []) {
      if (l.selected === false) continue;
      const k = recordKey(r.name, l);
      if (keys.has(k)) {
        dup++;
        continue;
      }
      if (
        possibleRepeat(l, r.name) ||
        pending.some((p) => l.date && p.l.date === l.date && p.r.name === r.name)
      )
        similar++;
      keys.add(k);
      pending.push({ r, l });
    }
  }
  if (pending.length || dup) {
    const msg = pending
      .slice(0, 5)
      .map(({ r, l }) =>
        [
          r.name,
          l.date || '日期未知',
          l.mins ? l.mins + ' 分钟' : '用时未知',
          l.rating ? l.rating + '/5' : '未评分',
        ].join(' · ')
      )
      .join('\n');
    const answer = await ask(
      '导入 ' +
        pending.length +
        ' 次制作记录？' +
        (dup ? ' 跳过 ' + dup + ' 条相同记录。' : '') +
        (similar ? ' 另有 ' + similar + ' 条同日同名记录，确认前请核对。' : '') +
        '\n' +
        msg,
      [
        ['', '返回核对'],
        ...(pending.length ? [['yes', '确认导入记录', 'primary']] : []),
        ['only', '只保存菜谱'],
      ]
    );
    if (!answer) return null;
    if (answer === 'only') pending.length = 0;
  }
  for (const r of list) delete r.records;
  return pending.map(({ r, l }) => {
    r.status = '已实做';
    const result = { id: r.id, key: uid() };
    for (const k of ['date', 'mins', 'rating', 'satisfaction', 'notes', 'fail', 'improve', 'photo'])
      if (l[k] != null && l[k] !== '') result[k] = l[k];
    return result;
  });
}

;
function stepFlags(r) {
  const rows = [];
  let section = '',
    prev = new Set();
  r.steps.forEach((s, i) => {
    const text = cleanLine(s.text),
      result = [];
    if (logHeader.test(text) || logKey.test(text)) section = '记录';
    else if (/^(备注|说明|小贴士|注意事项)\s*(:|$)/.test(text)) section = '备注';
    if (section) result.push('可能属于' + section);
    if (
      text.length > 0 &&
      text.length <= 10 &&
      !/[，。,.！!?]/.test(text) &&
      i + 1 < r.steps.length &&
      !s.sec &&
      !s.phases?.length &&
      !section
    )
      result.push('可能是下一条的标题');
    for (const p of [s, ...(s.phases || [])]) {
      const body = cleanLine(p.text);
      if (p.sec && (+p.sec !== durationSeconds(currentOperation(body, [], [...prev])) || prev.has(+p.sec)))
        result.push('时间与原文不符或和前段相同');
      if (p.sec) prev.add(+p.sec);
      if (
        (p.heat && !body.includes(p.heat)) ||
        ['coreC', 'ovenC', 'chillC'].some((k) => p[k] != null && p[k] !== '' && !body.includes(String(p[k])))
      )
        result.push('条件需核对');
      if (p !== s && (logKey.test(body) || logHeader.test(body))) result.push('子阶段含记录，需手动核对');
    }
    if (result.length) rows.push([i, [...new Set(result)].join(' · ')]);
  });
  return rows;
}
function oldStepLinks(only) {
  return db.recipes
    .map((r, j) => {
      if (only && r.id !== only) return '';
      const issues = stepFlags(r);
      return issues.length
        ? btn(esc(r.name) + ' · ' + issues.length + ' 条待核对', 'inspectSteps(' + j + ')')
        : '';
    })
    .join('');
}
let stepReview;
function inspectSteps(j) {
  const r = db.recipes[j],
    issues = new Map(stepFlags(r));
  stepReview = { id: r.id, stamp: JSON.stringify(r.steps) };
  modal(
    '<h2>核对制作步骤</h2><b>' +
      esc(r.name) +
      '</b><p>以下都是线索，手动设置也可能被标出。默认全部保留。合并时保留正文的时间和图片，带图或含阶段的标题请手动编辑。</p><form class="stack" id="stepFix">' +
      r.steps
        .map((s, i) => {
          const plain =
            !s.photo &&
            !s.phases?.length &&
            !s.sec &&
            !s.heat &&
            !Object.keys(temperatureLabels).some((k) => s[k] != null && s[k] !== '');
          const options = [
            ['keep', '保留'],
            ...(i + 1 < r.steps.length && plain ? [['merge', '并入下一条']] : []),
            ...(!s.photo && !s.phases?.length
              ? [
                  ['note', '移入备注'],
                  ['log', '转为记录'],
                ]
              : []),
            ...(s.sec ? [['clear', '清除本步时间']] : []),
            ...(s.heat || Object.keys(temperatureLabels).some((k) => s[k])
              ? [['condition', '清除本步条件']]
              : []),
          ];
          return (
            '<section class="panel"><small class="red">' +
            (i + 1) +
            ' · ' +
            esc(issues.get(i) || '原步骤') +
            '</small>' +
            showStep(s) +
            (s.sec ? ' · ' + clock(s.sec) : '') +
            (s.phases || []).map((p) => showStep(p) + ' · ' + clock(p.sec)).join('') +
            brandedSelect('fix' + i, '处理方式', options, 'keep') +
            '</section>'
          );
        })
        .join('') +
      '<button class="primary">预览所选改动</button></form>'
  );
  $('#stepFix').onsubmit = previewStepFix;
}
async function previewStepFix(e) {
  e.preventDefault();
  const f = new FormData(e.target);
  const r = db.recipes.find((x) => x.id === stepReview.id);
  if (!r || JSON.stringify(r.steps) !== stepReview.stamp) return warn('菜谱已修改，请重新检查');
  if (db.timers.some((t) => t.key?.startsWith(r.id + ':')))
    return warn('请先取消这道菜的计时，以免步骤编号错位');
  const next = clone(r),
    changes = [],
    logLines = [],
    notes = [];
  next.steps = [];
  for (let i = 0; i < r.steps.length; i++) {
    let s = clone(r.steps[i]),
      cmd = f.get('fix' + i);
    if (cmd === 'merge') {
      if (f.get('fix' + (i + 1)) !== 'keep') return warn('被合并的正文请选保留，合并完成后再改时间');
      const title = s.text;
      s = clone(r.steps[++i]);
      s.text = title + '\n' + s.text;
      changes.push('合并 → ' + s.text);
    }
    if (cmd === 'note' || cmd === 'log') {
      notes.push(s.text);
      if (cmd === 'log')
        logLines.push(...s.text.split(/\n/).map((x) => cleanLine(x).replace(logHeader, '$1')));
      changes.push((cmd === 'log' ? '提取记录，原文保留在备注' : '移入备注') + ' · ' + s.text);
      continue;
    }
    if (cmd === 'clear') {
      changes.push('清除 ' + clock(s.sec) + ' · ' + s.text);
      delete s.sec;
    }
    if (cmd === 'condition') {
      changes.push('清除条件 · ' + s.text);
      for (const k of ['heat', ...Object.keys(temperatureLabels)]) delete s[k];
    }
    next.steps.push(s);
  }
  if (!changes.length) return warn('没有选择任何修改');
  if (!next.steps.length) return warn('请至少保留一条真实步骤');
  const review = [];
  next.records = extractLogs(logLines, review);
  if (notes.length) next.notes = [r.notes, ...notes].filter(Boolean).join('\n');
  if (
    !(await ask(
      changes.join('\n') +
        '\n' +
        review.join('\n') +
        '\n保留 ' +
        next.steps.length +
        ' 步。创建独立备份并应用？'
    ))
  )
    return;
  const entries = await confirmRecords([next]);
  if (!entries) return;
  const prev = db;
  db = { ...db, recipes: db.recipes.map((x) => (x === r ? next : x)), logs: [...entries, ...db.logs] };
  if (!(await save(true, 'repair-' + Date.now() + '-' + uid()))) {
    db = prev;
    return;
  }
  closeModal();
  render();
  notice('已保存，修复前备份可在「我的」查看');
}

;
const units =
  '千克|公斤|毫升|公升|平汤匙|平茶匙|满勺|平勺|汤匙|大匙|茶匙|小匙|大勺|小勺|量杯|小撮|kg|ml|mg|g|L|克|斤|两|升|个|颗|根|片|块|瓣|勺|枚|只|把|条|杯|袋|盒|份|滴|撮|碗|包|段|串|罐';
const amountPattern =
  '(?:约)?(?:\\d+(?:\\.\\d+)?(?:/\\d+)?|[一二两三四五六七八九十半])(?:\\s*[-–—~至]\\s*\\d+(?:\\.\\d+)?)?';
const softAmounts = '适量|少许|若干|按口味|随口味|酌量';
function durationSeconds(s) {
  if (/\d\s*(?:[-–—~至]|或)\s*\d/.test(s) || /约|大概|左右/.test(s)) return 0;
  const m = [
    ...s.matchAll(
      /(\d+(?:\.\d+)?)\s*(小时|分钟|分(?!钟)|秒钟|秒|hours?|hrs?|minutes?|mins?|seconds?|secs?)/gi
    ),
  ];
  return Math.round(
    m.reduce((n, x) => n + Number(x[1]) * (/小时|^h/i.test(x[2]) ? 3600 : /^分|^m/i.test(x[2]) ? 60 : 1), 0)
  );
}
function parseIngredient(line, season = false) {
  let s = line.replace(/^[-•·]\s*/, '').trim(),
    name = s.replace(/^\*/, ''),
    amount = '',
    unit = '',
    amountNote = '';
  const rows = s.split(/[,，]/).map((v) => v.trim());
  let m = name.match(
    new RegExp(
      '^(.+?)\\s*[:：]?\\s*(' +
        amountPattern +
        '|' +
        softAmounts +
        ')\\s*(' +
        units +
        ')?(?:\\s*[(（]([^）)]+)[)）])?$',
      'i'
    )
  );
  if (m) {
    [, name, amount, unit = '', amountNote = ''] = m;
  } else if ((m = name.match(new RegExp('^(' + amountPattern + ')\\s*(' + units + ')\\s*(.+)$', 'i')))) {
    [, amount, unit, name] = m;
  } else if (rows.length === 3 && new RegExp('^(?:' + amountPattern + '|' + softAmounts + ')$').test(rows[1]))
    [name, amount, unit] = rows;
  const cn = { 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10, 半: 0.5 };
  return {
    name: name.replace(/[：:]$/, '').trim(),
    amount: cn[amount] ?? amount,
    unit,
    amountNote,
    season: !!(
      season ||
      s.startsWith('*') ||
      /^(食盐|盐|黑胡椒|白胡椒|生抽|老抽|酱油|耗油|蚝油|料酒|白糖|糖|香油|白芝麻|芝麻|味精|鸡精|豆瓣酱)$/.test(
        name.trim()
      )
    ),
  };
}

let batchEditing = false,
  batchRecipes = [],
  batchOrigin = null,
  batchIndex = 0;
async function importJSON(a) {
  assert(a && typeof a === 'object', '无法读取菜谱 JSON');
  if (a.format !== undefined) validateStructuredRecipes(a);
  assert(!a.shopping, '这是整库备份，请从「我的」恢复。');
  const list = Array.isArray(a)
    ? a
    : Array.isArray(a.recipes)
      ? a.recipes
      : a.kind === 'pinch-recipe'
        ? [a.recipe]
        : [a];
  assert(list.length && list.length <= 250, '请分批导入，每批最多 250 道。');
  batchRecipes = list.map((r) => {
    assert(r && typeof (r.name || r.title) === 'string' && (r.name || r.title).trim(), '菜谱缺少名称');
    const ingredients = (r.ingredients ?? []).map((v) =>
      typeof v === 'string'
        ? parseIngredient(v)
        : {
            ...v,
            name: v?.name || '',
            amount: v?.amount ?? v?.quantity ?? '',
            unit: v?.unit ?? '',
          }
    );
    const steps = (r.steps ?? []).map((v) =>
      typeof v === 'string' ? { text: v } : { ...v, text: v.text || '' }
    );
    return {
      ...r,
      id: uid(),
      name: r.name || r.title,
      ingredients,
      steps,
      status: r.status || '待尝试',
      partial: r.partial ?? true,
    };
  });
  for (const recipe of batchRecipes) {
    if (a.kind === 'pinch-recipe' && a.logs?.length) recipe.records = clone(a.logs);
    verifyRecords(recipe.records);
    normalizeImport(recipe);
    await validateImportedArt(recipe);
  }
  batchOrigin = a.kind === 'pinch-recipe' ? a : null;
  batchRecipes = validate({ recipes: batchRecipes, logs: [], shopping: [] }).recipes;
  if (batchOrigin)
    validate({ recipes: [], logs: batchOrigin.logs || [], shopping: [], art: batchOrigin.art || {} });
  batchIndex = 0;
  reviewBatch();
}
function reviewBatch() {
  modal(
    '<h2>核对菜谱 · ' +
      batchRecipes.length +
      ' 道</h2><div class="scroll-options">' +
      batchRecipes
        .map((r, i) =>
          btn(
            (r.illustration ? pic(r.illustration, 'thumb') : '') +
              esc(r.name) +
              ' · ' +
              r.ingredients.length +
              ' 项食材 / ' +
              r.steps.length +
              ' 步' +
              (r.records?.length ? ' · ' + r.records.length + ' 条制作记录' : '') +
              (r.review?.length ? '<small class="pre">' + esc(r.review.join('\n')) + '</small>' : ''),
            'editBatch(' + i + ')'
          )
        )
        .join('') +
      '</div><p class="meta">点菜名可编辑。确认后统一保存为新菜谱。</p>' +
      btn('确认保存全部', 'saveBatch()', 'primary')
  );
}
function editBatch(i) {
  batchIndex = i;
  closeModal();
  startEdit({ ...batchRecipes[i], imported: true }, true);
}
function storeBatchDraft() {
  if (!readDraft() || !draft.name) return notice('请输入菜名');
  if (draft.steps.some((v) => v.phases?.some((p) => !p.text))) return notice('请补齐阶段操作');
  const r = clone(draft);
  delete r.imported;
  r.ingredients = r.ingredients.filter((v) => v.name);
  r.steps = r.steps.filter((v) => v.text || v.phases?.length);
  batchRecipes[batchIndex] = r;
  clearCurrentDraft();
  save();
  clearTimeout(draftTimeout);
  done('add');
  reviewBatch();
}
async function saveBatch() {
  let origin = batchOrigin,
    list = clone(batchRecipes);
  const entries = await confirmRecords(list);
  if (!entries) return;
  const d = validate({ recipes: list, logs: [], shopping: [] });
  const old = clone(db);
  db.recipes.unshift(...d.recipes);
  db.logs.unshift(...entries);
  if (origin) {
    const r = d.recipes[0],
      extras = validate({ recipes: [], logs: origin.logs || [], shopping: [], art: origin.art || {} });

    db.art = { ...extras.art, ...db.art };
    if (typeof origin.link === 'string') db.links[r.id] = origin.link;
  }
  for (let r of d.recipes)
    if (r.category && !db.categories.includes(r.category)) db.categories.push(r.category);
  if (!(await save())) {
    db = old;
    return;
  }
  batchOrigin = null;
  batchRecipes = [];
  closeModal();
  openR(d.recipes[0].id, true);
  notice('已导入 ' + d.recipes.length + ' 道菜谱');
  beep(false, 'done');
}

;
const recipeFormPages = new Set(['edit', 'add']);
let recipeReturn = null,
  flowToken = null,
  pendingRoute = null,
  draftDirty = false,
  recipeEntrySerial = 0;
const flowSession = 'pinch-form-' + Math.random().toString(36).slice(2);
function currentLocation() {
  return { page, id, prev, step, scale, check: [...check] };
}
function applyLocation(route) {
  page = route.page;
  if (route.id !== undefined) id = route.id;
  if (route.prev !== undefined) prev = route.prev;
  if (route.step !== undefined) step = route.step;
  if (route.scale !== undefined) scale = route.scale;
  if (route.check !== undefined) check = new Set(route.check);
  if (page === 'share') logIndex = 0;
  render();
  scrollTo(0, 0);
}
let addDirty = false,
  editorFromAdd = false,
  draftTimeout,
  editorBaseline = '',
  draftKey = '',
  addDraftKey = '',
  celebrateSaved = false;
function formStamp() {
  const f = $('#editor');
  if (!f) return '';
  return JSON.stringify(
    [...new FormData(f)]
      .filter(([, v]) => typeof v === 'string')
      .concat([
        draft.photo,
        draft.illustration,
        ...draft.steps.flatMap((s) => [s.photo, ...(s.phases || []).map((p) => p.photo)]),
      ])
  );
}
function emptyNewRecipe() {
  if (
    !draft ||
    draft.id ||
    batchEditing ||
    draft.imported ||
    draft.photo ||
    draft.illustration ||
    draft.steps.some((s) => s.photo || s.phases?.some((p) => p.photo))
  )
    return false;
  return ![...new FormData($('#editor'))].some(
    ([k, v]) =>
      typeof v === 'string' &&
      v.trim() &&
      !(k === 'status' && v === '待尝试') &&
      !(/^sec|^(?:marinate|prep|cook|rest|chill)$/.test(k) && v === '0')
  );
}
function hasRecipeChanges() {
  if (page === 'edit')
    return (
      +($('#editor')?.dataset.loading || 0) > 0 ||
      !!(
        draftDirty &&
        !emptyNewRecipe() &&
        (draft.imported || batchEditing || editorBaseline !== formStamp())
      )
    );
  return page === 'add' && (working || !!(addDirty && (importText.trim() || importSource.trim())));
}
function beginDraft() {
  clearTimeout(draftTimeout);
  editorBaseline = '';
  draftKey = '';
}
function draftList() {
  return [...(db.draft ? [{ key: 'legacy', value: db.draft }] : []), ...(db.draftShelf || [])];
}
function showDrafts() {
  $('#app').insertAdjacentHTML(
    'afterbegin',
    draftList()
      .map(
        ({ value, raw }, i) =>
          '<div class="bar paper"><span>' +
          esc(raw ? raw.slice(0, 32) : value?.name || '未命名草稿') +
          '</span>' +
          btn('继续草稿', 'resumeDraft(' + i + ')') +
          btn('删除草稿', 'discardDraft(' + i + ')', 'plain red') +
          '</div>'
      )
      .join('')
  );
}
function removeSaved(key) {
  if (key === 'legacy') delete db.draft;
  else if (key && db.draftShelf) db.draftShelf = db.draftShelf.filter((x) => x.key !== key);
}
function clearCurrentDraft() {
  removeSaved(draftKey);
  draftKey = '';
  editorBaseline = '';
  clearTimeout(draftTimeout);
}
function resumeDraft(i) {
  const item = draftList()[i];
  if (!item) return;
  if (item.raw !== undefined) {
    if (hasRecipeChanges()) saveDraft();
    importText = item.raw;
    importSource = item.source;
    addDraftKey = item.key;
    addDirty = false;
    render();
    return;
  }
  beginDraft();
  draftKey = item.key;
  editorFromAdd = true;
  batchEditing = false;
  draft = clone(item.value);
  id = draft.id || '';
  if (!get()) delete draft.id;
  draftDirty = false;
  go('edit');
}
async function discardDraft(i) {
  const item = draftList()[i];
  if (item && (await ask('删除这份本机草稿？'))) {
    removeSaved(item.key);
    await save();
    render();
  }
}
async function saveDraft() {
  if (!recipeFormPages.has(page) || working) return false;
  const editing = page === 'edit';
  let key = editing ? draftKey : addDraftKey;
  if (!hasRecipeChanges()) {
    if (
      key &&
      key !== 'legacy' &&
      db.draftShelf?.some((x) => x.key === key && x.session === flowSession && x.auto)
    ) {
      removeSaved(key);
      return save();
    }
    return true;
  }
  if (editing && !readDraft()) return false;
  const entry = editing ? { value: clone(draft) } : { raw: importText, source: importSource };
  if (
    !editing &&
    key &&
    db.draftShelf?.some((x) => x.key === key && x.raw === importText && x.source === importSource)
  )
    return save();
  // Auto drafts have their own key. Never overwrite an earlier session's draft.
  if (!key || !db.draftShelf?.some((x) => x.key === key && x.session === flowSession && x.auto)) {
    key = uid();
    if (editing) draftKey = key;
    else addDraftKey = key;
  }
  db.draftShelf = [
    { key, ...entry, session: flowSession, auto: true },
    ...(db.draftShelf || []).filter((x) => x.key !== key),
  ];
  return save();
}
document.addEventListener('input', (e) => {
  if (e.target.closest('#editor,#raw,#url')) {
    clearTimeout(draftTimeout);
    draftTimeout = setTimeout(saveDraft, 850);
  }
});
function guardRecipeExit(route) {
  const next = route.page;
  if (!recipeFormPages.has(page) || (page === 'add' && next === 'edit')) return true;
  if (next === page) return false;
  if (+($('#editor')?.dataset.loading || 0) || working) {
    notice('文件处理中，请稍候');
    return false;
  }
  if (!hasRecipeChanges()) {
    saveDraft();
    return true;
  }
  exitChoice(route);
  return false;
}
async function exitChoice(route) {
  const editing = page === 'edit',
    batch = editing && batchEditing;
  const answer = await ask(
    editing && draft.id && !batch ? '退出编辑？原菜谱会保留。' : '退出新增菜谱？还有未保存的内容。',
    [
      ['', '继续编辑'],
      ['save', '保存草稿并退出', 'primary'],
      ['discard', '放弃修改', 'plain red'],
    ]
  );
  if (!answer) return;
  clearTimeout(draftTimeout);
  if (answer === 'save') {
    if (!(await saveDraft())) return;
    const entry = db.draftShelf?.find((x) => x.key === (editing ? draftKey : addDraftKey));
    if (entry) entry.auto = false;
    if (!(await save())) return;
    notice('草稿已保存，在新增页继续');
  } else {
    const key = editing ? draftKey : addDraftKey;
    if (db.draftShelf?.some((x) => x.key === key && x.session === flowSession && x.auto)) {
      removeSaved(key);
      if (!(await save())) return;
    }
  }
  draftDirty = false;
  if (!editing) {
    addDirty = false;
    importSource = importText = addDraftKey = '';
  }
  routePage(route, true);
  if (batch && route.page === 'add') reviewBatch();
}
function markRecipeDraft() {
  draftDirty = true;
}
document.addEventListener('input', (e) => {
  if (e.target.closest('#editor')) markRecipeDraft();
  if (page === 'add' && e.target.matches('input,textarea')) addDirty = true;
});
document.addEventListener('change', (e) => {
  if (e.target.closest('#editor')) markRecipeDraft();
});
function routePage(route, confirmed = false) {
  const next = route.page;
  const entering = recipeFormPages.has(next);
  if (!confirmed && !guardRecipeExit(route)) return false;
  if (!confirmed && page === 'record' && next !== page) {
    ask('退出制作记录？未保存的修改会丢失。').then((ok) => {
      if (ok) routePage(route, true);
    });
    return false;
  }
  if (page === 'edit' && next !== 'edit') clearTimeout(draftTimeout);
  if (page === 'add' && next === 'edit' && hasRecipeChanges()) saveDraft();
  if (!entering && recipeFormPages.has(page) && addDirty && page === 'edit' && importText.trim()) {
    addDirty = false;
    importText = importSource = addDraftKey = '';
  }
  if (entering && !flowToken) {
    recipeReturn = currentLocation();
    flowToken = flowSession + ++recipeEntrySerial;
    try {
      history.pushState({ pinchForm: flowToken }, '');
    } catch {
      flowToken = null;
    }
  }
  if (!entering && flowToken && history.state?.pinchForm === flowToken) {
    if (pendingRoute) return false;
    pendingRoute = route;
    history.back();
    return true;
  }
  applyLocation(route);
  return true;
}
function closeRecipePage() {
  if (pendingRoute) return;
  if (batchEditing && page === 'edit') {
    if (routePage({ page: 'add' })) reviewBatch();
    return;
  }
  if (page === 'edit' && editorFromAdd) {
    routePage({ page: 'add' });
    return;
  }
  routePage(recipeReturn || { page: 'home' });
}
window.addEventListener('popstate', (e) => {
  if (!flowToken || e.state?.pinchForm === flowToken) return;
  if (!pendingRoute) {
    history.pushState({ pinchForm: flowToken }, '');
    if (!$('dialog[open]')) closeRecipePage();
    return;
  }
  const route = pendingRoute || recipeReturn || { page: 'home' };
  flowToken = null;
  pendingRoute = null;
  recipeReturn = null;
  applyLocation(route);
});
function formBackControl() {
  return btn(icon('back') + ' 返回', 'closeRecipePage()', 'recipe-back', 'aria-label="返回上页"');
}
let edgeStart = null;
document.addEventListener(
  'touchstart',
  (e) => {
    const t = e.touches[0];
    const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
    edgeStart =
      standalone &&
      recipeFormPages.has(page) &&
      !$('#modal')?.open &&
      !$('#picker')?.open &&
      e.touches.length === 1 &&
      t.clientX <= 20 &&
      !e.target.closest('input,textarea,select,button,[role=dialog]')
        ? [t.clientX, t.clientY, e.timeStamp]
        : null;
  },
  { passive: true }
);
document.addEventListener(
  'touchend',
  (e) => {
    if (!edgeStart) return;
    const [x, y, time] = edgeStart;
    edgeStart = null;
    const t = e.changedTouches[0];
    if (
      recipeFormPages.has(page) &&
      t.clientX - x > 78 &&
      Math.abs(t.clientY - y) < 42 &&
      e.timeStamp - time < 700
    )
      closeRecipePage();
  },
  { passive: true }
);
document.addEventListener(
  'touchcancel',
  () => {
    edgeStart = null;
  },
  { passive: true }
);

;
// Match the stored row, including fields that older parsers split across columns.
function classifyRow(v, index) {
  let n = String(v.name || '')
    .normalize('NFKC')
    .trim()
    .replace(/^[•*#\s-]+/, '')
    .replace(/[【】\[\]]/g, '')
    .trim();
  const qty = [v.amount, v.unit].map((x) => String(x ?? '').trim()).join('');
  const line = (n.endsWith(qty) ? n : n + qty).replace(/\s*:\s*/g, ':').trim();
  const make = (type, value) => ({
    type,
    value,
    index,
    raw: [v.name, qty].filter(Boolean).join(' '),
    enabled: true,
  });
  let m = line.match(/^(?:成品(?:份量|分量|产量|数量)|产量):?\s*(.+)$/);
  if (m && /^(?:约\s*)?(?:\d+(?:\.\d+)?|[一二两三四五六七八九十]+)\s*[a-zA-Z\u4e00-\u9fff]{0,6}$/.test(m[1]))
    return make('yield', m[1].trim());
  m = line.match(/^(?:适用人数|用餐人数|人数):?\s*(\d+(?:\.\d+)?)\s*人?份?$/);
  if (m && +m[1] > 0) return make('servings', m[1]);
  m = line.match(/^(?:替代(?:说明|方案)?|替换(?:方案)?|可替代):?\s*(.+)$/);
  if (m && m[1].trim() && m[1] !== ':') return make('sub', m[1].trim());
  if (/^[^:]{1,15}(?:可用|可以用|可改用).+(?:替代|代替|替换)$/.test(line)) return make('sub', line);
  if (/^(?:无需|不用|不必|不需|不要)(?:添加|放入|放|加入|加|使用)/.test(line)) return make('note', line);
  if (
    /^(?:制作|制作步骤|制作方法|烹饪步骤|步骤|做法|原料|主料|配料|用料|食材|调味料|调料|备注|材料|辅料):?$/.test(
      n
    )
  ) {
    if (!qty) return make('heading', n);
    return { ...make('manual', line), enabled: false };
  }
  if (/^(?:成品份量|成品分量|替代|适用人数|人数|制作|食材|调味料)(?:[:\s]|$)/.test(n))
    return { ...make('manual', line), enabled: false };
}
function subTarget(r, c) {
  const hits = r.ingredients.filter(
    (v) =>
      v.name &&
      c.value.startsWith(v.name.trim()) &&
      /^(?:\s*[:：]\s*)?\s*(?:可|用|能|换|改|以|替)/.test(c.value.slice(v.name.trim().length))
  );
  return hits.length === 1 ? hits[0] : null;
}
function repairCandidates(r) {
  return r.ingredients
    .map(classifyRow)
    .filter(Boolean)
    .map((c) => {
      const v = r.ingredients[c.index];
      if (c.type === 'sub' && !subTarget(r, c)) c.enabled = false;
      if ((c.type === 'yield' || c.type === 'servings') && r[c.type] && String(r[c.type]).trim() !== c.value)
        c.enabled = false;
      if (v.alt || v.nut?.some((n) => n != null) || v.amountNote) c.extra = true;
      if (c.type === 'heading' && c.extra) c.enabled = false;
      return c;
    });
}
function applyRecipeRepair(r, list) {
  const notes = new Set();
  const remove = new Set(list.filter((c) => c.type !== 'manual').map((c) => c.index));
  const original = r.ingredients;
  r.ingredients = original.filter((_, i) => !remove.has(i));
  for (const c of list) {
    const v = original[c.index];
    if (c.extra)
      notes.add(
        [c.raw, v.alt, v.amountNote, v.nut?.some((n) => n != null) ? JSON.stringify(v.nut) : '']
          .filter(Boolean)
          .join(' · ')
      );
    if (c.type === 'yield' || c.type === 'servings') {
      if (!r[c.type]) r[c.type] = c.value;
      else if (String(r[c.type]).trim() !== c.value) notes.add(c.raw);
    } else if (c.type === 'sub') {
      const item = subTarget(r, c);
      if (item) {
        if (!String(item.alt || '').includes(c.value))
          item.alt = [item.alt, c.value].filter(Boolean).join('；');
      } else notes.add(c.raw);
    } else if (c.type === 'note') notes.add(c.raw);
  }
  const add = [...notes].filter((x) => !String(r.notes || '').includes(x));
  if (add.length) r.notes = [r.notes, ...add].filter(Boolean).join('\n');
}
function normalizeImport(r) {
  const candidates = repairCandidates(r);
  r.review = Array.isArray(r.review) ? r.review : [];
  const known = candidates.filter((c) => c.enabled);
  applyRecipeRepair(r, known);
  for (const c of candidates)
    r.review.push(c.raw + ' · ' + (c.enabled ? destination(c) : '保留原项，归属待核对'));
  for (const step of r.steps) {
    if (step.phases?.length || step.sec !== undefined || step.needsPlan) continue;
    const detected = timedStep(step.text, r.review);
    for (const k of ['phases', 'sec', 'needsPlan']) if (detected[k] !== undefined) step[k] = detected[k];
  }
  r.review = [...new Set(r.review)];
  return r;
}
function destination(c) {
  if (c.type === 'manual') return '保留原项，需手动编辑';
  if (!c.enabled) return '待核对。勾选后保留已有值，冲突或无法关联的内容写入备注';
  return (
    {
      yield: '移至成品份量',
      servings: '移至适用人数',
      note: '移至配方说明',
      heading: '移除章节标题',
      sub: '移至对应食材的替代方案',
    }[c.type] + (c.extra ? '，附加信息写入备注' : '')
  );
}
const repairStamp = (r) => r && JSON.stringify([r.ingredients, r.yield, r.servings, r.notes]);
let repairPlan = [],
  repairCart = [],
  repairCartStamp;
function openRepair(only) {
  repairPlan = db.recipes
    .filter((r) => !only || r.id === only)
    .map((r) => ({ id: r.id, stamp: repairStamp(r), candidates: repairCandidates(r) }))
    .filter((g) => g.candidates.length);
  repairCartStamp = JSON.stringify(db.shopping);
  repairCart = db.shopping.map(classifyRow).filter((c) => c && c.type !== 'manual');
  let i = 0;
  const option = (c, cart) => {
    c.choice = 'repair-' + ++i;
    return (
      '<label class="bar repair-option"><input type="checkbox" name="' +
      c.choice +
      '" ' +
      (c.enabled && !cart ? 'checked' : '') +
      (c.type === 'manual' ? ' disabled' : '') +
      '><span class="grow"><b>' +
      esc(c.raw) +
      '</b><small>' +
      esc(cart ? '仅从购物清单移除，来源不确定，请单独核对' : destination(c)) +
      '</small></span></label>'
    );
  };
  const options =
    repairPlan
      .map(
        (g) =>
          '<h3>' +
          esc(db.recipes.find((r) => r.id === g.id).name) +
          '</h3>' +
          g.candidates.map((c) => option(c, false)).join('')
      )
      .join('') +
    (repairCart.length
      ? '<h3>购物清单 · 单独选择</h3>' + repairCart.map((c) => option(c, true)).join('')
      : '');
  const steps = db.recipes
    .flatMap((r, j) =>
      only && r.id !== only
        ? []
        : r.steps.map((s, i) =>
            !s.phases?.length && potentialPlan(s, r)
              ? btn(esc(r.name) + ' · 第 ' + (i + 1) + ' 步，核对阶段', 'planStep(' + i + ',' + j + ')')
              : ''
          )
    )
    .join('');
  modal(
    '<h2>核对旧菜谱</h2>' +
      cut('制作步骤 · 独立核对') +
      (oldStepLinks(only) || '未发现疑似错放的步骤') +
      cut('用料与购物项') +
      (options
        ? '<p class="meta">只处理勾选项，修复前保留独立备份。灰色项请手动核对。</p><form class="stack" onsubmit="applyRepair(event)">' +
          options +
          '<div class="pair">' +
          btn('取消', 'closeModal()') +
          '<button class="primary">确认修复选中项</button></div></form>'
        : '<p>未找到可迁移的误识别条目。</p>') +
      (steps
        ? cut('单段计时 · 另行核对') +
          '<small>先保存上方修复，再逐步设置计时。打开后需重新勾选未保存的项目。</small>' +
          steps
        : '')
  );
}
async function applyRepair(e) {
  e.preventDefault();
  const f = e.target,
    data = new FormData(f);
  const plans = repairPlan
    .map((g) => ({ ...g, candidates: g.candidates.filter((c) => data.has(c.choice) && c.type !== 'manual') }))
    .filter((g) => g.candidates.length);
  const cart = repairCart.filter((c) => data.has(c.choice)).map((c) => c.index);
  if (!plans.length && !cart.length) return warn('请先勾选要修复的条目');
  if (
    !(await ask('修复 ' + plans.length + ' 道菜谱，移除 ' + cart.length + ' 条购物项？将先创建可恢复备份。'))
  )
    return;
  if (
    plans.some((g) => repairStamp(db.recipes.find((r) => r.id === g.id)) !== g.stamp) ||
    repairCartStamp !== JSON.stringify(db.shopping)
  )
    return warn('内容已变更，请重新检查');
  const prev = db,
    updated = { ...db, recipes: db.recipes.map((r) => (plans.some((g) => g.id === r.id) ? clone(r) : r)) };
  for (const g of plans)
    applyRecipeRepair(
      updated.recipes.find((r) => r.id === g.id),
      g.candidates
    );
  updated.shopping = updated.shopping.filter((_, i) => !cart.includes(i));
  db = updated;
  if (!(await save(true, 'repair-' + Date.now() + '-' + uid()))) {
    db = prev;
    return;
  }
  const current = plans.find((g) => g.id === id);
  if (current) {
    const removed = current.candidates.map((c) => c.index);
    check = new Set(
      [...check].filter((i) => !removed.includes(i)).map((i) => i - removed.filter((x) => x < i).length)
    );
  }
  closeModal();
  render();
  notice('已修复，原存档可在「我的」查看');
}
async function listRepairs() {
  const keys = await new Promise((resolve, reject) => {
    const req = conn.transaction('data').objectStore('data').getAllKeys();
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  const list = keys.filter((k) => /^repair-\d+-\w+$/.test(k)).reverse();
  modal(
    '<h2>修复前备份</h2>' +
      (list
        .map((k) =>
          btn(esc(new Date(+k.split('-')[1]).toLocaleString()) + ' · 预览', 'previewBackup(null,"' + k + '")')
        )
        .join('') || '还没有修复记录')
  );
}

;
const ambiguousTime = (text) =>
  /(?:最后|末尾|剩余|倒数|结束前)\s*\d+(?:\.\d+)?\s*(?:分钟|秒|分|小时)/.test(text);
function potentialPlan(s, r) {
  if (s.phases?.length) return false;
  const ops = currentOperation(
    s.text,
    [],
    r.steps
      .slice(0, r.steps.indexOf(s))
      .flatMap((s) => s.phases || [s])
      .map((p) => +p.sec)
      .filter(Boolean)
  );
  return (
    (!!s.needsPlan && !+s.sec) ||
    (ambiguousTime(ops) && /翻面|刷|中途|分段/.test(ops)) ||
    ([...ops.matchAll(durationTokens())].length >= 2 &&
      /翻面|刷|中途|再|继续|随后/.test(ops) &&
      (!s.sec || +s.sec === durationSeconds(ops)))
  );
}
let schedule;
function planStep(i, j = db.recipes.findIndex((r) => r.id === id)) {
  const r = db.recipes[j],
    s = r.steps[i];
  if (s.phases?.length) return;
  const key = r.id + ':' + i;
  const active = timerFor(key);
  schedule = { id: r.id, i, stamp: JSON.stringify(s), key, active: active?.id };
  const times = [...s.text.matchAll(durationTokens())].map((m) => durationSeconds(m[0]));
  const honey = /蜂蜜|刷蜜/.test(s.text + r.name);
  const roast = /烤/.test(s.text + r.name);
  const names =
    roast && honey
      ? ['初次烤制', '翻面', '继续烤制', '刷蜂蜜', '最后烤制']
      : ['第一段', /翻面/.test(s.text) ? '翻面' : '', '第二段', '', '第三段'];
  const values = times.length === 3 ? times : ['', '', ''];
  const plan = names
    .map(
      (n, k) =>
        '<div class="pair">' +
        field('op' + k, '阶段 ' + (k + 1), n, 'required') +
        (k % 2 ? '<p class="meta">等待手动确认</p>' : durField('time' + k, '时间', values[k / 2])) +
        '</div>'
    )
    .join('');
  modal(
    '<h2>核对阶段 · 第 ' +
      (i + 1) +
      ' 步</h2><p>' +
      esc(s.text) +
      '</p><small>原计时 ' +
      (+s.sec ? clock(s.sec) : '未设置') +
      '。以下为可编辑的五阶段建议，请对照原文。其他做法可从编辑页自由拆分。</small>' +
      '<form id="plan" class="stack">' +
      plan +
      '<fieldset><legend>最后一段怎么算？</legend><label class="line"><input type="radio" name="mode" value="included" required>包含在前一段内</label><label class="line"><input type="radio" name="mode" value="extra" required>额外计时</label></fieldset><div id="math" class="note"></div>' +
      (active ? '<p class="red">已有单段计时。保存后仍保留旧计时，需另行确认才能换成分段计时。</p>' : '') +
      '<button class="primary">确认保存阶段</button></form>'
  );
  const f = $('#plan');
  f.oninput = () => planMath(f);
  f.onsubmit = savePlan;
  planMath(f);
}
function planMath(f) {
  const data = new FormData(f),
    mode = data.get('mode'),
    times = [0, 2, 4].map((k) => +data.get('time' + k));
  const [a, b, c] = times;
  $('#math').textContent = times.every((n) => n > 0)
    ? '包含时合计 ' +
      (b > c ? clock(a + b) : '前一段不够长') +
      ' · 另计时合计 ' +
      clock(a + b + c) +
      (mode
        ? '。本次选择 ' + (mode === 'included' ? '包含，刷之前计时 ' + clock(b - c) : '另计')
        : '。请选择一种。')
    : '原文不足以确定时长，请补齐三个时间。';
  if (!mode || !times.every((n) => n > 0) || (mode === 'included' && b <= c)) return null;
  if (mode === 'included') times[1] -= c;
  return Array.from({ length: 5 }, (_, k) => ({
    text: data.get('op' + k).trim(),
    sec: k % 2 ? 0 : times[k / 2],
  }));
}
async function savePlan(e) {
  e.preventDefault();
  const phases = planMath(e.target);
  if (!phases || phases.some((p) => !p.text)) return warn('请核对三段时间与各项操作');
  const { id: rid, i, stamp } = schedule;
  if (
    !(await ask(
      '保存五个阶段，合计 ' + clock(phases.reduce((n, p) => n + p.sec, 0)) + '？保留原文和修复前备份。'
    ))
  )
    return;
  const r = db.recipes.find((x) => x.id === rid);
  if (JSON.stringify(r?.steps[i]) !== stamp) return warn('步骤已变更，请重新打开');
  const old = r.steps[i];
  r.steps[i] = { ...old, phases, sec: '', originalSec: old.sec };
  if (!(await save(true, 'repair-' + Date.now() + '-' + uid()))) {
    r.steps[i] = old;
    return;
  }
  closeModal();
  render();
  notice('已保存阶段，未更改正在运行的计时');
}
async function replaceClock(i) {
  const key = id + ':' + i,
    t = timerFor(key);
  if (!(await ask('结束旧计时，按已保存阶段从头开始？已用时间不会自动分摊。'))) return;
  if (timerFor(key) !== t) return;
  db.timers = db.timers.filter((x) => x !== t);
  clearAlarm(t.id);
  startStep(i);
}
function trialTimer() {
  const phases = [
    { text: '初次烤制', sec: 5 },
    { text: '翻面', sec: 0 },
    { text: '继续烤制', sec: 5 },
    { text: '刷蜂蜜', sec: 0 },
    { text: '最后烤制', sec: 5 },
  ];
  go('timers');
  const previous = timerFor('test-5s');
  if (previous?.state === 'done') {
    clearAlarm(previous.id);
    db.timers = db.timers.filter((t) => t !== previous);
  }
  if (!timerFor('test-5s')) startTimer('演练 · 不修改菜谱', 5, 'test-5s', phases);
  document
    .querySelector('[data-timer="' + timerFor('test-5s').id + '"]')
    ?.scrollIntoView({ block: 'center' });
}
function clearAlarm(key) {
  const row = all('[data-notice]').find((el) => el.dataset.notice === key);
  if (!row) return;
  row.remove();
  if (!$('#alarm [data-notice]')) $('#alarm')?.remove();
}

;
function ask(
  message,
  actions = [
    ['yes', '确认', 'primary'],
    ['', '取消'],
  ],
  initial = null
) {
  const d = $('#decision');
  if (d.open) return Promise.resolve(null);
  return new Promise((resolve) => {
    d.innerHTML =
      '<form class="stack" method="dialog"><div class="bar"><b class="en">PINCH! &nbsp; / &nbsp; CHECK</b></div><h2 id="question">' +
      esc(message) +
      '</h2>' +
      (initial === null ? '' : field('answer', '分类名称', initial, 'autofocus maxlength="60"')) +
      actions
        .map(
          ([value, label, cls]) =>
            '<button value="' + esc(value) + '" class="' + esc(cls) + '">' + esc(label) + '</button>'
        )
        .join('') +
      '</form>';
    d.returnValue = '';
    const finish = (value) => {
      const result = !value ? null : initial !== null ? d.querySelector('input').value : value;
      d.close();
      resolve(result);
    };
    d.querySelector('form').onsubmit = (e) => {
      e.preventDefault();
      finish(e.submitter?.value);
    };
    d.oncancel = (e) => {
      e.preventDefault();
      finish(null);
    };
    d.showModal();
  });
}
function warn(text) {
  return ask(text, [['', '知道了', 'primary']]);
}
function studio() {
  return (
    cut('动作与验收') +
    '<label class="line"><input type="checkbox" ' +
    (db.visits === false ? '' : 'checked') +
    ' onchange="db.visits=this.checked;stopVisit();save()">允许 SALT 主动出场</label>' +
    '<div class="row sp">' +
    btn('重播启动动画', 'replayEntrance()') +
    btn('SALT 动作预览', 'openStudio()') +
    btn('五秒阶段测试', 'trialTimer()') +
    '</div>'
  );
}
function openStudio() {
  stopVisit();
  modal(
    '<h2>SALT · 动作预览</h2><div id="stage" data-salt-scene="studio"></div><div class="row">' +
      ['眨眼', '挥手', '探头', '庆祝', '指向提醒', '主动出场与退场']
        .map((name, i) => btn(name, 'tryMove(' + i + ')'))
        .join('') +
      '</div><p class="meta">系统或应用开启减少动画时，动作暂停。</p>'
  );
  tryMove(5);
}
function tryMove(i) {
  stopVisit();
  if (reducedSalt()) return;
  const host = $('#stage');
  if (i === 5) visit(host, 'wave', true);
  else playSalt(host, [...saltActions, 'point'][i]);
}

;
const saltActions = ['blink', 'wave', 'peek', 'celebrate'];
const reducedSalt = () => !!db?.reduceMotion || matchMedia('(prefers-reduced-motion: reduce)').matches;
let lastSaltAction = '',
  saltInView = true;
const saltStops = new WeakMap();
function playSalt(host, move, temporary = false) {
  if (!host || document.hidden || reducedSalt()) return;
  if (!host.querySelector('.salt-rig')) {
    host.innerHTML = $('#salt-scene-template').innerHTML.replaceAll('scene-', uid() + '-');
  }
  const rig = host.querySelector('.salt-rig');
  clearTimeout(saltStops.get(host));
  rig.removeAttribute('data-motion');
  if (temporary) host.setAttribute('data-visible', '');
  // Replaying a move resets just these SVG layers.
  rig.getBoundingClientRect();
  rig.dataset.motion = move;
  saltStops.set(
    host,
    setTimeout(
      () => {
        rig.removeAttribute('data-motion');
        if (temporary) host.removeAttribute('data-visible');
      },
      temporary ? 1140 : 1020
    )
  );
}
function saltAction(action) {
  const moves = { prep: 'wave', alert: 'point', done: 'celebrate', random: 'wave' };
  let target = action === 'alert' ? $('#alarm [data-salt-scene="timer"]') : $('#app [data-salt-scene]');
  if (
    action === 'alert' &&
    target &&
    (target.getBoundingClientRect().top < 0 || target.getBoundingClientRect().bottom > innerHeight - 80)
  ) {
    if (!$('#timerbar').hidden && $('#timerbar').offsetHeight) target = $('#barSalt');
    else {
      const region = all('.timer-summary').find(
        (el) => el.getBoundingClientRect().bottom > 0 && el.getBoundingClientRect().top < innerHeight - 110
      );
      if (region) {
        region.insertAdjacentHTML('afterbegin', '<div id="endSalt"></div>');
        target = region.firstElementChild;
      }
    }
  }
  if (target && moves[action])
    visit(target, action === 'alert' ? 'point' : action === 'prep' ? 'wave' : moves[action]);
  else if (saltInView && (!moves[action] || db.visits !== false))
    playSalt($('#salt'), moves[action] || action);
}
function greet() {
  if (actor.host) stopVisit();
  const choices = saltActions.filter((n) => n !== lastSaltAction);
  lastSaltAction = choices[Math.floor(Math.random() * choices.length)];
  saltAction(lastSaltAction);
  beep();
}
function setupSalt() {
  setupVisits();
  document.addEventListener('visibilitychange', () =>
    document.body.classList.toggle('hidden-view', document.hidden)
  );
  if ('IntersectionObserver' in window)
    new IntersectionObserver(([entry]) => {
      saltInView = entry.isIntersecting;
      entry.target.classList.toggle('salt-offscreen', !saltInView);
    }).observe($('#salt'));
}
const saltSlot = (scene) =>
  '<div class="salt-slot" data-salt-scene="' + scene + '" aria-hidden="true"></div>';
const saltHeading = (html, scene) => '<div class="salt-with-scene">' + html + saltSlot(scene) + '</div>';

// Only one visitor may own a scene. Header taps still run independently.
const actor = { host: null, clock: 0, token: 0, last: 0, state: 'idle' };
function stopVisit() {
  clearTimeout(actor.clock);
  actor.token++;
  const h = actor.host;
  if (h) {
    clearTimeout(saltStops.get(h));
    h.removeAttribute('data-visible');
    h.removeAttribute('data-state');
    h.innerHTML = '';
    if (['visitor', 'endSalt'].includes(h.id)) h.remove();
  }
  actor.host = null;
  actor.state = 'idle';
}
function visit(h, endMove = 'wave', preview = false) {
  if (!h || document.hidden || reducedSalt() || (!preview && db.visits === false)) return;
  if (actor.host === h && actor.state !== 'idle' && endMove !== 'point') return;
  stopVisit();
  actor.host = h;
  const token = actor.token;
  const cue = endMove === 'point';
  const list = [
    [cue ? 'signal' : 'hello', endMove, 990],
    ['exit', 'blink', 355],
  ];
  let pos = 0;
  function next() {
    if (token !== actor.token) return;
    if (!h.isConnected || !list[pos] || reducedSalt() || document.hidden) return stopVisit();
    const [state, move, ms] = list[pos++];
    actor.state = h.dataset.state = state;
    h.dataset.visible = '';
    playSalt(h, move);
    actor.clock = setTimeout(next, ms);
  }
  next();
}
function homeVisit() {
  if (
    page !== 'home' ||
    actor.host ||
    scrollY > 20 ||
    reducedSalt() ||
    db.visits === false ||
    document.hidden ||
    $('dialog[open]') ||
    Date.now() - actor.last < 59000
  )
    return;
  if (!saltInView) return;
  actor.last = Date.now();
  playSalt($('#salt'), Math.random() < 0.5 ? 'wave' : 'peek');
}
function setupVisits() {
  function schedule() {
    homeVisit();
    setTimeout(schedule, 60000 + Math.random() * 45000);
  }
  setTimeout(schedule, 12000 + Math.random() * 12000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopVisit();
  });
  $('#modal').addEventListener('close', () => {
    if (actor.host?.id === 'stage') stopVisit();
  });
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', stopVisit);
}

;
// A possible match is only a prompt. Never collapse independent log keys.
let returnToDiary = false,
  logSaving = false;
function logName(l) {
  return db.recipes.find((r) => r.id === l.id)?.name || l.name || '';
}
function possibleRepeat(l, name = logName(l), rows = db.logs) {
  if (!l.date || !name) return false;
  const canonicalName = (s) => s.normalize('NFKC').replace(/\s/g, '');
  return rows.some(
    (x) =>
      x !== l &&
      (!l.key || x.key !== l.key) &&
      x.date === l.date &&
      canonicalName(logName(x)) === canonicalName(name)
  );
}
function chooseDish() {
  if (!db.recipes.length) return notice('请先添加菜谱');
  modal(
    '<h2>选择要补记的菜谱</h2><div class="stack">' +
      db.recipes.map((r, i) => btn(esc(r.name), 'addDiaryLog(' + i + ')')).join('') +
      '</div>'
  );
}
function addDiaryLog(i) {
  closeModal();
  id = db.recipes[i].id;
  startLog();
}
function leaveLog(saved) {
  if (returnToDiary && saved?.date) {
    day = saved.date;
    month = day.slice(0, 7);
  }
  done(returnToDiary ? 'calendar' : 'detail');
}
function diaryArt(r) {
  if (!r) return '';
  const link = db.links[r.id];
  if (r.illustration) return r.illustration;
  if (r.defaultIllustration) return defaultDish(r.name);
  if (link && Object.hasOwn(dishCatalog, link)) return dishCatalog[link];
  if (link && dishArtNames.includes(link)) return recipeArt(r);
  if (link && !foodArtNames.includes(link) && Object.hasOwn(db.art, link) && link === r.name)
    return db.art[link];
  if (!foodArtNames.includes(r.name) && Object.hasOwn(db.art, r.name)) return db.art[r.name];
  return defaultDish(r.name);
}
// Identity is the linked recipe id. Never combine different ids by display name.
function dayMenu(rows, book) {
  const dishes = new Map();
  for (const row of rows) {
    let item = dishes.get(row.id);
    if (!item) {
      const r = book.get(row.id);
      item = { name: r?.name || row.name || '未关联菜谱', url: diaryArt(r), count: 0 };
      dishes.set(row.id, item);
    }
    item.count++;
  }
  return [...dishes.values()];
}
function countMark(d) {
  return d.count > 1 ? '<span class="dish-count">×' + d.count + '</span>' : '';
}
function dateTile(k, d, rows, book) {
  const menu = dayMenu(rows, book),
    visible = menu.filter((x) => x.url).slice(0, 2);
  const extra = Math.max(0, menu.length - Math.max(visible.length, 1));
  const art = visible
    .map(
      (x) =>
        '<span class="dish-stamp"><img decoding="async" alt="' +
        esc(x.name) +
        '" src="' +
        esc(x.url) +
        '">' +
        countMark(x) +
        '</span>'
    )
    .join('');
  const caption = visible.length
    ? extra
      ? '+' + extra
      : ''
    : menu.length
      ? '<span class="no-plate">' +
        esc(menu[0].name.slice(0, 2)) +
        '</span>' +
        countMark(menu[0]) +
        (extra ? ' +' + extra : '')
      : '';
  return btn(
    '<span>' + d + '</span><span class="dishes">' + art + '</span><small>' + caption + '</small>',
    'tapDay(this,event)',
    day === k ? 'picked' : '',
    'data-date="' +
      k +
      '" aria-label="' +
      k +
      ' · ' +
      rows.length +
      ' 次，双击翻牌" aria-pressed="' +
      (day === k) +
      '"'
  );
}
let priorTap = null,
  unselectTask;
function selectDay(k) {
  day = k;
  for (const node of all('.calendar [data-date]')) {
    const on = node.dataset.date === k;
    node.classList.toggle('picked', on);
    node.setAttribute('aria-pressed', String(on));
  }
  $('#diaryRows').innerHTML = diaryRows(db.logs.filter((l) => l.date?.startsWith(month)));
}
function tapDay(node, event) {
  if (openCard || !node.isConnected) return;
  const k = node.dataset.date,
    now = performance.now();
  clearTimeout(unselectTask);
  const twice = priorTap?.node === node && now - priorTap.time < 370;
  if (twice || (event.detail === 0 && day === k)) {
    priorTap = null;
    if (day !== k) selectDay(k);
    showDayCard(node);
    return;
  }
  priorTap = { node, time: now };
  if (day !== k) selectDay(k);
  else
    unselectTask = setTimeout(() => {
      if (node.isConnected && !openCard && day === k) selectDay('');
    }, 380);
}

;
let openCard = null;
function cardMenu(menu) {
  const plates = menu
    .map((x, i) =>
      x.url
        ? '<div class="card-plate"><img alt="' +
          esc(x.name) +
          '" src="' +
          esc(x.url) +
          '">' +
          countMark(x) +
          '</div>'
        : ''
    )
    .filter(Boolean);
  const names = menu.map((x) => '<li><span>' + esc(x.name) + '</span><b>×' + x.count + '</b></li>').join('');
  return (
    (plates.length ? '<div class="card-stack">' + plates.join('') + '</div>' : '') +
    (names ? '<ol>' + names + '</ol>' : '<p>这天没有制作记录</p>')
  );
}
function showDayCard(tile) {
  if (openCard) return;
  const k = tile.dataset.date;
  const menu = dayMenu(
    db.logs.filter((x) => x.date === k),
    new Map(db.recipes.map((r) => [r.id, r]))
  );
  const dlg = document.createElement('dialog');
  dlg.id = 'dayCard';
  dlg.setAttribute('aria-label', k + ' 烹饪日历');
  dlg.innerHTML =
    '<div class="turning-card" role="button" tabindex="0" aria-label="收回日期卡片"><div class="day-front"><div class="en">COOKING DIARY</div><h2>' +
    k.replaceAll('-', ' . ') +
    '</h2>' +
    cardMenu(menu) +
    '<div class="check"></div></div><div class="day-back" aria-hidden="true"><div class="check"></div><img src="logo.png" alt=""><div class="check"></div></div></div>';
  const card = dlg.firstChild;
  const state = (openCard = {
    dlg,
    card,
    tile,
    y: scrollY,
    x: scrollX,
    phase: 'opening',
    scroll: document.documentElement.style.overflow,
  });
  document.body.append(dlg);
  document.documentElement.style.overflow = 'hidden';
  dlg.showModal();
  tile.style.visibility = 'hidden';
  const close = () => {
    if (state.phase !== 'shown') return;
    state.phase = 'closing';
    turnCard(state, true);
  };
  dlg.addEventListener('click', close);
  dlg.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!e.repeat) close();
    }
  });
  dlg.addEventListener('close', () => finishCard(state), { once: true });
  turnCard(state, false);
}
function finishCard(s) {
  if (s !== openCard) return;
  openCard = null;
  s.tile.style.visibility = '';
  document.documentElement.style.overflow = s.scroll;
  s.dlg.close();
  s.dlg.remove();
  if (s.tile.isConnected) {
    s.tile.focus({ preventScroll: true });
    scrollTo(s.x, s.y);
  }
}
function turnCard(s, reverse) {
  const origin = s.tile.getBoundingClientRect(),
    dest = s.card.getBoundingClientRect();
  const dx = origin.left + origin.width / 2 - dest.left - dest.width / 2;
  const dy = origin.top + origin.height / 2 - dest.top - dest.height / 2;
  const pose = (t, angle, w, h = w) =>
    'translate3d(' +
    dx * t +
    'px,' +
    dy * t +
    'px,0) scale(' +
    w +
    ',' +
    h +
    ') perspective(1100px) rotateY(' +
    angle +
    'deg)';
  const frames = [
    { offset: 0, transform: pose(1, 0, origin.width / dest.width, origin.height / dest.height) },
    { offset: 0.21, transform: pose(0.69, -71, 0.39) },
    { offset: 0.49, transform: pose(0.25, -180, 0.74) },
    { offset: 0.76, transform: pose(0.045, -287, 0.94) },
    { offset: 1, transform: pose(0, -360, 1) },
  ];
  const done = () => {
    if (openCard !== s) return;
    if (reverse) finishCard(s);
    else s.phase = 'shown';
  };
  if (reducedSalt() || !s.card.animate) return done();
  try {
    const ms = reverse ? 460 : 610;
    const anim = s.card.animate(frames, {
      duration: ms,
      direction: reverse ? 'reverse' : 'normal',
      easing: 'cubic-bezier(.28,.08,.26,1)',
    });
    const guard = setTimeout(() => anim.cancel(), ms + 250);
    anim.finished.then(done, done).finally(() => clearTimeout(guard));
  } catch {
    done();
  }
}

;
// Store notes only in the current tab. Keep images out of Web Storage.
function saveView() {
  if (!db || !appReady) return;
  try {
    const form = page === 'record' && $('#app form');
    const log = form ? { ...logDraft, ...Object.fromEntries(new FormData(form)) } : null;
    if (log) {
      delete log.photo;
      if (logDraft.photo === '') log.photo = '';
    }
    const v = {
      ...currentLocation(),
      created: db.created,
      month,
      day,
      scroll: scrollY,
      innerScroll: $('#app').scrollTop,
      log,
      returnToDiary,
      key: page === 'edit' ? draftKey : addDraftKey,
      stamp: Date.now(),
    };
    sessionStorage.setItem('pinch-view', JSON.stringify(v));
    // Standalone may restart in a fresh browsing context. No note/photo payload in the fallback.
    if (navigator.standalone && !blocked) {
      delete v.log;
      if (v.page === 'record') v.page = 'calendar';
      localStorage.setItem('pinch-last-screen', JSON.stringify(v));
    }
  } catch {}
}
function restoreView() {
  if (!warmView) return false;
  try {
    const v = warmView;
    if (!v || v.created !== db.created || Date.now() - v.stamp > 12 * 3600000) return false;
    if (['edit', 'add'].includes(v.page)) {
      const i = draftList().findIndex((x) => x.key === v.key);
      if (i < 0 && !v.key) {
        if (v.page === 'add') go('add');
        else {
          const recipe = db.recipes.find((x) => x.id === v.id);
          if (!recipe) return false;
          id = v.id;
          startEdit(recipe);
        }
        restoreOffset($('#app'), v.innerScroll || 0);
        return true;
      }
      if (i >= 0) {
        go('add');
        resumeDraft(i);
        restoreOffset($('#app'), v.innerScroll || 0);
        return true;
      }
      return false;
    }
    if (
      ![
        'detail',
        'cook',
        'calendar',
        'record',
        'timers',
        'tools',
        'stats',
        'me',
        'later',
        'home',
        'shop',
      ].includes(v.page)
    )
      return false;
    const r = db.recipes.find((x) => x.id === v.id);
    if (['detail', 'cook'].includes(v.page) && !r) return false;
    if (v.page === 'cook' && !r.steps[v.step]) return false;
    if (v.page === 'record') {
      const old = db.logs.find((x) => x.key === v.log?.key);
      if (!v.log || (!old && (!r || v.log.key)) || (old && old.id !== v.id)) return false;
      logDraft = { ...old, ...v.log };
      returnToDiary = !!v.returnToDiary || !r;
    }
    month = v.month;
    day = v.day;
    page = v.page;
    id = v.id;
    step = v.step;
    prev = v.prev;
    scale = v.scale;
    check = new Set(v.check);
    restoreOffset(window, v.scroll || 0);
    return false;
  } catch {
    page = 'home';
    return false;
  }
}
let lastHide = false;
function background() {
  if (lastHide || !appReady) return;
  lastHide = true;
  clearTimeout(draftTimeout);
  if (hasRecipeChanges()) saveDraft();
  saveView();
}
function foreground() {
  if (document.hidden || !lastHide || !appReady) return;
  lastHide = false;
  performance.mark('pinch-resume');
  tick();
  requestAnimationFrame(() => {
    performance.mark('pinch-resume-frame');
    unlock(false);
  });
}
document.addEventListener('freeze', background);
document.addEventListener('resume', foreground);
addEventListener('pagehide', background);
addEventListener('pageshow', foreground);
document.addEventListener('visibilitychange', () => (document.hidden ? background() : foreground()));

function restoreOffset(target, y) {
  const originalPage = page;
  requestAnimationFrame(() => {
    if (page !== originalPage) return;
    target.scrollTo(0, y);
    const pos = () => (target === window ? window.scrollY : target.scrollTop);
    const first = pos();
    // Recheck minor anchoring shifts after bundled type and form metrics settle.
    document.fonts?.ready.then(() =>
      requestAnimationFrame(() => {
        if (page === originalPage && Math.abs(pos() - first) <= 6 && pos() !== y) target.scrollTo(0, y);
      })
    );
  });
}

;
function finishSplash() {
  appReady = true;
  document.documentElement.classList.remove('resume');
  $('#returning')?.remove();
  releaseSplash?.();
  document.body.classList.add('ready');
  performance.mark('pinch-ready');
}
function setupViewport() {
  if (window.ResizeObserver)
    new ResizeObserver(([e]) => {
      if (e.target.offsetHeight) document.body.style.setProperty('--bar-h', e.target.offsetHeight + 'px');
    }).observe($('#timerbar'));
  const vv = window.visualViewport;
  if (!vv) return;
  let normal = vv.height,
    lastWidth = vv.width;
  const sync = () => {
    if (Math.abs(vv.width - lastWidth) > 45) {
      normal = vv.height;
      lastWidth = vv.width;
    }
    const input = document.activeElement;
    const edit = input?.matches(
      'textarea, [contenteditable=true], input:not([type=radio]):not([type=checkbox]):not([type=file]):not([type=range]):not([type=hidden])'
    );
    if (!edit) normal = Math.max(normal, vv.height);
    const key = Math.max(0, Math.max(normal, innerHeight) - vv.height - vv.offsetTop);
    document.body.classList.toggle('keyboard', !!edit && key > 105);
    document.body.style.setProperty('--keyboard', edit && key > 105 ? key + 'px' : '0px');
  };
  vv.addEventListener('resize', sync, { passive: true });
  vv.addEventListener('scroll', sync, { passive: true });
  document.addEventListener('focusin', sync);
  document.addEventListener('focusout', () => requestAnimationFrame(sync));
}
const offlineState = { shell: '正在连接', imports: '尚未缓存', details: '' };
let offlineReg, offlineTimeout;
const appRelease = document.querySelector('meta[name=pinch-release]').content;
const versionRank = (v) => v.split('.').reduce((sum, n) => sum * 1000 + Number(n), 0);
function offlineStatusHTML() {
  return (
    '<p class="note" id="offline">核心离线 · ' +
    esc(offlineState.shell) +
    '<br>识字和 PDF · ' +
    esc(offlineState.imports) +
    (offlineState.details ? '<br><small>' + esc(offlineState.details) + '</small>' : '') +
    '</p>' +
    btn('重新检查离线资源', 'refreshOffline()', 'plain red')
  );
}
function showOffline() {
  const el = $('#offline');
  if (!el) return;
  const box = document.createElement('div');
  box.innerHTML = offlineStatusHTML();
  el.replaceWith(box.firstElementChild);
}
function requestOffline() {
  const controller = navigator.serviceWorker.controller || offlineReg?.active;
  if (!controller) return;
  clearTimeout(offlineTimeout);
  controller.postMessage({ type: 'pinch-status', release: '0.9.9', warm: navigator.onLine });
  offlineTimeout = setTimeout(() => {
    offlineState.shell = '未收到当前版本响应';
    offlineState.details = '可联网重新打开 PINCH!，再点重新检查。';
    showOffline();
  }, 5000);
}
async function refreshOffline() {
  if (!offlineReg) {
    await useOffline();
    return;
  }
  try {
    await offlineReg.update();
  } catch {}
  requestOffline();
}
async function useOffline() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') {
    offlineState.shell = '当前打开方式不支持服务工作线程';
    showOffline();
    return;
  }
  navigator.serviceWorker.addEventListener('message', offlineMessage);
  navigator.serviceWorker.addEventListener('controllerchange', requestOffline);
  addEventListener('online', requestOffline);
  try {
    offlineReg = await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
    offlineReg.addEventListener('updatefound', () => {
      const w = offlineReg.installing;
      w?.addEventListener('statechange', () => {
        if (w.state === 'activated' || w.state === 'redundant') requestOffline();
      });
    });
    if (offlineReg.active) requestOffline();
    else {
      offlineState.shell = '正在安装网页缓存';
      showOffline();
      if (offlineReg.installing)
        offlineReg.installing.addEventListener('statechange', (e) => {
          if (e.target.state === 'redundant' && !offlineReg.active) {
            offlineState.shell = '安装失败';
            offlineState.details = '请确认 Pages 的 0.9.9 全部文件已部署。';
            showOffline();
          }
        });
    }
    navigator.serviceWorker.ready.then(requestOffline);
  } catch {
    offlineState.shell = '无法注册离线服务';
    offlineState.details = '请从 GitHub Pages 的 HTTPS 地址打开。';
    showOffline();
  }
}
function offlineMessage(e) {
  const s = e.data;
  if (s?.type !== 'offline-status') return;
  clearTimeout(offlineTimeout);
  if (s.release !== appRelease && typeof s.release === 'string') {
    if (s.core && versionRank(s.release) > versionRank(appRelease)) {
      updateAvailable = s.release;
      showUpdate();
      offlineState.shell = '新版本已就绪';
      offlineState.details = '完成编辑或计时后可在页首刷新。';
      showOffline();
      return;
    }
    offlineState.shell = '网页与缓存版本不同';
    offlineState.details = '联网关闭本页后重新打开。';
    showOffline();
    return;
  }
  if (s.release !== appRelease) return;
  offline = !!s.core;
  offlineState.shell = s.core ? '已就绪' : '缓存不完整';
  offlineState.imports = !s.missing.length
    ? '已就绪'
    : s.settled || !navigator.onLine
      ? '暂不可完全离线'
      : '正在准备';
  offlineState.details = s.failed?.length ? '缺少 ' + s.failed.join('、') : '';
  showOffline();
}
setupViewport();
boot();

let updateAvailable = '',
  lastCheck = 0;
function showUpdate() {
  if (!updateAvailable || !db) return;
  let holder = $('#upgrade');
  if (!holder) {
    holder = document.createElement('aside');
    holder.id = 'upgrade';
    $('#app').before(holder);
  }
  const busy =
    ['add', 'edit', 'cook', 'record'].includes(page) ||
    working ||
    db.timers.some((t) => t.end || t.state === 'waiting' || !t.rang);
  holder.hidden = busy;
  if (!busy && !holder.dataset.offered) {
    holder.dataset.offered = 'yes';
    notice('新版已就绪，回到页首可刷新更新');
  }
  holder.innerHTML =
    '<div class="bar"><b class="red">PINCH! ' +
    esc(updateAvailable) +
    ' 已就绪</b>' +
    btn('刷新更新', 'refreshApp()', 'primary') +
    '</div>';
}
async function refreshApp() {
  showUpdate();
  if ($('#upgrade')?.hidden || blocked || $('dialog[open]')) return;
  await queue;
  if (!blocked && !hasRecipeChanges() && !db.timers.some((t) => t.end || t.state === 'waiting' || !t.rang))
    location.reload();
}
function checkRelease() {
  if (lastHide || !offlineReg || document.hidden || !navigator.onLine || Date.now() - lastCheck < 30000)
    return;
  lastCheck = Date.now();
  offlineReg
    .update()
    .catch(() => {})
    .finally(requestOffline);
}
let releaseDelay;
function deferredRelease() {
  clearTimeout(releaseDelay);
  if (!document.hidden) releaseDelay = setTimeout(checkRelease, 1800);
}
addEventListener('pageshow', deferredRelease);
addEventListener('online', checkRelease);
document.addEventListener('visibilitychange', deferredRelease);
setInterval(checkRelease, 180000);
