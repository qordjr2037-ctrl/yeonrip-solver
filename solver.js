(function(G){
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t}return a||1}
function lcm(a,b){a=Math.abs(a);b=Math.abs(b);return a&&b?a/gcd(a,b)*b:Math.max(a,b)}
function F(n,d){if(d===undefined)d=1;if(d===0)throw Error('0으로 나눌 수 없습니다');if(d<0){n=-n;d=-d}var g=gcd(n,d);return{n:n/g,d:d/g}}
var Z=F(0),O=F(1);
function add(a,b){return F(a.n*b.d+b.n*a.d,a.d*b.d)}
function sub(a,b){return F(a.n*b.d-b.n*a.d,a.d*b.d)}
function mul(a,b){return F(a.n*b.n,a.d*b.d)}
function dv(a,b){if(b.n===0)throw Error('0으로 나눌 수 없습니다');return F(a.n*b.d,a.d*b.n)}
function fs(a){return a.d===1?String(a.n):(a.n<0?'-':'')+Math.abs(a.n)+'/'+a.d}
function fp(a){var s=fs(a);return a.n<0||a.d!==1?'('+s+')':s}
function L(x,y,c){return{x:x,y:y,c:c}}
function la(p,q){return L(add(p.x,q.x),add(p.y,q.y),add(p.c,q.c))}
function ls(p,q){return L(sub(p.x,q.x),sub(p.y,q.y),sub(p.c,q.c))}
function lk(p,k){return L(mul(p.x,k),mul(p.y,k),mul(p.c,k))}
function isC(p){return p.x.n===0&&p.y.n===0}
function norm(s){return String(s).replace(/[−–—]/g,'-').replace(/[×·]/g,'*').replace(/÷/g,'/').replace(/＝/g,'=').replace(/[Ｘ]/g,'x').replace(/[Ｙ]/g,'y').replace(/\s+/g,'').toLowerCase()}
function tok(s){var t=[],i=0,m;while(i<s.length){var ch=s[i];if(m=/^(\d+\.?\d*|\.\d+)/.exec(s.slice(i))){var str=m[1],p=str.indexOf('.');var v;if(p<0)v=F(parseInt(str,10));else{var fr=str.slice(p+1),den=Math.pow(10,fr.length);v=F(parseInt((str.slice(0,p)||'0')+fr,10),den)}t.push({k:'n',v:v});i+=str.length}else if(ch==='x'||ch==='y'){t.push({k:'v',v:ch});i++}else if('+-*/()'.indexOf(ch)>=0){t.push({k:ch});i++}else throw Error('알 수 없는 글자: '+ch)}return t}
function parseExpr(s){var t=tok(s),i=0;function pk(){return t[i]}
function E(){var r=T();while(pk()&&(pk().k==='+'||pk().k==='-')){var o=t[i++].k,q=T();r=o==='+'?la(r,q):ls(r,q)}return r}
function T(){var r=Fa();for(;;){var p=pk();if(!p)break;if(p.k==='*'||p.k==='/'){i++;var q=Fa();r=p.k==='*'?mm(r,q):dd(r,q)}else if(p.k==='n'||p.k==='v'||p.k==='('){r=mm(r,Fa())}else break}return r}
function Fa(){var p=pk();if(!p)throw Error('식이 덜 끝났습니다');if(p.k==='-'){i++;return lk(Fa(),F(-1))}if(p.k==='+'){i++;return Fa()}if(p.k==='n'){i++;return L(Z,Z,p.v)}if(p.k==='v'){i++;return p.v==='x'?L(O,Z,Z):L(Z,O,Z)}if(p.k==='('){i++;var r=E();if(!pk()||pk().k!==')')throw Error('괄호가 닫히지 않았습니다');i++;return r}throw Error('식을 읽을 수 없습니다')}
function mm(p,q){if(isC(p))return lk(q,p.c);if(isC(q))return lk(p,q.c);throw Error('일차식이 아닙니다(x·y 곱)')}
function dd(p,q){if(!isC(q))throw Error('문자로 나눌 수 없습니다');return lk(p,dv(O,q.c))}
var r=E();if(i<t.length)throw Error('식을 끝까지 읽지 못했습니다');return r}
function toEq(P,Q){var d=ls(P,Q);var a=d.x,b=d.y,c=F(-d.c.n,d.c.d);var m=lcm(lcm(a.d,b.d),c.d);var A=a.n*(m/a.d),B=b.n*(m/b.d),C=c.n*(m/c.d);var g=gcd(gcd(A,B),C);if(A===0&&B===0)throw Error('x, y 가 없는 식입니다');return{a:A/g,b:B/g,c:C/g,m:m,g:g}}
function term(k,v,first){if(k===0)return'';var s=k<0?(first?'-':' - '):(first?'':' + ');var ak=Math.abs(k);return s+(ak===1?'':ak)+v}
function fe(e){var s=term(e.a,'x',true);s+=term(e.b,'y',!s);return s+' = '+e.c}
function fterm(k,v,first){if(k.n===0)return'';var neg=k.n<0,a=F(Math.abs(k.n),k.d);var s=neg?(first?'-':' - '):(first?'':' + ');return s+(a.n===1&&a.d===1&&v?'':(a.d!==1&&v?'('+fs(a)+')':fs(a)))+v}
function km(k,val,first){var ak=Math.abs(k);var s=k<0?(first?'-':' - '):(first?'':' + ');return s+(ak===1?'':ak+'×')+fp(val)}
function fl(kx,ky,c){var s=fterm(kx,'x',true);s+=fterm(ky,'y',!s);var cs=fterm(c,'',!s);s+=cs;return s||'0'}
function parseSys(s1,s2){var a=norm(s1),b=norm(s2||''),src=[];if(!b){var p=a.split('=');if(p.length!==3)throw Error('식 두 개를 넣거나 A=B=C 꼴로 넣으세요');var A=parseExpr(p[0]),B=parseExpr(p[1]),C=parseExpr(p[2]);return{abc:true,parts:p,e:[toEq(A,C),toEq(B,C)],raw:[[A,C],[B,C]]}}
[a,b].forEach(function(s){var p=s.split('=');if(p.length!==2)throw Error('등호(=)가 하나인 식을 넣으세요: '+s);src.push([parseExpr(p[0]),parseExpr(p[1])])});return{abc:false,e:[toEq(src[0][0],src[0][1]),toEq(src[1][0],src[1][1])],raw:src}}
function solve(s1,s2,method){var S=parseSys(s1,s2),e=S.e,st=[];var e1=e[0],e2=e[1];
var l1=['① '+fe(e1),'② '+fe(e2)];if(S.abc)l1.unshift('A=B=C 꼴은 A=C, B=C 두 식으로 바꿉니다.');
if(e1.m!==1||e2.m!==1)l1.push('분수·소수 계수는 분모의 최소공배수를 양변에 곱해 정수로 만들었습니다.');
st.push({t:'1단계 · 식을 ax + by = c 꼴로 정리',l:l1});
var D=e1.a*e2.b-e2.a*e1.b;
if(D===0){var same=e1.a*e2.c-e2.a*e1.c===0&&e1.b*e2.c-e2.b*e1.c===0;st.push({t:'2단계 · 두 식 비교',l:['x, y 계수의 비가 같습니다: '+e1.a+' : '+e2.a+' = '+e1.b+' : '+e2.b,same?'상수항의 비도 같아 두 식은 같은 직선입니다.':'상수항의 비가 달라 두 직선은 평행입니다.']});st.push({t:'답',l:[same?'해가 무수히 많습니다.':'해가 없습니다.']});return{kind:same?'inf':'none',steps:st,e:e}}
var X=F(e1.c*e2.b-e2.c*e1.b,D),Y=F(e1.a*e2.c-e2.a*e1.c,D);
if(method==='dae')st=st.concat(dae(e1,e2));else st=st.concat(gagam(e1,e2));
var chk=[];S.raw.forEach(function(r,i){var lv=add(add(mul(r[0].x,X),mul(r[0].y,Y)),r[0].c),rv=add(add(mul(r[1].x,X),mul(r[1].y,Y)),r[1].c);if(lv.n!==rv.n||lv.d!==rv.d)throw Error('검산 실패');var ee=e[i];chk.push((i?'② ':'① ')+(ee.a?km(ee.a,X,true):'')+(ee.b?km(ee.b,Y,!ee.a):'')+' = '+ee.c+' ✓')});
st.push({t:'검산 · 두 식에 넣어 보기',l:chk});st.push({t:'답',l:['x = '+fs(X)+', y = '+fs(Y)]});
return{kind:'one',x:X,y:Y,steps:st,e:e}}
function gagam(e1,e2){var st=[];var zero=[e1.a,e1.b,e2.a,e2.b].indexOf(0);
if(zero>=0){var one=zero<2?e1:e2,oth=zero<2?e2:e1,tag=zero<2?'①':'②',ot=zero<2?'②':'①';var v=one.a===0?'y':'x',k=one.a===0?one.b:one.a,val=F(one.c,k);
st.push({t:'2단계 · 한 문자만 있는 식 먼저',l:[tag+' '+fe(one)+' 에서 '+v+' = '+one.c+(k===1?'':' ÷ '+fp(F(k)))+' = '+fs(val)]});st.push(back(oth,ot,v,val));return st}
var Lx=lcm(e1.a,e2.a),Ly=lcm(e1.b,e2.b);var v=Ly<=Lx?'y':'x',p1=v==='y'?e1.b:e1.a,p2=v==='y'?e2.b:e2.a,Lc=v==='y'?Ly:Lx,m1=Lc/Math.abs(p1),m2=Lc/Math.abs(p2);
var f1={a:e1.a*m1,b:e1.b*m1,c:e1.c*m1},f2={a:e2.a*m2,b:e2.b*m2,c:e2.c*m2};var l=[v+' 를 없앱니다. '+v+' 계수 '+p1+', '+p2+' 의 절댓값을 최소공배수 '+Lc+'에 맞춥니다.'];
l.push('①×'+m1+' : '+fe(f1));l.push('②×'+m2+' : '+fe(f2));st.push({t:'2단계 · 없앨 문자의 계수 맞추기',l:l});
var same=(p1>0)===(p2>0),r=same?{a:f1.a-f2.a,b:f1.b-f2.b,c:f1.c-f2.c}:{a:f1.a+f2.a,b:f1.b+f2.b,c:f1.c+f2.c};var u=v==='y'?'x':'y',k=u==='x'?r.a:r.b,val=F(r.c,k);
st.push({t:'3단계 · 두 식을 '+(same?'빼기':'더하기'),l:['부호가 '+(same?'같으므로 빼면':'다르므로 더하면')+' '+v+' 가 없어집니다.',fe(r),u+' = '+r.c+(k===1?'':' ÷ '+fp(F(k)))+' = '+fs(val)]});
st.push(back(e1.b===0&&u==='x'||e1.a===0&&u==='y'?e2:e1,e1.b===0&&u==='x'||e1.a===0&&u==='y'?'②':'①',u,val));return st}
function back(e,tag,u,val){var w=u==='x'?'y':'x',ku=u==='x'?e.a:e.b,kw=u==='x'?e.b:e.a;var rest=sub(F(e.c),mul(F(ku),val)),wv=dv(rest,F(kw));
return{t:'4단계 · 구한 값을 '+tag+'에 대입',l:[tag+' '+fe(e)+' 에 '+u+' = '+fs(val)+' 대입',(u==='x'?(ku?(Math.abs(ku)===1?(ku<0?'-':''):ku+'×')+fp(val)+(kw<0?' - ':' + ')+(Math.abs(kw)===1?'':Math.abs(kw))+'y':fl(Z,F(kw),Z)):(ku?(Math.abs(kw)===1?(kw<0?'-':''):kw)+'x'+(ku<0?' - ':' + ')+(Math.abs(ku)===1?'':Math.abs(ku)+'×')+fp(val):fl(F(kw),Z,Z)))+' = '+e.c,fl(u==='x'?Z:F(kw),u==='x'?F(kw):Z,Z)+' = '+fs(rest)].concat(kw===1?[]:[w+' = '+fs(wv)])}}
function dae(e1,e2){var st=[],c=[[0,'a'],[0,'b'],[1,'a'],[1,'b']],E=[e1,e2],best=null;c.forEach(function(q){var k=E[q[0]][q[1]];if(k===0)return;var s=Math.abs(k)===1?0:Math.abs(k);if(!best||s<best.s)best={i:q[0],k:q[1],s:s}});
var e=E[best.i],o=E[1-best.i],tg=best.i?'②':'①',ot=best.i?'①':'②',v=best.k==='a'?'x':'y',u=v==='x'?'y':'x',kv=e[best.k],ku=v==='x'?e.b:e.a;
var cu=F(-ku,kv),cc=F(e.c,kv);var ex=(fterm(cu,u,true)+fterm(cc,'',!fterm(cu,u,true)))||'0';
st.push({t:'2단계 · 한 문자에 대해 풀기',l:[tg+' '+fe(e)+' → '+v+' 에 대해 풀기',v+' = '+ex]});
var ov=v==='x'?o.a:o.b,ou=v==='x'?o.b:o.a;var K=add(F(ou),mul(F(ov),cu)),R=sub(F(o.c),mul(F(ov),cc));
var lhs=v==='x'?(ov?(Math.abs(ov)===1?(ov<0?'-':''):ov)+'('+ex+')':'')+(ou?(ou<0?' - ':(ov?' + ':''))+(Math.abs(ou)===1?'':Math.abs(ou))+'y':''):(ou?(Math.abs(ou)===1?(ou<0?'-':''):ou)+'x':'')+(ov?(ov<0?' - ':(ou?' + ':''))+(Math.abs(ov)===1?'':Math.abs(ov))+'('+ex+')':'');
if(K.n===0)throw Error('대입 후 계수 0');var val=dv(R,K);
st.push({t:'3단계 · '+ot+'에 대입',l:[ot+' '+fe(o)+' 에 '+v+' = '+ex+' 대입',lhs+' = '+o.c,fl(u==='x'?K:Z,u==='y'?K:Z,Z)+' = '+fs(R),u+' = '+fs(val)]});
var vv=add(mul(cu,val),cc);var sx=(cu.n?(Math.abs(cu.n)===1&&cu.d===1?(cu.n<0?'-':''):(cu.n<0?'-':'')+fp(F(Math.abs(cu.n),cu.d))+'×')+fp(val):'')+(cc.n?(cu.n?(cc.n<0?' - ':' + '):(cc.n<0?'-':''))+fs(F(Math.abs(cc.n),cc.d)):'');st.push({t:'4단계 · '+v+' 구하기',l:[v+' = '+(sx||'0')+' = '+fs(vv)]});return st}
function rnd(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function practice(seed,n){var r=rnd(seed),out=[];function ri(a,b){return a+Math.floor(r()*(b-a+1))}function nz(a,b){var v=0;while(!v)v=ri(a,b);return v}
while(out.length<n){var x=ri(-5,6),y=ri(-5,6),a1=nz(-5,5),b1=nz(-5,5),a2=nz(-5,5),b2=nz(-5,5);if(a1*b2-a2*b1===0)continue;var e1={a:a1,b:b1,c:a1*x+b1*y},e2={a:a2,b:b2,c:a2*x+b2*y};out.push({q1:fe(e1),q2:fe(e2),x:x,y:y})}return out}
var api={solve:solve,practice:practice,fe:fe,fs:fs,F:F,parseSys:parseSys};if(typeof module!=='undefined'&&module.exports)module.exports=api;else G.YR=api})(this);