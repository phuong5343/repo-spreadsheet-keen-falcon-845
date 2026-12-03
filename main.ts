import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'fs';
const{MAKEFUN_INPUT_DIR:D='/input',MAKEFUN_OUTPUT_DIR:U='/output'}=process.env;let m,a;
const[E1,E2,E3,E4,E5,E6,E7]='#VALUE! #DIV/0! #REF! #N/A #NUM! #NAME? #CIRC!'.split(' ').map(c=>({e:c}));
const F=x=>isFinite(x)?x:E5,I=v=>v?.e;
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v==null?0:I(v)?v:typeof v=='boolean'?+v:(m=R.exec(v))?+m[1]/(m[2]?100:1):E1;
const T=v=>typeof v=='string'?v:v==null?'':I(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(v?+v.toPrecision(15):0);
const B=v=>typeof v=='boolean'?v:I(v)?v:v==null?false:typeof v=='number'?! !v:(m=v.toUpperCase())=='TRUE'?true:m=='FALSE'?false:E1;
const K=v=>v===+v?0:typeof v=='string'?1:2;
const C=(a,b)=>{if(a===null)a=[0,'',!1][K(b)];if(b===null)b=[0,'',!1][K(a)];let x=K(a),y=K(b);if(x-y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const O2=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const H=v=>I(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v||0);
const X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|[<>]=?|[-+*/^&=%,()]))/y;
const L=s=>{let o=[];while(m=X.exec(s))o.push(m[1]?+m[1]:m[2]||m[3]||m[4]||m[5]);return o};
const W='=|<>|<|>|<=|>=;&;+|-;*|/;^;'.split(';').map(s=>s.split('|'));
const A=s=>{let t=L(s),i=0;const o=v=>t[i]==v,x=v=>{if(!o(v))throw 0;i++},f=()=>{let z=t[i++];if(z==null)throw 0;if(typeof z=='number')return['l',z];if(z[0]=='"')return['l',z.slice(1,-1).replaceAll('""','"')];z=z.toUpperCase();if(/^\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?$/.test(z)){let p=z.replaceAll('$','').split(':'),u=O2(p[0]),w=p[1]&&O2(p[1]);return w?['g',Math.min(u[0],w[0]),Math.min(u[1],w[1]),Math.max(u[0],w[0]),Math.max(u[1],w[1])]:['r',u[0],u[1]]}if(z=='('){let q=b(0);x(')');return q}if(z[0]>='A'&&z[0]<='z'){if(o('(')){i++;let w=[];for(;!o(')');i+=o(',')?1:0)w.push(b(0));x(')');return['f',z,w]}return z=='TRUE'||z=='FALSE'?['l',z=='TRUE']:['x',z]}throw 0},u=()=>{let q=o('-')||o('+')?t[i++]:0,v=q?['n',q,u()]:f();while(o('%')){i++;v=['p',0,v]}return v},b=l=>{let v=l>4?u():b(l+1);while(W[l].includes(t[i])){let q=t[i++];v=['b',q,v,b(l+1)]}return v};let r=b(0);if(i-t.length)throw 0;return r};
const j=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const wh=v=>I(v)?v:Math.trunc(v),wn=a=>wh(N(Y(a)));
const lk=(v,l,t)=>{let f=-1;for(let i=0;i<l.length;i++){let x=l[i];if(x==null||I(x)||K(x)!=K(v))continue;let o=C(x,v);if(!t){if(!o)return i}else if(t>0?o<=0:o>=0)f=i;else break}return f};
const cs=(n,e)=>{let q=j(n);if(!q)return null;let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=(e||q[3]);c++)o.push(S(c,r));return o};
const nb=a=>{let o=[];for(const n of a){let q=cs(n);if(q)for(const v of q){if(I(v))return v;if(v===+v)o.push(v)}else{let v=N(Y(n));if(I(v))return v;o.push(v)}}return o};
const S=(c,r)=>{let x=a[r*32+c];if(!x)return null;if(!x[2])return x[5];if(x[6])return E7;return(x[4]??=Y(x[3]))==null?0:x[4]};
const Y=n=>{let k=n[0];if(k=='l')return n[1];if(k=='r')return S(n[1],n[2]);if(k=='g')return E1;if(k=='x')return E6;if(k=='f')return(G[n[1]]||(()=>E6))(n[2]);if(k=='b')return J(n[1],Y(n[2]),Y(n[3]));let v=Y(n[2]),q=N(v);if(I(q))return q;return k=='p'?q/100:n[1]=='+'?v:-q||0};
const J=(o,p,q)=>{if(o=='&'){let s=T(p),t=T(q);return I(s)?s:I(t)?t:s+t}if('<>='.includes(o[0])){if(I(p))return p;if(I(q))return q;let z=C(p,q);return eval('z'+(o=='='?'==':o=='<>'?'!=':o)+'0')}let x=N(p),y=N(q);if(I(x)||I(y))return I(x)?x:y;return o=='+'?F(x+y):o=='-'?F(x-y):o=='*'?F(x*y):o=='/'?y?F(x/y):E2:!x&&!y?E5:!x&&y<0?E2:(q=x**y)!=q?E5:F(q)};
const sd=(a,l)=>{if(!a[0]||a[2])return E1;let t=T(Y(a[0]));if(I(t))return t;let n=a[1]?wn(a[1]):1;if(I(n))return n;if(n<0)return E1;return l?t.slice(0,n):t.slice(t.length-n)};
const pt=(a,k)=>{if(a[1]||!a[0])return E1;let n=wn(a[0]);if(I(n))return n;if(n<61||n>2958465)return E5;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const sm=x=>x.reduce((s,v)=>s+v,0),Ag=(a,f)=>{let x=nb(a);return I(x)?x:f(x)};
const vt=(a,l,h)=>{if(!a[l-1]||a[h])return E1;let v=Y(a[0]);if(I(v))return v;if(v==null)return E4;let q=j(a[1]);return q?[v,q]:E1};
const G={SUM:a=>Ag(a,x=>F(sm(x))),AVERAGE:a=>Ag(a,x=>x.length?F(sm(x)/x.length):E2),MIN:a=>Ag(a,x=>x.length?Math.min(...x):0),MAX:a=>Ag(a,x=>x.length?Math.max(...x):0),COUNT:a=>{let n=0;for(const z of a){let q=cs(z);if(q)for(const v of q)n+=v===+v;else{let v=Y(z);n+=v!=null&&!I(N(v))}}return n},IF:a=>{if(!a[1]||a[3])return E1;let c=B(Y(a[0]));if(I(c))return c;return c?Y(a[1]):a[2]?Y(a[2]):false},VLOOKUP:a=>{let z=vt(a,3,4);if(I(z))return z;let v=z[0],q=z[1],o=wn(a[2]);if(I(o))return o;let p=a[3]?B(Y(a[3])):true;if(I(p))return p;if(o<1)return E1;if(o+q[1]>q[3]+1)return E3;let k=lk(v,cs(q,q[1]),+p);return k<0?E4:S(q[1]+o-1,q[2]+k)},INDEX:a=>{if(!a[1]||a[3])return E1;let q=j(a[0]);if(!q)return E1;let r=wn(a[1]);if(I(r))return r;let o=1;if(a[2]){o=wn(a[2]);if(I(o))return o}else if(q[2]==q[4]&&q[3]>q[1])o=r,r=1;if(r<1||o<1)return E1;if(r+q[2]>q[4]+1||o+q[1]>q[3]+1)return E3;return S(q[1]+o-1,q[2]+r-1)},MATCH:a=>{let z=vt(a,2,3);if(I(z))return z;let v=z[0],q=z[1],t=1;if(a[2]){t=wn(a[2]);if(I(t))return t;t=Math.sign(t)}if(q[2]-q[4]&&q[1]-q[3])return E4;let k=lk(v,cs(q),t);return k<0?E4:k+1},CONCAT:a=>{let s='';for(const z of a){for(const v of cs(z)||[Y(z)]){let t=T(v);if(I(t))return t;s+=t}}return s},LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{if(a[1]||!a[0])return E1;let t=T(Y(a[0]));return I(t)?t:t.length},DATE:a=>{if(a[3]||!a[2])return E1;let p=a.map(wn),w=p.find(I);if(w)return w;if(p[0]<1900||p[0]>9999)return E5;let s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465?E5:s},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const V=(n,d)=>{let k=n[0];if(k=='r')d.add(n[2]*32+n[1]);else if(k=='g')for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)d.add(r*32+c);else if(k=='f')for(const q of n[2])V(q,d);else n.slice(2).forEach(q=>V(q,d));return d};
for(const id of readdirSync(D)){a=[];
for(const l of readFileSync(D+'/'+id+'/workbook.txt','utf8').split('\n')){
if(!l)continue;let[r,o]=l.split('\t'),q=O2(r),f=o[0]=='=';
a[q[1]*32+q[0]]=[q[0],q[1],f,f?A(o.slice(1)):0,void 0,f?0:o[0]=="'"?o.slice(1):o=='TRUE'?true:o=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(o)?+o:o,false,0,r]}
a.forEach(x=>{if(!x[2])return;x[7]=[...V(x[3],new Set())].map(k=>a[k]).filter(y=>y&&y[2])});
a.forEach(x=>{if(!x[2])return;let s=[...x[7]],v=new Set(s);while(s.length){let y=s.pop();if(y===x){x[6]=true;break}for(const k of y[7])if(!v.has(k))v.add(k),s.push(k)}});
a.forEach(x=>{if(x[2])S(x[0],x[1])});
let d=U+'/'+id;mkdirSync(d,{recursive:!0});
let o='';a.forEach(x=>{if(x[2])o+=x[8]+'\t'+H(S(x[0],x[1]))+'\n'});writeFileSync(d+'/values.txt',o)}
