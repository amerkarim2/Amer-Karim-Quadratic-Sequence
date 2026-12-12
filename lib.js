(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.SeqLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[٫،]/g,'.').replace(/[−–]/g,'-');if(!/^-?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function terms(raw){const parts=String(raw).trim().split(/[\s,،;]+/).filter(Boolean);if(parts.length<4)throw Error('أدخل أربعة حدود على الأقل، تبدأ من n = 1.');if(parts.length>12)throw Error('الحد الأقصى اثنا عشر حدًا.');return parts.map(p=>num(p,'الحد'));}
function fit(raw){const u=terms(raw),d1=[],d2=[];for(let i=1;i<u.length;i++)d1.push(u[i]-u[i-1]);for(let i=1;i<d1.length;i++)d2.push(d1[i]-d1[i-1]);const second=d2[0];if(d2.some(x=>Math.abs(x-second)>1e-9))throw Error('الفروق الثانية غير ثابتة، فالمتتابعة ليست تربيعية.');if(Math.abs(second)<1e-12)throw Error('الفروق الثانية كلها صفر، فالمتتابعة حسابية وليست تربيعية.');const a=second/2,b=d1[0]-3*a,c=u[0]-a-b;const next=[u.length+1,u.length+2].map(n=>a*n*n+b*n+c);return {u,d1,d2,a,b,c,next};}
function term(a,b,c,n){const A=num(a,'معامل n²'),B=num(b,'معامل n'),C=num(c,'الحد الثابت'),N=num(n,'الحد المطلوب');if(N<1||N>200||N!==Math.floor(N))throw Error('رقم الحد يجب أن يكون عددًا صحيحًا بين 1 و200.');return {value:A*N*N+B*N+C,n:N};}
function fmt(x){if(x===0)return '0';return x.toFixed(4).replace(/0+$/,'').replace(/\.$/,'').replace(/^-/,'−');}
function mono(v,letter,first){const m=Math.abs(v),body=(m===1&&letter)?letter:fmt(m)+letter;return first?(v<0?'−':'')+body:(v>0?' + ':' − ')+body;}
function formula(r){const a=+r.a,b=+r.b,c=+r.c,items=[];if(a!==0)items.push([a,'n²']);if(b!==0)items.push([b,'n']);if(c!==0)items.push([c,'']);if(!items.length)return 'uₙ = 0';return 'uₙ = '+items.map((it,i)=>mono(it[0],it[1],i===0)).join('');}
return {fit,term,fmt,formula};
}));
