/* empty css               */(function(){const u=document.createElement("link").relList;if(u&&u.supports&&u.supports("modulepreload"))return;for(const p of document.querySelectorAll('link[rel="modulepreload"]'))f(p);new MutationObserver(p=>{for(const b of p)if(b.type==="childList")for(const C of b.addedNodes)C.tagName==="LINK"&&C.rel==="modulepreload"&&f(C)}).observe(document,{childList:!0,subtree:!0});function h(p){const b={};return p.integrity&&(b.integrity=p.integrity),p.referrerPolicy&&(b.referrerPolicy=p.referrerPolicy),p.crossOrigin==="use-credentials"?b.credentials="include":p.crossOrigin==="anonymous"?b.credentials="omit":b.credentials="same-origin",b}function f(p){if(p.ep)return;p.ep=!0;const b=h(p);fetch(p.href,b)}})();function lr(y,u,h,f){function p(b){return b instanceof h?b:new h(function(C){C(b)})}return new(h||(h=Promise))(function(b,C){function M(T){try{I(f.next(T))}catch(j){C(j)}}function w(T){try{I(f.throw(T))}catch(j){C(j)}}function I(T){T.done?b(T.value):p(T.value).then(M,w)}I((f=f.apply(y,u||[])).next())})}const Ha=function(y){if(y.firstElementChild)return y.firstElementChild;const u=y.childNodes;for(let h=0,f=u.length;h<f;h++)if(u[h]instanceof Element)return u[h];return null},Ra=function(y){return y.childElementCount||Array.prototype.filter.call(y.childNodes||[],function(u){return u instanceof Element}).length},qs=function(y){if(y.childNodes)for(let u=0;u<y.childNodes.length;u++){const h=y.childNodes[u];h.nodeType===8||h.nodeType===3&&!/\S/.test(h.nodeValue||"")?(y.removeChild(h),u--):h.nodeType===1&&qs(h)}},rc=()=>typeof DOMParser<"u"?new DOMParser:{parseFromString:(y,u)=>({body:{childNodes:[],firstChild:null,appendChild:()=>{},removeChild:()=>{}}})},Ii=function(y){if(typeof y=="number"||!isNaN(Number(y)))return document.createTextNode(String(y));if(typeof y=="string")try{const f=rc().parseFromString(y,"text/html").body;if(f.childNodes.length===1)return f.firstChild;{const p=document.createDocumentFragment();for(;f.firstChild;)p.appendChild(f.firstChild);return p}}catch{return document.createTextNode(y)}else return document.createTextNode("")},ic=function(y){return Object.prototype.toString.call(y)==="[object Object]"},$s=y=>{const u=y.configs;return{rules:{style:{pattern:/(\<style id=[\s\S]+?\>[\s\S]+?\<\/style\>)/g,exec:function(h){var f;const p=document.createElement("template");p.innerHTML=h;const b=(p.content||p).querySelector("style");if(!b||!b.id)return"";const C=document.getElementById(b.id);return C&&((f=C.parentNode)===null||f===void 0||f.removeChild(C)),document.head.appendChild(b),""}},commentArea:{pattern:/##\*([\s\S]+?)##/g,exec:function(h){return""}},preEvaluate:{pattern:/##!([\s\S]+?)##/g,exec:function(h,f){try{new Function("compomint","tmplId",h)(y,f)}catch(p){if(u.throwError)throw console.error(`Template preEvaluate error in "${f}", ${p.name}: ${p.message}`),p;console.warn(`Template preEvaluate error in "${f}", ${p.name}: ${p.message}`)}return""}},interpolate:{pattern:/##=([\s\S]+?)##/g,exec:function(h){return`';
{let __t, interpolate=${h};
__p+=((__t=(typeof (interpolate)=='function' ? (interpolate)() : (interpolate)))==null ? '' : String(__t) );};
__p+='`}},escape:{pattern:/##-([\s\S]+?)##/g,exec:function(h){return`';
{let __t, escape=${h};
__p+=((__t=(compomint.tools.escapeHtml.escape(typeof (escape)=='function' ? (escape)() : (escape))))==null ? '' : String(__t) );};
__p+='`}},elementProps:{pattern:/data-co-props="##:([\s\S]+?)##"/g,exec:function(h){return`';
{const eventId = (__lazyScope.elementPropsArray.length);
__p+='data-co-props="'+eventId+'"';

__lazyScope.elementPropsArray[eventId] = ${h}};
__p+='`},lazyExec:function(h,f,p,b){f.elementPropsArray.forEach(function(C,M){const w=b.querySelector(`[data-co-props="${M}"]`);w&&(delete w.dataset.coProps,C&&Object.keys(C).forEach(function(I){w.setAttribute(I,String(C[I]))}))})}},namedElement:{pattern:/data-co-named-element="##:([\s\S]+?)##"/g,exec:function(h){return`';
const eventId = (__lazyScope.namedElementArray.length);
__p+='data-co-named-element="'+eventId+'"';

__lazyScope.namedElementArray[eventId] = ${h};
__p+='`},lazyExec:function(h,f,p,b){f.namedElementArray.forEach(function(C,M){const w=b.querySelector(`[data-co-named-element="${M}"]`);if(!w){u.debug&&console.warn(`Named element target not found for ID ${M} in template ${p.tmplId}`);return}delete w.dataset.coNamedElement,p[C]=w})}},elementRef:{pattern:/data-co-element-ref="##:([\s\S]+?)##"/g,exec:function(h){return`';
{const eventId = (__lazyScope.elementRefArray.length);
__p+='data-co-element-ref="'+eventId+'"';
var ${h} = null;
__lazyScope.elementRefArray[eventId] = function(target) {${h} = target;}};
__p+='`},lazyExec:function(h,f,p,b){f.elementRefArray.forEach(function(C,M){const w=b.querySelector(`[data-co-element-ref="${M}"]`);if(!w){u.debug&&console.warn(`Element ref target not found for ID ${M} in template ${p.tmplId}`);return}delete w.dataset.coElementRef,C.call(w,w)})}},elementLoad:{pattern:/data-co-load="##:([\s\S]+?)##"/g,exec:function(h){const f=h.split("::");return`';
{const eventId = (__lazyScope.elementLoadArray.length);
__p+='data-co-load="'+eventId+'"';
__lazyScope.elementLoadArray[eventId] = {loadFunc: ${f[0]}, customData: ${f[1]}};}
__p+='`},lazyExec:function(h,f,p,b){f.elementLoadArray.forEach(function(C,M){const w=b.querySelector(`[data-co-load="${M}"]`);if(!w){u.debug&&console.warn(`Element load target not found for ID ${M} in template ${p.tmplId}`);return}delete w.dataset.coLoad;try{if(typeof C.loadFunc=="function"){const I=[w,w,{data:h,element:w,customData:C.customData,component:p,compomint:y}];C.loadFunc.call(...I)}}catch(I){if(console.error(`Error executing elementLoad function for ID ${M} in template ${p.tmplId}:`,I,C.loadFunc),u.throwError)throw I}})}},event:{pattern:/data-co-event="##:([\s\S]+?)##"/g,exec:function(h){const f=h.split(":::");let p=`';
{const eventId = (__lazyScope.eventArray.length);
__p+='data-co-event="'+eventId+'"';
`;const b=[];for(let C=0,M=f.length;C<M;C++){const w=f[C].split("::");b.push(`{eventFunc: ${w[0]}, $parent: this, customData: ${w[1]}}`)}return p+=`__lazyScope.eventArray[eventId] = [${b.join(",")}];}
__p+='`,p},lazyExec:function(h,f,p,b){const C=this,M=C.attacher;M&&f.eventArray.forEach(function(w,I){const T=b.querySelector(`[data-co-event="${I}"]`);if(!T){u.debug&&console.warn(`Event target not found for ID ${I} in template ${p.tmplId}`);return}delete T.dataset.coEvent;for(let j=0,P=w.length;j<P;j++){const K=w[j];K.eventFunc&&(Array.isArray(K.eventFunc)?K.eventFunc.forEach(function(G){M(C,h,f,p,b,T,G,K)}):M(C,h,f,p,b,T,K.eventFunc,K))}})},trigger:function(h,f){const p=new Event(f,{bubbles:!0,cancelable:!0});h.dispatchEvent(p)},attacher:function(h,f,p,b,C,M,w,I){const T=h.trigger,j=Ha(C),P=Ra(C)===1?j:null;if(!w)return;const K=[M,null,{data:f,customData:I.customData,element:M,componentElement:P||j?.parentElement,component:b,compomint:y}];if(typeof w=="function"){const oe=function(le){le.stopPropagation(),K[1]=le;try{w.call(...K)}catch(_){if(console.error(`Error in event handler for template ${b.tmplId}:`,_,w),u.throwError)throw _}};M.addEventListener("click",oe),I.element=M,I.eventFunc=oe;return}if(!ic(w))return;const G=w,X=G.triggerName;X&&(b.trigger=b.trigger||{},b.trigger[X]={}),Object.keys(G).forEach(function(oe){const le=G[oe];if(oe==="load"){K[1]=M;try{le.call(...K)}catch(de){if(console.error(`Error in 'load' event handler for template ${b.tmplId}:`,de,le),u.throwError)throw de}return}else if(oe==="namedElement"){b[le]=M;return}else if(oe==="triggerName")return;const _=function(de){de.stopPropagation(),K[1]=de;try{le.call(...K)}catch(ee){if(console.error(`Error in '${oe}' event handler for template ${b.tmplId}:`,ee,le),u.throwError)throw ee}};M.addEventListener(oe,_),I.element=M,w[oe]=_,X&&T&&(b.trigger[X][oe]=function(){T(M,oe)})})}},element:{pattern:/##%([\s\S]+?)##/g,exec:function(h){const f=h.split("::");return`';
{
const elementId = (__lazyScope.elementArray.length);
__p+='<template data-co-tmpl-element-id="'+elementId+'"></template>';
__lazyScope.elementArray[elementId] = {childTarget: ${f[0]}, nonblocking: ${f[1]||!1}};};
__p+='`},lazyExec:function(h,f,p,b){f.elementArray.forEach(function(C,M){const w=C.childTarget,I=C.nonblocking,T=b.querySelector(`template[data-co-tmpl-element-id="${M}"]`);if(!T){u.debug&&console.warn(`Element insertion placeholder not found for ID ${M} in template ${p.tmplId}`);return}if(!T.parentNode){u.debug&&console.warn(`Element insertion placeholder for ID ${M} in template ${p.tmplId} has no parent.`);return}const j=function(){if(!T||!T.parentNode){u.debug&&console.warn(`Placeholder for ID ${M} removed before insertion in template ${p.tmplId}.`);return}try{if(w instanceof Array){const P=document.createDocumentFragment();w.forEach(function(K){if(!K)return;const G=K.element||K;let X=null;if(typeof G=="string"||typeof G=="number")X=Ii(G);else if(typeof G=="function")X=Ii(G());else if(G instanceof Node)X=G;else{u.debug&&console.warn(`Invalid item type in element array for ID ${M}, template ${p.tmplId}:`,G);return}if(K.beforeAppendTo)try{K.beforeAppendTo()}catch(oe){console.error("Error in beforeAppendTo (array item):",oe)}X&&P.appendChild(X)}),T.parentNode.replaceChild(P,T),w.forEach(function(K){K&&K.afterAppendTo&&setTimeout(()=>{try{K.afterAppendTo()}catch(G){console.error("Error in afterAppendTo (array item):",G)}},0)})}else if(typeof w=="string"||typeof w=="number")T.parentNode.replaceChild(Ii(w),T);else if(typeof w=="function")T.parentNode.replaceChild(Ii(w()),T);else if(w&&(w.element||w)instanceof Node){const P=w,K=P.element||P;if(P.beforeAppendTo)try{P.beforeAppendTo()}catch(G){console.error("Error in beforeAppendTo:",G)}T.parentNode.replaceChild(K,T),P.afterAppendTo&&setTimeout(()=>{try{P.afterAppendTo&&P.afterAppendTo()}catch(G){console.error("Error in afterAppendTo:",G)}},0),P.tmplId&&(P.parentComponent=p)}else u.debug&&console.warn(`Invalid target for element insertion ID ${M}, template ${p.tmplId}:`,w),T.parentNode.removeChild(T)}catch(P){if(console.error(`Error during element insertion for ID ${M}, template ${p.tmplId}:`,P),u.throwError)throw P;if(T&&T.parentNode)try{T.parentNode.removeChild(T)}catch{}}};I===void 0||I===!1?j():setTimeout(j,typeof I=="number"?I:0)})}},lazyEvaluate:{pattern:/###([\s\S]+?)##/g,exec:function(h){return`';
__lazyScope.lazyEvaluateArray.push(function(data) {${h}});
__p+='`},lazyExec:function(h,f,p,b){const C=Ha(b),M=Ra(b)===1?C:null;f.lazyEvaluateArray.forEach(function(w,I){try{w.call(M||b,h)}catch(T){if(console.error(`Error in lazyEvaluate block ${I} for template ${p.tmplId}:`,T,w),u.throwError)throw T}})}},evaluate:{pattern:/##([\s\S]+?)##/g,exec:h=>`';
`+h+`
__p+='`},escapeSyntax:{pattern:/#\\#([\s\S]+?)#\\#/g,exec:function(h){return`'+
'##${h}##'+
'`}}},keys:{dataKeyName:"data",statusKeyName:"status",componentKeyName:"component",i18nKeyName:"i18n"}}},ac=y=>{y("co-Ele","<##=data[0]##></##=data[0]##>###compomint.tools.applyElementProps(this, data[1]);##"),y("co-Element",`##
  data.tag = data.tag || 'div';
  ##
  &lt;##=data.tag##
    ##=data.id ? 'id="' + (data.id === true ? component._id : data.id) + '"' : ''##
    data-co-props="##:data.props##"
    data-co-event="##:data.event##"&gt;
    ##if (typeof data.content === "string") {##
    ##=data.content##
    ##} else {##
      ##%data.content##
    ##}##
  &lt;/##=data.tag##&gt;`)},Vs=typeof window,Zt={isServer(){return(Vs==="undefined"||globalThis.__SSR_ENVIRONMENT__)&&typeof globalThis<"u"&&typeof globalThis.process<"u"&&typeof globalThis.process.versions<"u"&&!!globalThis.process.versions.node},isBrowser(){return Vs!=="undefined"&&typeof document<"u"&&!globalThis.__SSR_ENVIRONMENT__},hasDOM(){return typeof document<"u"&&typeof document.createElement=="function"},isNode(){return typeof globalThis.process<"u"&&typeof globalThis.process.versions<"u"&&!!globalThis.process.versions.node}};class Ht{constructor(){this.elements=new Map,this.styleCollector=[],this.scriptCollector=[]}static getInstance(){return Ht.instance||(Ht.instance=new Ht),Ht.instance}createElement(u){const h={nodeType:1,tagName:u.toUpperCase(),id:"",className:"",textContent:"",_innerHTML:"",attributes:new Map,children:[],parentNode:null,style:{},dataset:{},firstChild:null,lastChild:null,childElementCount:0,firstElementChild:null,content:null,get childNodes(){return this.children},setAttribute(f,p){this.attributes.set(f,p),f==="id"&&(this.id=p),f==="class"&&(this.className=p)},set innerHTML(f){this._innerHTML=f,this.children=[],f&&this.parseAndCreateChildren(f)},get innerHTML(){return this._innerHTML||""},parseAndCreateChildren(f){const p=/<template[^>]*?id\s*=\s*["']([^"']+)["'][^>]*?>([\s\S]*?)<\/template>/gi,b=/<script[^>]*?type\s*=\s*["']text\/template["'][^>]*?id\s*=\s*["']([^"']+)["'][^>]*?>([\s\S]*?)<\/script>/gi,C=/<script[^>]*?type\s*=\s*["']text\/compomint["'][^>]*?id\s*=\s*["']([^"']+)["'][^>]*?>([\s\S]*?)<\/script>/gi;let M;for(p.lastIndex=0;(M=p.exec(f))!==null;){const w=this.createTemplateElement(M[1],M[2]);this.children.push(w),w.parentNode=this}for(b.lastIndex=0;(M=b.exec(f))!==null;){const w=this.createScriptElement(M[1],M[2],"text/template");this.children.push(w),w.parentNode=this}for(C.lastIndex=0;(M=C.exec(f))!==null;){const w=this.createScriptElement(M[1],M[2],"text/compomint");this.children.push(w),w.parentNode=this}},createTemplateElement(f,p){const C=Ht.getInstance().createElement("template");C.id=f,C.setAttribute("id",f);const M=p.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#x27;/g,"'");return C._innerHTML=M,C},createScriptElement(f,p,b){const M=Ht.getInstance().createElement("script");return M.id=f,M.setAttribute("id",f),M.setAttribute("type",b),M._innerHTML=p,M},getAttribute(f){return this.attributes.get(f)||null},appendChild(f){return this.children.push(f),f.parentNode=this,this.firstChild=this.children[0]||null,this.lastChild=this.children[this.children.length-1]||null,this.childElementCount=this.children.length,this.firstElementChild=this.children[0]||null,f},removeChild(f){const p=this.children.indexOf(f);return p>-1&&(this.children.splice(p,1),f.parentNode=null,this.firstChild=this.children[0]||null,this.lastChild=this.children[this.children.length-1]||null,this.childElementCount=this.children.length,this.firstElementChild=this.children[0]||null),f},normalize(){},querySelector(f){if(f.startsWith("#")){const p=f.substring(1);return this.findById(p)}if(f.startsWith(".")){const p=f.substring(1);return this.findByClass(p)}return this.findByTagName(f)},querySelectorAll(f){const p=[],b=f.split(",").map(C=>C.trim());for(const C of b){this.matches&&this.matches(C)&&(p.includes(this)||p.push(this));for(const M of this.children)if(M.querySelectorAll){const w=M.querySelectorAll(C);for(const I of w)p.includes(I)||p.push(I)}}return p},matches(f){const p=f.trim();if(p.startsWith("#"))return this.id===p.substring(1);if(p.startsWith("."))return this.className.includes(p.substring(1));if(p.includes("[")&&p.includes("]")){const b=p.match(/^(\w+)(?:\[|$)/);if(b){const M=b[1].toLowerCase();if(this.tagName.toLowerCase()!==M)return!1}const C=p.match(/\[([^\]]+)\]/g);if(C)for(const M of C){const w=M.slice(1,-1);if(w.includes("=")){const I=w.split("="),T=I[0].trim(),j=I[1].replace(/['"]/g,"").trim();if(this.getAttribute(T)!==j)return!1}else{const I=w.trim();if(!(this.getAttribute(I)!==null))return!1}}return!0}return this.tagName.toLowerCase()===p.toLowerCase()},findById(f){if(this.id===f)return this;for(const p of this.children){const b=p.findById&&p.findById(f);if(b)return b}return null},findByClass(f){if(this.className.includes(f))return this;for(const p of this.children){const b=p.findByClass&&p.findByClass(f);if(b)return b}return null},findByTagName(f){if(this.tagName===f.toUpperCase())return this;for(const p of this.children){const b=p.findByTagName&&p.findByTagName(f);if(b)return b}return null},toHTML(){if(this.tagName.toLowerCase()==="template")return this.innerHTML?this.innerHTML:this.children.map(p=>typeof p=="string"?p:p.toHTML?p.toHTML():"").join("");let f=`<${this.tagName.toLowerCase()}`;for(const[p,b]of this.attributes)f+=` ${p}="${b}"`;if(["img","br","hr","input","meta","link"].includes(this.tagName.toLowerCase()))return f+=" />",f;if(f+=">",this.textContent)f+=this.textContent;else if(this.innerHTML)f+=this.innerHTML;else for(const p of this.children)typeof p=="string"?f+=p:p.toHTML&&(f+=p.toHTML());return f+=`</${this.tagName.toLowerCase()}>`,f}};return u.toLowerCase()==="template"&&(h.content=this.createDocumentFragment(),h.innerHTML,Object.defineProperty(h,"innerHTML",{get:function(){return this._innerHTML||""},set:function(f){if(this._innerHTML=f,this.content.children=[],f){this.parseAndCreateChildren(f);for(const p of this.children)this.content.children.push(p),p.parentNode=this.content;this.content.firstChild=this.content.children[0]||null,this.content.lastChild=this.content.children[this.content.children.length-1]||null,this.content.childElementCount=this.content.children.length,this.content.firstElementChild=this.content.children[0]||null}},configurable:!0,enumerable:!0})),h}createDocumentFragment(){return{nodeType:11,children:[],firstChild:null,lastChild:null,childElementCount:0,firstElementChild:null,get childNodes(){return this.children},appendChild(u){return this.children.push(u),u.parentNode=this,this.firstChild=this.children[0]||null,this.lastChild=this.children[this.children.length-1]||null,this.childElementCount=this.children.length,this.firstElementChild=this.children[0]||null,u},removeChild(u){const h=this.children.indexOf(u);return h>-1&&(this.children.splice(h,1),u.parentNode=null,this.firstChild=this.children[0]||null,this.lastChild=this.children[this.children.length-1]||null,this.childElementCount=this.children.length,this.firstElementChild=this.children[0]||null),u},normalize(){},querySelector(u){for(const h of this.children)if(h.querySelector){const f=h.querySelector(u);if(f)return f}return null},querySelectorAll(u){const h=[],f=u.split(",").map(p=>p.trim());for(const p of f)for(const b of this.children)if(b.querySelectorAll){const C=b.querySelectorAll(p);for(const M of C)h.includes(M)||h.push(M)}return h},toHTML(){return this.children.map(u=>typeof u=="string"?u:u.toHTML?u.toHTML():"").join("")}}}createTextNode(u){return{nodeType:3,textContent:u,toHTML(){return this.textContent}}}createComment(u){return{nodeType:8,textContent:u,toHTML(){return`<!-- ${this.textContent} -->`}}}collectStyle(u){this.styleCollector.push(u)}collectScript(u){this.scriptCollector.push(u)}getCollectedStyles(){return this.styleCollector.join(`
`)}getCollectedScripts(){return[...this.scriptCollector]}reset(){this.styleCollector=[],this.scriptCollector=[]}}function oc(){const y=Ht.getInstance();return{createElement:u=>y.createElement(u),createDocumentFragment:()=>y.createDocumentFragment(),createTextNode:u=>y.createTextNode(u),createComment:u=>y.createComment(u),getElementById:u=>null,head:{appendChild:u=>{u.tagName==="STYLE"?y.collectStyle(u.textContent||u.innerHTML):u.tagName==="SCRIPT"&&y.collectScript(u.textContent||u.innerHTML)},removeChild:()=>{},innerHTML:""},body:{appendChild:()=>{},removeChild:()=>{},innerHTML:"",contains:()=>!1},documentElement:{lang:"en",getAttribute:function(u){return u==="lang"?this.lang:null},setAttribute:function(u,h){u==="lang"&&(this.lang=h)}}}}function sc(){return{Node:{prototype:{}},Element:{prototype:{}},CharacterData:{prototype:{}},DocumentType:{prototype:{}},XMLHttpRequest:function(){throw new Error("XMLHttpRequest is not available in SSR environment")}}}function lc(){return class{constructor(u){this.tagName="",this.innerHTML="",this.textContent="",this.id="",this.className="",this.children=[],this.parentNode=null,u&&(this.tagName=u.toUpperCase())}}}function Fa(){if(Zt.isNode()){globalThis.__SSR_ENVIRONMENT__=!0;const y=oc(),u=sc();return globalThis.document=y,globalThis.window=u,typeof globalThis.global<"u"&&(globalThis.global.document=y,globalThis.global.window=u),globalThis.Element=lc(),globalThis.Node=class{},globalThis.CharacterData=class{},globalThis.DocumentType=class{},globalThis.XMLHttpRequest=function(){throw new Error("XMLHttpRequest is not available in SSR environment. Use static template rendering instead.")},!0}return!1}class dc{constructor(u,h={}){this.renderStartTime=0,this.compomint=u,this.options=Object.assign({renderToString:!0,hydrateOnClient:!1,generateIds:!0,preserveWhitespace:!1,lang:"en"},h),this.polyfill=Ht.getInstance(),this.setupEnvironment()}setupEnvironment(){Zt.isServer()&&(Fa(),this.setupSSROverrides())}setupSSROverrides(){const u=globalThis.document;u&&(u.createElement=h=>this.polyfill.createElement(h))}renderToString(u){return lr(this,arguments,void 0,function*(h,f={},p={}){this.renderStartTime=Date.now();const b=Object.assign(Object.assign({},this.options),p);if(this.polyfill.reset(),p.lang){const C=globalThis.document;C&&C.documentElement&&(C.documentElement.lang=p.lang)}try{const C=this.compomint.tmplCache.get(h);if(!C||!C.sourceGenFunc)throw new Error(`Template "${h}" not found or missing sourceGenFunc`);const M=Object.assign(Object.assign({},f),{$ssr:!0,$generateIds:b.generateIds,$hydrateOnClient:b.hydrateOnClient});let w;try{w=C.sourceGenFunc.call(null,M,{},{tmplId:h},this.compomint.i18n,this.compomint,this.compomint.tmpl||{},{},!1)}catch(X){throw X}let I=(typeof w=="string"?w:String(w)).trim();I=this.extractStylesAndScripts(I),C.templateText&&this.extractStylesFromTemplateText(C.templateText);const T=this.polyfill.getCollectedStyles(),j=this.polyfill.getCollectedScripts(),P=this.compomint.tools.genId(h),K={templateIds:[h],componentIds:[P],renderTime:Date.now()-this.renderStartTime};return{html:I.replace(/^(<[a-z]+)/,`$1 data-co-id="${P}" data-co-tmpl-id="${h}"`)||"",css:T,scripts:j,metadata:K}}catch(C){throw new Error(`SSR rendering failed for template "${h}": ${C}`)}})}renderMultiple(u){return lr(this,arguments,void 0,function*(h,f={}){this.renderStartTime=Date.now(),this.polyfill.reset();const p=[];for(const T of h){const j=yield this.renderToString(T.id,T.data,f);p.push(j)}const b=p.map(T=>T.html).join(`
`),C=p.map(T=>T.css).filter(Boolean).join(`
`),M=p.reduce((T,j)=>T.concat(j.scripts),[]),w=p.reduce((T,j)=>T.concat(j.metadata.templateIds),[]),I=p.reduce((T,j)=>T.concat(j.metadata.componentIds),[]);return{html:b,css:C,scripts:M,metadata:{templateIds:w,componentIds:I,renderTime:Date.now()-this.renderStartTime}}})}renderPage(u){return lr(this,arguments,void 0,function*(h,f={},p={}){const b=yield this.renderToString(h,f),{title:C="Compomint SSR Page",meta:M=[],links:w=[],scripts:I=[],bodyClass:T="",lang:j="en"}=p;return`<!DOCTYPE html>
<html lang="${j}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${this.escapeHTML(C)}</title>
  ${M.map(P=>{const K=P.name?`name="${this.escapeHTML(P.name)}"`:"",G=P.property?`property="${this.escapeHTML(P.property)}"`:"";return`<meta ${K}${G} content="${this.escapeHTML(P.content)}">`}).join(`
  `)}
  ${w.map(P=>`<link ${Object.keys(P).map(G=>`${G}="${this.escapeHTML(P[G])}"`).join(" ")}>`).join(`
  `)}
  ${b.css?`<style>
${b.css}
</style>`:""}
</head>
<body${T?` class="${this.escapeHTML(T)}"`:""}>
  ${b.html}
  ${I.map(P=>P.src?`<script ${Object.keys(P).map(G=>`${G}="${this.escapeHTML(P[G])}"`).join(" ")}><\/script>`:P.content?`<script>${P.content}<\/script>`:"").join(`
  `)}
  ${b.scripts.map(P=>`<script>${P}<\/script>`).join(`
  `)}
  ${this.generateHydrationScript(b)}
</body>
</html>`})}renderComponentSSR(u,h){return lr(this,void 0,void 0,function*(){const f=this.polyfill.createDocumentFragment(),p=u(h,f);return p&&typeof p.then=="function"?yield p:p})}extractHTML(u){if(!u||!u.element)return console.warn("Component or component.element is missing"),"";if(typeof u.element.toHTML=="function")return u.element.toHTML();if(u.element.nodeType===11){const h=u.element.childNodes||[];return Array.from(h).map(f=>typeof f.toHTML=="function"?f.toHTML():f.innerHTML?f.innerHTML:f.textContent?f.textContent:f.nodeType===3&&f.textContent||"").join("")}return u.element.innerHTML?u.element.innerHTML:u.element.textContent?u.element.textContent:""}generateHydrationScript(u){if(!this.options.hydrateOnClient)return"";const h={templateIds:u.metadata.templateIds,componentIds:u.metadata.componentIds,renderTime:u.metadata.renderTime};return`
<script>
  // Compomint SSR Hydration Data
  window.__COMPOMINT_SSR__ = ${JSON.stringify(h)};
  
  // Hydration helper
  window.__COMPOMINT_HYDRATE__ = function(compomint) {
    console.log('Hydrating Compomint SSR components...', window.__COMPOMINT_SSR__);
    // Additional hydration logic can be added here
  };
<\/script>`}escapeHTML(u){const h={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#x27;"};return u.replace(/[&<>"']/g,f=>h[f]||f)}extractStylesAndScripts(u){const h=/<style[^>]*>([\s\S]*?)<\/style>/gi;u=u.replace(h,(p,b)=>(b&&b.trim()&&this.polyfill.collectStyle(b.trim()),""));const f=/<script[^>]*(?:src\s*=\s*["'][^"']*["'])?[^>]*>([\s\S]*?)<\/script>/gi;return u.replace(f,(p,b)=>{const C=b.trim();return C&&this.polyfill.collectScript(C),p}),u}extractStylesFromTemplateText(u){const h=u.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#x27;/g,"'"),f=/<style[^>]*>([\s\S]*?)<\/style>/gi;let p;for(;(p=f.exec(h))!==null;){const b=p[1].trim();b&&this.polyfill.collectStyle(b)}}getStats(){return{environment:Zt.isServer()?"server":"client",polyfillActive:Zt.isServer(),lastRenderTime:this.renderStartTime?Date.now()-this.renderStartTime:0}}}function ja(y,u={}){return new dc(y,u)}const cc=y=>{const u=$s(y),h={rules:{},keys:Object.assign({},u.keys)};return Object.keys(u.rules).forEach(f=>{f==="evaluate"&&(h.rules.element={pattern:/##%([\s\S]+?)##/g,exec:function(p){return`';
__p+='<!-- SSR: Element insertion not supported -->';
__p+='`}}),f!=="style"&&f!=="element"&&(h.rules[f]=Object.assign({},u.rules[f]))}),h.rules.element||(h.rules.element={pattern:/##%([\s\S]+?)##/g,exec:function(f){return`';
__p+='<!-- SSR: Element insertion not supported -->';
__p+='`}}),h};class fr{constructor(u={}){this.routes={},this.currentPath="",this.listenerBound=!1,this.handlePopState=()=>{this.resolveCurrentLocation()},this.mode=u.mode||"history",this.onRouteMatch=u.onRouteMatch,this.onNotFound=u.onNotFound,this.beforeEachHook=u.beforeEach,this.afterEachHook=u.afterEach,u.routes&&this.registerRoutes(u.routes)}registerRoutes(u){const h=(f,p="")=>{for(const b of Object.keys(f)){const C=f[b];if(!C||typeof C!="object")continue;let M=b.startsWith("/")?b:p?`${p}/${b}`:`/${b}`;M=M.replace(/\/+/g,"/"),M.length>1&&M.endsWith("/")&&(M=M.slice(0,-1)),(C.render||C.handler||C.pageComponent||C.page)&&(this.routes[M]=Object.assign(Object.assign({},C),{path:M})),Object.keys(C).filter(I=>I!=="render"&&I!=="handler"&&I!=="meta"&&I!=="params"&&typeof C[I]=="object").length>0&&h(C,M)}};h(u)}start(){typeof window>"u"||(this.listenerBound||(this.mode==="history"?window.addEventListener("popstate",this.handlePopState):window.addEventListener("hashchange",this.handlePopState),this.listenerBound=!0),this.resolveCurrentLocation())}stop(){typeof window>"u"||!this.listenerBound||(this.mode==="history"?window.removeEventListener("popstate",this.handlePopState):window.removeEventListener("hashchange",this.handlePopState),this.listenerBound=!1)}getCurrentPath(){return typeof window>"u"?"/":this.mode==="hash"?window.location.hash.slice(1)||"/":window.location.pathname+window.location.search}resolveCurrentLocation(){const u=this.getCurrentPath();return this.matchAndDispatch(u)}match(u){const[h,f]=u.split("?"),p=(h||"/").replace(/\/+/g,"/").replace(/\/$/,"")||"/",b={};f&&new URLSearchParams(f).forEach((w,I)=>{b[I]=w});const C=p.split("/").filter(Boolean);for(const M of Object.keys(this.routes)){const w=M.split("/").filter(Boolean);if(w.length!==C.length)continue;const I={};let T=!0;for(let j=0;j<w.length;j++)if(w[j].startsWith(":")){const P=w[j].slice(1);I[P]=decodeURIComponent(C[j])}else if(w[j]!==C[j]){T=!1;break}if(T){const j=this.routes[M];return{path:p,routePattern:M,params:I,queryParams:b,handler:j.handler||j.render,meta:j.meta,rawRoute:j}}}if(p==="/"&&this.routes["/"]){const M=this.routes["/"];return{path:"/",routePattern:"/",params:{},queryParams:b,handler:M.handler||M.render,meta:M.meta,rawRoute:M}}return null}navigate(u,h={}){if(typeof window>"u")return;const f=this.currentPath,p=b=>{if(!b){if(this.mode==="history")h.replace?window.history.replaceState(h.state||{},"",u):window.history.pushState(h.state||{},"",u);else{const C="#"+(u.startsWith("/")?u:"/"+u);if(h.replace){const M=window.location.href.replace(/(#.*)?$/,C);window.location.replace(M)}else window.location.hash=C}this.matchAndDispatch(u,f)}};this.beforeEachHook?this.beforeEachHook(u,f,p):p(!1)}matchAndDispatch(u,h=this.currentPath){const f=this.match(u);return this.currentPath=u,f?(f.handler&&f.handler(f.params,f.queryParams,f),this.onRouteMatch&&this.onRouteMatch(f),this.afterEachHook&&this.afterEachHook(u,h),f):(this.onNotFound&&this.onNotFound(u),null)}}fr.matchRoute=Ga;fr.buildPageToRouterMap=el;fr.getUrlForStateFromMap=uc;fr.parseUrlFromPath=fc;function Ga(y,u,h,f={}){if(!y||y.length===0||y.length===1&&y[0]===""){const M=u["/"]?u["/"]:u;return Object.assign(Object.assign({},M),{params:Object.assign(Object.assign({},M.params),f)})}const p=y[0];let b=u[p];if(!b&&p!==void 0&&p!==""){const w=Object.keys(u).filter(I=>I!=="/"&&I!=="page"&&I!=="params"&&I!=="url"&&I!=="pageComponent").find(I=>I.startsWith(":"));if(w){b=u[w];const I=w.slice(1);f[I]=p}}if(b)return Ga(y.slice(1),b,h,f);if(u.queryParamsParser){const M=u.queryParamsParser(u.params,h,u);return Object.assign(Object.assign({},M),{params:Object.assign(Object.assign({},M.params),f)})}const C=u["/"]?u["/"]:u;return Object.assign(Object.assign({},C),{params:Object.assign(Object.assign({},C.params),f)})}function el(y,u={}){if(!y||typeof y!="object")return u;y.page&&(u[y.page]=y);for(const h of Object.keys(y))h!=="pageComponent"&&h!=="params"&&typeof y[h]=="object"&&y[h]!==null&&el(y[h],u);return u}function uc(y,u,h,f=""){const p=y[u];let b="/";return p&&(typeof p.url=="function"?b=p.url(h):typeof p.url=="string"&&(b=p.url)),`${f}${b}`}function fc(y,u,h,f){let p=y;f&&p.startsWith(`${f}/`)?p=p.slice(f.length+1):f&&p===f?p="":p.startsWith("/")&&(p=p.slice(1));const b=new URLSearchParams(u),C=p.split("/");return Ga(C,h,b)}typeof Object.assign!="function"&&Object.defineProperty(Object,"assign",{value:function(u,...h){if(u==null)throw new TypeError("Cannot convert undefined or null to object");const f=Object(u);for(let p=0,b=h.length;p<b;p++){const C=h[p];if(C!=null)for(let M in C)Object.prototype.hasOwnProperty.call(C,M)&&(f[M]=C[M])}return f},writable:!0,configurable:!0});(function(y){y.forEach(function(u){!u||u.hasOwnProperty("remove")||Object.defineProperty(u,"remove",{configurable:!0,enumerable:!0,writable:!0,value:function(){this.parentNode!==null&&this.parentNode.removeChild(this)}})})})([typeof Element<"u"?Element.prototype:{},typeof CharacterData<"u"?CharacterData.prototype:{},typeof DocumentType<"u"?DocumentType.prototype:{}].filter(Boolean));(function(y){y||typeof window>"u"||!window.Node||Object.defineProperty(window.Node.prototype,"isConnected",{get:function(){return document.body.contains(this)}})})(typeof window<"u"&&window.Node&&"isConnected"in window.Node.prototype);const ne={},dr={},mn=ne.tools=ne.tools||{},ke=ne.configs=Object.assign({printExecTime:!1,debug:!1,throwError:!0},ne.configs),cr=ne.tmplCache=ne.tmplCache||new Map;cr.has("anonymous")||cr.set("anonymous",{elements:new Set});const pc=typeof document<"u"&&"content"in document.createElement("template"),hc=/(.)^/,Ks={"'":"\\'","\\":"\\\\","\r":"\\r","\n":"\\n","	":"\\t","\u2028":"\u2028","\u2029":"\u2029","><":"><","<":"<",">":">"},Pa=/\>( |\n)+\<|\>( |\n)+|( |\n)+\<|\\|'|\r|\n|\t|\u2028|\u2029/g;Zt.isServer()?ne.templateEngine=cc(ne):ne.templateEngine=$s(ne);const Di=(function(){const y={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#x27;","`":"&#x60;"},u=Object.keys(y).reduce((f,p)=>(f[y[p]]=p,f),{}),h=function(f){const p=function(w){return f[w]},b=`(?:${Object.keys(f).join("|").replace(/\\/g,"\\\\")})`,C=RegExp(b),M=RegExp(b,"g");return function(w){return w=w==null?"":`${w}`,C.test(w)?w.replace(M,p):w}};return{escape:h(y),unescape:h(u)}})();mn.escapeHtml=Di;const tl=function(y){const u=[],h=[],f={},p={};return Object.keys(y).forEach(function(b){const C=y[b];if(C&&typeof C=="object"&&C.pattern instanceof RegExp&&typeof C.exec=="function"&&(u.push((C.pattern||hc).source),h.push(C.exec)),C&&typeof C=="object"&&typeof C.lazyExec=="function"){const M=`${b}Array`;f[M]=C.lazyExec,p[M]=[]}}),{templateRules:y,pattern:new RegExp(u.join("|"),"g"),exec:h,lazyExecKeys:Object.keys(p),lazyExec:f,lazyScopeSeed:JSON.stringify(p)}},Na=function(y){return Ks[y]||Ks[y.replace(/[ \n]/g,"")]||""},gc=tl(ne.templateEngine.rules),mc=function(y,u,h){ke.printExecTime&&console.time(`tmpl: ${y}`);let f=0,p="";return u.replace(h.pattern,function(...b){const C=b[0],M=b[b.length-2];p+=u.slice(f,M).replace(Pa,Na);let w,I=null;if(b.slice(1,-2).some(function(T,j){return T!==void 0?(w=T,I=j,!0):!1}),w!==void 0&&I!==null)try{p+=h.exec[I].call(h.templateRules,w,y)}catch(T){if(console.error(`Error executing template rule index ${I} for match "${w}" in template "${y}":`,T),ke.throwError)throw T;p+=""}else p+=C.replace(Pa,Na);return f=M+C.length,C}),p+=u.slice(f).replace(Pa,Na),ke.printExecTime&&console.timeEnd(`tmpl: ${y}`),p},vc=ne.template=function(u,h,f){let p=ne.templateEngine,b=gc;f&&(p={rules:Object.assign({},p.rules,f.rules||{}),keys:Object.assign({},p.keys,f.keys||{})},b=tl(p.rules));const C=`
/* tmplId: ${u} */
//# sourceURL=http://tmpl//${u.split("-").join("//")}.js
// if (__debugger) {
// debugger;
// }
let __p='';
__p+='${mc(u,h,b)}';
return __p;`;let M=null;try{M=new Function(p.keys.dataKeyName,p.keys.statusKeyName,p.keys.componentKeyName,p.keys.i18nKeyName,"compomint","tmpl","__lazyScope","__debugger",C)}catch(I){if(ke.throwError){console.error(`Template compilation error in "${u}", ${I.name}: ${I.message}`);try{new Function(p.keys.dataKeyName,p.keys.statusKeyName,p.keys.componentKeyName,p.keys.i18nKeyName,"compomint","tmpl","__lazyScope","__debugger",C)}catch{}throw I}else return()=>({})}const w=function(...T){let j,P,K,G,X;const oe=T[0];oe&&typeof oe=="object"&&(oe.$wrapperElement||oe.$callback||oe.$baseComponent||oe.$existingElement)?(j=Object.assign({},oe),P=j.$wrapperElement,delete j.$wrapperElement,K=j.$callback,delete j.$callback,G=j.$baseComponent,delete j.$baseComponent,X=j.$existingElement,delete j.$existingElement):(j=oe,typeof T[1]=="function"?(P=void 0,K=T[1],G=T[2]):(P=T[1],K=T[2],G=T[3]));const le=p.keys.dataKeyName,_=p.keys.statusKeyName,de=JSON.parse(b.lazyScopeSeed),ee=Object.assign(G||{},{tmplId:u,element:null,status:G&&G.status||{},replace:function(V){const S=this;if(!S.element||!(S.element instanceof Node)||!S.element.parentElement){ke.debug&&console.warn(`Cannot replace template "${u}": element not in DOM.`);return}S.element.parentElement.replaceChild(V.element||V,S.element)},remove:function(V=!1){const S=this;if(S.beforeRemove)try{S.beforeRemove()}catch(ve){console.error("Error in beforeRemove:",ve)}de.eventArray&&de.eventArray.forEach(function(ve){ve.forEach(function(ue){ue.element&&(typeof ue.eventFunc=="function"?ue.element.removeEventListener("click",ue.eventFunc):Object.keys(ue.eventFunc).forEach(function(Fe){ue.element.removeEventListener(Fe,ue.eventFunc[Fe])}),Object.keys(ue).forEach(Fe=>delete ue[Fe]))})});const B=S.element instanceof Node?S.element.parentElement:null,x=S.element;if(B)if(V){const ve=document.createElement("template");B.replaceChild(ve,S.element),S.element=ve}else B.removeChild(S.element);else ke.debug&&console.warn(`Cannot remove template "${u}": element not in DOM.`);if(S.afterRemove)try{S.afterRemove()}catch(ve){console.error("Error in afterRemove:",ve)}return x},appendTo:function(V){const S=this;if(S.beforeAppendTo)try{S.beforeAppendTo()}catch(B){console.error("Error in beforeAppendTo:",B)}return V&&S.element instanceof Node?V.appendChild(S.element):ke.debug&&console.warn(`Cannot append template "${u}": parentElement or scope.element is missing or not a Node.`),S.afterAppendTo&&setTimeout(()=>{try{S.afterAppendTo()}catch(B){console.error("Error in afterAppendTo:",B)}},0),S},release:function(){},render:function(V){return this},refresh:function(V){return this},reflash:function(V){return this}});ee._id||(ee._id=mn.genId(u)),ee[le]=j,ee[_]==null&&(ee[_]={});const Te=P instanceof Element,ht=document.createElement("template");ke.printExecTime&&console.time(`render: ${u}`);let Le=null,at=null;try{at=j?M.call(P||null,j,ee[_],ee,ne.i18n[u],ne,dr,de,ke.debug):`<template data-co-empty-template="${u}"></template>`}catch(V){if(ke.throwError){console.error(`Runtime error during render of "${u}":`,V.message),console.debug("--- Data ---",j,"------------");try{M.call(P||null,j,ee[_],ee,ne.i18n[u],de,!0)}catch{}throw V}else return console.warn(`Render failed for "${u}". Returning scope with comment node.`),ee.element=document.createComment(`Render Error: ${u}`),ee}ke.printExecTime&&console.timeEnd(`render: ${u}`),ht.innerHTML=at;let be=ht.content||ht;if(be.tagName=="TEMPLATE"&&!ht.content){const V=Array.from(be.childNodes);be=document.createDocumentFragment(),V.forEach(S=>be.appendChild(S))}if(Te&&P){for(;P.firstChild;)P.removeChild(P.firstChild);ee.wrapperElement=P}if((be.querySelector?be.querySelector("style"):null)&&be.querySelector)if(Zt.isServer())be.querySelectorAll("style").forEach(S=>{const B=S.textContent||S.innerHTML;B&&globalThis.document&&globalThis.document.head&&(Ht.getInstance().collectStyle(B),S.remove())});else{const V=document.createElement(u);try{const S=V.attachShadow({mode:"open"});for(;be.firstChild;)S.appendChild(be.firstChild);be=V}catch(S){console.error(`Failed to attach shadow DOM for template "${u}":`,S)}}if(be.firstChild&&be.firstChild.nodeType==8)Le=be.firstChild;else if(Ra(be)==1){if(Le=Ha(be),Te&&P&&Le){if(ee.beforeAppendTo)try{ee.beforeAppendTo()}catch(V){console.error("Error in beforeAppendTo:",V)}P.appendChild(Le),ee.afterAppendTo&&setTimeout(()=>{try{ee.afterAppendTo()}catch(V){console.error("Error in afterAppendTo:",V)}},0)}}else if(Te&&P){if(ee.beforeAppendTo)try{ee.beforeAppendTo()}catch(V){console.error("Error in beforeAppendTo:",V)}P.appendChild(be),ee.afterAppendTo&&setTimeout(()=>{try{ee.afterAppendTo()}catch(V){console.error("Error in afterAppendTo:",V)}},0),Le=P}else Le=be;if(j&&j.$props&&Le instanceof Element)for(const V in j.$props)try{const S=j.$props[V];if(V.startsWith("data-")){const B=V.substring(5).replace(/-([a-z])/g,x=>x[1].toUpperCase());Le.dataset[B]=String(S)}else V in Le?Le[V]=S:Le.setAttribute(V,String(S))}catch(S){console.error(`Error applying prop "${V}" to element in template "${u}":`,S)}Le instanceof Node&&Le.normalize&&Le.normalize(),Le instanceof Node&&qs(Le),X?ee.element=X:ee.element=Le;const Tt=b.lazyExec;if(j&&b.lazyExecKeys.forEach(function(V){if(de[V]&&de[V].length>0)try{Tt[V].call(p.rules[V.slice(0,-5)],j,de,ee,be)}catch(S){if(ke.throwError)throw console.error(`Error during lazy execution of "${V}" for template "${u}":`,S),S}}),mn.liveReloadSupport)try{mn.liveReloadSupport(ee)}catch(V){console.error("Error in liveReloadSupport:",V)}if(K)try{K.call(P||null,ee)}catch(V){if(console.error(`Error in template callback for "${u}":`,V),ke.throwError)throw V}return ee.release=function(){const V=this,S=Object.getOwnPropertyNames(V),B=[_,"_id"];for(let x=0;x<S.length;x++){const ve=S[x];typeof V[ve]!="function"&&!B.includes(ve)&&delete V[ve]}},ee.render=function(V){const S=this,B=S.element,x=B instanceof Node?B.parentElement:null,ve=S.wrapperElement,ue=ne.tmpl(S.tmplId);if(!ue)return console.error(`Cannot re-render: Template function for "${S.tmplId}" not found.`),S;const Fe={beforeAppendTo:S.beforeAppendTo,afterAppendTo:S.afterAppendTo,beforeRemove:S.beforeRemove,afterRemove:S.afterRemove,beforeRefresh:S.beforeRefresh,afterRefresh:S.afterRefresh};if(S.beforeRemove)try{S.beforeRemove()}catch(Ie){console.error("Error in beforeRemove during render:",Ie)}let me;if(ve)me=ue(V,ve,void 0,S);else if(x&&B instanceof Node)if(me=ue(V,void 0,void 0,S),me.element instanceof Node){if(me.beforeAppendTo)try{me.beforeAppendTo()}catch(Ie){console.error("Error in beforeAppendTo during render:",Ie)}x.replaceChild(me.element,B),me.afterAppendTo&&setTimeout(()=>{try{me.afterAppendTo()}catch(Ie){console.error("Error in afterAppendTo during render:",Ie)}},0)}else ke.debug&&console.warn(`Re-render of "${S.tmplId}" resulted in no element or target was missing.`);else me=ue(V,void 0,void 0,S);if(S.afterRemove)try{S.afterRemove()}catch(Ie){console.error("Error in afterRemove during render:",Ie)}return Object.assign(me,Fe),me},ee.refresh=function(V){const S=this,B=S[le];if(S.beforeRefresh)try{S.beforeRefresh()}catch(ue){console.error("Error in beforeRefresh:",ue)}const x=Object.assign({},B||{},V),ve=S.render(x);if(S.afterRefresh)try{S.afterRefresh()}catch(ue){console.error("Error in afterRefresh:",ue)}return ve},ee.reflash=ee.refresh,ee};if(Object.defineProperty(w,"name",{value:`render_${u}`,writable:!1}),u){const I=ke.debug?{renderingFunc:w,sourceGenFunc:M,source:Di.escape(`function ${u}_source (${p.keys.dataKeyName}, ${p.keys.statusKeyName}, ${p.keys.componentKeyName}, ${p.keys.i18nKeyName}, __lazyScope, __debugger) {
${C}
}`),templateText:Di.escape(h)}:{renderingFunc:w,sourceGenFunc:M};cr.set(u,I);const T=u.split("-");if(T.length>1){const j=T[0];let P=dr[j];P||(dr[j]=P={});const K=T.slice(1).map((G,X)=>X===0?G:G.charAt(0).toUpperCase()+G.slice(1)).join("");P[K]=I.renderingFunc}}return w};ne.remapTmpl=function(y){Object.keys(y).forEach(function(u){const h=y[u],f=cr.get(u);f?(cr.set(h,f),ke.debug&&console.log(`Remapped template "${u}" to "${h}"`)):ke.debug&&console.warn(`Cannot remap template: Old key "${u}" not found in cache.`)})};ne.tmpl=function(y){const u=cr.get(y);return u?u.renderingFunc:null};const nl=function(y){let u;if(typeof y<"u"&&y instanceof Element)return y.tagName==="TEMPLATE",y;if(typeof y!="string"&&(ke.debug&&console.warn("safeTemplate received non-string/non-element source:",y),y=""),u=document.createElement("template"),pc){const h=y.replace(/<(?!template|\/template|body|\/body|html|\/html|head|\/head|style|\/style|script|\/script|link|\/link|meta|\/meta|!--)/gi,"&lt;");u.innerHTML=h}else{const h=y.replace(/<(?!template|\/template|body|\/body|html|\/html|head|\/head|style|\/style|script|\/script|link|\/link|meta|\/meta|!--)/gi,"&lt;").replace(/<template/g,'<script type="template"').replace(/<\/template>/g,"<\/script>");u.innerHTML=h}return u},Ua=ne.addTmpl=function(y,u,h){let f;return typeof u<"u"&&u&&typeof u=="object"?"_innerHTML"in u?f=u._innerHTML:"innerHTML"in u?f=u.innerHTML:f=String(u):f=String(u),f=Di.unescape(f.replace(/<!---|--->/gi,"")),vc(y,f,h)},yc=ne.addTmpls=function(y,u,h){typeof u!="boolean"&&h==null?(h=u,u=!1):u=!!u,h||(h=ne.templateEngine);const f=nl(y);return(f.content||f).querySelectorAll('template[id], script[type="text/template"][id], script[type="text/compomint"][id]').forEach(C=>{const M=C.id;M&&(C.dataset.coLoadScript!==void 0?Ua(M,C,h)({}):Ua(M,C,h),u&&C.parentNode&&C.parentNode.removeChild(C))}),f};ne.addTmplByUrl=function(u,h,f){!f&&typeof h=="function"&&(f=h,h={});const b=Object.assign({},{loadScript:!0,loadStyle:!0,loadLink:!0,templateEngine:void 0},h),C=j=>typeof j=="string"?{url:j,option:b}:j&&typeof j=="object"&&j.url?{url:j.url,option:Object.assign({},b,j.option)}:(console.error("Invalid import data format in addTmplByUrl:",j),null),M=j=>{j.forEach(P=>{var K;if(P){if(P.id){const G=document.getElementById(P.id);G&&((K=G.parentNode)===null||K===void 0||K.removeChild(G))}P.tagName==="SCRIPT"||P.tagName==="LINK"||P.tagName==="STYLE"?document.head.appendChild(P):document.body.appendChild(P)}})},w=(j,P)=>{const K=nl(j);yc(K,!1,P.templateEngine);const G=K.content||K;if(P.loadLink){const X=G.querySelectorAll('link[rel="stylesheet"]');M(X)}if(P.loadStyle){const X=G.querySelectorAll("style[id]");M(X)}if(P.loadScript){const X=G.querySelectorAll('script:not([type]), script[type="text/javascript"], script[type="module"]'),oe=Array.from(X).filter(le=>{let _=le.parentNode;for(;_;){if(_.nodeName==="TEMPLATE"||_.nodeName==="SCRIPT"&&_.type.includes("template"))return!1;_=_.parentNode}return!0}).map(le=>{const _=document.createElement("script");return le.getAttributeNames().forEach(de=>_.setAttribute(de,le.getAttribute(de))),le.innerHTML&&(_.textContent=le.innerHTML),_});M(oe)}},I=j=>new Promise((P,K)=>{const G=C(j);if(!G){P();return}const X=G.url,oe=G.option;if(X.endsWith(".js")){const le=Ys("script",{async:!0,src:X});le.addEventListener("load",()=>P()),le.addEventListener("error",()=>{console.error(`Failed to load script: ${X}`),K(new Error(`Failed to load script: ${X}`))}),document.head.appendChild(le)}else if(X.endsWith(".css")){const le=Ys("link",{type:"text/css",rel:"stylesheet",href:X});le.addEventListener("load",()=>P()),le.addEventListener("error",()=>{console.error(`Failed to load stylesheet: ${X}`),K(new Error(`Failed to load stylesheet: ${X}`))}),document.head.appendChild(le)}else xc(X,null,(le,_)=>{if(_===200||_===0)try{w(le,oe),P()}catch(de){console.error(`Error processing imported HTML from ${X}:`,de),K(new Error(`Error processing imported HTML from ${X}: ${de}`))}else console.error(`Failed to fetch template file: ${X} (Status: ${_})`),K(new Error(`Failed to fetch template file: ${X} (Status: ${_})`))})});if(u==null)if(f){f();return}else return Promise.resolve();const T=Array.isArray(u)?u.length===0?Promise.resolve():Promise.all(u.map(I)).then(()=>{}).catch(j=>{throw console.error("Error loading resources in addTmplByUrl:",j),j}):I(u).catch(j=>{throw console.error("Error loading resource in addTmplByUrl:",j),j});if(f){T.then(()=>f()).catch(j=>{console.error("Error in addTmplByUrl callback mode:",j),f()});return}else return T};const xc=function(y,u,h){const f=new XMLHttpRequest;f.onreadystatechange=function(){f.readyState==XMLHttpRequest.DONE&&(f.status==200||f.status===0?h(f.responseText,f.status,f):(f.status==404?console.error(`Error 404: Not Found - ${y}`):f.status>=400?console.error(`HTTP Error ${f.status} for ${y}`):console.error(`Request failed for ${y}`,f.statusText),h(null,f.status,f)))},f.onerror=function(){console.error(`Network error requesting ${y}`),h(null,0,f)},f.ontimeout=function(){console.error(`Request timed out for ${y}`),h(null,408,f)};try{const p=u&&u.method||"GET";f.open(p,y,!0),u||f.send()}catch(p){console.error(`Error sending request to ${y}:`,p),h(null,0,f)}};ne.i18n={};ne.addI18n=function(y,u){if(!y||typeof y!="string"||!u||typeof u!="object"){console.error("Invalid arguments for addI18n:",y,u);return}const h=y.split(".");let f=ne.i18n;const p=h.length-1;h.forEach(function(b,C){b&&(p===C?Object.keys(u).some(w=>Array.isArray(u[w]))?(f[b]||(f[b]=[]),Object.keys(u).filter(w=>Array.isArray(u[w])).forEach(w=>{u[w].forEach((T,j)=>{f[b][j]||(f[b][j]={}),T instanceof Object&&!Array.isArray(T)&&Object.keys(T).forEach(P=>{ne.addI18n(y+"."+j+"."+P,T[P])})})})):(f[b]||(f[b]=function(w){const I=document.documentElement.lang||"en";let T=u[I];return T==null&&(T=w,ke.debug&&console.warn(`i18n: Label key ["${y}"] for lang "${I}" is missing. Using default: "${w}"`)),T!=null?String(T):""}),Object.keys(u).filter(w=>u[w]instanceof Object&&!Array.isArray(u[w])).forEach(w=>{ne.addI18n(y+"."+w,u[w])})):((!f[b]||typeof f[b]=="function")&&(f[b]={}),f=f[b]))})};ne.addI18ns=function(y){const u=new Map;function h(b){if(u.has(b))return u.get(b);const C=b.split(".");let M=ne.i18n;for(let w=0;w<C.length-1;w++)M[C[w]]||(M[C[w]]={}),M=M[C[w]];return u.set(b,M),M}function f(b){for(const C in b){const w=typeof b[C];if(w!=="string"&&w!=="number"&&w!=="boolean")return!1}return!0}function p(b,C=""){for(const M in b){const w=b[M],I=C?C+"."+M:M;if(Array.isArray(w)){const T=h(I),j=I.split(".").pop();T[j]||(T[j]=[]);for(let P=0;P<w.length;P++){const K=w[P];if(T[j][P]||(T[j][P]={}),K&&typeof K=="object")for(const G in K){const X=K[G];if(X&&typeof X=="object"){const oe=I+"."+P+"."+G;ne.addI18n(oe,X)}}}}else w&&typeof w=="object"?f(w)?ne.addI18n(I,w):p(w,I):ne.addI18n(I,w)}}p(y)};let Qs=0;mn.genId=function(y){return Qs++,y+Qs};const bc=mn.applyElementProps=function(y,u){return Object.keys(u).forEach(function(h){const f=u[h],p=h==="class"?"className":h;try{h==="style"&&typeof f=="object"&&f!==null?Object.assign(y.style,f):h==="dataset"&&typeof f=="object"&&f!==null?Object.assign(y.dataset,f):h.startsWith("on")&&typeof f=="function"?y[h.toLowerCase()]=f:p in y?y[p]=f:y.setAttribute(h,String(f))}catch(b){console.error(`Error setting attribute/property "${h}" on <${y.tagName}>:`,b)}}),y},Ys=mn.genElement=function(y,u={},...h){const f=document.createElement(y);let p={};return typeof u=="string"||u instanceof Node?h.unshift(u):Array.isArray(u)?h=u.concat(h):p=u,bc(f,p),h.forEach(b=>{typeof b=="string"?f.appendChild(document.createTextNode(b)):b instanceof Node&&f.appendChild(b)}),f};mn.props=function(...y){if(!y||y.length===0)return"";const u=Object.assign({},...y),h=[];return Object.keys(u).forEach(function(f){const p=u[f];if(p||p===0){const b=String(p).replace(/"/g,"&quot;");h.push(`${f}="${b}"`)}}),h.join(" ")};ne.ssr={isSupported:Zt.isServer,setupEnvironment:Fa,createRenderer:(y={})=>ja(ne,y),renderToString:(y,...u)=>lr(void 0,[y,...u],void 0,function*(h,f={},p={}){return(yield ja(ne,p).renderToString(h,f,p)).html}),renderPage:(y,...u)=>lr(void 0,[y,...u],void 0,function*(h,f={},p={}){return yield ja(ne).renderPage(h,f,p)})};Zt.isServer()&&Fa();ne.hydrate=function(){if(Zt.isServer()){console.warn("Hydration cannot be run on the server.");return}const y=window.__COMPOMINT_SSR__;if(!y){ke.debug&&console.log("No SSR data found for hydration.");return}ke.debug&&console.log("Starting Compomint hydration...",y);const{componentIds:u,initialStates:h}=y;u.forEach(f=>{var p;const b=document.querySelector(`[data-co-id="${f}"]`);if(!b){ke.debug&&console.warn(`Element for component ID "${f}" not found for hydration.`);return}const C=b.dataset.coTmplId||f.split("_")[0],M=ne.tmpl(C);if(M){const w=h?h[f]:{},I=w?w.data:{};w&&w.status;const T=M(Object.assign(Object.assign(Object.assign({},w.data),I),{$baseComponent:{status:w.status,_id:f}})),j=T.element;j.dataset.coId=f,j.dataset.coTmplId=C,j.__compomint_scope__=T,(p=b.parentElement)===null||p===void 0||p.replaceChild(j,b),ke.debug&&console.log(`Hydrated component "${f}" from template "${C}".`)}else ke.debug&&console.warn(`Template function for "${C}" not found during hydration.`)}),delete window.__COMPOMINT_SSR__};let gn=null;const wc=new fr;ne.createRouter=y=>(gn&&gn.stop(),gn=new fr(y),gn.start(),ne.router=gn,gn);ne.navigate=(y,u)=>{gn?gn.navigate(y,u):wc.navigate(y,u)};ac(Ua);function kc(y){return y&&y.__esModule&&Object.prototype.hasOwnProperty.call(y,"default")?y.default:y}var zi={exports:{}},Cc=zi.exports,_s;function rl(){return _s||(_s=1,(function(y,u){(function(h,f){y.exports=f()})(Cc,(function(){var h=navigator.userAgent,f=navigator.platform,p=/gecko\/\d/i.test(h),b=/MSIE \d/.test(h),C=/Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(h),M=/Edge\/(\d+)/.exec(h),w=b||C||M,I=w&&(b?document.documentMode||6:+(M||C)[1]),T=!M&&/WebKit\//.test(h),j=T&&/Qt\/\d+\.\d+/.test(h),P=!M&&/Chrome\/(\d+)/.exec(h),K=P&&+P[1],G=/Opera\//.test(h),X=/Apple Computer/.test(navigator.vendor),oe=/Mac OS X 1\d\D([8-9]|\d\d)\D/.test(h),le=/PhantomJS/.test(h),_=X&&(/Mobile\/\w+/.test(h)||navigator.maxTouchPoints>2),de=/Android/.test(h),ee=_||de||/webOS|BlackBerry|Opera Mini|Opera Mobi|IEMobile/i.test(h),Te=_||/Mac/.test(f),ht=/\bCrOS\b/.test(h),Le=/win/i.test(f),at=G&&h.match(/Version\/(\d*\.\d*)/);at&&(at=Number(at[1])),at&&at>=15&&(G=!1,T=!0);var be=Te&&(j||G&&(at==null||at<12.11)),yn=p||w&&I>=9;function Tt(e){return new RegExp("(^|\\s)"+e+"(?:$|\\s)\\s*")}var V=function(e,t){var r=e.className,n=Tt(t).exec(r);if(n){var i=r.slice(n.index+n[0].length);e.className=r.slice(0,n.index)+(i?n[1]+i:"")}};function S(e){for(var t=e.childNodes.length;t>0;--t)e.removeChild(e.firstChild);return e}function B(e,t){return S(e).appendChild(t)}function x(e,t,r,n){var i=document.createElement(e);if(r&&(i.className=r),n&&(i.style.cssText=n),typeof t=="string")i.appendChild(document.createTextNode(t));else if(t)for(var a=0;a<t.length;++a)i.appendChild(t[a]);return i}function ve(e,t,r,n){var i=x(e,t,r,n);return i.setAttribute("role","presentation"),i}var ue;document.createRange?ue=function(e,t,r,n){var i=document.createRange();return i.setEnd(n||e,r),i.setStart(e,t),i}:ue=function(e,t,r){var n=document.body.createTextRange();try{n.moveToElementText(e.parentNode)}catch{return n}return n.collapse(!0),n.moveEnd("character",r),n.moveStart("character",t),n};function Fe(e,t){if(t.nodeType==3&&(t=t.parentNode),e.contains)return e.contains(t);do if(t.nodeType==11&&(t=t.host),t==e)return!0;while(t=t.parentNode)}function me(e){var t=e.ownerDocument||e,r;try{r=e.activeElement}catch{r=t.body||null}for(;r&&r.shadowRoot&&r.shadowRoot.activeElement;)r=r.shadowRoot.activeElement;return r}function Ie(e,t){var r=e.className;Tt(t).test(r)||(e.className+=(r?" ":"")+t)}function Rt(e,t){for(var r=e.split(" "),n=0;n<r.length;n++)r[n]&&!Tt(r[n]).test(t)&&(t+=" "+r[n]);return t}var xn=function(e){e.select()};_?xn=function(e){e.selectionStart=0,e.selectionEnd=e.value.length}:w&&(xn=function(e){try{e.select()}catch{}});function dt(e){return e.display.wrapper.ownerDocument}function vt(e){return Ne(e.display.wrapper)}function Ne(e){return e.getRootNode?e.getRootNode():e.ownerDocument}function te(e){return dt(e).defaultView}function q(e){var t=Array.prototype.slice.call(arguments,1);return function(){return e.apply(null,t)}}function ae(e,t,r){t||(t={});for(var n in e)e.hasOwnProperty(n)&&(r!==!1||!t.hasOwnProperty(n))&&(t[n]=e[n]);return t}function he(e,t,r,n,i){t==null&&(t=e.search(/[^\s\u00a0]/),t==-1&&(t=e.length));for(var a=n||0,o=i||0;;){var s=e.indexOf("	",a);if(s<0||s>=t)return o+(t-a);o+=s-a,o+=r-o%r,a=s+1}}var Et=function(){this.id=null,this.f=null,this.time=0,this.handler=q(this.onTimeout,this)};Et.prototype.onTimeout=function(e){e.id=0,e.time<=+new Date?e.f():setTimeout(e.handler,e.time-+new Date)},Et.prototype.set=function(e,t){this.f=t;var r=+new Date+e;(!this.id||r<this.time)&&(clearTimeout(this.id),this.id=setTimeout(this.handler,e),this.time=r)};function re(e,t){for(var r=0;r<e.length;++r)if(e[r]==t)return r;return-1}var _e=50,Xt={toString:function(){return"CodeMirror.Pass"}},ct={scroll:!1},Lt={origin:"*mouse"},ut={origin:"+move"};function It(e,t,r){for(var n=0,i=0;;){var a=e.indexOf("	",n);a==-1&&(a=e.length);var o=a-n;if(a==e.length||i+o>=t)return n+Math.min(o,t-i);if(i+=a-n,i+=r-i%r,n=a+1,i>=t)return n}}var Ut=[""];function pr(e){for(;Ut.length<=e;)Ut.push(ce(Ut)+" ");return Ut[e]}function ce(e){return e[e.length-1]}function bn(e,t){for(var r=[],n=0;n<e.length;n++)r[n]=t(e[n],n);return r}function Ni(e,t,r){for(var n=0,i=r(t);n<e.length&&r(e[n])<=i;)n++;e.splice(n,0,t)}function _r(){}function Jr(e,t){var r;return Object.create?r=Object.create(e):(_r.prototype=e,r=new _r),t&&ae(t,r),r}var Oi=/[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;function hr(e){return/\w/.test(e)||e>""&&(e.toUpperCase()!=e.toLowerCase()||Oi.test(e))}function Bt(e,t){return t?t.source.indexOf("\\w")>-1&&hr(e)?!0:t.test(e):hr(e)}function Zr(e){for(var t in e)if(e.hasOwnProperty(t)&&e[t])return!1;return!0}var Wt=/[\u0300-\u036f\u0483-\u0489\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u05c7\u0610-\u061a\u064b-\u065e\u0670\u06d6-\u06dc\u06de-\u06e4\u06e7\u06e8\u06ea-\u06ed\u0711\u0730-\u074a\u07a6-\u07b0\u07eb-\u07f3\u0816-\u0819\u081b-\u0823\u0825-\u0827\u0829-\u082d\u0900-\u0902\u093c\u0941-\u0948\u094d\u0951-\u0955\u0962\u0963\u0981\u09bc\u09be\u09c1-\u09c4\u09cd\u09d7\u09e2\u09e3\u0a01\u0a02\u0a3c\u0a41\u0a42\u0a47\u0a48\u0a4b-\u0a4d\u0a51\u0a70\u0a71\u0a75\u0a81\u0a82\u0abc\u0ac1-\u0ac5\u0ac7\u0ac8\u0acd\u0ae2\u0ae3\u0b01\u0b3c\u0b3e\u0b3f\u0b41-\u0b44\u0b4d\u0b56\u0b57\u0b62\u0b63\u0b82\u0bbe\u0bc0\u0bcd\u0bd7\u0c3e-\u0c40\u0c46-\u0c48\u0c4a-\u0c4d\u0c55\u0c56\u0c62\u0c63\u0cbc\u0cbf\u0cc2\u0cc6\u0ccc\u0ccd\u0cd5\u0cd6\u0ce2\u0ce3\u0d3e\u0d41-\u0d44\u0d4d\u0d57\u0d62\u0d63\u0dca\u0dcf\u0dd2-\u0dd4\u0dd6\u0ddf\u0e31\u0e34-\u0e3a\u0e47-\u0e4e\u0eb1\u0eb4-\u0eb9\u0ebb\u0ebc\u0ec8-\u0ecd\u0f18\u0f19\u0f35\u0f37\u0f39\u0f71-\u0f7e\u0f80-\u0f84\u0f86\u0f87\u0f90-\u0f97\u0f99-\u0fbc\u0fc6\u102d-\u1030\u1032-\u1037\u1039\u103a\u103d\u103e\u1058\u1059\u105e-\u1060\u1071-\u1074\u1082\u1085\u1086\u108d\u109d\u135f\u1712-\u1714\u1732-\u1734\u1752\u1753\u1772\u1773\u17b7-\u17bd\u17c6\u17c9-\u17d3\u17dd\u180b-\u180d\u18a9\u1920-\u1922\u1927\u1928\u1932\u1939-\u193b\u1a17\u1a18\u1a56\u1a58-\u1a5e\u1a60\u1a62\u1a65-\u1a6c\u1a73-\u1a7c\u1a7f\u1b00-\u1b03\u1b34\u1b36-\u1b3a\u1b3c\u1b42\u1b6b-\u1b73\u1b80\u1b81\u1ba2-\u1ba5\u1ba8\u1ba9\u1c2c-\u1c33\u1c36\u1c37\u1cd0-\u1cd2\u1cd4-\u1ce0\u1ce2-\u1ce8\u1ced\u1dc0-\u1de6\u1dfd-\u1dff\u200c\u200d\u20d0-\u20f0\u2cef-\u2cf1\u2de0-\u2dff\u302a-\u302f\u3099\u309a\ua66f-\ua672\ua67c\ua67d\ua6f0\ua6f1\ua802\ua806\ua80b\ua825\ua826\ua8c4\ua8e0-\ua8f1\ua926-\ua92d\ua947-\ua951\ua980-\ua982\ua9b3\ua9b6-\ua9b9\ua9bc\uaa29-\uaa2e\uaa31\uaa32\uaa35\uaa36\uaa43\uaa4c\uaab0\uaab2-\uaab4\uaab7\uaab8\uaabe\uaabf\uaac1\uabe5\uabe8\uabed\udc00-\udfff\ufb1e\ufe00-\ufe0f\ufe20-\ufe26\uff9e\uff9f]/;function ze(e){return e.charCodeAt(0)>=768&&Wt.test(e)}function qt(e,t,r){for(;(r<0?t>0:t<e.length)&&ze(e.charAt(t));)t+=r;return t}function zt(e,t,r){for(var n=t>r?-1:1;;){if(t==r)return t;var i=(t+r)/2,a=n<0?Math.ceil(i):Math.floor(i);if(a==t)return e(a)?t:r;e(a)?r=a:t=a+n}}function $t(e,t,r,n){if(!e)return n(t,r,"ltr",0);for(var i=!1,a=0;a<e.length;++a){var o=e[a];(o.from<r&&o.to>t||t==r&&o.to==t)&&(n(Math.max(o.from,t),Math.min(o.to,r),o.level==1?"rtl":"ltr",a),i=!0)}i||n(t,r,"ltr")}var wn=null;function en(e,t,r){var n;wn=null;for(var i=0;i<e.length;++i){var a=e[i];if(a.from<t&&a.to>t)return i;a.to==t&&(a.from!=a.to&&r=="before"?n=i:wn=i),a.from==t&&(a.from!=a.to&&r!="before"?n=i:wn=i)}return n??wn}var Hi=(function(){var e="bbbbbbbbbtstwsbbbbbbbbbbbbbbssstwNN%%%NNNNNN,N,N1111111111NNNNNNNLLLLLLLLLLLLLLLLLLLLLLLLLLNNNNNNLLLLLLLLLLLLLLLLLLLLLLLLLLNNNNbbbbbbsbbbbbbbbbbbbbbbbbbbbbbbbbb,N%%%%NNNNLNNNNN%%11NLNNN1LNNNNNLLLLLLLLLLLLLLLLLLLLLLLNLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLN",t="nnnnnnNNr%%r,rNNmmmmmmmmmmmrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrmmmmmmmmmmmmmmmmmmmmmnnnnnnnnnn%nnrrrmrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrmmmmmmmnNmmmmmmrrmmNmmmmrr1111111111";function r(d){return d<=247?e.charAt(d):1424<=d&&d<=1524?"R":1536<=d&&d<=1785?t.charAt(d-1536):1774<=d&&d<=2220?"r":8192<=d&&d<=8203?"w":d==8204?"b":"L"}var n=/[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/,i=/[stwN]/,a=/[LRr]/,o=/[Lb1n]/,s=/[1n]/;function l(d,g,v){this.level=d,this.from=g,this.to=v}return function(d,g){var v=g=="ltr"?"L":"R";if(d.length==0||g=="ltr"&&!n.test(d))return!1;for(var A=d.length,k=[],L=0;L<A;++L)k.push(r(d.charCodeAt(L)));for(var D=0,O=v;D<A;++D){var H=k[D];H=="m"?k[D]=O:O=H}for(var W=0,R=v;W<A;++W){var F=k[W];F=="1"&&R=="r"?k[W]="n":a.test(F)&&(R=F,F=="r"&&(k[W]="R"))}for(var Z=1,Y=k[0];Z<A-1;++Z){var ie=k[Z];ie=="+"&&Y=="1"&&k[Z+1]=="1"?k[Z]="1":ie==","&&Y==k[Z+1]&&(Y=="1"||Y=="n")&&(k[Z]=Y),Y=ie}for(var ye=0;ye<A;++ye){var Be=k[ye];if(Be==",")k[ye]="N";else if(Be=="%"){var we=void 0;for(we=ye+1;we<A&&k[we]=="%";++we);for(var lt=ye&&k[ye-1]=="!"||we<A&&k[we]=="1"?"1":"N",nt=ye;nt<we;++nt)k[nt]=lt;ye=we-1}}for(var De=0,rt=v;De<A;++De){var Ge=k[De];rt=="L"&&Ge=="1"?k[De]="L":a.test(Ge)&&(rt=Ge)}for(var Pe=0;Pe<A;++Pe)if(i.test(k[Pe])){var je=void 0;for(je=Pe+1;je<A&&i.test(k[je]);++je);for(var Me=(Pe?k[Pe-1]:v)=="L",it=(je<A?k[je]:v)=="L",or=Me==it?Me?"L":"R":v,hn=Pe;hn<je;++hn)k[hn]=or;Pe=je-1}for(var Ye=[],Ot,We=0;We<A;)if(o.test(k[We])){var za=We;for(++We;We<A&&o.test(k[We]);++We);Ye.push(new l(0,za,We))}else{var Jt=We,zn=Ye.length,Dn=g=="rtl"?1:0;for(++We;We<A&&k[We]!="L";++We);for(var Ze=Jt;Ze<We;)if(s.test(k[Ze])){Jt<Ze&&(Ye.splice(zn,0,new l(1,Jt,Ze)),zn+=Dn);var sr=Ze;for(++Ze;Ze<We&&s.test(k[Ze]);++Ze);Ye.splice(zn,0,new l(2,sr,Ze)),zn+=Dn,Jt=Ze}else++Ze;Jt<We&&Ye.splice(zn,0,new l(1,Jt,We))}return g=="ltr"&&(Ye[0].level==1&&(Ot=d.match(/^\s+/))&&(Ye[0].from=Ot[0].length,Ye.unshift(new l(0,0,Ot[0].length))),ce(Ye).level==1&&(Ot=d.match(/\s+$/))&&(ce(Ye).to-=Ot[0].length,Ye.push(new l(0,A-Ot[0].length,A)))),g=="rtl"?Ye.reverse():Ye}})();function se(e,t){var r=e.order;return r==null&&(r=e.order=Hi(e.text,t)),r}var Xr=[],J=function(e,t,r){if(e.addEventListener)e.addEventListener(t,r,!1);else if(e.attachEvent)e.attachEvent("on"+t,r);else{var n=e._handlers||(e._handlers={});n[t]=(n[t]||Xr).concat(r)}};function Ft(e,t){return e._handlers&&e._handlers[t]||Xr}function Ve(e,t,r){if(e.removeEventListener)e.removeEventListener(t,r,!1);else if(e.detachEvent)e.detachEvent("on"+t,r);else{var n=e._handlers,i=n&&n[t];if(i){var a=re(i,r);a>-1&&(n[t]=i.slice(0,a).concat(i.slice(a+1)))}}}function Ce(e,t){var r=Ft(e,t);if(r.length)for(var n=Array.prototype.slice.call(arguments,2),i=0;i<r.length;++i)r[i].apply(null,n)}function Ae(e,t,r){return typeof t=="string"&&(t={type:t,preventDefault:function(){this.defaultPrevented=!0}}),Ce(e,r||t.type,e,t),qe(t)||t.codemirrorIgnore}function gt(e){var t=e._handlers&&e._handlers.cursorActivity;if(t)for(var r=e.curOp.cursorActivityHandlers||(e.curOp.cursorActivityHandlers=[]),n=0;n<t.length;++n)re(r,t[n])==-1&&r.push(t[n])}function ot(e,t){return Ft(e,t).length>0}function yt(e){e.prototype.on=function(t,r){J(this,t,r)},e.prototype.off=function(t,r){Ve(this,t,r)}}function Ke(e){e.preventDefault?e.preventDefault():e.returnValue=!1}function Nn(e){e.stopPropagation?e.stopPropagation():e.cancelBubble=!0}function qe(e){return e.defaultPrevented!=null?e.defaultPrevented:e.returnValue==!1}function tn(e){Ke(e),Nn(e)}function gr(e){return e.target||e.srcElement}function xt(e){var t=e.which;return t==null&&(e.button&1?t=1:e.button&2?t=3:e.button&4&&(t=2)),Te&&e.ctrlKey&&t==1&&(t=3),t}var Ri=(function(){if(w&&I<9)return!1;var e=x("div");return"draggable"in e||"dragDrop"in e})(),On;function qr(e){if(On==null){var t=x("span","​");B(e,x("span",[t,document.createTextNode("x")])),e.firstChild.offsetHeight!=0&&(On=t.offsetWidth<=1&&t.offsetHeight>2&&!(w&&I<8))}var r=On?x("span","​"):x("span"," ",null,"display: inline-block; width: 1px; margin-right: -1px");return r.setAttribute("cm-text",""),r}var mr;function nn(e){if(mr!=null)return mr;var t=B(e,document.createTextNode("AخA")),r=ue(t,0,1).getBoundingClientRect(),n=ue(t,1,2).getBoundingClientRect();return S(e),!r||r.left==r.right?!1:mr=n.right-r.right<3}var mt=`

b`.split(/\n/).length!=3?function(e){for(var t=0,r=[],n=e.length;t<=n;){var i=e.indexOf(`
`,t);i==-1&&(i=e.length);var a=e.slice(t,e.charAt(i-1)=="\r"?i-1:i),o=a.indexOf("\r");o!=-1?(r.push(a.slice(0,o)),t+=o+1):(r.push(a),t=i+1)}return r}:function(e){return e.split(/\r\n?|\n/)},rn=window.getSelection?function(e){try{return e.selectionStart!=e.selectionEnd}catch{return!1}}:function(e){var t;try{t=e.ownerDocument.selection.createRange()}catch{}return!t||t.parentElement()!=e?!1:t.compareEndPoints("StartToEnd",t)!=0},$r=(function(){var e=x("div");return"oncopy"in e?!0:(e.setAttribute("oncopy","return;"),typeof e.oncopy=="function")})(),bt=null;function Ui(e){if(bt!=null)return bt;var t=B(e,x("span","x")),r=t.getBoundingClientRect(),n=ue(t,0,1).getBoundingClientRect();return bt=Math.abs(r.left-n.left)>1}var Hn={},wt={};function kt(e,t){arguments.length>2&&(t.dependencies=Array.prototype.slice.call(arguments,2)),Hn[e]=t}function kn(e,t){wt[e]=t}function Rn(e){if(typeof e=="string"&&wt.hasOwnProperty(e))e=wt[e];else if(e&&typeof e.name=="string"&&wt.hasOwnProperty(e.name)){var t=wt[e.name];typeof t=="string"&&(t={name:t}),e=Jr(t,e),e.name=t.name}else{if(typeof e=="string"&&/^[\w\-]+\/[\w\-]+\+xml$/.test(e))return Rn("application/xml");if(typeof e=="string"&&/^[\w\-]+\/[\w\-]+\+json$/.test(e))return Rn("application/json")}return typeof e=="string"?{name:e}:e||{name:"null"}}function Un(e,t){t=Rn(t);var r=Hn[t.name];if(!r)return Un(e,"text/plain");var n=r(e,t);if(an.hasOwnProperty(t.name)){var i=an[t.name];for(var a in i)i.hasOwnProperty(a)&&(n.hasOwnProperty(a)&&(n["_"+a]=n[a]),n[a]=i[a])}if(n.name=t.name,t.helperType&&(n.helperType=t.helperType),t.modeProps)for(var o in t.modeProps)n[o]=t.modeProps[o];return n}var an={};function Bn(e,t){var r=an.hasOwnProperty(e)?an[e]:an[e]={};ae(t,r)}function Dt(e,t){if(t===!0)return t;if(e.copyState)return e.copyState(t);var r={};for(var n in t){var i=t[n];i instanceof Array&&(i=i.concat([])),r[n]=i}return r}function vr(e,t){for(var r;e.innerMode&&(r=e.innerMode(t),!(!r||r.mode==e));)t=r.state,e=r.mode;return r||{mode:e,state:t}}function Wn(e,t,r){return e.startState?e.startState(t,r):!0}var Se=function(e,t,r){this.pos=this.start=0,this.string=e,this.tabSize=t||8,this.lastColumnPos=this.lastColumnValue=0,this.lineStart=0,this.lineOracle=r};Se.prototype.eol=function(){return this.pos>=this.string.length},Se.prototype.sol=function(){return this.pos==this.lineStart},Se.prototype.peek=function(){return this.string.charAt(this.pos)||void 0},Se.prototype.next=function(){if(this.pos<this.string.length)return this.string.charAt(this.pos++)},Se.prototype.eat=function(e){var t=this.string.charAt(this.pos),r;if(typeof e=="string"?r=t==e:r=t&&(e.test?e.test(t):e(t)),r)return++this.pos,t},Se.prototype.eatWhile=function(e){for(var t=this.pos;this.eat(e););return this.pos>t},Se.prototype.eatSpace=function(){for(var e=this.pos;/[\s\u00a0]/.test(this.string.charAt(this.pos));)++this.pos;return this.pos>e},Se.prototype.skipToEnd=function(){this.pos=this.string.length},Se.prototype.skipTo=function(e){var t=this.string.indexOf(e,this.pos);if(t>-1)return this.pos=t,!0},Se.prototype.backUp=function(e){this.pos-=e},Se.prototype.column=function(){return this.lastColumnPos<this.start&&(this.lastColumnValue=he(this.string,this.start,this.tabSize,this.lastColumnPos,this.lastColumnValue),this.lastColumnPos=this.start),this.lastColumnValue-(this.lineStart?he(this.string,this.lineStart,this.tabSize):0)},Se.prototype.indentation=function(){return he(this.string,null,this.tabSize)-(this.lineStart?he(this.string,this.lineStart,this.tabSize):0)},Se.prototype.match=function(e,t,r){if(typeof e=="string"){var n=function(o){return r?o.toLowerCase():o},i=this.string.substr(this.pos,e.length);if(n(i)==n(e))return t!==!1&&(this.pos+=e.length),!0}else{var a=this.string.slice(this.pos).match(e);return a&&a.index>0?null:(a&&t!==!1&&(this.pos+=a[0].length),a)}},Se.prototype.current=function(){return this.string.slice(this.start,this.pos)},Se.prototype.hideFirstChars=function(e,t){this.lineStart+=e;try{return t()}finally{this.lineStart-=e}},Se.prototype.lookAhead=function(e){var t=this.lineOracle;return t&&t.lookAhead(e)},Se.prototype.baseToken=function(){var e=this.lineOracle;return e&&e.baseToken(this.pos)};function Q(e,t){if(t-=e.first,t<0||t>=e.size)throw new Error("There is no line "+(t+e.first)+" in the document.");for(var r=e;!r.lines;)for(var n=0;;++n){var i=r.children[n],a=i.chunkSize();if(t<a){r=i;break}t-=a}return r.lines[t]}function Gt(e,t,r){var n=[],i=t.line;return e.iter(t.line,r.line+1,function(a){var o=a.text;i==r.line&&(o=o.slice(0,r.ch)),i==t.line&&(o=o.slice(t.ch)),n.push(o),++i}),n}function yr(e,t,r){var n=[];return e.iter(t,r,function(i){n.push(i.text)}),n}function ft(e,t){var r=t-e.height;if(r)for(var n=e;n;n=n.parent)n.height+=r}function c(e){if(e.parent==null)return null;for(var t=e.parent,r=re(t.lines,e),n=t.parent;n;t=n,n=n.parent)for(var i=0;n.children[i]!=t;++i)r+=n.children[i].chunkSize();return r+t.first}function m(e,t){var r=e.first;e:do{for(var n=0;n<e.children.length;++n){var i=e.children[n],a=i.height;if(t<a){e=i;continue e}t-=a,r+=i.chunkSize()}return r}while(!e.lines);for(var o=0;o<e.lines.length;++o){var s=e.lines[o],l=s.height;if(t<l)break;t-=l}return r+o}function z(e,t){return t>=e.first&&t<e.first+e.size}function N(e,t){return String(e.lineNumberFormatter(t+e.firstLineNumber))}function E(e,t,r){if(r===void 0&&(r=null),!(this instanceof E))return new E(e,t,r);this.line=e,this.ch=t,this.sticky=r}function U(e,t){return e.line-t.line||e.ch-t.ch}function fe(e,t){return e.sticky==t.sticky&&U(e,t)==0}function Oe(e){return E(e.line,e.ch)}function $e(e,t){return U(e,t)<0?t:e}function Fn(e,t){return U(e,t)<0?e:t}function Va(e,t){return Math.max(e.first,Math.min(t,e.first+e.size-1))}function $(e,t){if(t.line<e.first)return E(e.first,0);var r=e.first+e.size-1;return t.line>r?E(r,Q(e,r).text.length):il(t,Q(e,t.line).text.length)}function il(e,t){var r=e.ch;return r==null||r>t?E(e.line,t):r<0?E(e.line,0):e}function Ka(e,t){for(var r=[],n=0;n<t.length;n++)r[n]=$(e,t[n]);return r}var ei=function(e,t){this.state=e,this.lookAhead=t},jt=function(e,t,r,n){this.state=t,this.doc=e,this.line=r,this.maxLookAhead=n||0,this.baseTokens=null,this.baseTokenPos=1};jt.prototype.lookAhead=function(e){var t=this.doc.getLine(this.line+e);return t!=null&&e>this.maxLookAhead&&(this.maxLookAhead=e),t},jt.prototype.baseToken=function(e){if(!this.baseTokens)return null;for(;this.baseTokens[this.baseTokenPos]<=e;)this.baseTokenPos+=2;var t=this.baseTokens[this.baseTokenPos+1];return{type:t&&t.replace(/( |^)overlay .*/,""),size:this.baseTokens[this.baseTokenPos]-e}},jt.prototype.nextLine=function(){this.line++,this.maxLookAhead>0&&this.maxLookAhead--},jt.fromSaved=function(e,t,r){return t instanceof ei?new jt(e,Dt(e.mode,t.state),r,t.lookAhead):new jt(e,Dt(e.mode,t),r)},jt.prototype.save=function(e){var t=e!==!1?Dt(this.doc.mode,this.state):this.state;return this.maxLookAhead>0?new ei(t,this.maxLookAhead):t};function Qa(e,t,r,n){var i=[e.state.modeGen],a={};qa(e,t.text,e.doc.mode,r,function(d,g){return i.push(d,g)},a,n);for(var o=r.state,s=function(d){r.baseTokens=i;var g=e.state.overlays[d],v=1,A=0;r.state=!0,qa(e,t.text,g.mode,r,function(k,L){for(var D=v;A<k;){var O=i[v];O>k&&i.splice(v,1,k,i[v+1],O),v+=2,A=Math.min(k,O)}if(L)if(g.opaque)i.splice(D,v-D,k,"overlay "+L),v=D+2;else for(;D<v;D+=2){var H=i[D+1];i[D+1]=(H?H+" ":"")+"overlay "+L}},a),r.state=o,r.baseTokens=null,r.baseTokenPos=1},l=0;l<e.state.overlays.length;++l)s(l);return{styles:i,classes:a.bgClass||a.textClass?a:null}}function Ya(e,t,r){if(!t.styles||t.styles[0]!=e.state.modeGen){var n=xr(e,c(t)),i=t.text.length>e.options.maxHighlightLength&&Dt(e.doc.mode,n.state),a=Qa(e,t,n);i&&(n.state=i),t.stateAfter=n.save(!i),t.styles=a.styles,a.classes?t.styleClasses=a.classes:t.styleClasses&&(t.styleClasses=null),r===e.doc.highlightFrontier&&(e.doc.modeFrontier=Math.max(e.doc.modeFrontier,++e.doc.highlightFrontier))}return t.styles}function xr(e,t,r){var n=e.doc,i=e.display;if(!n.mode.startState)return new jt(n,!0,t);var a=al(e,t,r),o=a>n.first&&Q(n,a-1).stateAfter,s=o?jt.fromSaved(n,o,a):new jt(n,Wn(n.mode),a);return n.iter(a,t,function(l){Bi(e,l.text,s);var d=s.line;l.stateAfter=d==t-1||d%5==0||d>=i.viewFrom&&d<i.viewTo?s.save():null,s.nextLine()}),r&&(n.modeFrontier=s.line),s}function Bi(e,t,r,n){var i=e.doc.mode,a=new Se(t,e.options.tabSize,r);for(a.start=a.pos=n||0,t==""&&_a(i,r.state);!a.eol();)Wi(i,a,r.state),a.start=a.pos}function _a(e,t){if(e.blankLine)return e.blankLine(t);if(e.innerMode){var r=vr(e,t);if(r.mode.blankLine)return r.mode.blankLine(r.state)}}function Wi(e,t,r,n){for(var i=0;i<10;i++){n&&(n[0]=vr(e,r).mode);var a=e.token(t,r);if(t.pos>t.start)return a}throw new Error("Mode "+e.name+" failed to advance stream.")}var Ja=function(e,t,r){this.start=e.start,this.end=e.pos,this.string=e.current(),this.type=t||null,this.state=r};function Za(e,t,r,n){var i=e.doc,a=i.mode,o;t=$(i,t);var s=Q(i,t.line),l=xr(e,t.line,r),d=new Se(s.text,e.options.tabSize,l),g;for(n&&(g=[]);(n||d.pos<t.ch)&&!d.eol();)d.start=d.pos,o=Wi(a,d,l.state),n&&g.push(new Ja(d,o,Dt(i.mode,l.state)));return n?g:new Ja(d,o,l.state)}function Xa(e,t){if(e)for(;;){var r=e.match(/(?:^|\s+)line-(background-)?(\S+)/);if(!r)break;e=e.slice(0,r.index)+e.slice(r.index+r[0].length);var n=r[1]?"bgClass":"textClass";t[n]==null?t[n]=r[2]:new RegExp("(?:^|\\s)"+r[2]+"(?:$|\\s)").test(t[n])||(t[n]+=" "+r[2])}return e}function qa(e,t,r,n,i,a,o){var s=r.flattenSpans;s==null&&(s=e.options.flattenSpans);var l=0,d=null,g=new Se(t,e.options.tabSize,n),v,A=e.options.addModeClass&&[null];for(t==""&&Xa(_a(r,n.state),a);!g.eol();){if(g.pos>e.options.maxHighlightLength?(s=!1,o&&Bi(e,t,n,g.pos),g.pos=t.length,v=null):v=Xa(Wi(r,g,n.state,A),a),A){var k=A[0].name;k&&(v="m-"+(v?k+" "+v:k))}if(!s||d!=v){for(;l<g.start;)l=Math.min(g.start,l+5e3),i(l,d);d=v}g.start=g.pos}for(;l<g.pos;){var L=Math.min(g.pos,l+5e3);i(L,d),l=L}}function al(e,t,r){for(var n,i,a=e.doc,o=r?-1:t-(e.doc.mode.innerMode?1e3:100),s=t;s>o;--s){if(s<=a.first)return a.first;var l=Q(a,s-1),d=l.stateAfter;if(d&&(!r||s+(d instanceof ei?d.lookAhead:0)<=a.modeFrontier))return s;var g=he(l.text,null,e.options.tabSize);(i==null||n>g)&&(i=s-1,n=g)}return i}function ol(e,t){if(e.modeFrontier=Math.min(e.modeFrontier,t),!(e.highlightFrontier<t-10)){for(var r=e.first,n=t-1;n>r;n--){var i=Q(e,n).stateAfter;if(i&&(!(i instanceof ei)||n+i.lookAhead<t)){r=n+1;break}}e.highlightFrontier=Math.min(e.highlightFrontier,r)}}var $a=!1,Vt=!1;function sl(){$a=!0}function ll(){Vt=!0}function ti(e,t,r){this.marker=e,this.from=t,this.to=r}function br(e,t){if(e)for(var r=0;r<e.length;++r){var n=e[r];if(n.marker==t)return n}}function dl(e,t){for(var r,n=0;n<e.length;++n)e[n]!=t&&(r||(r=[])).push(e[n]);return r}function cl(e,t,r){var n=r&&window.WeakSet&&(r.markedSpans||(r.markedSpans=new WeakSet));n&&e.markedSpans&&n.has(e.markedSpans)?e.markedSpans.push(t):(e.markedSpans=e.markedSpans?e.markedSpans.concat([t]):[t],n&&n.add(e.markedSpans)),t.marker.attachLine(e)}function ul(e,t,r){var n;if(e)for(var i=0;i<e.length;++i){var a=e[i],o=a.marker,s=a.from==null||(o.inclusiveLeft?a.from<=t:a.from<t);if(s||a.from==t&&o.type=="bookmark"&&(!r||!a.marker.insertLeft)){var l=a.to==null||(o.inclusiveRight?a.to>=t:a.to>t);(n||(n=[])).push(new ti(o,a.from,l?null:a.to))}}return n}function fl(e,t,r){var n;if(e)for(var i=0;i<e.length;++i){var a=e[i],o=a.marker,s=a.to==null||(o.inclusiveRight?a.to>=t:a.to>t);if(s||a.from==t&&o.type=="bookmark"&&(!r||a.marker.insertLeft)){var l=a.from==null||(o.inclusiveLeft?a.from<=t:a.from<t);(n||(n=[])).push(new ti(o,l?null:a.from-t,a.to==null?null:a.to-t))}}return n}function Fi(e,t){if(t.full)return null;var r=z(e,t.from.line)&&Q(e,t.from.line).markedSpans,n=z(e,t.to.line)&&Q(e,t.to.line).markedSpans;if(!r&&!n)return null;var i=t.from.ch,a=t.to.ch,o=U(t.from,t.to)==0,s=ul(r,i,o),l=fl(n,a,o),d=t.text.length==1,g=ce(t.text).length+(d?i:0);if(s)for(var v=0;v<s.length;++v){var A=s[v];if(A.to==null){var k=br(l,A.marker);k?d&&(A.to=k.to==null?null:k.to+g):A.to=i}}if(l)for(var L=0;L<l.length;++L){var D=l[L];if(D.to!=null&&(D.to+=g),D.from==null){var O=br(s,D.marker);O||(D.from=g,d&&(s||(s=[])).push(D))}else D.from+=g,d&&(s||(s=[])).push(D)}s&&(s=eo(s)),l&&l!=s&&(l=eo(l));var H=[s];if(!d){var W=t.text.length-2,R;if(W>0&&s)for(var F=0;F<s.length;++F)s[F].to==null&&(R||(R=[])).push(new ti(s[F].marker,null,null));for(var Z=0;Z<W;++Z)H.push(R);H.push(l)}return H}function eo(e){for(var t=0;t<e.length;++t){var r=e[t];r.from!=null&&r.from==r.to&&r.marker.clearWhenEmpty!==!1&&e.splice(t--,1)}return e.length?e:null}function pl(e,t,r){var n=null;if(e.iter(t.line,r.line+1,function(k){if(k.markedSpans)for(var L=0;L<k.markedSpans.length;++L){var D=k.markedSpans[L].marker;D.readOnly&&(!n||re(n,D)==-1)&&(n||(n=[])).push(D)}}),!n)return null;for(var i=[{from:t,to:r}],a=0;a<n.length;++a)for(var o=n[a],s=o.find(0),l=0;l<i.length;++l){var d=i[l];if(!(U(d.to,s.from)<0||U(d.from,s.to)>0)){var g=[l,1],v=U(d.from,s.from),A=U(d.to,s.to);(v<0||!o.inclusiveLeft&&!v)&&g.push({from:d.from,to:s.from}),(A>0||!o.inclusiveRight&&!A)&&g.push({from:s.to,to:d.to}),i.splice.apply(i,g),l+=g.length-3}}return i}function to(e){var t=e.markedSpans;if(t){for(var r=0;r<t.length;++r)t[r].marker.detachLine(e);e.markedSpans=null}}function no(e,t){if(t){for(var r=0;r<t.length;++r)t[r].marker.attachLine(e);e.markedSpans=t}}function ni(e){return e.inclusiveLeft?-1:0}function ri(e){return e.inclusiveRight?1:0}function Gi(e,t){var r=e.lines.length-t.lines.length;if(r!=0)return r;var n=e.find(),i=t.find(),a=U(n.from,i.from)||ni(e)-ni(t);if(a)return-a;var o=U(n.to,i.to)||ri(e)-ri(t);return o||t.id-e.id}function ro(e,t){var r=Vt&&e.markedSpans,n;if(r)for(var i=void 0,a=0;a<r.length;++a)i=r[a],i.marker.collapsed&&(t?i.from:i.to)==null&&(!n||Gi(n,i.marker)<0)&&(n=i.marker);return n}function io(e){return ro(e,!0)}function ii(e){return ro(e,!1)}function hl(e,t){var r=Vt&&e.markedSpans,n;if(r)for(var i=0;i<r.length;++i){var a=r[i];a.marker.collapsed&&(a.from==null||a.from<t)&&(a.to==null||a.to>t)&&(!n||Gi(n,a.marker)<0)&&(n=a.marker)}return n}function ao(e,t,r,n,i){var a=Q(e,t),o=Vt&&a.markedSpans;if(o)for(var s=0;s<o.length;++s){var l=o[s];if(l.marker.collapsed){var d=l.marker.find(0),g=U(d.from,r)||ni(l.marker)-ni(i),v=U(d.to,n)||ri(l.marker)-ri(i);if(!(g>=0&&v<=0||g<=0&&v>=0)&&(g<=0&&(l.marker.inclusiveRight&&i.inclusiveLeft?U(d.to,r)>=0:U(d.to,r)>0)||g>=0&&(l.marker.inclusiveRight&&i.inclusiveLeft?U(d.from,n)<=0:U(d.from,n)<0)))return!0}}}function Ct(e){for(var t;t=io(e);)e=t.find(-1,!0).line;return e}function gl(e){for(var t;t=ii(e);)e=t.find(1,!0).line;return e}function ml(e){for(var t,r;t=ii(e);)e=t.find(1,!0).line,(r||(r=[])).push(e);return r}function Vi(e,t){var r=Q(e,t),n=Ct(r);return r==n?t:c(n)}function oo(e,t){if(t>e.lastLine())return t;var r=Q(e,t),n;if(!on(e,r))return t;for(;n=ii(r);)r=n.find(1,!0).line;return c(r)+1}function on(e,t){var r=Vt&&t.markedSpans;if(r){for(var n=void 0,i=0;i<r.length;++i)if(n=r[i],!!n.marker.collapsed){if(n.from==null)return!0;if(!n.marker.widgetNode&&n.from==0&&n.marker.inclusiveLeft&&Ki(e,t,n))return!0}}}function Ki(e,t,r){if(r.to==null){var n=r.marker.find(1,!0);return Ki(e,n.line,br(n.line.markedSpans,r.marker))}if(r.marker.inclusiveRight&&r.to==t.text.length)return!0;for(var i=void 0,a=0;a<t.markedSpans.length;++a)if(i=t.markedSpans[a],i.marker.collapsed&&!i.marker.widgetNode&&i.from==r.to&&(i.to==null||i.to!=r.from)&&(i.marker.inclusiveLeft||r.marker.inclusiveRight)&&Ki(e,t,i))return!0}function Kt(e){e=Ct(e);for(var t=0,r=e.parent,n=0;n<r.lines.length;++n){var i=r.lines[n];if(i==e)break;t+=i.height}for(var a=r.parent;a;r=a,a=r.parent)for(var o=0;o<a.children.length;++o){var s=a.children[o];if(s==r)break;t+=s.height}return t}function ai(e){if(e.height==0)return 0;for(var t=e.text.length,r,n=e;r=io(n);){var i=r.find(0,!0);n=i.from.line,t+=i.from.ch-i.to.ch}for(n=e;r=ii(n);){var a=r.find(0,!0);t-=n.text.length-a.from.ch,n=a.to.line,t+=n.text.length-a.to.ch}return t}function Qi(e){var t=e.display,r=e.doc;t.maxLine=Q(r,r.first),t.maxLineLength=ai(t.maxLine),t.maxLineChanged=!0,r.iter(function(n){var i=ai(n);i>t.maxLineLength&&(t.maxLineLength=i,t.maxLine=n)})}var Gn=function(e,t,r){this.text=e,no(this,t),this.height=r?r(this):1};Gn.prototype.lineNo=function(){return c(this)},yt(Gn);function vl(e,t,r,n){e.text=t,e.stateAfter&&(e.stateAfter=null),e.styles&&(e.styles=null),e.order!=null&&(e.order=null),to(e),no(e,r);var i=n?n(e):1;i!=e.height&&ft(e,i)}function yl(e){e.parent=null,to(e)}var xl={},bl={};function so(e,t){if(!e||/^\s*$/.test(e))return null;var r=t.addModeClass?bl:xl;return r[e]||(r[e]=e.replace(/\S+/g,"cm-$&"))}function lo(e,t){var r=ve("span",null,null,T?"padding-right: .1px":null),n={pre:ve("pre",[r],"CodeMirror-line"),content:r,col:0,pos:0,cm:e,trailingSpace:!1,splitSpaces:e.getOption("lineWrapping")};t.measure={};for(var i=0;i<=(t.rest?t.rest.length:0);i++){var a=i?t.rest[i-1]:t.line,o=void 0;n.pos=0,n.addToken=kl,nn(e.display.measure)&&(o=se(a,e.doc.direction))&&(n.addToken=Al(n.addToken,o)),n.map=[];var s=t!=e.display.externalMeasured&&c(a);Sl(a,n,Ya(e,a,s)),a.styleClasses&&(a.styleClasses.bgClass&&(n.bgClass=Rt(a.styleClasses.bgClass,n.bgClass||"")),a.styleClasses.textClass&&(n.textClass=Rt(a.styleClasses.textClass,n.textClass||""))),n.map.length==0&&n.map.push(0,0,n.content.appendChild(qr(e.display.measure))),i==0?(t.measure.map=n.map,t.measure.cache={}):((t.measure.maps||(t.measure.maps=[])).push(n.map),(t.measure.caches||(t.measure.caches=[])).push({}))}if(T){var l=n.content.lastChild;(/\bcm-tab\b/.test(l.className)||l.querySelector&&l.querySelector(".cm-tab"))&&(n.content.className="cm-tab-wrap-hack")}return Ce(e,"renderLine",e,t.line,n.pre),n.pre.className&&(n.textClass=Rt(n.pre.className,n.textClass||"")),n}function wl(e){var t=x("span","•","cm-invalidchar");return t.title="\\u"+e.charCodeAt(0).toString(16),t.setAttribute("aria-label",t.title),t}function kl(e,t,r,n,i,a,o){if(t){var s=e.splitSpaces?Cl(t,e.trailingSpace):t,l=e.cm.state.specialChars,d=!1,g;if(!l.test(t))e.col+=t.length,g=document.createTextNode(s),e.map.push(e.pos,e.pos+t.length,g),w&&I<9&&(d=!0),e.pos+=t.length;else{g=document.createDocumentFragment();for(var v=0;;){l.lastIndex=v;var A=l.exec(t),k=A?A.index-v:t.length-v;if(k){var L=document.createTextNode(s.slice(v,v+k));w&&I<9?g.appendChild(x("span",[L])):g.appendChild(L),e.map.push(e.pos,e.pos+k,L),e.col+=k,e.pos+=k}if(!A)break;v+=k+1;var D=void 0;if(A[0]=="	"){var O=e.cm.options.tabSize,H=O-e.col%O;D=g.appendChild(x("span",pr(H),"cm-tab")),D.setAttribute("role","presentation"),D.setAttribute("cm-text","	"),e.col+=H}else A[0]=="\r"||A[0]==`
`?(D=g.appendChild(x("span",A[0]=="\r"?"␍":"␤","cm-invalidchar")),D.setAttribute("cm-text",A[0]),e.col+=1):(D=e.cm.options.specialCharPlaceholder(A[0]),D.setAttribute("cm-text",A[0]),w&&I<9?g.appendChild(x("span",[D])):g.appendChild(D),e.col+=1);e.map.push(e.pos,e.pos+1,D),e.pos++}}if(e.trailingSpace=s.charCodeAt(t.length-1)==32,r||n||i||d||a||o){var W=r||"";n&&(W+=n),i&&(W+=i);var R=x("span",[g],W,a);if(o)for(var F in o)o.hasOwnProperty(F)&&F!="style"&&F!="class"&&R.setAttribute(F,o[F]);return e.content.appendChild(R)}e.content.appendChild(g)}}function Cl(e,t){if(e.length>1&&!/  /.test(e))return e;for(var r=t,n="",i=0;i<e.length;i++){var a=e.charAt(i);a==" "&&r&&(i==e.length-1||e.charCodeAt(i+1)==32)&&(a=" "),n+=a,r=a==" "}return n}function Al(e,t){return function(r,n,i,a,o,s,l){i=i?i+" cm-force-border":"cm-force-border";for(var d=r.pos,g=d+n.length;;){for(var v=void 0,A=0;A<t.length&&(v=t[A],!(v.to>d&&v.from<=d));A++);if(v.to>=g)return e(r,n,i,a,o,s,l);e(r,n.slice(0,v.to-d),i,a,null,s,l),a=null,n=n.slice(v.to-d),d=v.to}}}function co(e,t,r,n){var i=!n&&r.widgetNode;i&&e.map.push(e.pos,e.pos+t,i),!n&&e.cm.display.input.needsContentAttribute&&(i||(i=e.content.appendChild(document.createElement("span"))),i.setAttribute("cm-marker",r.id)),i&&(e.cm.display.input.setUneditable(i),e.content.appendChild(i)),e.pos+=t,e.trailingSpace=!1}function Sl(e,t,r){var n=e.markedSpans,i=e.text,a=0;if(!n){for(var o=1;o<r.length;o+=2)t.addToken(t,i.slice(a,a=r[o]),so(r[o+1],t.cm.options));return}for(var s=i.length,l=0,d=1,g="",v,A,k=0,L,D,O,H,W;;){if(k==l){L=D=O=A="",W=null,H=null,k=1/0;for(var R=[],F=void 0,Z=0;Z<n.length;++Z){var Y=n[Z],ie=Y.marker;if(ie.type=="bookmark"&&Y.from==l&&ie.widgetNode)R.push(ie);else if(Y.from<=l&&(Y.to==null||Y.to>l||ie.collapsed&&Y.to==l&&Y.from==l)){if(Y.to!=null&&Y.to!=l&&k>Y.to&&(k=Y.to,D=""),ie.className&&(L+=" "+ie.className),ie.css&&(A=(A?A+";":"")+ie.css),ie.startStyle&&Y.from==l&&(O+=" "+ie.startStyle),ie.endStyle&&Y.to==k&&(F||(F=[])).push(ie.endStyle,Y.to),ie.title&&((W||(W={})).title=ie.title),ie.attributes)for(var ye in ie.attributes)(W||(W={}))[ye]=ie.attributes[ye];ie.collapsed&&(!H||Gi(H.marker,ie)<0)&&(H=Y)}else Y.from>l&&k>Y.from&&(k=Y.from)}if(F)for(var Be=0;Be<F.length;Be+=2)F[Be+1]==k&&(D+=" "+F[Be]);if(!H||H.from==l)for(var we=0;we<R.length;++we)co(t,0,R[we]);if(H&&(H.from||0)==l){if(co(t,(H.to==null?s+1:H.to)-l,H.marker,H.from==null),H.to==null)return;H.to==l&&(H=!1)}}if(l>=s)break;for(var lt=Math.min(s,k);;){if(g){var nt=l+g.length;if(!H){var De=nt>lt?g.slice(0,lt-l):g;t.addToken(t,De,v?v+L:L,O,l+De.length==k?D:"",A,W)}if(nt>=lt){g=g.slice(lt-l),l=lt;break}l=nt,O=""}g=i.slice(a,a=r[d++]),v=so(r[d++],t.cm.options)}}}function uo(e,t,r){this.line=t,this.rest=ml(t),this.size=this.rest?c(ce(this.rest))-r+1:1,this.node=this.text=null,this.hidden=on(e,t)}function oi(e,t,r){for(var n=[],i,a=t;a<r;a=i){var o=new uo(e.doc,Q(e.doc,a),a);i=a+o.size,n.push(o)}return n}var Vn=null;function Ml(e){Vn?Vn.ops.push(e):e.ownsGroup=Vn={ops:[e],delayedCallbacks:[]}}function Tl(e){var t=e.delayedCallbacks,r=0;do{for(;r<t.length;r++)t[r].call(null);for(var n=0;n<e.ops.length;n++){var i=e.ops[n];if(i.cursorActivityHandlers)for(;i.cursorActivityCalled<i.cursorActivityHandlers.length;)i.cursorActivityHandlers[i.cursorActivityCalled++].call(null,i.cm)}}while(r<t.length)}function El(e,t){var r=e.ownsGroup;if(r)try{Tl(r)}finally{Vn=null,t(r)}}var wr=null;function He(e,t){var r=Ft(e,t);if(r.length){var n=Array.prototype.slice.call(arguments,2),i;Vn?i=Vn.delayedCallbacks:wr?i=wr:(i=wr=[],setTimeout(Ll,0));for(var a=function(s){i.push(function(){return r[s].apply(null,n)})},o=0;o<r.length;++o)a(o)}}function Ll(){var e=wr;wr=null;for(var t=0;t<e.length;++t)e[t]()}function fo(e,t,r,n){for(var i=0;i<t.changes.length;i++){var a=t.changes[i];a=="text"?zl(e,t):a=="gutter"?ho(e,t,r,n):a=="class"?Yi(e,t):a=="widget"&&Dl(e,t,n)}t.changes=null}function kr(e){return e.node==e.text&&(e.node=x("div",null,null,"position: relative"),e.text.parentNode&&e.text.parentNode.replaceChild(e.node,e.text),e.node.appendChild(e.text),w&&I<8&&(e.node.style.zIndex=2)),e.node}function Il(e,t){var r=t.bgClass?t.bgClass+" "+(t.line.bgClass||""):t.line.bgClass;if(r&&(r+=" CodeMirror-linebackground"),t.background)r?t.background.className=r:(t.background.parentNode.removeChild(t.background),t.background=null);else if(r){var n=kr(t);t.background=n.insertBefore(x("div",null,r),n.firstChild),e.display.input.setUneditable(t.background)}}function po(e,t){var r=e.display.externalMeasured;return r&&r.line==t.line?(e.display.externalMeasured=null,t.measure=r.measure,r.built):lo(e,t)}function zl(e,t){var r=t.text.className,n=po(e,t);t.text==t.node&&(t.node=n.pre),t.text.parentNode.replaceChild(n.pre,t.text),t.text=n.pre,n.bgClass!=t.bgClass||n.textClass!=t.textClass?(t.bgClass=n.bgClass,t.textClass=n.textClass,Yi(e,t)):r&&(t.text.className=r)}function Yi(e,t){Il(e,t),t.line.wrapClass?kr(t).className=t.line.wrapClass:t.node!=t.text&&(t.node.className="");var r=t.textClass?t.textClass+" "+(t.line.textClass||""):t.line.textClass;t.text.className=r||""}function ho(e,t,r,n){if(t.gutter&&(t.node.removeChild(t.gutter),t.gutter=null),t.gutterBackground&&(t.node.removeChild(t.gutterBackground),t.gutterBackground=null),t.line.gutterClass){var i=kr(t);t.gutterBackground=x("div",null,"CodeMirror-gutter-background "+t.line.gutterClass,"left: "+(e.options.fixedGutter?n.fixedPos:-n.gutterTotalWidth)+"px; width: "+n.gutterTotalWidth+"px"),e.display.input.setUneditable(t.gutterBackground),i.insertBefore(t.gutterBackground,t.text)}var a=t.line.gutterMarkers;if(e.options.lineNumbers||a){var o=kr(t),s=t.gutter=x("div",null,"CodeMirror-gutter-wrapper","left: "+(e.options.fixedGutter?n.fixedPos:-n.gutterTotalWidth)+"px");if(s.setAttribute("aria-hidden","true"),e.display.input.setUneditable(s),o.insertBefore(s,t.text),t.line.gutterClass&&(s.className+=" "+t.line.gutterClass),e.options.lineNumbers&&(!a||!a["CodeMirror-linenumbers"])&&(t.lineNumber=s.appendChild(x("div",N(e.options,r),"CodeMirror-linenumber CodeMirror-gutter-elt","left: "+n.gutterLeft["CodeMirror-linenumbers"]+"px; width: "+e.display.lineNumInnerWidth+"px"))),a)for(var l=0;l<e.display.gutterSpecs.length;++l){var d=e.display.gutterSpecs[l].className,g=a.hasOwnProperty(d)&&a[d];g&&s.appendChild(x("div",[g],"CodeMirror-gutter-elt","left: "+n.gutterLeft[d]+"px; width: "+n.gutterWidth[d]+"px"))}}}function Dl(e,t,r){t.alignable&&(t.alignable=null);for(var n=Tt("CodeMirror-linewidget"),i=t.node.firstChild,a=void 0;i;i=a)a=i.nextSibling,n.test(i.className)&&t.node.removeChild(i);go(e,t,r)}function jl(e,t,r,n){var i=po(e,t);return t.text=t.node=i.pre,i.bgClass&&(t.bgClass=i.bgClass),i.textClass&&(t.textClass=i.textClass),Yi(e,t),ho(e,t,r,n),go(e,t,n),t.node}function go(e,t,r){if(mo(e,t.line,t,r,!0),t.rest)for(var n=0;n<t.rest.length;n++)mo(e,t.rest[n],t,r,!1)}function mo(e,t,r,n,i){if(t.widgets)for(var a=kr(r),o=0,s=t.widgets;o<s.length;++o){var l=s[o],d=x("div",[l.node],"CodeMirror-linewidget"+(l.className?" "+l.className:""));l.handleMouseEvents||d.setAttribute("cm-ignore-events","true"),Pl(l,d,r,n),e.display.input.setUneditable(d),i&&l.above?a.insertBefore(d,r.gutter||r.text):a.appendChild(d),He(l,"redraw")}}function Pl(e,t,r,n){if(e.noHScroll){(r.alignable||(r.alignable=[])).push(t);var i=n.wrapperWidth;t.style.left=n.fixedPos+"px",e.coverGutter||(i-=n.gutterTotalWidth,t.style.paddingLeft=n.gutterTotalWidth+"px"),t.style.width=i+"px"}e.coverGutter&&(t.style.zIndex=5,t.style.position="relative",e.noHScroll||(t.style.marginLeft=-n.gutterTotalWidth+"px"))}function Cr(e){if(e.height!=null)return e.height;var t=e.doc.cm;if(!t)return 0;if(!Fe(document.body,e.node)){var r="position: relative;";e.coverGutter&&(r+="margin-left: -"+t.display.gutters.offsetWidth+"px;"),e.noHScroll&&(r+="width: "+t.display.wrapper.clientWidth+"px;"),B(t.display.measure,x("div",[e.node],null,r))}return e.height=e.node.parentNode.offsetHeight}function Qt(e,t){for(var r=gr(t);r!=e.wrapper;r=r.parentNode)if(!r||r.nodeType==1&&r.getAttribute("cm-ignore-events")=="true"||r.parentNode==e.sizer&&r!=e.mover)return!0}function si(e){return e.lineSpace.offsetTop}function _i(e){return e.mover.offsetHeight-e.lineSpace.offsetHeight}function vo(e){if(e.cachedPaddingH)return e.cachedPaddingH;var t=B(e.measure,x("pre","x","CodeMirror-line-like")),r=window.getComputedStyle?window.getComputedStyle(t):t.currentStyle,n={left:parseInt(r.paddingLeft),right:parseInt(r.paddingRight)};return!isNaN(n.left)&&!isNaN(n.right)&&(e.cachedPaddingH=n),n}function Pt(e){return _e-e.display.nativeBarWidth}function Cn(e){return e.display.scroller.clientWidth-Pt(e)-e.display.barWidth}function Ji(e){return e.display.scroller.clientHeight-Pt(e)-e.display.barHeight}function Nl(e,t,r){var n=e.options.lineWrapping,i=n&&Cn(e);if(!t.measure.heights||n&&t.measure.width!=i){var a=t.measure.heights=[];if(n){t.measure.width=i;for(var o=t.text.firstChild.getClientRects(),s=0;s<o.length-1;s++){var l=o[s],d=o[s+1];Math.abs(l.bottom-d.bottom)>2&&a.push((l.bottom+d.top)/2-r.top)}}a.push(r.bottom-r.top)}}function yo(e,t,r){if(e.line==t)return{map:e.measure.map,cache:e.measure.cache};if(e.rest){for(var n=0;n<e.rest.length;n++)if(e.rest[n]==t)return{map:e.measure.maps[n],cache:e.measure.caches[n]};for(var i=0;i<e.rest.length;i++)if(c(e.rest[i])>r)return{map:e.measure.maps[i],cache:e.measure.caches[i],before:!0}}}function Ol(e,t){t=Ct(t);var r=c(t),n=e.display.externalMeasured=new uo(e.doc,t,r);n.lineN=r;var i=n.built=lo(e,n);return n.text=i.pre,B(e.display.lineMeasure,i.pre),n}function xo(e,t,r,n){return Nt(e,Kn(e,t),r,n)}function Zi(e,t){if(t>=e.display.viewFrom&&t<e.display.viewTo)return e.display.view[Mn(e,t)];var r=e.display.externalMeasured;if(r&&t>=r.lineN&&t<r.lineN+r.size)return r}function Kn(e,t){var r=c(t),n=Zi(e,r);n&&!n.text?n=null:n&&n.changes&&(fo(e,n,r,ta(e)),e.curOp.forceUpdate=!0),n||(n=Ol(e,t));var i=yo(n,t,r);return{line:t,view:n,rect:null,map:i.map,cache:i.cache,before:i.before,hasHeights:!1}}function Nt(e,t,r,n,i){t.before&&(r=-1);var a=r+(n||""),o;return t.cache.hasOwnProperty(a)?o=t.cache[a]:(t.rect||(t.rect=t.view.text.getBoundingClientRect()),t.hasHeights||(Nl(e,t.view,t.rect),t.hasHeights=!0),o=Rl(e,t,r,n),o.bogus||(t.cache[a]=o)),{left:o.left,right:o.right,top:i?o.rtop:o.top,bottom:i?o.rbottom:o.bottom}}var bo={left:0,right:0,top:0,bottom:0};function wo(e,t,r){for(var n,i,a,o,s,l,d=0;d<e.length;d+=3)if(s=e[d],l=e[d+1],t<s?(i=0,a=1,o="left"):t<l?(i=t-s,a=i+1):(d==e.length-3||t==l&&e[d+3]>t)&&(a=l-s,i=a-1,t>=l&&(o="right")),i!=null){if(n=e[d+2],s==l&&r==(n.insertLeft?"left":"right")&&(o=r),r=="left"&&i==0)for(;d&&e[d-2]==e[d-3]&&e[d-1].insertLeft;)n=e[(d-=3)+2],o="left";if(r=="right"&&i==l-s)for(;d<e.length-3&&e[d+3]==e[d+4]&&!e[d+5].insertLeft;)n=e[(d+=3)+2],o="right";break}return{node:n,start:i,end:a,collapse:o,coverStart:s,coverEnd:l}}function Hl(e,t){var r=bo;if(t=="left")for(var n=0;n<e.length&&(r=e[n]).left==r.right;n++);else for(var i=e.length-1;i>=0&&(r=e[i]).left==r.right;i--);return r}function Rl(e,t,r,n){var i=wo(t.map,r,n),a=i.node,o=i.start,s=i.end,l=i.collapse,d;if(a.nodeType==3){for(var g=0;g<4;g++){for(;o&&ze(t.line.text.charAt(i.coverStart+o));)--o;for(;i.coverStart+s<i.coverEnd&&ze(t.line.text.charAt(i.coverStart+s));)++s;if(w&&I<9&&o==0&&s==i.coverEnd-i.coverStart?d=a.parentNode.getBoundingClientRect():d=Hl(ue(a,o,s).getClientRects(),n),d.left||d.right||o==0)break;s=o,o=o-1,l="right"}w&&I<11&&(d=Ul(e.display.measure,d))}else{o>0&&(l=n="right");var v;e.options.lineWrapping&&(v=a.getClientRects()).length>1?d=v[n=="right"?v.length-1:0]:d=a.getBoundingClientRect()}if(w&&I<9&&!o&&(!d||!d.left&&!d.right)){var A=a.parentNode.getClientRects()[0];A?d={left:A.left,right:A.left+Yn(e.display),top:A.top,bottom:A.bottom}:d=bo}for(var k=d.top-t.rect.top,L=d.bottom-t.rect.top,D=(k+L)/2,O=t.view.measure.heights,H=0;H<O.length-1&&!(D<O[H]);H++);var W=H?O[H-1]:0,R=O[H],F={left:(l=="right"?d.right:d.left)-t.rect.left,right:(l=="left"?d.left:d.right)-t.rect.left,top:W,bottom:R};return!d.left&&!d.right&&(F.bogus=!0),e.options.singleCursorHeightPerLine||(F.rtop=k,F.rbottom=L),F}function Ul(e,t){if(!window.screen||screen.logicalXDPI==null||screen.logicalXDPI==screen.deviceXDPI||!Ui(e))return t;var r=screen.logicalXDPI/screen.deviceXDPI,n=screen.logicalYDPI/screen.deviceYDPI;return{left:t.left*r,right:t.right*r,top:t.top*n,bottom:t.bottom*n}}function ko(e){if(e.measure&&(e.measure.cache={},e.measure.heights=null,e.rest))for(var t=0;t<e.rest.length;t++)e.measure.caches[t]={}}function Co(e){e.display.externalMeasure=null,S(e.display.lineMeasure);for(var t=0;t<e.display.view.length;t++)ko(e.display.view[t])}function Ar(e){Co(e),e.display.cachedCharWidth=e.display.cachedTextHeight=e.display.cachedPaddingH=null,e.options.lineWrapping||(e.display.maxLineChanged=!0),e.display.lineNumChars=null}function Ao(e){return P&&de?-(e.body.getBoundingClientRect().left-parseInt(getComputedStyle(e.body).marginLeft)):e.defaultView.pageXOffset||(e.documentElement||e.body).scrollLeft}function So(e){return P&&de?-(e.body.getBoundingClientRect().top-parseInt(getComputedStyle(e.body).marginTop)):e.defaultView.pageYOffset||(e.documentElement||e.body).scrollTop}function Xi(e){var t=Ct(e),r=t.widgets,n=0;if(r)for(var i=0;i<r.length;++i)r[i].above&&(n+=Cr(r[i]));return n}function li(e,t,r,n,i){if(!i){var a=Xi(t);r.top+=a,r.bottom+=a}if(n=="line")return r;n||(n="local");var o=Kt(t);if(n=="local"?o+=si(e.display):o-=e.display.viewOffset,n=="page"||n=="window"){var s=e.display.lineSpace.getBoundingClientRect();o+=s.top+(n=="window"?0:So(dt(e)));var l=s.left+(n=="window"?0:Ao(dt(e)));r.left+=l,r.right+=l}return r.top+=o,r.bottom+=o,r}function Mo(e,t,r){if(r=="div")return t;var n=t.left,i=t.top;if(r=="page")n-=Ao(dt(e)),i-=So(dt(e));else if(r=="local"||!r){var a=e.display.sizer.getBoundingClientRect();n+=a.left,i+=a.top}var o=e.display.lineSpace.getBoundingClientRect();return{left:n-o.left,top:i-o.top}}function di(e,t,r,n,i){return n||(n=Q(e.doc,t.line)),li(e,n,xo(e,n,t.ch,i),r)}function At(e,t,r,n,i,a){n=n||Q(e.doc,t.line),i||(i=Kn(e,n));function o(L,D){var O=Nt(e,i,L,D?"right":"left",a);return D?O.left=O.right:O.right=O.left,li(e,n,O,r)}var s=se(n,e.doc.direction),l=t.ch,d=t.sticky;if(l>=n.text.length?(l=n.text.length,d="before"):l<=0&&(l=0,d="after"),!s)return o(d=="before"?l-1:l,d=="before");function g(L,D,O){var H=s[D],W=H.level==1;return o(O?L-1:L,W!=O)}var v=en(s,l,d),A=wn,k=g(l,v,d=="before");return A!=null&&(k.other=g(l,A,d!="before")),k}function To(e,t){var r=0;t=$(e.doc,t),e.options.lineWrapping||(r=Yn(e.display)*t.ch);var n=Q(e.doc,t.line),i=Kt(n)+si(e.display);return{left:r,right:r,top:i,bottom:i+n.height}}function qi(e,t,r,n,i){var a=E(e,t,r);return a.xRel=i,n&&(a.outside=n),a}function $i(e,t,r){var n=e.doc;if(r+=e.display.viewOffset,r<0)return qi(n.first,0,null,-1,-1);var i=m(n,r),a=n.first+n.size-1;if(i>a)return qi(n.first+n.size-1,Q(n,a).text.length,null,1,1);t<0&&(t=0);for(var o=Q(n,i);;){var s=Bl(e,o,i,t,r),l=hl(o,s.ch+(s.xRel>0||s.outside>0?1:0));if(!l)return s;var d=l.find(1);if(d.line==i)return d;o=Q(n,i=d.line)}}function Eo(e,t,r,n){n-=Xi(t);var i=t.text.length,a=zt(function(o){return Nt(e,r,o-1).bottom<=n},i,0);return i=zt(function(o){return Nt(e,r,o).top>n},a,i),{begin:a,end:i}}function Lo(e,t,r,n){r||(r=Kn(e,t));var i=li(e,t,Nt(e,r,n),"line").top;return Eo(e,t,r,i)}function ea(e,t,r,n){return e.bottom<=r?!1:e.top>r?!0:(n?e.left:e.right)>t}function Bl(e,t,r,n,i){i-=Kt(t);var a=Kn(e,t),o=Xi(t),s=0,l=t.text.length,d=!0,g=se(t,e.doc.direction);if(g){var v=(e.options.lineWrapping?Fl:Wl)(e,t,r,a,g,n,i);d=v.level!=1,s=d?v.from:v.to-1,l=d?v.to:v.from-1}var A=null,k=null,L=zt(function(Z){var Y=Nt(e,a,Z);return Y.top+=o,Y.bottom+=o,ea(Y,n,i,!1)?(Y.top<=i&&Y.left<=n&&(A=Z,k=Y),!0):!1},s,l),D,O,H=!1;if(k){var W=n-k.left<k.right-n,R=W==d;L=A+(R?0:1),O=R?"after":"before",D=W?k.left:k.right}else{!d&&(L==l||L==s)&&L++,O=L==0?"after":L==t.text.length?"before":Nt(e,a,L-(d?1:0)).bottom+o<=i==d?"after":"before";var F=At(e,E(r,L,O),"line",t,a);D=F.left,H=i<F.top?-1:i>=F.bottom?1:0}return L=qt(t.text,L,1),qi(r,L,O,H,n-D)}function Wl(e,t,r,n,i,a,o){var s=zt(function(v){var A=i[v],k=A.level!=1;return ea(At(e,E(r,k?A.to:A.from,k?"before":"after"),"line",t,n),a,o,!0)},0,i.length-1),l=i[s];if(s>0){var d=l.level!=1,g=At(e,E(r,d?l.from:l.to,d?"after":"before"),"line",t,n);ea(g,a,o,!0)&&g.top>o&&(l=i[s-1])}return l}function Fl(e,t,r,n,i,a,o){var s=Eo(e,t,n,o),l=s.begin,d=s.end;/\s/.test(t.text.charAt(d-1))&&d--;for(var g=null,v=null,A=0;A<i.length;A++){var k=i[A];if(!(k.from>=d||k.to<=l)){var L=k.level!=1,D=Nt(e,n,L?Math.min(d,k.to)-1:Math.max(l,k.from)).right,O=D<a?a-D+1e9:D-a;(!g||v>O)&&(g=k,v=O)}}return g||(g=i[i.length-1]),g.from<l&&(g={from:l,to:g.to,level:g.level}),g.to>d&&(g={from:g.from,to:d,level:g.level}),g}var An;function Qn(e){if(e.cachedTextHeight!=null)return e.cachedTextHeight;if(An==null){An=x("pre",null,"CodeMirror-line-like");for(var t=0;t<49;++t)An.appendChild(document.createTextNode("x")),An.appendChild(x("br"));An.appendChild(document.createTextNode("x"))}B(e.measure,An);var r=An.offsetHeight/50;return r>3&&(e.cachedTextHeight=r),S(e.measure),r||1}function Yn(e){if(e.cachedCharWidth!=null)return e.cachedCharWidth;var t=x("span","xxxxxxxxxx"),r=x("pre",[t],"CodeMirror-line-like");B(e.measure,r);var n=t.getBoundingClientRect(),i=(n.right-n.left)/10;return i>2&&(e.cachedCharWidth=i),i||10}function ta(e){for(var t=e.display,r={},n={},i=t.gutters.clientLeft,a=t.gutters.firstChild,o=0;a;a=a.nextSibling,++o){var s=e.display.gutterSpecs[o].className;r[s]=a.offsetLeft+a.clientLeft+i,n[s]=a.clientWidth}return{fixedPos:na(t),gutterTotalWidth:t.gutters.offsetWidth,gutterLeft:r,gutterWidth:n,wrapperWidth:t.wrapper.clientWidth}}function na(e){return e.scroller.getBoundingClientRect().left-e.sizer.getBoundingClientRect().left}function Io(e){var t=Qn(e.display),r=e.options.lineWrapping,n=r&&Math.max(5,e.display.scroller.clientWidth/Yn(e.display)-3);return function(i){if(on(e.doc,i))return 0;var a=0;if(i.widgets)for(var o=0;o<i.widgets.length;o++)i.widgets[o].height&&(a+=i.widgets[o].height);return r?a+(Math.ceil(i.text.length/n)||1)*t:a+t}}function ra(e){var t=e.doc,r=Io(e);t.iter(function(n){var i=r(n);i!=n.height&&ft(n,i)})}function Sn(e,t,r,n){var i=e.display;if(!r&&gr(t).getAttribute("cm-not-content")=="true")return null;var a,o,s=i.lineSpace.getBoundingClientRect();try{a=t.clientX-s.left,o=t.clientY-s.top}catch{return null}var l=$i(e,a,o),d;if(n&&l.xRel>0&&(d=Q(e.doc,l.line).text).length==l.ch){var g=he(d,d.length,e.options.tabSize)-d.length;l=E(l.line,Math.max(0,Math.round((a-vo(e.display).left)/Yn(e.display))-g))}return l}function Mn(e,t){if(t>=e.display.viewTo||(t-=e.display.viewFrom,t<0))return null;for(var r=e.display.view,n=0;n<r.length;n++)if(t-=r[n].size,t<0)return n}function et(e,t,r,n){t==null&&(t=e.doc.first),r==null&&(r=e.doc.first+e.doc.size),n||(n=0);var i=e.display;if(n&&r<i.viewTo&&(i.updateLineNumbers==null||i.updateLineNumbers>t)&&(i.updateLineNumbers=t),e.curOp.viewChanged=!0,t>=i.viewTo)Vt&&Vi(e.doc,t)<i.viewTo&&ln(e);else if(r<=i.viewFrom)Vt&&oo(e.doc,r+n)>i.viewFrom?ln(e):(i.viewFrom+=n,i.viewTo+=n);else if(t<=i.viewFrom&&r>=i.viewTo)ln(e);else if(t<=i.viewFrom){var a=ci(e,r,r+n,1);a?(i.view=i.view.slice(a.index),i.viewFrom=a.lineN,i.viewTo+=n):ln(e)}else if(r>=i.viewTo){var o=ci(e,t,t,-1);o?(i.view=i.view.slice(0,o.index),i.viewTo=o.lineN):ln(e)}else{var s=ci(e,t,t,-1),l=ci(e,r,r+n,1);s&&l?(i.view=i.view.slice(0,s.index).concat(oi(e,s.lineN,l.lineN)).concat(i.view.slice(l.index)),i.viewTo+=n):ln(e)}var d=i.externalMeasured;d&&(r<d.lineN?d.lineN+=n:t<d.lineN+d.size&&(i.externalMeasured=null))}function sn(e,t,r){e.curOp.viewChanged=!0;var n=e.display,i=e.display.externalMeasured;if(i&&t>=i.lineN&&t<i.lineN+i.size&&(n.externalMeasured=null),!(t<n.viewFrom||t>=n.viewTo)){var a=n.view[Mn(e,t)];if(a.node!=null){var o=a.changes||(a.changes=[]);re(o,r)==-1&&o.push(r)}}}function ln(e){e.display.viewFrom=e.display.viewTo=e.doc.first,e.display.view=[],e.display.viewOffset=0}function ci(e,t,r,n){var i=Mn(e,t),a,o=e.display.view;if(!Vt||r==e.doc.first+e.doc.size)return{index:i,lineN:r};for(var s=e.display.viewFrom,l=0;l<i;l++)s+=o[l].size;if(s!=t){if(n>0){if(i==o.length-1)return null;a=s+o[i].size-t,i++}else a=s-t;t+=a,r+=a}for(;Vi(e.doc,r)!=r;){if(i==(n<0?0:o.length-1))return null;r+=n*o[i-(n<0?1:0)].size,i+=n}return{index:i,lineN:r}}function Gl(e,t,r){var n=e.display,i=n.view;i.length==0||t>=n.viewTo||r<=n.viewFrom?(n.view=oi(e,t,r),n.viewFrom=t):(n.viewFrom>t?n.view=oi(e,t,n.viewFrom).concat(n.view):n.viewFrom<t&&(n.view=n.view.slice(Mn(e,t))),n.viewFrom=t,n.viewTo<r?n.view=n.view.concat(oi(e,n.viewTo,r)):n.viewTo>r&&(n.view=n.view.slice(0,Mn(e,r)))),n.viewTo=r}function zo(e){for(var t=e.display.view,r=0,n=0;n<t.length;n++){var i=t[n];!i.hidden&&(!i.node||i.changes)&&++r}return r}function Sr(e){e.display.input.showSelection(e.display.input.prepareSelection())}function Do(e,t){t===void 0&&(t=!0);var r=e.doc,n={},i=n.cursors=document.createDocumentFragment(),a=n.selection=document.createDocumentFragment(),o=e.options.$customCursor;o&&(t=!0);for(var s=0;s<r.sel.ranges.length;s++)if(!(!t&&s==r.sel.primIndex)){var l=r.sel.ranges[s];if(!(l.from().line>=e.display.viewTo||l.to().line<e.display.viewFrom)){var d=l.empty();if(o){var g=o(e,l);g&&ia(e,g,i)}else(d||e.options.showCursorWhenSelecting)&&ia(e,l.head,i);d||Vl(e,l,a)}}return n}function ia(e,t,r){var n=At(e,t,"div",null,null,!e.options.singleCursorHeightPerLine),i=r.appendChild(x("div"," ","CodeMirror-cursor"));if(i.style.left=n.left+"px",i.style.top=n.top+"px",i.style.height=Math.max(0,n.bottom-n.top)*e.options.cursorHeight+"px",/\bcm-fat-cursor\b/.test(e.getWrapperElement().className)){var a=di(e,t,"div",null,null),o=a.right-a.left;i.style.width=(o>0?o:e.defaultCharWidth())+"px"}if(n.other){var s=r.appendChild(x("div"," ","CodeMirror-cursor CodeMirror-secondarycursor"));s.style.display="",s.style.left=n.other.left+"px",s.style.top=n.other.top+"px",s.style.height=(n.other.bottom-n.other.top)*.85+"px"}}function ui(e,t){return e.top-t.top||e.left-t.left}function Vl(e,t,r){var n=e.display,i=e.doc,a=document.createDocumentFragment(),o=vo(e.display),s=o.left,l=Math.max(n.sizerWidth,Cn(e)-n.sizer.offsetLeft)-o.right,d=i.direction=="ltr";function g(R,F,Z,Y){F<0&&(F=0),F=Math.round(F),Y=Math.round(Y),a.appendChild(x("div",null,"CodeMirror-selected","position: absolute; left: "+R+`px;
                             top: `+F+"px; width: "+(Z??l-R)+`px;
                             height: `+(Y-F)+"px"))}function v(R,F,Z){var Y=Q(i,R),ie=Y.text.length,ye,Be;function we(De,rt){return di(e,E(R,De),"div",Y,rt)}function lt(De,rt,Ge){var Pe=Lo(e,Y,null,De),je=rt=="ltr"==(Ge=="after")?"left":"right",Me=Ge=="after"?Pe.begin:Pe.end-(/\s/.test(Y.text.charAt(Pe.end-1))?2:1);return we(Me,je)[je]}var nt=se(Y,i.direction);return $t(nt,F||0,Z??ie,function(De,rt,Ge,Pe){var je=Ge=="ltr",Me=we(De,je?"left":"right"),it=we(rt-1,je?"right":"left"),or=F==null&&De==0,hn=Z==null&&rt==ie,Ye=Pe==0,Ot=!nt||Pe==nt.length-1;if(it.top-Me.top<=3){var We=(d?or:hn)&&Ye,za=(d?hn:or)&&Ot,Jt=We?s:(je?Me:it).left,zn=za?l:(je?it:Me).right;g(Jt,Me.top,zn-Jt,Me.bottom)}else{var Dn,Ze,sr,Da;je?(Dn=d&&or&&Ye?s:Me.left,Ze=d?l:lt(De,Ge,"before"),sr=d?s:lt(rt,Ge,"after"),Da=d&&hn&&Ot?l:it.right):(Dn=d?lt(De,Ge,"before"):s,Ze=!d&&or&&Ye?l:Me.right,sr=!d&&hn&&Ot?s:it.left,Da=d?lt(rt,Ge,"after"):l),g(Dn,Me.top,Ze-Dn,Me.bottom),Me.bottom<it.top&&g(s,Me.bottom,null,it.top),g(sr,it.top,Da-sr,it.bottom)}(!ye||ui(Me,ye)<0)&&(ye=Me),ui(it,ye)<0&&(ye=it),(!Be||ui(Me,Be)<0)&&(Be=Me),ui(it,Be)<0&&(Be=it)}),{start:ye,end:Be}}var A=t.from(),k=t.to();if(A.line==k.line)v(A.line,A.ch,k.ch);else{var L=Q(i,A.line),D=Q(i,k.line),O=Ct(L)==Ct(D),H=v(A.line,A.ch,O?L.text.length+1:null).end,W=v(k.line,O?0:null,k.ch).start;O&&(H.top<W.top-2?(g(H.right,H.top,null,H.bottom),g(s,W.top,W.left,W.bottom)):g(H.right,H.top,W.left-H.right,H.bottom)),H.bottom<W.top&&g(s,H.bottom,null,W.top)}r.appendChild(a)}function aa(e){if(e.state.focused){var t=e.display;clearInterval(t.blinker);var r=!0;t.cursorDiv.style.visibility="",e.options.cursorBlinkRate>0?t.blinker=setInterval(function(){e.hasFocus()||_n(e),t.cursorDiv.style.visibility=(r=!r)?"":"hidden"},e.options.cursorBlinkRate):e.options.cursorBlinkRate<0&&(t.cursorDiv.style.visibility="hidden")}}function jo(e){e.hasFocus()||(e.display.input.focus(),e.state.focused||sa(e))}function oa(e){e.state.delayingBlurEvent=!0,setTimeout(function(){e.state.delayingBlurEvent&&(e.state.delayingBlurEvent=!1,e.state.focused&&_n(e))},100)}function sa(e,t){e.state.delayingBlurEvent&&!e.state.draggingText&&(e.state.delayingBlurEvent=!1),e.options.readOnly!="nocursor"&&(e.state.focused||(Ce(e,"focus",e,t),e.state.focused=!0,Ie(e.display.wrapper,"CodeMirror-focused"),!e.curOp&&e.display.selForContextMenu!=e.doc.sel&&(e.display.input.reset(),T&&setTimeout(function(){return e.display.input.reset(!0)},20)),e.display.input.receivedFocus()),aa(e))}function _n(e,t){e.state.delayingBlurEvent||(e.state.focused&&(Ce(e,"blur",e,t),e.state.focused=!1,V(e.display.wrapper,"CodeMirror-focused")),clearInterval(e.display.blinker),setTimeout(function(){e.state.focused||(e.display.shift=!1)},150))}function fi(e){for(var t=e.display,r=t.lineDiv.offsetTop,n=Math.max(0,t.scroller.getBoundingClientRect().top),i=t.lineDiv.getBoundingClientRect().top,a=0,o=0;o<t.view.length;o++){var s=t.view[o],l=e.options.lineWrapping,d=void 0,g=0;if(!s.hidden){if(i+=s.line.height,w&&I<8){var v=s.node.offsetTop+s.node.offsetHeight;d=v-r,r=v}else{var A=s.node.getBoundingClientRect();d=A.bottom-A.top,!l&&s.text.firstChild&&(g=s.text.firstChild.getBoundingClientRect().right-A.left-1)}var k=s.line.height-d;if((k>.005||k<-.005)&&(i<n&&(a-=k),ft(s.line,d),Po(s.line),s.rest))for(var L=0;L<s.rest.length;L++)Po(s.rest[L]);if(g>e.display.sizerWidth){var D=Math.ceil(g/Yn(e.display));D>e.display.maxLineLength&&(e.display.maxLineLength=D,e.display.maxLine=s.line,e.display.maxLineChanged=!0)}}}Math.abs(a)>2&&(t.scroller.scrollTop+=a)}function Po(e){if(e.widgets)for(var t=0;t<e.widgets.length;++t){var r=e.widgets[t],n=r.node.parentNode;n&&(r.height=n.offsetHeight)}}function pi(e,t,r){var n=r&&r.top!=null?Math.max(0,r.top):e.scroller.scrollTop;n=Math.floor(n-si(e));var i=r&&r.bottom!=null?r.bottom:n+e.wrapper.clientHeight,a=m(t,n),o=m(t,i);if(r&&r.ensure){var s=r.ensure.from.line,l=r.ensure.to.line;s<a?(a=s,o=m(t,Kt(Q(t,s))+e.wrapper.clientHeight)):Math.min(l,t.lastLine())>=o&&(a=m(t,Kt(Q(t,l))-e.wrapper.clientHeight),o=l)}return{from:a,to:Math.max(o,a+1)}}function Kl(e,t){if(!Ae(e,"scrollCursorIntoView")){var r=e.display,n=r.sizer.getBoundingClientRect(),i=null,a=r.wrapper.ownerDocument;if(t.top+n.top<0?i=!0:t.bottom+n.top>(a.defaultView.innerHeight||a.documentElement.clientHeight)&&(i=!1),i!=null&&!le){var o=x("div","​",null,`position: absolute;
                         top: `+(t.top-r.viewOffset-si(e.display))+`px;
                         height: `+(t.bottom-t.top+Pt(e)+r.barHeight)+`px;
                         left: `+t.left+"px; width: "+Math.max(2,t.right-t.left)+"px;");e.display.lineSpace.appendChild(o),o.scrollIntoView(i),e.display.lineSpace.removeChild(o)}}}function Ql(e,t,r,n){n==null&&(n=0);var i;!e.options.lineWrapping&&t==r&&(r=t.sticky=="before"?E(t.line,t.ch+1,"before"):t,t=t.ch?E(t.line,t.sticky=="before"?t.ch-1:t.ch,"after"):t);for(var a=0;a<5;a++){var o=!1,s=At(e,t),l=!r||r==t?s:At(e,r);i={left:Math.min(s.left,l.left),top:Math.min(s.top,l.top)-n,right:Math.max(s.left,l.left),bottom:Math.max(s.bottom,l.bottom)+n};var d=la(e,i),g=e.doc.scrollTop,v=e.doc.scrollLeft;if(d.scrollTop!=null&&(Tr(e,d.scrollTop),Math.abs(e.doc.scrollTop-g)>1&&(o=!0)),d.scrollLeft!=null&&(Tn(e,d.scrollLeft),Math.abs(e.doc.scrollLeft-v)>1&&(o=!0)),!o)break}return i}function Yl(e,t){var r=la(e,t);r.scrollTop!=null&&Tr(e,r.scrollTop),r.scrollLeft!=null&&Tn(e,r.scrollLeft)}function la(e,t){var r=e.display,n=Qn(e.display);t.top<0&&(t.top=0);var i=e.curOp&&e.curOp.scrollTop!=null?e.curOp.scrollTop:r.scroller.scrollTop,a=Ji(e),o={};t.bottom-t.top>a&&(t.bottom=t.top+a);var s=e.doc.height+_i(r),l=t.top<n,d=t.bottom>s-n;if(t.top<i)o.scrollTop=l?0:t.top;else if(t.bottom>i+a){var g=Math.min(t.top,(d?s:t.bottom)-a);g!=i&&(o.scrollTop=g)}var v=e.options.fixedGutter?0:r.gutters.offsetWidth,A=e.curOp&&e.curOp.scrollLeft!=null?e.curOp.scrollLeft:r.scroller.scrollLeft-v,k=Cn(e)-r.gutters.offsetWidth,L=t.right-t.left>k;return L&&(t.right=t.left+k),t.left<10?o.scrollLeft=0:t.left<A?o.scrollLeft=Math.max(0,t.left+v-(L?0:10)):t.right>k+A-3&&(o.scrollLeft=t.right+(L?0:10)-k),o}function da(e,t){t!=null&&(hi(e),e.curOp.scrollTop=(e.curOp.scrollTop==null?e.doc.scrollTop:e.curOp.scrollTop)+t)}function Jn(e){hi(e);var t=e.getCursor();e.curOp.scrollToPos={from:t,to:t,margin:e.options.cursorScrollMargin}}function Mr(e,t,r){(t!=null||r!=null)&&hi(e),t!=null&&(e.curOp.scrollLeft=t),r!=null&&(e.curOp.scrollTop=r)}function _l(e,t){hi(e),e.curOp.scrollToPos=t}function hi(e){var t=e.curOp.scrollToPos;if(t){e.curOp.scrollToPos=null;var r=To(e,t.from),n=To(e,t.to);No(e,r,n,t.margin)}}function No(e,t,r,n){var i=la(e,{left:Math.min(t.left,r.left),top:Math.min(t.top,r.top)-n,right:Math.max(t.right,r.right),bottom:Math.max(t.bottom,r.bottom)+n});Mr(e,i.scrollLeft,i.scrollTop)}function Tr(e,t){Math.abs(e.doc.scrollTop-t)<2||(p||ua(e,{top:t}),Oo(e,t,!0),p&&ua(e),Ir(e,100))}function Oo(e,t,r){t=Math.max(0,Math.min(e.display.scroller.scrollHeight-e.display.scroller.clientHeight,t)),!(e.display.scroller.scrollTop==t&&!r)&&(e.doc.scrollTop=t,e.display.scrollbars.setScrollTop(t),e.display.scroller.scrollTop!=t&&(e.display.scroller.scrollTop=t))}function Tn(e,t,r,n){t=Math.max(0,Math.min(t,e.display.scroller.scrollWidth-e.display.scroller.clientWidth)),!((r?t==e.doc.scrollLeft:Math.abs(e.doc.scrollLeft-t)<2)&&!n)&&(e.doc.scrollLeft=t,Wo(e),e.display.scroller.scrollLeft!=t&&(e.display.scroller.scrollLeft=t),e.display.scrollbars.setScrollLeft(t))}function Er(e){var t=e.display,r=t.gutters.offsetWidth,n=Math.round(e.doc.height+_i(e.display));return{clientHeight:t.scroller.clientHeight,viewHeight:t.wrapper.clientHeight,scrollWidth:t.scroller.scrollWidth,clientWidth:t.scroller.clientWidth,viewWidth:t.wrapper.clientWidth,barLeft:e.options.fixedGutter?r:0,docHeight:n,scrollHeight:n+Pt(e)+t.barHeight,nativeBarWidth:t.nativeBarWidth,gutterWidth:r}}var En=function(e,t,r){this.cm=r;var n=this.vert=x("div",[x("div",null,null,"min-width: 1px")],"CodeMirror-vscrollbar"),i=this.horiz=x("div",[x("div",null,null,"height: 100%; min-height: 1px")],"CodeMirror-hscrollbar");n.tabIndex=i.tabIndex=-1,e(n),e(i),J(n,"scroll",function(){n.clientHeight&&t(n.scrollTop,"vertical")}),J(i,"scroll",function(){i.clientWidth&&t(i.scrollLeft,"horizontal")}),this.checkedZeroWidth=!1,w&&I<8&&(this.horiz.style.minHeight=this.vert.style.minWidth="18px")};En.prototype.update=function(e){var t=e.scrollWidth>e.clientWidth+1,r=e.scrollHeight>e.clientHeight+1,n=e.nativeBarWidth;if(r){this.vert.style.display="block",this.vert.style.bottom=t?n+"px":"0";var i=e.viewHeight-(t?n:0);this.vert.firstChild.style.height=Math.max(0,e.scrollHeight-e.clientHeight+i)+"px"}else this.vert.scrollTop=0,this.vert.style.display="",this.vert.firstChild.style.height="0";if(t){this.horiz.style.display="block",this.horiz.style.right=r?n+"px":"0",this.horiz.style.left=e.barLeft+"px";var a=e.viewWidth-e.barLeft-(r?n:0);this.horiz.firstChild.style.width=Math.max(0,e.scrollWidth-e.clientWidth+a)+"px"}else this.horiz.style.display="",this.horiz.firstChild.style.width="0";return!this.checkedZeroWidth&&e.clientHeight>0&&(n==0&&this.zeroWidthHack(),this.checkedZeroWidth=!0),{right:r?n:0,bottom:t?n:0}},En.prototype.setScrollLeft=function(e){this.horiz.scrollLeft!=e&&(this.horiz.scrollLeft=e),this.disableHoriz&&this.enableZeroWidthBar(this.horiz,this.disableHoriz,"horiz")},En.prototype.setScrollTop=function(e){this.vert.scrollTop!=e&&(this.vert.scrollTop=e),this.disableVert&&this.enableZeroWidthBar(this.vert,this.disableVert,"vert")},En.prototype.zeroWidthHack=function(){var e=Te&&!oe?"12px":"18px";this.horiz.style.height=this.vert.style.width=e,this.horiz.style.visibility=this.vert.style.visibility="hidden",this.disableHoriz=new Et,this.disableVert=new Et},En.prototype.enableZeroWidthBar=function(e,t,r){e.style.visibility="";function n(){var i=e.getBoundingClientRect(),a=r=="vert"?document.elementFromPoint(i.right-1,(i.top+i.bottom)/2):document.elementFromPoint((i.right+i.left)/2,i.bottom-1);a!=e?e.style.visibility="hidden":t.set(1e3,n)}t.set(1e3,n)},En.prototype.clear=function(){var e=this.horiz.parentNode;e.removeChild(this.horiz),e.removeChild(this.vert)};var Lr=function(){};Lr.prototype.update=function(){return{bottom:0,right:0}},Lr.prototype.setScrollLeft=function(){},Lr.prototype.setScrollTop=function(){},Lr.prototype.clear=function(){};function Zn(e,t){t||(t=Er(e));var r=e.display.barWidth,n=e.display.barHeight;Ho(e,t);for(var i=0;i<4&&r!=e.display.barWidth||n!=e.display.barHeight;i++)r!=e.display.barWidth&&e.options.lineWrapping&&fi(e),Ho(e,Er(e)),r=e.display.barWidth,n=e.display.barHeight}function Ho(e,t){var r=e.display,n=r.scrollbars.update(t);r.sizer.style.paddingRight=(r.barWidth=n.right)+"px",r.sizer.style.paddingBottom=(r.barHeight=n.bottom)+"px",r.heightForcer.style.borderBottom=n.bottom+"px solid transparent",n.right&&n.bottom?(r.scrollbarFiller.style.display="block",r.scrollbarFiller.style.height=n.bottom+"px",r.scrollbarFiller.style.width=n.right+"px"):r.scrollbarFiller.style.display="",n.bottom&&e.options.coverGutterNextToScrollbar&&e.options.fixedGutter?(r.gutterFiller.style.display="block",r.gutterFiller.style.height=n.bottom+"px",r.gutterFiller.style.width=t.gutterWidth+"px"):r.gutterFiller.style.display=""}var Ro={native:En,null:Lr};function Uo(e){e.display.scrollbars&&(e.display.scrollbars.clear(),e.display.scrollbars.addClass&&V(e.display.wrapper,e.display.scrollbars.addClass)),e.display.scrollbars=new Ro[e.options.scrollbarStyle](function(t){e.display.wrapper.insertBefore(t,e.display.scrollbarFiller),J(t,"mousedown",function(){e.state.focused&&setTimeout(function(){return e.display.input.focus()},0)}),t.setAttribute("cm-not-content","true")},function(t,r){r=="horizontal"?Tn(e,t):Tr(e,t)},e),e.display.scrollbars.addClass&&Ie(e.display.wrapper,e.display.scrollbars.addClass)}var Jl=0;function Ln(e){e.curOp={cm:e,viewChanged:!1,startHeight:e.doc.height,forceUpdate:!1,updateInput:0,typing:!1,changeObjs:null,cursorActivityHandlers:null,cursorActivityCalled:0,selectionChanged:!1,updateMaxLine:!1,scrollLeft:null,scrollTop:null,scrollToPos:null,focus:!1,id:++Jl,markArrays:null},Ml(e.curOp)}function In(e){var t=e.curOp;t&&El(t,function(r){for(var n=0;n<r.ops.length;n++)r.ops[n].cm.curOp=null;Zl(r)})}function Zl(e){for(var t=e.ops,r=0;r<t.length;r++)Xl(t[r]);for(var n=0;n<t.length;n++)ql(t[n]);for(var i=0;i<t.length;i++)$l(t[i]);for(var a=0;a<t.length;a++)ed(t[a]);for(var o=0;o<t.length;o++)td(t[o])}function Xl(e){var t=e.cm,r=t.display;rd(t),e.updateMaxLine&&Qi(t),e.mustUpdate=e.viewChanged||e.forceUpdate||e.scrollTop!=null||e.scrollToPos&&(e.scrollToPos.from.line<r.viewFrom||e.scrollToPos.to.line>=r.viewTo)||r.maxLineChanged&&t.options.lineWrapping,e.update=e.mustUpdate&&new gi(t,e.mustUpdate&&{top:e.scrollTop,ensure:e.scrollToPos},e.forceUpdate)}function ql(e){e.updatedDisplay=e.mustUpdate&&ca(e.cm,e.update)}function $l(e){var t=e.cm,r=t.display;e.updatedDisplay&&fi(t),e.barMeasure=Er(t),r.maxLineChanged&&!t.options.lineWrapping&&(e.adjustWidthTo=xo(t,r.maxLine,r.maxLine.text.length).left+3,t.display.sizerWidth=e.adjustWidthTo,e.barMeasure.scrollWidth=Math.max(r.scroller.clientWidth,r.sizer.offsetLeft+e.adjustWidthTo+Pt(t)+t.display.barWidth),e.maxScrollLeft=Math.max(0,r.sizer.offsetLeft+e.adjustWidthTo-Cn(t))),(e.updatedDisplay||e.selectionChanged)&&(e.preparedSelection=r.input.prepareSelection())}function ed(e){var t=e.cm;e.adjustWidthTo!=null&&(t.display.sizer.style.minWidth=e.adjustWidthTo+"px",e.maxScrollLeft<t.doc.scrollLeft&&Tn(t,Math.min(t.display.scroller.scrollLeft,e.maxScrollLeft),!0),t.display.maxLineChanged=!1);var r=e.focus&&e.focus==me(vt(t));e.preparedSelection&&t.display.input.showSelection(e.preparedSelection,r),(e.updatedDisplay||e.startHeight!=t.doc.height)&&Zn(t,e.barMeasure),e.updatedDisplay&&pa(t,e.barMeasure),e.selectionChanged&&aa(t),t.state.focused&&e.updateInput&&t.display.input.reset(e.typing),r&&jo(e.cm)}function td(e){var t=e.cm,r=t.display,n=t.doc;if(e.updatedDisplay&&Bo(t,e.update),r.wheelStartX!=null&&(e.scrollTop!=null||e.scrollLeft!=null||e.scrollToPos)&&(r.wheelStartX=r.wheelStartY=null),e.scrollTop!=null&&Oo(t,e.scrollTop,e.forceScroll),e.scrollLeft!=null&&Tn(t,e.scrollLeft,!0,!0),e.scrollToPos){var i=Ql(t,$(n,e.scrollToPos.from),$(n,e.scrollToPos.to),e.scrollToPos.margin);Kl(t,i)}var a=e.maybeHiddenMarkers,o=e.maybeUnhiddenMarkers;if(a)for(var s=0;s<a.length;++s)a[s].lines.length||Ce(a[s],"hide");if(o)for(var l=0;l<o.length;++l)o[l].lines.length&&Ce(o[l],"unhide");r.wrapper.offsetHeight&&(n.scrollTop=t.display.scroller.scrollTop),e.changeObjs&&Ce(t,"changes",t,e.changeObjs),e.update&&e.update.finish()}function st(e,t){if(e.curOp)return t();Ln(e);try{return t()}finally{In(e)}}function Re(e,t){return function(){if(e.curOp)return t.apply(e,arguments);Ln(e);try{return t.apply(e,arguments)}finally{In(e)}}}function Je(e){return function(){if(this.curOp)return e.apply(this,arguments);Ln(this);try{return e.apply(this,arguments)}finally{In(this)}}}function Ue(e){return function(){var t=this.cm;if(!t||t.curOp)return e.apply(this,arguments);Ln(t);try{return e.apply(this,arguments)}finally{In(t)}}}function Ir(e,t){e.doc.highlightFrontier<e.display.viewTo&&e.state.highlight.set(t,q(nd,e))}function nd(e){var t=e.doc;if(!(t.highlightFrontier>=e.display.viewTo)){var r=+new Date+e.options.workTime,n=xr(e,t.highlightFrontier),i=[];t.iter(n.line,Math.min(t.first+t.size,e.display.viewTo+500),function(a){if(n.line>=e.display.viewFrom){var o=a.styles,s=a.text.length>e.options.maxHighlightLength?Dt(t.mode,n.state):null,l=Qa(e,a,n,!0);s&&(n.state=s),a.styles=l.styles;var d=a.styleClasses,g=l.classes;g?a.styleClasses=g:d&&(a.styleClasses=null);for(var v=!o||o.length!=a.styles.length||d!=g&&(!d||!g||d.bgClass!=g.bgClass||d.textClass!=g.textClass),A=0;!v&&A<o.length;++A)v=o[A]!=a.styles[A];v&&i.push(n.line),a.stateAfter=n.save(),n.nextLine()}else a.text.length<=e.options.maxHighlightLength&&Bi(e,a.text,n),a.stateAfter=n.line%5==0?n.save():null,n.nextLine();if(+new Date>r)return Ir(e,e.options.workDelay),!0}),t.highlightFrontier=n.line,t.modeFrontier=Math.max(t.modeFrontier,n.line),i.length&&st(e,function(){for(var a=0;a<i.length;a++)sn(e,i[a],"text")})}}var gi=function(e,t,r){var n=e.display;this.viewport=t,this.visible=pi(n,e.doc,t),this.editorIsHidden=!n.wrapper.offsetWidth,this.wrapperHeight=n.wrapper.clientHeight,this.wrapperWidth=n.wrapper.clientWidth,this.oldDisplayWidth=Cn(e),this.force=r,this.dims=ta(e),this.events=[]};gi.prototype.signal=function(e,t){ot(e,t)&&this.events.push(arguments)},gi.prototype.finish=function(){for(var e=0;e<this.events.length;e++)Ce.apply(null,this.events[e])};function rd(e){var t=e.display;!t.scrollbarsClipped&&t.scroller.offsetWidth&&(t.nativeBarWidth=t.scroller.offsetWidth-t.scroller.clientWidth,t.heightForcer.style.height=Pt(e)+"px",t.sizer.style.marginBottom=-t.nativeBarWidth+"px",t.sizer.style.borderRightWidth=Pt(e)+"px",t.scrollbarsClipped=!0)}function id(e){if(e.hasFocus())return null;var t=me(vt(e));if(!t||!Fe(e.display.lineDiv,t))return null;var r={activeElt:t};if(window.getSelection){var n=te(e).getSelection();n.anchorNode&&n.extend&&Fe(e.display.lineDiv,n.anchorNode)&&(r.anchorNode=n.anchorNode,r.anchorOffset=n.anchorOffset,r.focusNode=n.focusNode,r.focusOffset=n.focusOffset)}return r}function ad(e){if(!(!e||!e.activeElt||e.activeElt==me(Ne(e.activeElt)))&&(e.activeElt.focus(),!/^(INPUT|TEXTAREA)$/.test(e.activeElt.nodeName)&&e.anchorNode&&Fe(document.body,e.anchorNode)&&Fe(document.body,e.focusNode))){var t=e.activeElt.ownerDocument,r=t.defaultView.getSelection(),n=t.createRange();n.setEnd(e.anchorNode,e.anchorOffset),n.collapse(!1),r.removeAllRanges(),r.addRange(n),r.extend(e.focusNode,e.focusOffset)}}function ca(e,t){var r=e.display,n=e.doc;if(t.editorIsHidden)return ln(e),!1;if(!t.force&&t.visible.from>=r.viewFrom&&t.visible.to<=r.viewTo&&(r.updateLineNumbers==null||r.updateLineNumbers>=r.viewTo)&&r.renderedView==r.view&&zo(e)==0)return!1;Fo(e)&&(ln(e),t.dims=ta(e));var i=n.first+n.size,a=Math.max(t.visible.from-e.options.viewportMargin,n.first),o=Math.min(i,t.visible.to+e.options.viewportMargin);r.viewFrom<a&&a-r.viewFrom<20&&(a=Math.max(n.first,r.viewFrom)),r.viewTo>o&&r.viewTo-o<20&&(o=Math.min(i,r.viewTo)),Vt&&(a=Vi(e.doc,a),o=oo(e.doc,o));var s=a!=r.viewFrom||o!=r.viewTo||r.lastWrapHeight!=t.wrapperHeight||r.lastWrapWidth!=t.wrapperWidth;Gl(e,a,o),r.viewOffset=Kt(Q(e.doc,r.viewFrom)),e.display.mover.style.top=r.viewOffset+"px";var l=zo(e);if(!s&&l==0&&!t.force&&r.renderedView==r.view&&(r.updateLineNumbers==null||r.updateLineNumbers>=r.viewTo))return!1;var d=id(e);return l>4&&(r.lineDiv.style.display="none"),od(e,r.updateLineNumbers,t.dims),l>4&&(r.lineDiv.style.display=""),r.renderedView=r.view,ad(d),S(r.cursorDiv),S(r.selectionDiv),r.gutters.style.height=r.sizer.style.minHeight=0,s&&(r.lastWrapHeight=t.wrapperHeight,r.lastWrapWidth=t.wrapperWidth,Ir(e,400)),r.updateLineNumbers=null,!0}function Bo(e,t){for(var r=t.viewport,n=!0;;n=!1){if(!n||!e.options.lineWrapping||t.oldDisplayWidth==Cn(e)){if(r&&r.top!=null&&(r={top:Math.min(e.doc.height+_i(e.display)-Ji(e),r.top)}),t.visible=pi(e.display,e.doc,r),t.visible.from>=e.display.viewFrom&&t.visible.to<=e.display.viewTo)break}else n&&(t.visible=pi(e.display,e.doc,r));if(!ca(e,t))break;fi(e);var i=Er(e);Sr(e),Zn(e,i),pa(e,i),t.force=!1}t.signal(e,"update",e),(e.display.viewFrom!=e.display.reportedViewFrom||e.display.viewTo!=e.display.reportedViewTo)&&(t.signal(e,"viewportChange",e,e.display.viewFrom,e.display.viewTo),e.display.reportedViewFrom=e.display.viewFrom,e.display.reportedViewTo=e.display.viewTo)}function ua(e,t){var r=new gi(e,t);if(ca(e,r)){fi(e),Bo(e,r);var n=Er(e);Sr(e),Zn(e,n),pa(e,n),r.finish()}}function od(e,t,r){var n=e.display,i=e.options.lineNumbers,a=n.lineDiv,o=a.firstChild;function s(L){var D=L.nextSibling;return T&&Te&&e.display.currentWheelTarget==L?L.style.display="none":L.parentNode.removeChild(L),D}for(var l=n.view,d=n.viewFrom,g=0;g<l.length;g++){var v=l[g];if(!v.hidden)if(!v.node||v.node.parentNode!=a){var A=jl(e,v,d,r);a.insertBefore(A,o)}else{for(;o!=v.node;)o=s(o);var k=i&&t!=null&&t<=d&&v.lineNumber;v.changes&&(re(v.changes,"gutter")>-1&&(k=!1),fo(e,v,d,r)),k&&(S(v.lineNumber),v.lineNumber.appendChild(document.createTextNode(N(e.options,d)))),o=v.node.nextSibling}d+=v.size}for(;o;)o=s(o)}function fa(e){var t=e.gutters.offsetWidth;e.sizer.style.marginLeft=t+"px",He(e,"gutterChanged",e)}function pa(e,t){e.display.sizer.style.minHeight=t.docHeight+"px",e.display.heightForcer.style.top=t.docHeight+"px",e.display.gutters.style.height=t.docHeight+e.display.barHeight+Pt(e)+"px"}function Wo(e){var t=e.display,r=t.view;if(!(!t.alignWidgets&&(!t.gutters.firstChild||!e.options.fixedGutter))){for(var n=na(t)-t.scroller.scrollLeft+e.doc.scrollLeft,i=t.gutters.offsetWidth,a=n+"px",o=0;o<r.length;o++)if(!r[o].hidden){e.options.fixedGutter&&(r[o].gutter&&(r[o].gutter.style.left=a),r[o].gutterBackground&&(r[o].gutterBackground.style.left=a));var s=r[o].alignable;if(s)for(var l=0;l<s.length;l++)s[l].style.left=a}e.options.fixedGutter&&(t.gutters.style.left=n+i+"px")}}function Fo(e){if(!e.options.lineNumbers)return!1;var t=e.doc,r=N(e.options,t.first+t.size-1),n=e.display;if(r.length!=n.lineNumChars){var i=n.measure.appendChild(x("div",[x("div",r)],"CodeMirror-linenumber CodeMirror-gutter-elt")),a=i.firstChild.offsetWidth,o=i.offsetWidth-a;return n.lineGutter.style.width="",n.lineNumInnerWidth=Math.max(a,n.lineGutter.offsetWidth-o)+1,n.lineNumWidth=n.lineNumInnerWidth+o,n.lineNumChars=n.lineNumInnerWidth?r.length:-1,n.lineGutter.style.width=n.lineNumWidth+"px",fa(e.display),!0}return!1}function ha(e,t){for(var r=[],n=!1,i=0;i<e.length;i++){var a=e[i],o=null;if(typeof a!="string"&&(o=a.style,a=a.className),a=="CodeMirror-linenumbers")if(t)n=!0;else continue;r.push({className:a,style:o})}return t&&!n&&r.push({className:"CodeMirror-linenumbers",style:null}),r}function Go(e){var t=e.gutters,r=e.gutterSpecs;S(t),e.lineGutter=null;for(var n=0;n<r.length;++n){var i=r[n],a=i.className,o=i.style,s=t.appendChild(x("div",null,"CodeMirror-gutter "+a));o&&(s.style.cssText=o),a=="CodeMirror-linenumbers"&&(e.lineGutter=s,s.style.width=(e.lineNumWidth||1)+"px")}t.style.display=r.length?"":"none",fa(e)}function zr(e){Go(e.display),et(e),Wo(e)}function sd(e,t,r,n){var i=this;this.input=r,i.scrollbarFiller=x("div",null,"CodeMirror-scrollbar-filler"),i.scrollbarFiller.setAttribute("cm-not-content","true"),i.gutterFiller=x("div",null,"CodeMirror-gutter-filler"),i.gutterFiller.setAttribute("cm-not-content","true"),i.lineDiv=ve("div",null,"CodeMirror-code"),i.selectionDiv=x("div",null,null,"position: relative; z-index: 1"),i.cursorDiv=x("div",null,"CodeMirror-cursors"),i.measure=x("div",null,"CodeMirror-measure"),i.lineMeasure=x("div",null,"CodeMirror-measure"),i.lineSpace=ve("div",[i.measure,i.lineMeasure,i.selectionDiv,i.cursorDiv,i.lineDiv],null,"position: relative; outline: none");var a=ve("div",[i.lineSpace],"CodeMirror-lines");i.mover=x("div",[a],null,"position: relative"),i.sizer=x("div",[i.mover],"CodeMirror-sizer"),i.sizerWidth=null,i.heightForcer=x("div",null,null,"position: absolute; height: "+_e+"px; width: 1px;"),i.gutters=x("div",null,"CodeMirror-gutters"),i.lineGutter=null,i.scroller=x("div",[i.sizer,i.heightForcer,i.gutters],"CodeMirror-scroll"),i.scroller.setAttribute("tabIndex","-1"),i.wrapper=x("div",[i.scrollbarFiller,i.gutterFiller,i.scroller],"CodeMirror"),P&&K===105&&(i.wrapper.style.clipPath="inset(0px)"),i.wrapper.setAttribute("translate","no"),w&&I<8&&(i.gutters.style.zIndex=-1,i.scroller.style.paddingRight=0),!T&&!(p&&ee)&&(i.scroller.draggable=!0),e&&(e.appendChild?e.appendChild(i.wrapper):e(i.wrapper)),i.viewFrom=i.viewTo=t.first,i.reportedViewFrom=i.reportedViewTo=t.first,i.view=[],i.renderedView=null,i.externalMeasured=null,i.viewOffset=0,i.lastWrapHeight=i.lastWrapWidth=0,i.updateLineNumbers=null,i.nativeBarWidth=i.barHeight=i.barWidth=0,i.scrollbarsClipped=!1,i.lineNumWidth=i.lineNumInnerWidth=i.lineNumChars=null,i.alignWidgets=!1,i.cachedCharWidth=i.cachedTextHeight=i.cachedPaddingH=null,i.maxLine=null,i.maxLineLength=0,i.maxLineChanged=!1,i.wheelDX=i.wheelDY=i.wheelStartX=i.wheelStartY=null,i.shift=!1,i.selForContextMenu=null,i.activeTouch=null,i.gutterSpecs=ha(n.gutters,n.lineNumbers),Go(i),r.init(i)}var mi=0,Yt=null;w?Yt=-.53:p?Yt=15:P?Yt=-.7:X&&(Yt=-1/3);function Vo(e){var t=e.wheelDeltaX,r=e.wheelDeltaY;return t==null&&e.detail&&e.axis==e.HORIZONTAL_AXIS&&(t=e.detail),r==null&&e.detail&&e.axis==e.VERTICAL_AXIS?r=e.detail:r==null&&(r=e.wheelDelta),{x:t,y:r}}function ld(e){var t=Vo(e);return t.x*=Yt,t.y*=Yt,t}function Ko(e,t){P&&K==102&&(e.display.chromeScrollHack==null?e.display.sizer.style.pointerEvents="none":clearTimeout(e.display.chromeScrollHack),e.display.chromeScrollHack=setTimeout(function(){e.display.chromeScrollHack=null,e.display.sizer.style.pointerEvents=""},100));var r=Vo(t),n=r.x,i=r.y,a=Yt;t.deltaMode===0&&(n=t.deltaX,i=t.deltaY,a=1);var o=e.display,s=o.scroller,l=s.scrollWidth>s.clientWidth,d=s.scrollHeight>s.clientHeight;if(n&&l||i&&d){if(i&&Te&&T){e:for(var g=t.target,v=o.view;g!=s;g=g.parentNode)for(var A=0;A<v.length;A++)if(v[A].node==g){e.display.currentWheelTarget=g;break e}}if(n&&!p&&!G&&a!=null){i&&d&&Tr(e,Math.max(0,s.scrollTop+i*a)),Tn(e,Math.max(0,s.scrollLeft+n*a)),(!i||i&&d)&&Ke(t),o.wheelStartX=null;return}if(i&&a!=null){var k=i*a,L=e.doc.scrollTop,D=L+o.wrapper.clientHeight;k<0?L=Math.max(0,L+k-50):D=Math.min(e.doc.height,D+k+50),ua(e,{top:L,bottom:D})}mi<20&&t.deltaMode!==0&&(o.wheelStartX==null?(o.wheelStartX=s.scrollLeft,o.wheelStartY=s.scrollTop,o.wheelDX=n,o.wheelDY=i,setTimeout(function(){if(o.wheelStartX!=null){var O=s.scrollLeft-o.wheelStartX,H=s.scrollTop-o.wheelStartY,W=H&&o.wheelDY&&H/o.wheelDY||O&&o.wheelDX&&O/o.wheelDX;o.wheelStartX=o.wheelStartY=null,W&&(Yt=(Yt*mi+W)/(mi+1),++mi)}},200)):(o.wheelDX+=n,o.wheelDY+=i))}}var pt=function(e,t){this.ranges=e,this.primIndex=t};pt.prototype.primary=function(){return this.ranges[this.primIndex]},pt.prototype.equals=function(e){if(e==this)return!0;if(e.primIndex!=this.primIndex||e.ranges.length!=this.ranges.length)return!1;for(var t=0;t<this.ranges.length;t++){var r=this.ranges[t],n=e.ranges[t];if(!fe(r.anchor,n.anchor)||!fe(r.head,n.head))return!1}return!0},pt.prototype.deepCopy=function(){for(var e=[],t=0;t<this.ranges.length;t++)e[t]=new pe(Oe(this.ranges[t].anchor),Oe(this.ranges[t].head));return new pt(e,this.primIndex)},pt.prototype.somethingSelected=function(){for(var e=0;e<this.ranges.length;e++)if(!this.ranges[e].empty())return!0;return!1},pt.prototype.contains=function(e,t){t||(t=e);for(var r=0;r<this.ranges.length;r++){var n=this.ranges[r];if(U(t,n.from())>=0&&U(e,n.to())<=0)return r}return-1};var pe=function(e,t){this.anchor=e,this.head=t};pe.prototype.from=function(){return Fn(this.anchor,this.head)},pe.prototype.to=function(){return $e(this.anchor,this.head)},pe.prototype.empty=function(){return this.head.line==this.anchor.line&&this.head.ch==this.anchor.ch};function St(e,t,r){var n=e&&e.options.selectionsMayTouch,i=t[r];t.sort(function(A,k){return U(A.from(),k.from())}),r=re(t,i);for(var a=1;a<t.length;a++){var o=t[a],s=t[a-1],l=U(s.to(),o.from());if(n&&!o.empty()?l>0:l>=0){var d=Fn(s.from(),o.from()),g=$e(s.to(),o.to()),v=s.empty()?o.from()==o.head:s.from()==s.head;a<=r&&--r,t.splice(--a,2,new pe(v?g:d,v?d:g))}}return new pt(t,r)}function dn(e,t){return new pt([new pe(e,t||e)],0)}function cn(e){return e.text?E(e.from.line+e.text.length-1,ce(e.text).length+(e.text.length==1?e.from.ch:0)):e.to}function Qo(e,t){if(U(e,t.from)<0)return e;if(U(e,t.to)<=0)return cn(t);var r=e.line+t.text.length-(t.to.line-t.from.line)-1,n=e.ch;return e.line==t.to.line&&(n+=cn(t).ch-t.to.ch),E(r,n)}function ga(e,t){for(var r=[],n=0;n<e.sel.ranges.length;n++){var i=e.sel.ranges[n];r.push(new pe(Qo(i.anchor,t),Qo(i.head,t)))}return St(e.cm,r,e.sel.primIndex)}function Yo(e,t,r){return e.line==t.line?E(r.line,e.ch-t.ch+r.ch):E(r.line+(e.line-t.line),e.ch)}function dd(e,t,r){for(var n=[],i=E(e.first,0),a=i,o=0;o<t.length;o++){var s=t[o],l=Yo(s.from,i,a),d=Yo(cn(s),i,a);if(i=s.to,a=d,r=="around"){var g=e.sel.ranges[o],v=U(g.head,g.anchor)<0;n[o]=new pe(v?d:l,v?l:d)}else n[o]=new pe(l,l)}return new pt(n,e.sel.primIndex)}function ma(e){e.doc.mode=Un(e.options,e.doc.modeOption),Dr(e)}function Dr(e){e.doc.iter(function(t){t.stateAfter&&(t.stateAfter=null),t.styles&&(t.styles=null)}),e.doc.modeFrontier=e.doc.highlightFrontier=e.doc.first,Ir(e,100),e.state.modeGen++,e.curOp&&et(e)}function _o(e,t){return t.from.ch==0&&t.to.ch==0&&ce(t.text)==""&&(!e.cm||e.cm.options.wholeLineUpdateBefore)}function va(e,t,r,n){function i(W){return r?r[W]:null}function a(W,R,F){vl(W,R,F,n),He(W,"change",W,t)}function o(W,R){for(var F=[],Z=W;Z<R;++Z)F.push(new Gn(d[Z],i(Z),n));return F}var s=t.from,l=t.to,d=t.text,g=Q(e,s.line),v=Q(e,l.line),A=ce(d),k=i(d.length-1),L=l.line-s.line;if(t.full)e.insert(0,o(0,d.length)),e.remove(d.length,e.size-d.length);else if(_o(e,t)){var D=o(0,d.length-1);a(v,v.text,k),L&&e.remove(s.line,L),D.length&&e.insert(s.line,D)}else if(g==v)if(d.length==1)a(g,g.text.slice(0,s.ch)+A+g.text.slice(l.ch),k);else{var O=o(1,d.length-1);O.push(new Gn(A+g.text.slice(l.ch),k,n)),a(g,g.text.slice(0,s.ch)+d[0],i(0)),e.insert(s.line+1,O)}else if(d.length==1)a(g,g.text.slice(0,s.ch)+d[0]+v.text.slice(l.ch),i(0)),e.remove(s.line+1,L);else{a(g,g.text.slice(0,s.ch)+d[0],i(0)),a(v,A+v.text.slice(l.ch),k);var H=o(1,d.length-1);L>1&&e.remove(s.line+1,L-1),e.insert(s.line+1,H)}He(e,"change",e,t)}function un(e,t,r){function n(i,a,o){if(i.linked)for(var s=0;s<i.linked.length;++s){var l=i.linked[s];if(l.doc!=a){var d=o&&l.sharedHist;r&&!d||(t(l.doc,d),n(l.doc,i,d))}}}n(e,null,!0)}function Jo(e,t){if(t.cm)throw new Error("This document is already in use.");e.doc=t,t.cm=e,ra(e),ma(e),Zo(e),e.options.direction=t.direction,e.options.lineWrapping||Qi(e),e.options.mode=t.modeOption,et(e)}function Zo(e){(e.doc.direction=="rtl"?Ie:V)(e.display.lineDiv,"CodeMirror-rtl")}function cd(e){st(e,function(){Zo(e),et(e)})}function vi(e){this.done=[],this.undone=[],this.undoDepth=e?e.undoDepth:1/0,this.lastModTime=this.lastSelTime=0,this.lastOp=this.lastSelOp=null,this.lastOrigin=this.lastSelOrigin=null,this.generation=this.maxGeneration=e?e.maxGeneration:1}function ya(e,t){var r={from:Oe(t.from),to:cn(t),text:Gt(e,t.from,t.to)};return $o(e,r,t.from.line,t.to.line+1),un(e,function(n){return $o(n,r,t.from.line,t.to.line+1)},!0),r}function Xo(e){for(;e.length;){var t=ce(e);if(t.ranges)e.pop();else break}}function ud(e,t){if(t)return Xo(e.done),ce(e.done);if(e.done.length&&!ce(e.done).ranges)return ce(e.done);if(e.done.length>1&&!e.done[e.done.length-2].ranges)return e.done.pop(),ce(e.done)}function qo(e,t,r,n){var i=e.history;i.undone.length=0;var a=+new Date,o,s;if((i.lastOp==n||i.lastOrigin==t.origin&&t.origin&&(t.origin.charAt(0)=="+"&&i.lastModTime>a-(e.cm?e.cm.options.historyEventDelay:500)||t.origin.charAt(0)=="*"))&&(o=ud(i,i.lastOp==n)))s=ce(o.changes),U(t.from,t.to)==0&&U(t.from,s.to)==0?s.to=cn(t):o.changes.push(ya(e,t));else{var l=ce(i.done);for((!l||!l.ranges)&&yi(e.sel,i.done),o={changes:[ya(e,t)],generation:i.generation},i.done.push(o);i.done.length>i.undoDepth;)i.done.shift(),i.done[0].ranges||i.done.shift()}i.done.push(r),i.generation=++i.maxGeneration,i.lastModTime=i.lastSelTime=a,i.lastOp=i.lastSelOp=n,i.lastOrigin=i.lastSelOrigin=t.origin,s||Ce(e,"historyAdded")}function fd(e,t,r,n){var i=t.charAt(0);return i=="*"||i=="+"&&r.ranges.length==n.ranges.length&&r.somethingSelected()==n.somethingSelected()&&new Date-e.history.lastSelTime<=(e.cm?e.cm.options.historyEventDelay:500)}function pd(e,t,r,n){var i=e.history,a=n&&n.origin;r==i.lastSelOp||a&&i.lastSelOrigin==a&&(i.lastModTime==i.lastSelTime&&i.lastOrigin==a||fd(e,a,ce(i.done),t))?i.done[i.done.length-1]=t:yi(t,i.done),i.lastSelTime=+new Date,i.lastSelOrigin=a,i.lastSelOp=r,n&&n.clearRedo!==!1&&Xo(i.undone)}function yi(e,t){var r=ce(t);r&&r.ranges&&r.equals(e)||t.push(e)}function $o(e,t,r,n){var i=t["spans_"+e.id],a=0;e.iter(Math.max(e.first,r),Math.min(e.first+e.size,n),function(o){o.markedSpans&&((i||(i=t["spans_"+e.id]={}))[a]=o.markedSpans),++a})}function hd(e){if(!e)return null;for(var t,r=0;r<e.length;++r)e[r].marker.explicitlyCleared?t||(t=e.slice(0,r)):t&&t.push(e[r]);return t?t.length?t:null:e}function gd(e,t){var r=t["spans_"+e.id];if(!r)return null;for(var n=[],i=0;i<t.text.length;++i)n.push(hd(r[i]));return n}function es(e,t){var r=gd(e,t),n=Fi(e,t);if(!r)return n;if(!n)return r;for(var i=0;i<r.length;++i){var a=r[i],o=n[i];if(a&&o)e:for(var s=0;s<o.length;++s){for(var l=o[s],d=0;d<a.length;++d)if(a[d].marker==l.marker)continue e;a.push(l)}else o&&(r[i]=o)}return r}function Xn(e,t,r){for(var n=[],i=0;i<e.length;++i){var a=e[i];if(a.ranges){n.push(r?pt.prototype.deepCopy.call(a):a);continue}var o=a.changes,s=[];n.push({changes:s});for(var l=0;l<o.length;++l){var d=o[l],g=void 0;if(s.push({from:d.from,to:d.to,text:d.text}),t)for(var v in d)(g=v.match(/^spans_(\d+)$/))&&re(t,Number(g[1]))>-1&&(ce(s)[v]=d[v],delete d[v])}}return n}function xa(e,t,r,n){if(n){var i=e.anchor;if(r){var a=U(t,i)<0;a!=U(r,i)<0?(i=t,t=r):a!=U(t,r)<0&&(t=r)}return new pe(i,t)}else return new pe(r||t,t)}function xi(e,t,r,n,i){i==null&&(i=e.cm&&(e.cm.display.shift||e.extend)),Qe(e,new pt([xa(e.sel.primary(),t,r,i)],0),n)}function ts(e,t,r){for(var n=[],i=e.cm&&(e.cm.display.shift||e.extend),a=0;a<e.sel.ranges.length;a++)n[a]=xa(e.sel.ranges[a],t[a],null,i);var o=St(e.cm,n,e.sel.primIndex);Qe(e,o,r)}function ba(e,t,r,n){var i=e.sel.ranges.slice(0);i[t]=r,Qe(e,St(e.cm,i,e.sel.primIndex),n)}function ns(e,t,r,n){Qe(e,dn(t,r),n)}function md(e,t,r){var n={ranges:t.ranges,update:function(i){this.ranges=[];for(var a=0;a<i.length;a++)this.ranges[a]=new pe($(e,i[a].anchor),$(e,i[a].head))},origin:r&&r.origin};return Ce(e,"beforeSelectionChange",e,n),e.cm&&Ce(e.cm,"beforeSelectionChange",e.cm,n),n.ranges!=t.ranges?St(e.cm,n.ranges,n.ranges.length-1):t}function rs(e,t,r){var n=e.history.done,i=ce(n);i&&i.ranges?(n[n.length-1]=t,bi(e,t,r)):Qe(e,t,r)}function Qe(e,t,r){bi(e,t,r),pd(e,e.sel,e.cm?e.cm.curOp.id:NaN,r)}function bi(e,t,r){(ot(e,"beforeSelectionChange")||e.cm&&ot(e.cm,"beforeSelectionChange"))&&(t=md(e,t,r));var n=r&&r.bias||(U(t.primary().head,e.sel.primary().head)<0?-1:1);is(e,os(e,t,n,!0)),!(r&&r.scroll===!1)&&e.cm&&e.cm.getOption("readOnly")!="nocursor"&&Jn(e.cm)}function is(e,t){t.equals(e.sel)||(e.sel=t,e.cm&&(e.cm.curOp.updateInput=1,e.cm.curOp.selectionChanged=!0,gt(e.cm)),He(e,"cursorActivity",e))}function as(e){is(e,os(e,e.sel,null,!1))}function os(e,t,r,n){for(var i,a=0;a<t.ranges.length;a++){var o=t.ranges[a],s=t.ranges.length==e.sel.ranges.length&&e.sel.ranges[a],l=wi(e,o.anchor,s&&s.anchor,r,n),d=o.head==o.anchor?l:wi(e,o.head,s&&s.head,r,n);(i||l!=o.anchor||d!=o.head)&&(i||(i=t.ranges.slice(0,a)),i[a]=new pe(l,d))}return i?St(e.cm,i,t.primIndex):t}function qn(e,t,r,n,i){var a=Q(e,t.line);if(a.markedSpans)for(var o=0;o<a.markedSpans.length;++o){var s=a.markedSpans[o],l=s.marker,d="selectLeft"in l?!l.selectLeft:l.inclusiveLeft,g="selectRight"in l?!l.selectRight:l.inclusiveRight;if((s.from==null||(d?s.from<=t.ch:s.from<t.ch))&&(s.to==null||(g?s.to>=t.ch:s.to>t.ch))){if(i&&(Ce(l,"beforeCursorEnter"),l.explicitlyCleared))if(a.markedSpans){--o;continue}else break;if(!l.atomic)continue;if(r){var v=l.find(n<0?1:-1),A=void 0;if((n<0?g:d)&&(v=ss(e,v,-n,v&&v.line==t.line?a:null)),v&&v.line==t.line&&(A=U(v,r))&&(n<0?A<0:A>0))return qn(e,v,t,n,i)}var k=l.find(n<0?-1:1);return(n<0?d:g)&&(k=ss(e,k,n,k.line==t.line?a:null)),k?qn(e,k,t,n,i):null}}return t}function wi(e,t,r,n,i){var a=n||1,o=qn(e,t,r,a,i)||!i&&qn(e,t,r,a,!0)||qn(e,t,r,-a,i)||!i&&qn(e,t,r,-a,!0);return o||(e.cantEdit=!0,E(e.first,0))}function ss(e,t,r,n){return r<0&&t.ch==0?t.line>e.first?$(e,E(t.line-1)):null:r>0&&t.ch==(n||Q(e,t.line)).text.length?t.line<e.first+e.size-1?E(t.line+1,0):null:new E(t.line,t.ch+r)}function ls(e){e.setSelection(E(e.firstLine(),0),E(e.lastLine()),ct)}function ds(e,t,r){var n={canceled:!1,from:t.from,to:t.to,text:t.text,origin:t.origin,cancel:function(){return n.canceled=!0}};return r&&(n.update=function(i,a,o,s){i&&(n.from=$(e,i)),a&&(n.to=$(e,a)),o&&(n.text=o),s!==void 0&&(n.origin=s)}),Ce(e,"beforeChange",e,n),e.cm&&Ce(e.cm,"beforeChange",e.cm,n),n.canceled?(e.cm&&(e.cm.curOp.updateInput=2),null):{from:n.from,to:n.to,text:n.text,origin:n.origin}}function $n(e,t,r){if(e.cm){if(!e.cm.curOp)return Re(e.cm,$n)(e,t,r);if(e.cm.state.suppressEdits)return}if(!((ot(e,"beforeChange")||e.cm&&ot(e.cm,"beforeChange"))&&(t=ds(e,t,!0),!t))){var n=$a&&!r&&pl(e,t.from,t.to);if(n)for(var i=n.length-1;i>=0;--i)cs(e,{from:n[i].from,to:n[i].to,text:i?[""]:t.text,origin:t.origin});else cs(e,t)}}function cs(e,t){if(!(t.text.length==1&&t.text[0]==""&&U(t.from,t.to)==0)){var r=ga(e,t);qo(e,t,r,e.cm?e.cm.curOp.id:NaN),jr(e,t,r,Fi(e,t));var n=[];un(e,function(i,a){!a&&re(n,i.history)==-1&&(hs(i.history,t),n.push(i.history)),jr(i,t,null,Fi(i,t))})}}function ki(e,t,r){var n=e.cm&&e.cm.state.suppressEdits;if(!(n&&!r)){for(var i=e.history,a,o=e.sel,s=t=="undo"?i.done:i.undone,l=t=="undo"?i.undone:i.done,d=0;d<s.length&&(a=s[d],!(r?a.ranges&&!a.equals(e.sel):!a.ranges));d++);if(d!=s.length){for(i.lastOrigin=i.lastSelOrigin=null;;)if(a=s.pop(),a.ranges){if(yi(a,l),r&&!a.equals(e.sel)){Qe(e,a,{clearRedo:!1});return}o=a}else if(n){s.push(a);return}else break;var g=[];yi(o,l),l.push({changes:g,generation:i.generation}),i.generation=a.generation||++i.maxGeneration;for(var v=ot(e,"beforeChange")||e.cm&&ot(e.cm,"beforeChange"),A=function(D){var O=a.changes[D];if(O.origin=t,v&&!ds(e,O,!1))return s.length=0,{};g.push(ya(e,O));var H=D?ga(e,O):ce(s);jr(e,O,H,es(e,O)),!D&&e.cm&&e.cm.scrollIntoView({from:O.from,to:cn(O)});var W=[];un(e,function(R,F){!F&&re(W,R.history)==-1&&(hs(R.history,O),W.push(R.history)),jr(R,O,null,es(R,O))})},k=a.changes.length-1;k>=0;--k){var L=A(k);if(L)return L.v}}}}function us(e,t){if(t!=0&&(e.first+=t,e.sel=new pt(bn(e.sel.ranges,function(i){return new pe(E(i.anchor.line+t,i.anchor.ch),E(i.head.line+t,i.head.ch))}),e.sel.primIndex),e.cm)){et(e.cm,e.first,e.first-t,t);for(var r=e.cm.display,n=r.viewFrom;n<r.viewTo;n++)sn(e.cm,n,"gutter")}}function jr(e,t,r,n){if(e.cm&&!e.cm.curOp)return Re(e.cm,jr)(e,t,r,n);if(t.to.line<e.first){us(e,t.text.length-1-(t.to.line-t.from.line));return}if(!(t.from.line>e.lastLine())){if(t.from.line<e.first){var i=t.text.length-1-(e.first-t.from.line);us(e,i),t={from:E(e.first,0),to:E(t.to.line+i,t.to.ch),text:[ce(t.text)],origin:t.origin}}var a=e.lastLine();t.to.line>a&&(t={from:t.from,to:E(a,Q(e,a).text.length),text:[t.text[0]],origin:t.origin}),t.removed=Gt(e,t.from,t.to),r||(r=ga(e,t)),e.cm?vd(e.cm,t,n):va(e,t,n),bi(e,r,ct),e.cantEdit&&wi(e,E(e.firstLine(),0))&&(e.cantEdit=!1)}}function vd(e,t,r){var n=e.doc,i=e.display,a=t.from,o=t.to,s=!1,l=a.line;e.options.lineWrapping||(l=c(Ct(Q(n,a.line))),n.iter(l,o.line+1,function(k){if(k==i.maxLine)return s=!0,!0})),n.sel.contains(t.from,t.to)>-1&&gt(e),va(n,t,r,Io(e)),e.options.lineWrapping||(n.iter(l,a.line+t.text.length,function(k){var L=ai(k);L>i.maxLineLength&&(i.maxLine=k,i.maxLineLength=L,i.maxLineChanged=!0,s=!1)}),s&&(e.curOp.updateMaxLine=!0)),ol(n,a.line),Ir(e,400);var d=t.text.length-(o.line-a.line)-1;t.full?et(e):a.line==o.line&&t.text.length==1&&!_o(e.doc,t)?sn(e,a.line,"text"):et(e,a.line,o.line+1,d);var g=ot(e,"changes"),v=ot(e,"change");if(v||g){var A={from:a,to:o,text:t.text,removed:t.removed,origin:t.origin};v&&He(e,"change",e,A),g&&(e.curOp.changeObjs||(e.curOp.changeObjs=[])).push(A)}e.display.selForContextMenu=null}function er(e,t,r,n,i){var a;n||(n=r),U(n,r)<0&&(a=[n,r],r=a[0],n=a[1]),typeof t=="string"&&(t=e.splitLines(t)),$n(e,{from:r,to:n,text:t,origin:i})}function fs(e,t,r,n){r<e.line?e.line+=n:t<e.line&&(e.line=t,e.ch=0)}function ps(e,t,r,n){for(var i=0;i<e.length;++i){var a=e[i],o=!0;if(a.ranges){a.copied||(a=e[i]=a.deepCopy(),a.copied=!0);for(var s=0;s<a.ranges.length;s++)fs(a.ranges[s].anchor,t,r,n),fs(a.ranges[s].head,t,r,n);continue}for(var l=0;l<a.changes.length;++l){var d=a.changes[l];if(r<d.from.line)d.from=E(d.from.line+n,d.from.ch),d.to=E(d.to.line+n,d.to.ch);else if(t<=d.to.line){o=!1;break}}o||(e.splice(0,i+1),i=0)}}function hs(e,t){var r=t.from.line,n=t.to.line,i=t.text.length-(n-r)-1;ps(e.done,r,n,i),ps(e.undone,r,n,i)}function Pr(e,t,r,n){var i=t,a=t;return typeof t=="number"?a=Q(e,Va(e,t)):i=c(t),i==null?null:(n(a,i)&&e.cm&&sn(e.cm,i,r),a)}function Nr(e){this.lines=e,this.parent=null;for(var t=0,r=0;r<e.length;++r)e[r].parent=this,t+=e[r].height;this.height=t}Nr.prototype={chunkSize:function(){return this.lines.length},removeInner:function(e,t){for(var r=e,n=e+t;r<n;++r){var i=this.lines[r];this.height-=i.height,yl(i),He(i,"delete")}this.lines.splice(e,t)},collapse:function(e){e.push.apply(e,this.lines)},insertInner:function(e,t,r){this.height+=r,this.lines=this.lines.slice(0,e).concat(t).concat(this.lines.slice(e));for(var n=0;n<t.length;++n)t[n].parent=this},iterN:function(e,t,r){for(var n=e+t;e<n;++e)if(r(this.lines[e]))return!0}};function Or(e){this.children=e;for(var t=0,r=0,n=0;n<e.length;++n){var i=e[n];t+=i.chunkSize(),r+=i.height,i.parent=this}this.size=t,this.height=r,this.parent=null}Or.prototype={chunkSize:function(){return this.size},removeInner:function(e,t){this.size-=t;for(var r=0;r<this.children.length;++r){var n=this.children[r],i=n.chunkSize();if(e<i){var a=Math.min(t,i-e),o=n.height;if(n.removeInner(e,a),this.height-=o-n.height,i==a&&(this.children.splice(r--,1),n.parent=null),(t-=a)==0)break;e=0}else e-=i}if(this.size-t<25&&(this.children.length>1||!(this.children[0]instanceof Nr))){var s=[];this.collapse(s),this.children=[new Nr(s)],this.children[0].parent=this}},collapse:function(e){for(var t=0;t<this.children.length;++t)this.children[t].collapse(e)},insertInner:function(e,t,r){this.size+=t.length,this.height+=r;for(var n=0;n<this.children.length;++n){var i=this.children[n],a=i.chunkSize();if(e<=a){if(i.insertInner(e,t,r),i.lines&&i.lines.length>50){for(var o=i.lines.length%25+25,s=o;s<i.lines.length;){var l=new Nr(i.lines.slice(s,s+=25));i.height-=l.height,this.children.splice(++n,0,l),l.parent=this}i.lines=i.lines.slice(0,o),this.maybeSpill()}break}e-=a}},maybeSpill:function(){if(!(this.children.length<=10)){var e=this;do{var t=e.children.splice(e.children.length-5,5),r=new Or(t);if(e.parent){e.size-=r.size,e.height-=r.height;var i=re(e.parent.children,e);e.parent.children.splice(i+1,0,r)}else{var n=new Or(e.children);n.parent=e,e.children=[n,r],e=n}r.parent=e.parent}while(e.children.length>10);e.parent.maybeSpill()}},iterN:function(e,t,r){for(var n=0;n<this.children.length;++n){var i=this.children[n],a=i.chunkSize();if(e<a){var o=Math.min(t,a-e);if(i.iterN(e,o,r))return!0;if((t-=o)==0)break;e=0}else e-=a}}};var Hr=function(e,t,r){if(r)for(var n in r)r.hasOwnProperty(n)&&(this[n]=r[n]);this.doc=e,this.node=t};Hr.prototype.clear=function(){var e=this.doc.cm,t=this.line.widgets,r=this.line,n=c(r);if(!(n==null||!t)){for(var i=0;i<t.length;++i)t[i]==this&&t.splice(i--,1);t.length||(r.widgets=null);var a=Cr(this);ft(r,Math.max(0,r.height-a)),e&&(st(e,function(){gs(e,r,-a),sn(e,n,"widget")}),He(e,"lineWidgetCleared",e,this,n))}},Hr.prototype.changed=function(){var e=this,t=this.height,r=this.doc.cm,n=this.line;this.height=null;var i=Cr(this)-t;i&&(on(this.doc,n)||ft(n,n.height+i),r&&st(r,function(){r.curOp.forceUpdate=!0,gs(r,n,i),He(r,"lineWidgetChanged",r,e,c(n))}))},yt(Hr);function gs(e,t,r){Kt(t)<(e.curOp&&e.curOp.scrollTop||e.doc.scrollTop)&&da(e,r)}function yd(e,t,r,n){var i=new Hr(e,r,n),a=e.cm;return a&&i.noHScroll&&(a.display.alignWidgets=!0),Pr(e,t,"widget",function(o){var s=o.widgets||(o.widgets=[]);if(i.insertAt==null?s.push(i):s.splice(Math.min(s.length,Math.max(0,i.insertAt)),0,i),i.line=o,a&&!on(e,o)){var l=Kt(o)<e.scrollTop;ft(o,o.height+Cr(i)),l&&da(a,i.height),a.curOp.forceUpdate=!0}return!0}),a&&He(a,"lineWidgetAdded",a,i,typeof t=="number"?t:c(t)),i}var ms=0,fn=function(e,t){this.lines=[],this.type=t,this.doc=e,this.id=++ms};fn.prototype.clear=function(){if(!this.explicitlyCleared){var e=this.doc.cm,t=e&&!e.curOp;if(t&&Ln(e),ot(this,"clear")){var r=this.find();r&&He(this,"clear",r.from,r.to)}for(var n=null,i=null,a=0;a<this.lines.length;++a){var o=this.lines[a],s=br(o.markedSpans,this);e&&!this.collapsed?sn(e,c(o),"text"):e&&(s.to!=null&&(i=c(o)),s.from!=null&&(n=c(o))),o.markedSpans=dl(o.markedSpans,s),s.from==null&&this.collapsed&&!on(this.doc,o)&&e&&ft(o,Qn(e.display))}if(e&&this.collapsed&&!e.options.lineWrapping)for(var l=0;l<this.lines.length;++l){var d=Ct(this.lines[l]),g=ai(d);g>e.display.maxLineLength&&(e.display.maxLine=d,e.display.maxLineLength=g,e.display.maxLineChanged=!0)}n!=null&&e&&this.collapsed&&et(e,n,i+1),this.lines.length=0,this.explicitlyCleared=!0,this.atomic&&this.doc.cantEdit&&(this.doc.cantEdit=!1,e&&as(e.doc)),e&&He(e,"markerCleared",e,this,n,i),t&&In(e),this.parent&&this.parent.clear()}},fn.prototype.find=function(e,t){e==null&&this.type=="bookmark"&&(e=1);for(var r,n,i=0;i<this.lines.length;++i){var a=this.lines[i],o=br(a.markedSpans,this);if(o.from!=null&&(r=E(t?a:c(a),o.from),e==-1))return r;if(o.to!=null&&(n=E(t?a:c(a),o.to),e==1))return n}return r&&{from:r,to:n}},fn.prototype.changed=function(){var e=this,t=this.find(-1,!0),r=this,n=this.doc.cm;!t||!n||st(n,function(){var i=t.line,a=c(t.line),o=Zi(n,a);if(o&&(ko(o),n.curOp.selectionChanged=n.curOp.forceUpdate=!0),n.curOp.updateMaxLine=!0,!on(r.doc,i)&&r.height!=null){var s=r.height;r.height=null;var l=Cr(r)-s;l&&ft(i,i.height+l)}He(n,"markerChanged",n,e)})},fn.prototype.attachLine=function(e){if(!this.lines.length&&this.doc.cm){var t=this.doc.cm.curOp;(!t.maybeHiddenMarkers||re(t.maybeHiddenMarkers,this)==-1)&&(t.maybeUnhiddenMarkers||(t.maybeUnhiddenMarkers=[])).push(this)}this.lines.push(e)},fn.prototype.detachLine=function(e){if(this.lines.splice(re(this.lines,e),1),!this.lines.length&&this.doc.cm){var t=this.doc.cm.curOp;(t.maybeHiddenMarkers||(t.maybeHiddenMarkers=[])).push(this)}},yt(fn);function tr(e,t,r,n,i){if(n&&n.shared)return xd(e,t,r,n,i);if(e.cm&&!e.cm.curOp)return Re(e.cm,tr)(e,t,r,n,i);var a=new fn(e,i),o=U(t,r);if(n&&ae(n,a,!1),o>0||o==0&&a.clearWhenEmpty!==!1)return a;if(a.replacedWith&&(a.collapsed=!0,a.widgetNode=ve("span",[a.replacedWith],"CodeMirror-widget"),n.handleMouseEvents||a.widgetNode.setAttribute("cm-ignore-events","true"),n.insertLeft&&(a.widgetNode.insertLeft=!0)),a.collapsed){if(ao(e,t.line,t,r,a)||t.line!=r.line&&ao(e,r.line,t,r,a))throw new Error("Inserting collapsed marker partially overlapping an existing one");ll()}a.addToHistory&&qo(e,{from:t,to:r,origin:"markText"},e.sel,NaN);var s=t.line,l=e.cm,d;if(e.iter(s,r.line+1,function(v){l&&a.collapsed&&!l.options.lineWrapping&&Ct(v)==l.display.maxLine&&(d=!0),a.collapsed&&s!=t.line&&ft(v,0),cl(v,new ti(a,s==t.line?t.ch:null,s==r.line?r.ch:null),e.cm&&e.cm.curOp),++s}),a.collapsed&&e.iter(t.line,r.line+1,function(v){on(e,v)&&ft(v,0)}),a.clearOnEnter&&J(a,"beforeCursorEnter",function(){return a.clear()}),a.readOnly&&(sl(),(e.history.done.length||e.history.undone.length)&&e.clearHistory()),a.collapsed&&(a.id=++ms,a.atomic=!0),l){if(d&&(l.curOp.updateMaxLine=!0),a.collapsed)et(l,t.line,r.line+1);else if(a.className||a.startStyle||a.endStyle||a.css||a.attributes||a.title)for(var g=t.line;g<=r.line;g++)sn(l,g,"text");a.atomic&&as(l.doc),He(l,"markerAdded",l,a)}return a}var Rr=function(e,t){this.markers=e,this.primary=t;for(var r=0;r<e.length;++r)e[r].parent=this};Rr.prototype.clear=function(){if(!this.explicitlyCleared){this.explicitlyCleared=!0;for(var e=0;e<this.markers.length;++e)this.markers[e].clear();He(this,"clear")}},Rr.prototype.find=function(e,t){return this.primary.find(e,t)},yt(Rr);function xd(e,t,r,n,i){n=ae(n),n.shared=!1;var a=[tr(e,t,r,n,i)],o=a[0],s=n.widgetNode;return un(e,function(l){s&&(n.widgetNode=s.cloneNode(!0)),a.push(tr(l,$(l,t),$(l,r),n,i));for(var d=0;d<l.linked.length;++d)if(l.linked[d].isParent)return;o=ce(a)}),new Rr(a,o)}function vs(e){return e.findMarks(E(e.first,0),e.clipPos(E(e.lastLine())),function(t){return t.parent})}function bd(e,t){for(var r=0;r<t.length;r++){var n=t[r],i=n.find(),a=e.clipPos(i.from),o=e.clipPos(i.to);if(U(a,o)){var s=tr(e,a,o,n.primary,n.primary.type);n.markers.push(s),s.parent=n}}}function wd(e){for(var t=function(n){var i=e[n],a=[i.primary.doc];un(i.primary.doc,function(l){return a.push(l)});for(var o=0;o<i.markers.length;o++){var s=i.markers[o];re(a,s.doc)==-1&&(s.parent=null,i.markers.splice(o--,1))}},r=0;r<e.length;r++)t(r)}var kd=0,tt=function(e,t,r,n,i){if(!(this instanceof tt))return new tt(e,t,r,n,i);r==null&&(r=0),Or.call(this,[new Nr([new Gn("",null)])]),this.first=r,this.scrollTop=this.scrollLeft=0,this.cantEdit=!1,this.cleanGeneration=1,this.modeFrontier=this.highlightFrontier=r;var a=E(r,0);this.sel=dn(a),this.history=new vi(null),this.id=++kd,this.modeOption=t,this.lineSep=n,this.direction=i=="rtl"?"rtl":"ltr",this.extend=!1,typeof e=="string"&&(e=this.splitLines(e)),va(this,{from:a,to:a,text:e}),Qe(this,dn(a),ct)};tt.prototype=Jr(Or.prototype,{constructor:tt,iter:function(e,t,r){r?this.iterN(e-this.first,t-e,r):this.iterN(this.first,this.first+this.size,e)},insert:function(e,t){for(var r=0,n=0;n<t.length;++n)r+=t[n].height;this.insertInner(e-this.first,t,r)},remove:function(e,t){this.removeInner(e-this.first,t)},getValue:function(e){var t=yr(this,this.first,this.first+this.size);return e===!1?t:t.join(e||this.lineSeparator())},setValue:Ue(function(e){var t=E(this.first,0),r=this.first+this.size-1;$n(this,{from:t,to:E(r,Q(this,r).text.length),text:this.splitLines(e),origin:"setValue",full:!0},!0),this.cm&&Mr(this.cm,0,0),Qe(this,dn(t),ct)}),replaceRange:function(e,t,r,n){t=$(this,t),r=r?$(this,r):t,er(this,e,t,r,n)},getRange:function(e,t,r){var n=Gt(this,$(this,e),$(this,t));return r===!1?n:r===""?n.join(""):n.join(r||this.lineSeparator())},getLine:function(e){var t=this.getLineHandle(e);return t&&t.text},getLineHandle:function(e){if(z(this,e))return Q(this,e)},getLineNumber:function(e){return c(e)},getLineHandleVisualStart:function(e){return typeof e=="number"&&(e=Q(this,e)),Ct(e)},lineCount:function(){return this.size},firstLine:function(){return this.first},lastLine:function(){return this.first+this.size-1},clipPos:function(e){return $(this,e)},getCursor:function(e){var t=this.sel.primary(),r;return e==null||e=="head"?r=t.head:e=="anchor"?r=t.anchor:e=="end"||e=="to"||e===!1?r=t.to():r=t.from(),r},listSelections:function(){return this.sel.ranges},somethingSelected:function(){return this.sel.somethingSelected()},setCursor:Ue(function(e,t,r){ns(this,$(this,typeof e=="number"?E(e,t||0):e),null,r)}),setSelection:Ue(function(e,t,r){ns(this,$(this,e),$(this,t||e),r)}),extendSelection:Ue(function(e,t,r){xi(this,$(this,e),t&&$(this,t),r)}),extendSelections:Ue(function(e,t){ts(this,Ka(this,e),t)}),extendSelectionsBy:Ue(function(e,t){var r=bn(this.sel.ranges,e);ts(this,Ka(this,r),t)}),setSelections:Ue(function(e,t,r){if(e.length){for(var n=[],i=0;i<e.length;i++)n[i]=new pe($(this,e[i].anchor),$(this,e[i].head||e[i].anchor));t==null&&(t=Math.min(e.length-1,this.sel.primIndex)),Qe(this,St(this.cm,n,t),r)}}),addSelection:Ue(function(e,t,r){var n=this.sel.ranges.slice(0);n.push(new pe($(this,e),$(this,t||e))),Qe(this,St(this.cm,n,n.length-1),r)}),getSelection:function(e){for(var t=this.sel.ranges,r,n=0;n<t.length;n++){var i=Gt(this,t[n].from(),t[n].to());r=r?r.concat(i):i}return e===!1?r:r.join(e||this.lineSeparator())},getSelections:function(e){for(var t=[],r=this.sel.ranges,n=0;n<r.length;n++){var i=Gt(this,r[n].from(),r[n].to());e!==!1&&(i=i.join(e||this.lineSeparator())),t[n]=i}return t},replaceSelection:function(e,t,r){for(var n=[],i=0;i<this.sel.ranges.length;i++)n[i]=e;this.replaceSelections(n,t,r||"+input")},replaceSelections:Ue(function(e,t,r){for(var n=[],i=this.sel,a=0;a<i.ranges.length;a++){var o=i.ranges[a];n[a]={from:o.from(),to:o.to(),text:this.splitLines(e[a]),origin:r}}for(var s=t&&t!="end"&&dd(this,n,t),l=n.length-1;l>=0;l--)$n(this,n[l]);s?rs(this,s):this.cm&&Jn(this.cm)}),undo:Ue(function(){ki(this,"undo")}),redo:Ue(function(){ki(this,"redo")}),undoSelection:Ue(function(){ki(this,"undo",!0)}),redoSelection:Ue(function(){ki(this,"redo",!0)}),setExtending:function(e){this.extend=e},getExtending:function(){return this.extend},historySize:function(){for(var e=this.history,t=0,r=0,n=0;n<e.done.length;n++)e.done[n].ranges||++t;for(var i=0;i<e.undone.length;i++)e.undone[i].ranges||++r;return{undo:t,redo:r}},clearHistory:function(){var e=this;this.history=new vi(this.history),un(this,function(t){return t.history=e.history},!0)},markClean:function(){this.cleanGeneration=this.changeGeneration(!0)},changeGeneration:function(e){return e&&(this.history.lastOp=this.history.lastSelOp=this.history.lastOrigin=null),this.history.generation},isClean:function(e){return this.history.generation==(e||this.cleanGeneration)},getHistory:function(){return{done:Xn(this.history.done),undone:Xn(this.history.undone)}},setHistory:function(e){var t=this.history=new vi(this.history);t.done=Xn(e.done.slice(0),null,!0),t.undone=Xn(e.undone.slice(0),null,!0)},setGutterMarker:Ue(function(e,t,r){return Pr(this,e,"gutter",function(n){var i=n.gutterMarkers||(n.gutterMarkers={});return i[t]=r,!r&&Zr(i)&&(n.gutterMarkers=null),!0})}),clearGutter:Ue(function(e){var t=this;this.iter(function(r){r.gutterMarkers&&r.gutterMarkers[e]&&Pr(t,r,"gutter",function(){return r.gutterMarkers[e]=null,Zr(r.gutterMarkers)&&(r.gutterMarkers=null),!0})})}),lineInfo:function(e){var t;if(typeof e=="number"){if(!z(this,e)||(t=e,e=Q(this,e),!e))return null}else if(t=c(e),t==null)return null;return{line:t,handle:e,text:e.text,gutterMarkers:e.gutterMarkers,textClass:e.textClass,bgClass:e.bgClass,wrapClass:e.wrapClass,widgets:e.widgets}},addLineClass:Ue(function(e,t,r){return Pr(this,e,t=="gutter"?"gutter":"class",function(n){var i=t=="text"?"textClass":t=="background"?"bgClass":t=="gutter"?"gutterClass":"wrapClass";if(!n[i])n[i]=r;else{if(Tt(r).test(n[i]))return!1;n[i]+=" "+r}return!0})}),removeLineClass:Ue(function(e,t,r){return Pr(this,e,t=="gutter"?"gutter":"class",function(n){var i=t=="text"?"textClass":t=="background"?"bgClass":t=="gutter"?"gutterClass":"wrapClass",a=n[i];if(a)if(r==null)n[i]=null;else{var o=a.match(Tt(r));if(!o)return!1;var s=o.index+o[0].length;n[i]=a.slice(0,o.index)+(!o.index||s==a.length?"":" ")+a.slice(s)||null}else return!1;return!0})}),addLineWidget:Ue(function(e,t,r){return yd(this,e,t,r)}),removeLineWidget:function(e){e.clear()},markText:function(e,t,r){return tr(this,$(this,e),$(this,t),r,r&&r.type||"range")},setBookmark:function(e,t){var r={replacedWith:t&&(t.nodeType==null?t.widget:t),insertLeft:t&&t.insertLeft,clearWhenEmpty:!1,shared:t&&t.shared,handleMouseEvents:t&&t.handleMouseEvents};return e=$(this,e),tr(this,e,e,r,"bookmark")},findMarksAt:function(e){e=$(this,e);var t=[],r=Q(this,e.line).markedSpans;if(r)for(var n=0;n<r.length;++n){var i=r[n];(i.from==null||i.from<=e.ch)&&(i.to==null||i.to>=e.ch)&&t.push(i.marker.parent||i.marker)}return t},findMarks:function(e,t,r){e=$(this,e),t=$(this,t);var n=[],i=e.line;return this.iter(e.line,t.line+1,function(a){var o=a.markedSpans;if(o)for(var s=0;s<o.length;s++){var l=o[s];!(l.to!=null&&i==e.line&&e.ch>=l.to||l.from==null&&i!=e.line||l.from!=null&&i==t.line&&l.from>=t.ch)&&(!r||r(l.marker))&&n.push(l.marker.parent||l.marker)}++i}),n},getAllMarks:function(){var e=[];return this.iter(function(t){var r=t.markedSpans;if(r)for(var n=0;n<r.length;++n)r[n].from!=null&&e.push(r[n].marker)}),e},posFromIndex:function(e){var t,r=this.first,n=this.lineSeparator().length;return this.iter(function(i){var a=i.text.length+n;if(a>e)return t=e,!0;e-=a,++r}),$(this,E(r,t))},indexFromPos:function(e){e=$(this,e);var t=e.ch;if(e.line<this.first||e.ch<0)return 0;var r=this.lineSeparator().length;return this.iter(this.first,e.line,function(n){t+=n.text.length+r}),t},copy:function(e){var t=new tt(yr(this,this.first,this.first+this.size),this.modeOption,this.first,this.lineSep,this.direction);return t.scrollTop=this.scrollTop,t.scrollLeft=this.scrollLeft,t.sel=this.sel,t.extend=!1,e&&(t.history.undoDepth=this.history.undoDepth,t.setHistory(this.getHistory())),t},linkedDoc:function(e){e||(e={});var t=this.first,r=this.first+this.size;e.from!=null&&e.from>t&&(t=e.from),e.to!=null&&e.to<r&&(r=e.to);var n=new tt(yr(this,t,r),e.mode||this.modeOption,t,this.lineSep,this.direction);return e.sharedHist&&(n.history=this.history),(this.linked||(this.linked=[])).push({doc:n,sharedHist:e.sharedHist}),n.linked=[{doc:this,isParent:!0,sharedHist:e.sharedHist}],bd(n,vs(this)),n},unlinkDoc:function(e){if(e instanceof xe&&(e=e.doc),this.linked)for(var t=0;t<this.linked.length;++t){var r=this.linked[t];if(r.doc==e){this.linked.splice(t,1),e.unlinkDoc(this),wd(vs(this));break}}if(e.history==this.history){var n=[e.id];un(e,function(i){return n.push(i.id)},!0),e.history=new vi(null),e.history.done=Xn(this.history.done,n),e.history.undone=Xn(this.history.undone,n)}},iterLinkedDocs:function(e){un(this,e)},getMode:function(){return this.mode},getEditor:function(){return this.cm},splitLines:function(e){return this.lineSep?e.split(this.lineSep):mt(e)},lineSeparator:function(){return this.lineSep||`
`},setDirection:Ue(function(e){e!="rtl"&&(e="ltr"),e!=this.direction&&(this.direction=e,this.iter(function(t){return t.order=null}),this.cm&&cd(this.cm))})}),tt.prototype.eachLine=tt.prototype.iter;var ys=0;function Cd(e){var t=this;if(xs(t),!(Ae(t,e)||Qt(t.display,e))){Ke(e),w&&(ys=+new Date);var r=Sn(t,e,!0),n=e.dataTransfer.files;if(!(!r||t.isReadOnly()))if(n&&n.length&&window.FileReader&&window.File)for(var i=n.length,a=Array(i),o=0,s=function(){++o==i&&Re(t,function(){r=$(t.doc,r);var k={from:r,to:r,text:t.doc.splitLines(a.filter(function(L){return L!=null}).join(t.doc.lineSeparator())),origin:"paste"};$n(t.doc,k),rs(t.doc,dn($(t.doc,r),$(t.doc,cn(k))))})()},l=function(k,L){if(t.options.allowDropFileTypes&&re(t.options.allowDropFileTypes,k.type)==-1){s();return}var D=new FileReader;D.onerror=function(){return s()},D.onload=function(){var O=D.result;if(/[\x00-\x08\x0e-\x1f]{2}/.test(O)){s();return}a[L]=O,s()},D.readAsText(k)},d=0;d<n.length;d++)l(n[d],d);else{if(t.state.draggingText&&t.doc.sel.contains(r)>-1){t.state.draggingText(e),setTimeout(function(){return t.display.input.focus()},20);return}try{var g=e.dataTransfer.getData("Text");if(g){var v;if(t.state.draggingText&&!t.state.draggingText.copy&&(v=t.listSelections()),bi(t.doc,dn(r,r)),v)for(var A=0;A<v.length;++A)er(t.doc,"",v[A].anchor,v[A].head,"drag");t.replaceSelection(g,"around","paste"),t.display.input.focus()}}catch{}}}}function Ad(e,t){if(w&&(!e.state.draggingText||+new Date-ys<100)){tn(t);return}if(!(Ae(e,t)||Qt(e.display,t))&&(t.dataTransfer.setData("Text",e.getSelection()),t.dataTransfer.effectAllowed="copyMove",t.dataTransfer.setDragImage&&!X)){var r=x("img",null,null,"position: fixed; left: 0; top: 0;");r.src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==",G&&(r.width=r.height=1,e.display.wrapper.appendChild(r),r._top=r.offsetTop),t.dataTransfer.setDragImage(r,0,0),G&&r.parentNode.removeChild(r)}}function Sd(e,t){var r=Sn(e,t);if(r){var n=document.createDocumentFragment();ia(e,r,n),e.display.dragCursor||(e.display.dragCursor=x("div",null,"CodeMirror-cursors CodeMirror-dragcursors"),e.display.lineSpace.insertBefore(e.display.dragCursor,e.display.cursorDiv)),B(e.display.dragCursor,n)}}function xs(e){e.display.dragCursor&&(e.display.lineSpace.removeChild(e.display.dragCursor),e.display.dragCursor=null)}function bs(e){if(document.getElementsByClassName){for(var t=document.getElementsByClassName("CodeMirror"),r=[],n=0;n<t.length;n++){var i=t[n].CodeMirror;i&&r.push(i)}r.length&&r[0].operation(function(){for(var a=0;a<r.length;a++)e(r[a])})}}var ws=!1;function Md(){ws||(Td(),ws=!0)}function Td(){var e;J(window,"resize",function(){e==null&&(e=setTimeout(function(){e=null,bs(Ed)},100))}),J(window,"blur",function(){return bs(_n)})}function Ed(e){var t=e.display;t.cachedCharWidth=t.cachedTextHeight=t.cachedPaddingH=null,t.scrollbarsClipped=!1,e.setSize()}for(var pn={3:"Pause",8:"Backspace",9:"Tab",13:"Enter",16:"Shift",17:"Ctrl",18:"Alt",19:"Pause",20:"CapsLock",27:"Esc",32:"Space",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"Left",38:"Up",39:"Right",40:"Down",44:"PrintScrn",45:"Insert",46:"Delete",59:";",61:"=",91:"Mod",92:"Mod",93:"Mod",106:"*",107:"=",109:"-",110:".",111:"/",145:"ScrollLock",173:"-",186:";",187:"=",188:",",189:"-",190:".",191:"/",192:"`",219:"[",220:"\\",221:"]",222:"'",224:"Mod",63232:"Up",63233:"Down",63234:"Left",63235:"Right",63272:"Delete",63273:"Home",63275:"End",63276:"PageUp",63277:"PageDown",63302:"Insert"},Ur=0;Ur<10;Ur++)pn[Ur+48]=pn[Ur+96]=String(Ur);for(var Ci=65;Ci<=90;Ci++)pn[Ci]=String.fromCharCode(Ci);for(var Br=1;Br<=12;Br++)pn[Br+111]=pn[Br+63235]="F"+Br;var _t={};_t.basic={Left:"goCharLeft",Right:"goCharRight",Up:"goLineUp",Down:"goLineDown",End:"goLineEnd",Home:"goLineStartSmart",PageUp:"goPageUp",PageDown:"goPageDown",Delete:"delCharAfter",Backspace:"delCharBefore","Shift-Backspace":"delCharBefore",Tab:"defaultTab","Shift-Tab":"indentAuto",Enter:"newlineAndIndent",Insert:"toggleOverwrite",Esc:"singleSelection"},_t.pcDefault={"Ctrl-A":"selectAll","Ctrl-D":"deleteLine","Ctrl-Z":"undo","Shift-Ctrl-Z":"redo","Ctrl-Y":"redo","Ctrl-Home":"goDocStart","Ctrl-End":"goDocEnd","Ctrl-Up":"goLineUp","Ctrl-Down":"goLineDown","Ctrl-Left":"goGroupLeft","Ctrl-Right":"goGroupRight","Alt-Left":"goLineStart","Alt-Right":"goLineEnd","Ctrl-Backspace":"delGroupBefore","Ctrl-Delete":"delGroupAfter","Ctrl-S":"save","Ctrl-F":"find","Ctrl-G":"findNext","Shift-Ctrl-G":"findPrev","Shift-Ctrl-F":"replace","Shift-Ctrl-R":"replaceAll","Ctrl-[":"indentLess","Ctrl-]":"indentMore","Ctrl-U":"undoSelection","Shift-Ctrl-U":"redoSelection","Alt-U":"redoSelection",fallthrough:"basic"},_t.emacsy={"Ctrl-F":"goCharRight","Ctrl-B":"goCharLeft","Ctrl-P":"goLineUp","Ctrl-N":"goLineDown","Ctrl-A":"goLineStart","Ctrl-E":"goLineEnd","Ctrl-V":"goPageDown","Shift-Ctrl-V":"goPageUp","Ctrl-D":"delCharAfter","Ctrl-H":"delCharBefore","Alt-Backspace":"delWordBefore","Ctrl-K":"killLine","Ctrl-T":"transposeChars","Ctrl-O":"openLine"},_t.macDefault={"Cmd-A":"selectAll","Cmd-D":"deleteLine","Cmd-Z":"undo","Shift-Cmd-Z":"redo","Cmd-Y":"redo","Cmd-Home":"goDocStart","Cmd-Up":"goDocStart","Cmd-End":"goDocEnd","Cmd-Down":"goDocEnd","Alt-Left":"goGroupLeft","Alt-Right":"goGroupRight","Cmd-Left":"goLineLeft","Cmd-Right":"goLineRight","Alt-Backspace":"delGroupBefore","Ctrl-Alt-Backspace":"delGroupAfter","Alt-Delete":"delGroupAfter","Cmd-S":"save","Cmd-F":"find","Cmd-G":"findNext","Shift-Cmd-G":"findPrev","Cmd-Alt-F":"replace","Shift-Cmd-Alt-F":"replaceAll","Cmd-[":"indentLess","Cmd-]":"indentMore","Cmd-Backspace":"delWrappedLineLeft","Cmd-Delete":"delWrappedLineRight","Cmd-U":"undoSelection","Shift-Cmd-U":"redoSelection","Ctrl-Up":"goDocStart","Ctrl-Down":"goDocEnd",fallthrough:["basic","emacsy"]},_t.default=Te?_t.macDefault:_t.pcDefault;function Ld(e){var t=e.split(/-(?!$)/);e=t[t.length-1];for(var r,n,i,a,o=0;o<t.length-1;o++){var s=t[o];if(/^(cmd|meta|m)$/i.test(s))a=!0;else if(/^a(lt)?$/i.test(s))r=!0;else if(/^(c|ctrl|control)$/i.test(s))n=!0;else if(/^s(hift)?$/i.test(s))i=!0;else throw new Error("Unrecognized modifier name: "+s)}return r&&(e="Alt-"+e),n&&(e="Ctrl-"+e),a&&(e="Cmd-"+e),i&&(e="Shift-"+e),e}function Id(e){var t={};for(var r in e)if(e.hasOwnProperty(r)){var n=e[r];if(/^(name|fallthrough|(de|at)tach)$/.test(r))continue;if(n=="..."){delete e[r];continue}for(var i=bn(r.split(" "),Ld),a=0;a<i.length;a++){var o=void 0,s=void 0;a==i.length-1?(s=i.join(" "),o=n):(s=i.slice(0,a+1).join(" "),o="...");var l=t[s];if(!l)t[s]=o;else if(l!=o)throw new Error("Inconsistent bindings for "+s)}delete e[r]}for(var d in t)e[d]=t[d];return e}function nr(e,t,r,n){t=Ai(t);var i=t.call?t.call(e,n):t[e];if(i===!1)return"nothing";if(i==="...")return"multi";if(i!=null&&r(i))return"handled";if(t.fallthrough){if(Object.prototype.toString.call(t.fallthrough)!="[object Array]")return nr(e,t.fallthrough,r,n);for(var a=0;a<t.fallthrough.length;a++){var o=nr(e,t.fallthrough[a],r,n);if(o)return o}}}function ks(e){var t=typeof e=="string"?e:pn[e.keyCode];return t=="Ctrl"||t=="Alt"||t=="Shift"||t=="Mod"}function Cs(e,t,r){var n=e;return t.altKey&&n!="Alt"&&(e="Alt-"+e),(be?t.metaKey:t.ctrlKey)&&n!="Ctrl"&&(e="Ctrl-"+e),(be?t.ctrlKey:t.metaKey)&&n!="Mod"&&(e="Cmd-"+e),!r&&t.shiftKey&&n!="Shift"&&(e="Shift-"+e),e}function As(e,t){if(G&&e.keyCode==34&&e.char)return!1;var r=pn[e.keyCode];return r==null||e.altGraphKey?!1:(e.keyCode==3&&e.code&&(r=e.code),Cs(r,e,t))}function Ai(e){return typeof e=="string"?_t[e]:e}function rr(e,t){for(var r=e.doc.sel.ranges,n=[],i=0;i<r.length;i++){for(var a=t(r[i]);n.length&&U(a.from,ce(n).to)<=0;){var o=n.pop();if(U(o.from,a.from)<0){a.from=o.from;break}}n.push(a)}st(e,function(){for(var s=n.length-1;s>=0;s--)er(e.doc,"",n[s].from,n[s].to,"+delete");Jn(e)})}function wa(e,t,r){var n=qt(e.text,t+r,r);return n<0||n>e.text.length?null:n}function ka(e,t,r){var n=wa(e,t.ch,r);return n==null?null:new E(t.line,n,r<0?"after":"before")}function Ca(e,t,r,n,i){if(e){t.doc.direction=="rtl"&&(i=-i);var a=se(r,t.doc.direction);if(a){var o=i<0?ce(a):a[0],s=i<0==(o.level==1),l=s?"after":"before",d;if(o.level>0||t.doc.direction=="rtl"){var g=Kn(t,r);d=i<0?r.text.length-1:0;var v=Nt(t,g,d).top;d=zt(function(A){return Nt(t,g,A).top==v},i<0==(o.level==1)?o.from:o.to-1,d),l=="before"&&(d=wa(r,d,1))}else d=i<0?o.to:o.from;return new E(n,d,l)}}return new E(n,i<0?r.text.length:0,i<0?"before":"after")}function zd(e,t,r,n){var i=se(t,e.doc.direction);if(!i)return ka(t,r,n);r.ch>=t.text.length?(r.ch=t.text.length,r.sticky="before"):r.ch<=0&&(r.ch=0,r.sticky="after");var a=en(i,r.ch,r.sticky),o=i[a];if(e.doc.direction=="ltr"&&o.level%2==0&&(n>0?o.to>r.ch:o.from<r.ch))return ka(t,r,n);var s=function(H,W){return wa(t,H instanceof E?H.ch:H,W)},l,d=function(H){return e.options.lineWrapping?(l=l||Kn(e,t),Lo(e,t,l,H)):{begin:0,end:t.text.length}},g=d(r.sticky=="before"?s(r,-1):r.ch);if(e.doc.direction=="rtl"||o.level==1){var v=o.level==1==n<0,A=s(r,v?1:-1);if(A!=null&&(v?A<=o.to&&A<=g.end:A>=o.from&&A>=g.begin)){var k=v?"before":"after";return new E(r.line,A,k)}}var L=function(H,W,R){for(var F=function(ye,Be){return Be?new E(r.line,s(ye,1),"before"):new E(r.line,ye,"after")};H>=0&&H<i.length;H+=W){var Z=i[H],Y=W>0==(Z.level!=1),ie=Y?R.begin:s(R.end,-1);if(Z.from<=ie&&ie<Z.to||(ie=Y?Z.from:s(Z.to,-1),R.begin<=ie&&ie<R.end))return F(ie,Y)}},D=L(a+n,n,g);if(D)return D;var O=n>0?g.end:s(g.begin,-1);return O!=null&&!(n>0&&O==t.text.length)&&(D=L(n>0?0:i.length-1,n,d(O)),D)?D:null}var Wr={selectAll:ls,singleSelection:function(e){return e.setSelection(e.getCursor("anchor"),e.getCursor("head"),ct)},killLine:function(e){return rr(e,function(t){if(t.empty()){var r=Q(e.doc,t.head.line).text.length;return t.head.ch==r&&t.head.line<e.lastLine()?{from:t.head,to:E(t.head.line+1,0)}:{from:t.head,to:E(t.head.line,r)}}else return{from:t.from(),to:t.to()}})},deleteLine:function(e){return rr(e,function(t){return{from:E(t.from().line,0),to:$(e.doc,E(t.to().line+1,0))}})},delLineLeft:function(e){return rr(e,function(t){return{from:E(t.from().line,0),to:t.from()}})},delWrappedLineLeft:function(e){return rr(e,function(t){var r=e.charCoords(t.head,"div").top+5,n=e.coordsChar({left:0,top:r},"div");return{from:n,to:t.from()}})},delWrappedLineRight:function(e){return rr(e,function(t){var r=e.charCoords(t.head,"div").top+5,n=e.coordsChar({left:e.display.lineDiv.offsetWidth+100,top:r},"div");return{from:t.from(),to:n}})},undo:function(e){return e.undo()},redo:function(e){return e.redo()},undoSelection:function(e){return e.undoSelection()},redoSelection:function(e){return e.redoSelection()},goDocStart:function(e){return e.extendSelection(E(e.firstLine(),0))},goDocEnd:function(e){return e.extendSelection(E(e.lastLine()))},goLineStart:function(e){return e.extendSelectionsBy(function(t){return Ss(e,t.head.line)},{origin:"+move",bias:1})},goLineStartSmart:function(e){return e.extendSelectionsBy(function(t){return Ms(e,t.head)},{origin:"+move",bias:1})},goLineEnd:function(e){return e.extendSelectionsBy(function(t){return Dd(e,t.head.line)},{origin:"+move",bias:-1})},goLineRight:function(e){return e.extendSelectionsBy(function(t){var r=e.cursorCoords(t.head,"div").top+5;return e.coordsChar({left:e.display.lineDiv.offsetWidth+100,top:r},"div")},ut)},goLineLeft:function(e){return e.extendSelectionsBy(function(t){var r=e.cursorCoords(t.head,"div").top+5;return e.coordsChar({left:0,top:r},"div")},ut)},goLineLeftSmart:function(e){return e.extendSelectionsBy(function(t){var r=e.cursorCoords(t.head,"div").top+5,n=e.coordsChar({left:0,top:r},"div");return n.ch<e.getLine(n.line).search(/\S/)?Ms(e,t.head):n},ut)},goLineUp:function(e){return e.moveV(-1,"line")},goLineDown:function(e){return e.moveV(1,"line")},goPageUp:function(e){return e.moveV(-1,"page")},goPageDown:function(e){return e.moveV(1,"page")},goCharLeft:function(e){return e.moveH(-1,"char")},goCharRight:function(e){return e.moveH(1,"char")},goColumnLeft:function(e){return e.moveH(-1,"column")},goColumnRight:function(e){return e.moveH(1,"column")},goWordLeft:function(e){return e.moveH(-1,"word")},goGroupRight:function(e){return e.moveH(1,"group")},goGroupLeft:function(e){return e.moveH(-1,"group")},goWordRight:function(e){return e.moveH(1,"word")},delCharBefore:function(e){return e.deleteH(-1,"codepoint")},delCharAfter:function(e){return e.deleteH(1,"char")},delWordBefore:function(e){return e.deleteH(-1,"word")},delWordAfter:function(e){return e.deleteH(1,"word")},delGroupBefore:function(e){return e.deleteH(-1,"group")},delGroupAfter:function(e){return e.deleteH(1,"group")},indentAuto:function(e){return e.indentSelection("smart")},indentMore:function(e){return e.indentSelection("add")},indentLess:function(e){return e.indentSelection("subtract")},insertTab:function(e){return e.replaceSelection("	")},insertSoftTab:function(e){for(var t=[],r=e.listSelections(),n=e.options.tabSize,i=0;i<r.length;i++){var a=r[i].from(),o=he(e.getLine(a.line),a.ch,n);t.push(pr(n-o%n))}e.replaceSelections(t)},defaultTab:function(e){e.somethingSelected()?e.indentSelection("add"):e.execCommand("insertTab")},transposeChars:function(e){return st(e,function(){for(var t=e.listSelections(),r=[],n=0;n<t.length;n++)if(t[n].empty()){var i=t[n].head,a=Q(e.doc,i.line).text;if(a){if(i.ch==a.length&&(i=new E(i.line,i.ch-1)),i.ch>0)i=new E(i.line,i.ch+1),e.replaceRange(a.charAt(i.ch-1)+a.charAt(i.ch-2),E(i.line,i.ch-2),i,"+transpose");else if(i.line>e.doc.first){var o=Q(e.doc,i.line-1).text;o&&(i=new E(i.line,1),e.replaceRange(a.charAt(0)+e.doc.lineSeparator()+o.charAt(o.length-1),E(i.line-1,o.length-1),i,"+transpose"))}}r.push(new pe(i,i))}e.setSelections(r)})},newlineAndIndent:function(e){return st(e,function(){for(var t=e.listSelections(),r=t.length-1;r>=0;r--)e.replaceRange(e.doc.lineSeparator(),t[r].anchor,t[r].head,"+input");t=e.listSelections();for(var n=0;n<t.length;n++)e.indentLine(t[n].from().line,null,!0);Jn(e)})},openLine:function(e){return e.replaceSelection(`
`,"start")},toggleOverwrite:function(e){return e.toggleOverwrite()}};function Ss(e,t){var r=Q(e.doc,t),n=Ct(r);return n!=r&&(t=c(n)),Ca(!0,e,n,t,1)}function Dd(e,t){var r=Q(e.doc,t),n=gl(r);return n!=r&&(t=c(n)),Ca(!0,e,r,t,-1)}function Ms(e,t){var r=Ss(e,t.line),n=Q(e.doc,r.line),i=se(n,e.doc.direction);if(!i||i[0].level==0){var a=Math.max(r.ch,n.text.search(/\S/)),o=t.line==r.line&&t.ch<=a&&t.ch;return E(r.line,o?0:a,r.sticky)}return r}function Si(e,t,r){if(typeof t=="string"&&(t=Wr[t],!t))return!1;e.display.input.ensurePolled();var n=e.display.shift,i=!1;try{e.isReadOnly()&&(e.state.suppressEdits=!0),r&&(e.display.shift=!1),i=t(e)!=Xt}finally{e.display.shift=n,e.state.suppressEdits=!1}return i}function jd(e,t,r){for(var n=0;n<e.state.keyMaps.length;n++){var i=nr(t,e.state.keyMaps[n],r,e);if(i)return i}return e.options.extraKeys&&nr(t,e.options.extraKeys,r,e)||nr(t,e.options.keyMap,r,e)}var Pd=new Et;function Fr(e,t,r,n){var i=e.state.keySeq;if(i){if(ks(t))return"handled";if(/\'$/.test(t)?e.state.keySeq=null:Pd.set(50,function(){e.state.keySeq==i&&(e.state.keySeq=null,e.display.input.reset())}),Ts(e,i+" "+t,r,n))return!0}return Ts(e,t,r,n)}function Ts(e,t,r,n){var i=jd(e,t,n);return i=="multi"&&(e.state.keySeq=t),i=="handled"&&He(e,"keyHandled",e,t,r),(i=="handled"||i=="multi")&&(Ke(r),aa(e)),!!i}function Es(e,t){var r=As(t,!0);return r?t.shiftKey&&!e.state.keySeq?Fr(e,"Shift-"+r,t,function(n){return Si(e,n,!0)})||Fr(e,r,t,function(n){if(typeof n=="string"?/^go[A-Z]/.test(n):n.motion)return Si(e,n)}):Fr(e,r,t,function(n){return Si(e,n)}):!1}function Nd(e,t,r){return Fr(e,"'"+r+"'",t,function(n){return Si(e,n,!0)})}var Aa=null;function Ls(e){var t=this;if(!(e.target&&e.target!=t.display.input.getField())&&(t.curOp.focus=me(vt(t)),!Ae(t,e))){w&&I<11&&e.keyCode==27&&(e.returnValue=!1);var r=e.keyCode;t.display.shift=r==16||e.shiftKey;var n=Es(t,e);G&&(Aa=n?r:null,!n&&r==88&&!$r&&(Te?e.metaKey:e.ctrlKey)&&t.replaceSelection("",null,"cut")),p&&!Te&&!n&&r==46&&e.shiftKey&&!e.ctrlKey&&document.execCommand&&document.execCommand("cut"),r==18&&!/\bCodeMirror-crosshair\b/.test(t.display.lineDiv.className)&&Od(t)}}function Od(e){var t=e.display.lineDiv;Ie(t,"CodeMirror-crosshair");function r(n){(n.keyCode==18||!n.altKey)&&(V(t,"CodeMirror-crosshair"),Ve(document,"keyup",r),Ve(document,"mouseover",r))}J(document,"keyup",r),J(document,"mouseover",r)}function Is(e){e.keyCode==16&&(this.doc.sel.shift=!1),Ae(this,e)}function zs(e){var t=this;if(!(e.target&&e.target!=t.display.input.getField())&&!(Qt(t.display,e)||Ae(t,e)||e.ctrlKey&&!e.altKey||Te&&e.metaKey)){var r=e.keyCode,n=e.charCode;if(G&&r==Aa){Aa=null,Ke(e);return}if(!(G&&(!e.which||e.which<10)&&Es(t,e))){var i=String.fromCharCode(n??r);i!="\b"&&(Nd(t,e,i)||t.display.input.onKeyPress(e))}}}var Hd=400,Sa=function(e,t,r){this.time=e,this.pos=t,this.button=r};Sa.prototype.compare=function(e,t,r){return this.time+Hd>e&&U(t,this.pos)==0&&r==this.button};var Gr,Vr;function Rd(e,t){var r=+new Date;return Vr&&Vr.compare(r,e,t)?(Gr=Vr=null,"triple"):Gr&&Gr.compare(r,e,t)?(Vr=new Sa(r,e,t),Gr=null,"double"):(Gr=new Sa(r,e,t),Vr=null,"single")}function Ds(e){var t=this,r=t.display;if(!(Ae(t,e)||r.activeTouch&&r.input.supportsTouch())){if(r.input.ensurePolled(),r.shift=e.shiftKey,Qt(r,e)){T||(r.scroller.draggable=!1,setTimeout(function(){return r.scroller.draggable=!0},100));return}if(!Ma(t,e)){var n=Sn(t,e),i=xt(e),a=n?Rd(n,i):"single";te(t).focus(),i==1&&t.state.selectingText&&t.state.selectingText(e),!(n&&Ud(t,i,n,a,e))&&(i==1?n?Wd(t,n,a,e):gr(e)==r.scroller&&Ke(e):i==2?(n&&xi(t.doc,n),setTimeout(function(){return r.input.focus()},20)):i==3&&(yn?t.display.input.onContextMenu(e):oa(t)))}}}function Ud(e,t,r,n,i){var a="Click";return n=="double"?a="Double"+a:n=="triple"&&(a="Triple"+a),a=(t==1?"Left":t==2?"Middle":"Right")+a,Fr(e,Cs(a,i),i,function(o){if(typeof o=="string"&&(o=Wr[o]),!o)return!1;var s=!1;try{e.isReadOnly()&&(e.state.suppressEdits=!0),s=o(e,r)!=Xt}finally{e.state.suppressEdits=!1}return s})}function Bd(e,t,r){var n=e.getOption("configureMouse"),i=n?n(e,t,r):{};if(i.unit==null){var a=ht?r.shiftKey&&r.metaKey:r.altKey;i.unit=a?"rectangle":t=="single"?"char":t=="double"?"word":"line"}return(i.extend==null||e.doc.extend)&&(i.extend=e.doc.extend||r.shiftKey),i.addNew==null&&(i.addNew=Te?r.metaKey:r.ctrlKey),i.moveOnDrag==null&&(i.moveOnDrag=!(Te?r.altKey:r.ctrlKey)),i}function Wd(e,t,r,n){w?setTimeout(q(jo,e),0):e.curOp.focus=me(vt(e));var i=Bd(e,r,n),a=e.doc.sel,o;e.options.dragDrop&&Ri&&!e.isReadOnly()&&r=="single"&&(o=a.contains(t))>-1&&(U((o=a.ranges[o]).from(),t)<0||t.xRel>0)&&(U(o.to(),t)>0||t.xRel<0)?Fd(e,n,t,i):Gd(e,n,t,i)}function Fd(e,t,r,n){var i=e.display,a=!1,o=Re(e,function(d){T&&(i.scroller.draggable=!1),e.state.draggingText=!1,e.state.delayingBlurEvent&&(e.hasFocus()?e.state.delayingBlurEvent=!1:oa(e)),Ve(i.wrapper.ownerDocument,"mouseup",o),Ve(i.wrapper.ownerDocument,"mousemove",s),Ve(i.scroller,"dragstart",l),Ve(i.scroller,"drop",o),a||(Ke(d),n.addNew||xi(e.doc,r,null,null,n.extend),T&&!X||w&&I==9?setTimeout(function(){i.wrapper.ownerDocument.body.focus({preventScroll:!0}),i.input.focus()},20):i.input.focus())}),s=function(d){a=a||Math.abs(t.clientX-d.clientX)+Math.abs(t.clientY-d.clientY)>=10},l=function(){return a=!0};T&&(i.scroller.draggable=!0),e.state.draggingText=o,o.copy=!n.moveOnDrag,J(i.wrapper.ownerDocument,"mouseup",o),J(i.wrapper.ownerDocument,"mousemove",s),J(i.scroller,"dragstart",l),J(i.scroller,"drop",o),e.state.delayingBlurEvent=!0,setTimeout(function(){return i.input.focus()},20),i.scroller.dragDrop&&i.scroller.dragDrop()}function js(e,t,r){if(r=="char")return new pe(t,t);if(r=="word")return e.findWordAt(t);if(r=="line")return new pe(E(t.line,0),$(e.doc,E(t.line+1,0)));var n=r(e,t);return new pe(n.from,n.to)}function Gd(e,t,r,n){w&&oa(e);var i=e.display,a=e.doc;Ke(t);var o,s,l=a.sel,d=l.ranges;if(n.addNew&&!n.extend?(s=a.sel.contains(r),s>-1?o=d[s]:o=new pe(r,r)):(o=a.sel.primary(),s=a.sel.primIndex),n.unit=="rectangle")n.addNew||(o=new pe(r,r)),r=Sn(e,t,!0,!0),s=-1;else{var g=js(e,r,n.unit);n.extend?o=xa(o,g.anchor,g.head,n.extend):o=g}n.addNew?s==-1?(s=d.length,Qe(a,St(e,d.concat([o]),s),{scroll:!1,origin:"*mouse"})):d.length>1&&d[s].empty()&&n.unit=="char"&&!n.extend?(Qe(a,St(e,d.slice(0,s).concat(d.slice(s+1)),0),{scroll:!1,origin:"*mouse"}),l=a.sel):ba(a,s,o,Lt):(s=0,Qe(a,new pt([o],0),Lt),l=a.sel);var v=r;function A(R){if(U(v,R)!=0)if(v=R,n.unit=="rectangle"){for(var F=[],Z=e.options.tabSize,Y=he(Q(a,r.line).text,r.ch,Z),ie=he(Q(a,R.line).text,R.ch,Z),ye=Math.min(Y,ie),Be=Math.max(Y,ie),we=Math.min(r.line,R.line),lt=Math.min(e.lastLine(),Math.max(r.line,R.line));we<=lt;we++){var nt=Q(a,we).text,De=It(nt,ye,Z);ye==Be?F.push(new pe(E(we,De),E(we,De))):nt.length>De&&F.push(new pe(E(we,De),E(we,It(nt,Be,Z))))}F.length||F.push(new pe(r,r)),Qe(a,St(e,l.ranges.slice(0,s).concat(F),s),{origin:"*mouse",scroll:!1}),e.scrollIntoView(R)}else{var rt=o,Ge=js(e,R,n.unit),Pe=rt.anchor,je;U(Ge.anchor,Pe)>0?(je=Ge.head,Pe=Fn(rt.from(),Ge.anchor)):(je=Ge.anchor,Pe=$e(rt.to(),Ge.head));var Me=l.ranges.slice(0);Me[s]=Vd(e,new pe($(a,Pe),je)),Qe(a,St(e,Me,s),Lt)}}var k=i.wrapper.getBoundingClientRect(),L=0;function D(R){var F=++L,Z=Sn(e,R,!0,n.unit=="rectangle");if(Z)if(U(Z,v)!=0){e.curOp.focus=me(vt(e)),A(Z);var Y=pi(i,a);(Z.line>=Y.to||Z.line<Y.from)&&setTimeout(Re(e,function(){L==F&&D(R)}),150)}else{var ie=R.clientY<k.top?-20:R.clientY>k.bottom?20:0;ie&&setTimeout(Re(e,function(){L==F&&(i.scroller.scrollTop+=ie,D(R))}),50)}}function O(R){e.state.selectingText=!1,L=1/0,R&&(Ke(R),i.input.focus()),Ve(i.wrapper.ownerDocument,"mousemove",H),Ve(i.wrapper.ownerDocument,"mouseup",W),a.history.lastSelOrigin=null}var H=Re(e,function(R){R.buttons===0||!xt(R)?O(R):D(R)}),W=Re(e,O);e.state.selectingText=W,J(i.wrapper.ownerDocument,"mousemove",H),J(i.wrapper.ownerDocument,"mouseup",W)}function Vd(e,t){var r=t.anchor,n=t.head,i=Q(e.doc,r.line);if(U(r,n)==0&&r.sticky==n.sticky)return t;var a=se(i);if(!a)return t;var o=en(a,r.ch,r.sticky),s=a[o];if(s.from!=r.ch&&s.to!=r.ch)return t;var l=o+(s.from==r.ch==(s.level!=1)?0:1);if(l==0||l==a.length)return t;var d;if(n.line!=r.line)d=(n.line-r.line)*(e.doc.direction=="ltr"?1:-1)>0;else{var g=en(a,n.ch,n.sticky),v=g-o||(n.ch-r.ch)*(s.level==1?-1:1);g==l-1||g==l?d=v<0:d=v>0}var A=a[l+(d?-1:0)],k=d==(A.level==1),L=k?A.from:A.to,D=k?"after":"before";return r.ch==L&&r.sticky==D?t:new pe(new E(r.line,L,D),n)}function Ps(e,t,r,n){var i,a;if(t.touches)i=t.touches[0].clientX,a=t.touches[0].clientY;else try{i=t.clientX,a=t.clientY}catch{return!1}if(i>=Math.floor(e.display.gutters.getBoundingClientRect().right))return!1;n&&Ke(t);var o=e.display,s=o.lineDiv.getBoundingClientRect();if(a>s.bottom||!ot(e,r))return qe(t);a-=s.top-o.viewOffset;for(var l=0;l<e.display.gutterSpecs.length;++l){var d=o.gutters.childNodes[l];if(d&&d.getBoundingClientRect().right>=i){var g=m(e.doc,a),v=e.display.gutterSpecs[l];return Ce(e,r,e,g,v.className,t),qe(t)}}}function Ma(e,t){return Ps(e,t,"gutterClick",!0)}function Ns(e,t){Qt(e.display,t)||Kd(e,t)||Ae(e,t,"contextmenu")||yn||e.display.input.onContextMenu(t)}function Kd(e,t){return ot(e,"gutterContextMenu")?Ps(e,t,"gutterContextMenu",!1):!1}function Os(e){e.display.wrapper.className=e.display.wrapper.className.replace(/\s*cm-s-\S+/g,"")+e.options.theme.replace(/(^|\s)\s*/g," cm-s-"),Ar(e)}var ir={toString:function(){return"CodeMirror.Init"}},Hs={},Mi={};function Qd(e){var t=e.optionHandlers;function r(n,i,a,o){e.defaults[n]=i,a&&(t[n]=o?function(s,l,d){d!=ir&&a(s,l,d)}:a)}e.defineOption=r,e.Init=ir,r("value","",function(n,i){return n.setValue(i)},!0),r("mode",null,function(n,i){n.doc.modeOption=i,ma(n)},!0),r("indentUnit",2,ma,!0),r("indentWithTabs",!1),r("smartIndent",!0),r("tabSize",4,function(n){Dr(n),Ar(n),et(n)},!0),r("lineSeparator",null,function(n,i){if(n.doc.lineSep=i,!!i){var a=[],o=n.doc.first;n.doc.iter(function(l){for(var d=0;;){var g=l.text.indexOf(i,d);if(g==-1)break;d=g+i.length,a.push(E(o,g))}o++});for(var s=a.length-1;s>=0;s--)er(n.doc,i,a[s],E(a[s].line,a[s].ch+i.length))}}),r("specialChars",/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]/g,function(n,i,a){n.state.specialChars=new RegExp(i.source+(i.test("	")?"":"|	"),"g"),a!=ir&&n.refresh()}),r("specialCharPlaceholder",wl,function(n){return n.refresh()},!0),r("electricChars",!0),r("inputStyle",ee?"contenteditable":"textarea",function(){throw new Error("inputStyle can not (yet) be changed in a running editor")},!0),r("spellcheck",!1,function(n,i){return n.getInputField().spellcheck=i},!0),r("autocorrect",!1,function(n,i){return n.getInputField().autocorrect=i},!0),r("autocapitalize",!1,function(n,i){return n.getInputField().autocapitalize=i},!0),r("rtlMoveVisually",!Le),r("wholeLineUpdateBefore",!0),r("theme","default",function(n){Os(n),zr(n)},!0),r("keyMap","default",function(n,i,a){var o=Ai(i),s=a!=ir&&Ai(a);s&&s.detach&&s.detach(n,o),o.attach&&o.attach(n,s||null)}),r("extraKeys",null),r("configureMouse",null),r("lineWrapping",!1,_d,!0),r("gutters",[],function(n,i){n.display.gutterSpecs=ha(i,n.options.lineNumbers),zr(n)},!0),r("fixedGutter",!0,function(n,i){n.display.gutters.style.left=i?na(n.display)+"px":"0",n.refresh()},!0),r("coverGutterNextToScrollbar",!1,function(n){return Zn(n)},!0),r("scrollbarStyle","native",function(n){Uo(n),Zn(n),n.display.scrollbars.setScrollTop(n.doc.scrollTop),n.display.scrollbars.setScrollLeft(n.doc.scrollLeft)},!0),r("lineNumbers",!1,function(n,i){n.display.gutterSpecs=ha(n.options.gutters,i),zr(n)},!0),r("firstLineNumber",1,zr,!0),r("lineNumberFormatter",function(n){return n},zr,!0),r("showCursorWhenSelecting",!1,Sr,!0),r("resetSelectionOnContextMenu",!0),r("lineWiseCopyCut",!0),r("pasteLinesPerSelection",!0),r("selectionsMayTouch",!1),r("readOnly",!1,function(n,i){i=="nocursor"&&(_n(n),n.display.input.blur()),n.display.input.readOnlyChanged(i)}),r("screenReaderLabel",null,function(n,i){i=i===""?null:i,n.display.input.screenReaderLabelChanged(i)}),r("disableInput",!1,function(n,i){i||n.display.input.reset()},!0),r("dragDrop",!0,Yd),r("allowDropFileTypes",null),r("cursorBlinkRate",530),r("cursorScrollMargin",0),r("cursorHeight",1,Sr,!0),r("singleCursorHeightPerLine",!0,Sr,!0),r("workTime",100),r("workDelay",100),r("flattenSpans",!0,Dr,!0),r("addModeClass",!1,Dr,!0),r("pollInterval",100),r("undoDepth",200,function(n,i){return n.doc.history.undoDepth=i}),r("historyEventDelay",1250),r("viewportMargin",10,function(n){return n.refresh()},!0),r("maxHighlightLength",1e4,Dr,!0),r("moveInputWithCursor",!0,function(n,i){i||n.display.input.resetPosition()}),r("tabindex",null,function(n,i){return n.display.input.getField().tabIndex=i||""}),r("autofocus",null),r("direction","ltr",function(n,i){return n.doc.setDirection(i)},!0),r("phrases",null)}function Yd(e,t,r){var n=r&&r!=ir;if(!t!=!n){var i=e.display.dragFunctions,a=t?J:Ve;a(e.display.scroller,"dragstart",i.start),a(e.display.scroller,"dragenter",i.enter),a(e.display.scroller,"dragover",i.over),a(e.display.scroller,"dragleave",i.leave),a(e.display.scroller,"drop",i.drop)}}function _d(e){e.options.lineWrapping?(Ie(e.display.wrapper,"CodeMirror-wrap"),e.display.sizer.style.minWidth="",e.display.sizerWidth=null):(V(e.display.wrapper,"CodeMirror-wrap"),Qi(e)),ra(e),et(e),Ar(e),setTimeout(function(){return Zn(e)},100)}function xe(e,t){var r=this;if(!(this instanceof xe))return new xe(e,t);this.options=t=t?ae(t):{},ae(Hs,t,!1);var n=t.value;typeof n=="string"?n=new tt(n,t.mode,null,t.lineSeparator,t.direction):t.mode&&(n.modeOption=t.mode),this.doc=n;var i=new xe.inputStyles[t.inputStyle](this),a=this.display=new sd(e,n,i,t);a.wrapper.CodeMirror=this,Os(this),t.lineWrapping&&(this.display.wrapper.className+=" CodeMirror-wrap"),Uo(this),this.state={keyMaps:[],overlays:[],modeGen:0,overwrite:!1,delayingBlurEvent:!1,focused:!1,suppressEdits:!1,pasteIncoming:-1,cutIncoming:-1,selectingText:!1,draggingText:!1,highlight:new Et,keySeq:null,specialChars:null},t.autofocus&&!ee&&a.input.focus(),w&&I<11&&setTimeout(function(){return r.display.input.reset(!0)},20),Jd(this),Md(),Ln(this),this.curOp.forceUpdate=!0,Jo(this,n),t.autofocus&&!ee||this.hasFocus()?setTimeout(function(){r.hasFocus()&&!r.state.focused&&sa(r)},20):_n(this);for(var o in Mi)Mi.hasOwnProperty(o)&&Mi[o](this,t[o],ir);Fo(this),t.finishInit&&t.finishInit(this);for(var s=0;s<Ta.length;++s)Ta[s](this);In(this),T&&t.lineWrapping&&getComputedStyle(a.lineDiv).textRendering=="optimizelegibility"&&(a.lineDiv.style.textRendering="auto")}xe.defaults=Hs,xe.optionHandlers=Mi;function Jd(e){var t=e.display;J(t.scroller,"mousedown",Re(e,Ds)),w&&I<11?J(t.scroller,"dblclick",Re(e,function(l){if(!Ae(e,l)){var d=Sn(e,l);if(!(!d||Ma(e,l)||Qt(e.display,l))){Ke(l);var g=e.findWordAt(d);xi(e.doc,g.anchor,g.head)}}})):J(t.scroller,"dblclick",function(l){return Ae(e,l)||Ke(l)}),J(t.scroller,"contextmenu",function(l){return Ns(e,l)}),J(t.input.getField(),"contextmenu",function(l){t.scroller.contains(l.target)||Ns(e,l)});var r,n={end:0};function i(){t.activeTouch&&(r=setTimeout(function(){return t.activeTouch=null},1e3),n=t.activeTouch,n.end=+new Date)}function a(l){if(l.touches.length!=1)return!1;var d=l.touches[0];return d.radiusX<=1&&d.radiusY<=1}function o(l,d){if(d.left==null)return!0;var g=d.left-l.left,v=d.top-l.top;return g*g+v*v>400}J(t.scroller,"touchstart",function(l){if(!Ae(e,l)&&!a(l)&&!Ma(e,l)){t.input.ensurePolled(),clearTimeout(r);var d=+new Date;t.activeTouch={start:d,moved:!1,prev:d-n.end<=300?n:null},l.touches.length==1&&(t.activeTouch.left=l.touches[0].pageX,t.activeTouch.top=l.touches[0].pageY)}}),J(t.scroller,"touchmove",function(){t.activeTouch&&(t.activeTouch.moved=!0)}),J(t.scroller,"touchend",function(l){var d=t.activeTouch;if(d&&!Qt(t,l)&&d.left!=null&&!d.moved&&new Date-d.start<300){var g=e.coordsChar(t.activeTouch,"page"),v;!d.prev||o(d,d.prev)?v=new pe(g,g):!d.prev.prev||o(d,d.prev.prev)?v=e.findWordAt(g):v=new pe(E(g.line,0),$(e.doc,E(g.line+1,0))),e.setSelection(v.anchor,v.head),e.focus(),Ke(l)}i()}),J(t.scroller,"touchcancel",i),J(t.scroller,"scroll",function(){t.scroller.clientHeight&&(Tr(e,t.scroller.scrollTop),Tn(e,t.scroller.scrollLeft,!0),Ce(e,"scroll",e))}),J(t.scroller,"mousewheel",function(l){return Ko(e,l)}),J(t.scroller,"DOMMouseScroll",function(l){return Ko(e,l)}),J(t.wrapper,"scroll",function(){return t.wrapper.scrollTop=t.wrapper.scrollLeft=0}),t.dragFunctions={enter:function(l){Ae(e,l)||tn(l)},over:function(l){Ae(e,l)||(Sd(e,l),tn(l))},start:function(l){return Ad(e,l)},drop:Re(e,Cd),leave:function(l){Ae(e,l)||xs(e)}};var s=t.input.getField();J(s,"keyup",function(l){return Is.call(e,l)}),J(s,"keydown",Re(e,Ls)),J(s,"keypress",Re(e,zs)),J(s,"focus",function(l){return sa(e,l)}),J(s,"blur",function(l){return _n(e,l)})}var Ta=[];xe.defineInitHook=function(e){return Ta.push(e)};function Kr(e,t,r,n){var i=e.doc,a;r==null&&(r="add"),r=="smart"&&(i.mode.indent?a=xr(e,t).state:r="prev");var o=e.options.tabSize,s=Q(i,t),l=he(s.text,null,o);s.stateAfter&&(s.stateAfter=null);var d=s.text.match(/^\s*/)[0],g;if(!n&&!/\S/.test(s.text))g=0,r="not";else if(r=="smart"&&(g=i.mode.indent(a,s.text.slice(d.length),s.text),g==Xt||g>150)){if(!n)return;r="prev"}r=="prev"?t>i.first?g=he(Q(i,t-1).text,null,o):g=0:r=="add"?g=l+e.options.indentUnit:r=="subtract"?g=l-e.options.indentUnit:typeof r=="number"&&(g=l+r),g=Math.max(0,g);var v="",A=0;if(e.options.indentWithTabs)for(var k=Math.floor(g/o);k;--k)A+=o,v+="	";if(A<g&&(v+=pr(g-A)),v!=d)return er(i,v,E(t,0),E(t,d.length),"+input"),s.stateAfter=null,!0;for(var L=0;L<i.sel.ranges.length;L++){var D=i.sel.ranges[L];if(D.head.line==t&&D.head.ch<d.length){var O=E(t,d.length);ba(i,L,new pe(O,O));break}}}var Mt=null;function Ti(e){Mt=e}function Ea(e,t,r,n,i){var a=e.doc;e.display.shift=!1,n||(n=a.sel);var o=+new Date-200,s=i=="paste"||e.state.pasteIncoming>o,l=mt(t),d=null;if(s&&n.ranges.length>1)if(Mt&&Mt.text.join(`
`)==t){if(n.ranges.length%Mt.text.length==0){d=[];for(var g=0;g<Mt.text.length;g++)d.push(a.splitLines(Mt.text[g]))}}else l.length==n.ranges.length&&e.options.pasteLinesPerSelection&&(d=bn(l,function(H){return[H]}));for(var v=e.curOp.updateInput,A=n.ranges.length-1;A>=0;A--){var k=n.ranges[A],L=k.from(),D=k.to();k.empty()&&(r&&r>0?L=E(L.line,L.ch-r):e.state.overwrite&&!s?D=E(D.line,Math.min(Q(a,D.line).text.length,D.ch+ce(l).length)):s&&Mt&&Mt.lineWise&&Mt.text.join(`
`)==l.join(`
`)&&(L=D=E(L.line,0)));var O={from:L,to:D,text:d?d[A%d.length]:l,origin:i||(s?"paste":e.state.cutIncoming>o?"cut":"+input")};$n(e.doc,O),He(e,"inputRead",e,O)}t&&!s&&Us(e,t),Jn(e),e.curOp.updateInput<2&&(e.curOp.updateInput=v),e.curOp.typing=!0,e.state.pasteIncoming=e.state.cutIncoming=-1}function Rs(e,t){var r=e.clipboardData&&e.clipboardData.getData("Text");if(r)return e.preventDefault(),!t.isReadOnly()&&!t.options.disableInput&&t.hasFocus()&&st(t,function(){return Ea(t,r,0,null,"paste")}),!0}function Us(e,t){if(!(!e.options.electricChars||!e.options.smartIndent))for(var r=e.doc.sel,n=r.ranges.length-1;n>=0;n--){var i=r.ranges[n];if(!(i.head.ch>100||n&&r.ranges[n-1].head.line==i.head.line)){var a=e.getModeAt(i.head),o=!1;if(a.electricChars){for(var s=0;s<a.electricChars.length;s++)if(t.indexOf(a.electricChars.charAt(s))>-1){o=Kr(e,i.head.line,"smart");break}}else a.electricInput&&a.electricInput.test(Q(e.doc,i.head.line).text.slice(0,i.head.ch))&&(o=Kr(e,i.head.line,"smart"));o&&He(e,"electricInput",e,i.head.line)}}}function Bs(e){for(var t=[],r=[],n=0;n<e.doc.sel.ranges.length;n++){var i=e.doc.sel.ranges[n].head.line,a={anchor:E(i,0),head:E(i+1,0)};r.push(a),t.push(e.getRange(a.anchor,a.head))}return{text:t,ranges:r}}function La(e,t,r,n){e.setAttribute("autocorrect",r?"on":"off"),e.setAttribute("autocapitalize",n?"on":"off"),e.setAttribute("spellcheck",!!t)}function Ws(){var e=x("textarea",null,null,"position: absolute; bottom: -1em; padding: 0; width: 1px; height: 1em; min-height: 1em; outline: none"),t=x("div",[e],null,"overflow: hidden; position: relative; width: 3px; height: 0px;");return T?e.style.width="1000px":e.setAttribute("wrap","off"),_&&(e.style.border="1px solid black"),t}function Zd(e){var t=e.optionHandlers,r=e.helpers={};e.prototype={constructor:e,focus:function(){te(this).focus(),this.display.input.focus()},setOption:function(n,i){var a=this.options,o=a[n];a[n]==i&&n!="mode"||(a[n]=i,t.hasOwnProperty(n)&&Re(this,t[n])(this,i,o),Ce(this,"optionChange",this,n))},getOption:function(n){return this.options[n]},getDoc:function(){return this.doc},addKeyMap:function(n,i){this.state.keyMaps[i?"push":"unshift"](Ai(n))},removeKeyMap:function(n){for(var i=this.state.keyMaps,a=0;a<i.length;++a)if(i[a]==n||i[a].name==n)return i.splice(a,1),!0},addOverlay:Je(function(n,i){var a=n.token?n:e.getMode(this.options,n);if(a.startState)throw new Error("Overlays may not be stateful.");Ni(this.state.overlays,{mode:a,modeSpec:n,opaque:i&&i.opaque,priority:i&&i.priority||0},function(o){return o.priority}),this.state.modeGen++,et(this)}),removeOverlay:Je(function(n){for(var i=this.state.overlays,a=0;a<i.length;++a){var o=i[a].modeSpec;if(o==n||typeof n=="string"&&o.name==n){i.splice(a,1),this.state.modeGen++,et(this);return}}}),indentLine:Je(function(n,i,a){typeof i!="string"&&typeof i!="number"&&(i==null?i=this.options.smartIndent?"smart":"prev":i=i?"add":"subtract"),z(this.doc,n)&&Kr(this,n,i,a)}),indentSelection:Je(function(n){for(var i=this.doc.sel.ranges,a=-1,o=0;o<i.length;o++){var s=i[o];if(s.empty())s.head.line>a&&(Kr(this,s.head.line,n,!0),a=s.head.line,o==this.doc.sel.primIndex&&Jn(this));else{var l=s.from(),d=s.to(),g=Math.max(a,l.line);a=Math.min(this.lastLine(),d.line-(d.ch?0:1))+1;for(var v=g;v<a;++v)Kr(this,v,n);var A=this.doc.sel.ranges;l.ch==0&&i.length==A.length&&A[o].from().ch>0&&ba(this.doc,o,new pe(l,A[o].to()),ct)}}}),getTokenAt:function(n,i){return Za(this,n,i)},getLineTokens:function(n,i){return Za(this,E(n),i,!0)},getTokenTypeAt:function(n){n=$(this.doc,n);var i=Ya(this,Q(this.doc,n.line)),a=0,o=(i.length-1)/2,s=n.ch,l;if(s==0)l=i[2];else for(;;){var d=a+o>>1;if((d?i[d*2-1]:0)>=s)o=d;else if(i[d*2+1]<s)a=d+1;else{l=i[d*2+2];break}}var g=l?l.indexOf("overlay "):-1;return g<0?l:g==0?null:l.slice(0,g-1)},getModeAt:function(n){var i=this.doc.mode;return i.innerMode?e.innerMode(i,this.getTokenAt(n).state).mode:i},getHelper:function(n,i){return this.getHelpers(n,i)[0]},getHelpers:function(n,i){var a=[];if(!r.hasOwnProperty(i))return a;var o=r[i],s=this.getModeAt(n);if(typeof s[i]=="string")o[s[i]]&&a.push(o[s[i]]);else if(s[i])for(var l=0;l<s[i].length;l++){var d=o[s[i][l]];d&&a.push(d)}else s.helperType&&o[s.helperType]?a.push(o[s.helperType]):o[s.name]&&a.push(o[s.name]);for(var g=0;g<o._global.length;g++){var v=o._global[g];v.pred(s,this)&&re(a,v.val)==-1&&a.push(v.val)}return a},getStateAfter:function(n,i){var a=this.doc;return n=Va(a,n??a.first+a.size-1),xr(this,n+1,i).state},cursorCoords:function(n,i){var a,o=this.doc.sel.primary();return n==null?a=o.head:typeof n=="object"?a=$(this.doc,n):a=n?o.from():o.to(),At(this,a,i||"page")},charCoords:function(n,i){return di(this,$(this.doc,n),i||"page")},coordsChar:function(n,i){return n=Mo(this,n,i||"page"),$i(this,n.left,n.top)},lineAtHeight:function(n,i){return n=Mo(this,{top:n,left:0},i||"page").top,m(this.doc,n+this.display.viewOffset)},heightAtLine:function(n,i,a){var o=!1,s;if(typeof n=="number"){var l=this.doc.first+this.doc.size-1;n<this.doc.first?n=this.doc.first:n>l&&(n=l,o=!0),s=Q(this.doc,n)}else s=n;return li(this,s,{top:0,left:0},i||"page",a||o).top+(o?this.doc.height-Kt(s):0)},defaultTextHeight:function(){return Qn(this.display)},defaultCharWidth:function(){return Yn(this.display)},getViewport:function(){return{from:this.display.viewFrom,to:this.display.viewTo}},addWidget:function(n,i,a,o,s){var l=this.display;n=At(this,$(this.doc,n));var d=n.bottom,g=n.left;if(i.style.position="absolute",i.setAttribute("cm-ignore-events","true"),this.display.input.setUneditable(i),l.sizer.appendChild(i),o=="over")d=n.top;else if(o=="above"||o=="near"){var v=Math.max(l.wrapper.clientHeight,this.doc.height),A=Math.max(l.sizer.clientWidth,l.lineSpace.clientWidth);(o=="above"||n.bottom+i.offsetHeight>v)&&n.top>i.offsetHeight?d=n.top-i.offsetHeight:n.bottom+i.offsetHeight<=v&&(d=n.bottom),g+i.offsetWidth>A&&(g=A-i.offsetWidth)}i.style.top=d+"px",i.style.left=i.style.right="",s=="right"?(g=l.sizer.clientWidth-i.offsetWidth,i.style.right="0px"):(s=="left"?g=0:s=="middle"&&(g=(l.sizer.clientWidth-i.offsetWidth)/2),i.style.left=g+"px"),a&&Yl(this,{left:g,top:d,right:g+i.offsetWidth,bottom:d+i.offsetHeight})},triggerOnKeyDown:Je(Ls),triggerOnKeyPress:Je(zs),triggerOnKeyUp:Is,triggerOnMouseDown:Je(Ds),execCommand:function(n){if(Wr.hasOwnProperty(n))return Wr[n].call(null,this)},triggerElectric:Je(function(n){Us(this,n)}),findPosH:function(n,i,a,o){var s=1;i<0&&(s=-1,i=-i);for(var l=$(this.doc,n),d=0;d<i&&(l=Ia(this.doc,l,s,a,o),!l.hitSide);++d);return l},moveH:Je(function(n,i){var a=this;this.extendSelectionsBy(function(o){return a.display.shift||a.doc.extend||o.empty()?Ia(a.doc,o.head,n,i,a.options.rtlMoveVisually):n<0?o.from():o.to()},ut)}),deleteH:Je(function(n,i){var a=this.doc.sel,o=this.doc;a.somethingSelected()?o.replaceSelection("",null,"+delete"):rr(this,function(s){var l=Ia(o,s.head,n,i,!1);return n<0?{from:l,to:s.head}:{from:s.head,to:l}})}),findPosV:function(n,i,a,o){var s=1,l=o;i<0&&(s=-1,i=-i);for(var d=$(this.doc,n),g=0;g<i;++g){var v=At(this,d,"div");if(l==null?l=v.left:v.left=l,d=Fs(this,v,s,a),d.hitSide)break}return d},moveV:Je(function(n,i){var a=this,o=this.doc,s=[],l=!this.display.shift&&!o.extend&&o.sel.somethingSelected();if(o.extendSelectionsBy(function(g){if(l)return n<0?g.from():g.to();var v=At(a,g.head,"div");g.goalColumn!=null&&(v.left=g.goalColumn),s.push(v.left);var A=Fs(a,v,n,i);return i=="page"&&g==o.sel.primary()&&da(a,di(a,A,"div").top-v.top),A},ut),s.length)for(var d=0;d<o.sel.ranges.length;d++)o.sel.ranges[d].goalColumn=s[d]}),findWordAt:function(n){var i=this.doc,a=Q(i,n.line).text,o=n.ch,s=n.ch;if(a){var l=this.getHelper(n,"wordChars");(n.sticky=="before"||s==a.length)&&o?--o:++s;for(var d=a.charAt(o),g=Bt(d,l)?function(v){return Bt(v,l)}:/\s/.test(d)?function(v){return/\s/.test(v)}:function(v){return!/\s/.test(v)&&!Bt(v)};o>0&&g(a.charAt(o-1));)--o;for(;s<a.length&&g(a.charAt(s));)++s}return new pe(E(n.line,o),E(n.line,s))},toggleOverwrite:function(n){n!=null&&n==this.state.overwrite||((this.state.overwrite=!this.state.overwrite)?Ie(this.display.cursorDiv,"CodeMirror-overwrite"):V(this.display.cursorDiv,"CodeMirror-overwrite"),Ce(this,"overwriteToggle",this,this.state.overwrite))},hasFocus:function(){return this.display.input.getField()==me(vt(this))},isReadOnly:function(){return!!(this.options.readOnly||this.doc.cantEdit)},scrollTo:Je(function(n,i){Mr(this,n,i)}),getScrollInfo:function(){var n=this.display.scroller;return{left:n.scrollLeft,top:n.scrollTop,height:n.scrollHeight-Pt(this)-this.display.barHeight,width:n.scrollWidth-Pt(this)-this.display.barWidth,clientHeight:Ji(this),clientWidth:Cn(this)}},scrollIntoView:Je(function(n,i){n==null?(n={from:this.doc.sel.primary().head,to:null},i==null&&(i=this.options.cursorScrollMargin)):typeof n=="number"?n={from:E(n,0),to:null}:n.from==null&&(n={from:n,to:null}),n.to||(n.to=n.from),n.margin=i||0,n.from.line!=null?_l(this,n):No(this,n.from,n.to,n.margin)}),setSize:Je(function(n,i){var a=this,o=function(l){return typeof l=="number"||/^\d+$/.test(String(l))?l+"px":l};n!=null&&(this.display.wrapper.style.width=o(n)),i!=null&&(this.display.wrapper.style.height=o(i)),this.options.lineWrapping&&Co(this);var s=this.display.viewFrom;this.doc.iter(s,this.display.viewTo,function(l){if(l.widgets){for(var d=0;d<l.widgets.length;d++)if(l.widgets[d].noHScroll){sn(a,s,"widget");break}}++s}),this.curOp.forceUpdate=!0,Ce(this,"refresh",this)}),operation:function(n){return st(this,n)},startOperation:function(){return Ln(this)},endOperation:function(){return In(this)},refresh:Je(function(){var n=this.display.cachedTextHeight;et(this),this.curOp.forceUpdate=!0,Ar(this),Mr(this,this.doc.scrollLeft,this.doc.scrollTop),fa(this.display),(n==null||Math.abs(n-Qn(this.display))>.5||this.options.lineWrapping)&&ra(this),Ce(this,"refresh",this)}),swapDoc:Je(function(n){var i=this.doc;return i.cm=null,this.state.selectingText&&this.state.selectingText(),Jo(this,n),Ar(this),this.display.input.reset(),Mr(this,n.scrollLeft,n.scrollTop),this.curOp.forceScroll=!0,He(this,"swapDoc",this,i),i}),phrase:function(n){var i=this.options.phrases;return i&&Object.prototype.hasOwnProperty.call(i,n)?i[n]:n},getInputField:function(){return this.display.input.getField()},getWrapperElement:function(){return this.display.wrapper},getScrollerElement:function(){return this.display.scroller},getGutterElement:function(){return this.display.gutters}},yt(e),e.registerHelper=function(n,i,a){r.hasOwnProperty(n)||(r[n]=e[n]={_global:[]}),r[n][i]=a},e.registerGlobalHelper=function(n,i,a,o){e.registerHelper(n,i,o),r[n]._global.push({pred:a,val:o})}}function Ia(e,t,r,n,i){var a=t,o=r,s=Q(e,t.line),l=i&&e.direction=="rtl"?-r:r;function d(){var W=t.line+l;return W<e.first||W>=e.first+e.size?!1:(t=new E(W,t.ch,t.sticky),s=Q(e,W))}function g(W){var R;if(n=="codepoint"){var F=s.text.charCodeAt(t.ch+(r>0?0:-1));if(isNaN(F))R=null;else{var Z=r>0?F>=55296&&F<56320:F>=56320&&F<57343;R=new E(t.line,Math.max(0,Math.min(s.text.length,t.ch+r*(Z?2:1))),-r)}}else i?R=zd(e.cm,s,t,r):R=ka(s,t,r);if(R==null)if(!W&&d())t=Ca(i,e.cm,s,t.line,l);else return!1;else t=R;return!0}if(n=="char"||n=="codepoint")g();else if(n=="column")g(!0);else if(n=="word"||n=="group")for(var v=null,A=n=="group",k=e.cm&&e.cm.getHelper(t,"wordChars"),L=!0;!(r<0&&!g(!L));L=!1){var D=s.text.charAt(t.ch)||`
`,O=Bt(D,k)?"w":A&&D==`
`?"n":!A||/\s/.test(D)?null:"p";if(A&&!L&&!O&&(O="s"),v&&v!=O){r<0&&(r=1,g(),t.sticky="after");break}if(O&&(v=O),r>0&&!g(!L))break}var H=wi(e,t,a,o,!0);return fe(a,H)&&(H.hitSide=!0),H}function Fs(e,t,r,n){var i=e.doc,a=t.left,o;if(n=="page"){var s=Math.min(e.display.wrapper.clientHeight,te(e).innerHeight||i(e).documentElement.clientHeight),l=Math.max(s-.5*Qn(e.display),3);o=(r>0?t.bottom:t.top)+r*l}else n=="line"&&(o=r>0?t.bottom+3:t.top-3);for(var d;d=$i(e,a,o),!!d.outside;){if(r<0?o<=0:o>=i.height){d.hitSide=!0;break}o+=r*5}return d}var ge=function(e){this.cm=e,this.lastAnchorNode=this.lastAnchorOffset=this.lastFocusNode=this.lastFocusOffset=null,this.polling=new Et,this.composing=null,this.gracePeriod=!1,this.readDOMTimeout=null};ge.prototype.init=function(e){var t=this,r=this,n=r.cm,i=r.div=e.lineDiv;i.contentEditable=!0,La(i,n.options.spellcheck,n.options.autocorrect,n.options.autocapitalize);function a(s){for(var l=s.target;l;l=l.parentNode){if(l==i)return!0;if(/\bCodeMirror-(?:line)?widget\b/.test(l.className))break}return!1}J(i,"paste",function(s){!a(s)||Ae(n,s)||Rs(s,n)||I<=11&&setTimeout(Re(n,function(){return t.updateFromDOM()}),20)}),J(i,"compositionstart",function(s){t.composing={data:s.data,done:!1}}),J(i,"compositionupdate",function(s){t.composing||(t.composing={data:s.data,done:!1})}),J(i,"compositionend",function(s){t.composing&&(s.data!=t.composing.data&&t.readFromDOMSoon(),t.composing.done=!0)}),J(i,"touchstart",function(){return r.forceCompositionEnd()}),J(i,"input",function(){t.composing||t.readFromDOMSoon()});function o(s){if(!(!a(s)||Ae(n,s))){if(n.somethingSelected())Ti({lineWise:!1,text:n.getSelections()}),s.type=="cut"&&n.replaceSelection("",null,"cut");else if(n.options.lineWiseCopyCut){var l=Bs(n);Ti({lineWise:!0,text:l.text}),s.type=="cut"&&n.operation(function(){n.setSelections(l.ranges,0,ct),n.replaceSelection("",null,"cut")})}else return;if(s.clipboardData){s.clipboardData.clearData();var d=Mt.text.join(`
`);if(s.clipboardData.setData("Text",d),s.clipboardData.getData("Text")==d){s.preventDefault();return}}var g=Ws(),v=g.firstChild;La(v),n.display.lineSpace.insertBefore(g,n.display.lineSpace.firstChild),v.value=Mt.text.join(`
`);var A=me(Ne(i));xn(v),setTimeout(function(){n.display.lineSpace.removeChild(g),A.focus(),A==i&&r.showPrimarySelection()},50)}}J(i,"copy",o),J(i,"cut",o)},ge.prototype.screenReaderLabelChanged=function(e){e?this.div.setAttribute("aria-label",e):this.div.removeAttribute("aria-label")},ge.prototype.prepareSelection=function(){var e=Do(this.cm,!1);return e.focus=me(Ne(this.div))==this.div,e},ge.prototype.showSelection=function(e,t){!e||!this.cm.display.view.length||((e.focus||t)&&this.showPrimarySelection(),this.showMultipleSelections(e))},ge.prototype.getSelection=function(){return this.cm.display.wrapper.ownerDocument.getSelection()},ge.prototype.showPrimarySelection=function(){var e=this.getSelection(),t=this.cm,r=t.doc.sel.primary(),n=r.from(),i=r.to();if(t.display.viewTo==t.display.viewFrom||n.line>=t.display.viewTo||i.line<t.display.viewFrom){e.removeAllRanges();return}var a=Ei(t,e.anchorNode,e.anchorOffset),o=Ei(t,e.focusNode,e.focusOffset);if(!(a&&!a.bad&&o&&!o.bad&&U(Fn(a,o),n)==0&&U($e(a,o),i)==0)){var s=t.display.view,l=n.line>=t.display.viewFrom&&Gs(t,n)||{node:s[0].measure.map[2],offset:0},d=i.line<t.display.viewTo&&Gs(t,i);if(!d){var g=s[s.length-1].measure,v=g.maps?g.maps[g.maps.length-1]:g.map;d={node:v[v.length-1],offset:v[v.length-2]-v[v.length-3]}}if(!l||!d){e.removeAllRanges();return}var A=e.rangeCount&&e.getRangeAt(0),k;try{k=ue(l.node,l.offset,d.offset,d.node)}catch{}k&&(!p&&t.state.focused?(e.collapse(l.node,l.offset),k.collapsed||(e.removeAllRanges(),e.addRange(k))):(e.removeAllRanges(),e.addRange(k)),A&&e.anchorNode==null?e.addRange(A):p&&this.startGracePeriod()),this.rememberSelection()}},ge.prototype.startGracePeriod=function(){var e=this;clearTimeout(this.gracePeriod),this.gracePeriod=setTimeout(function(){e.gracePeriod=!1,e.selectionChanged()&&e.cm.operation(function(){return e.cm.curOp.selectionChanged=!0})},20)},ge.prototype.showMultipleSelections=function(e){B(this.cm.display.cursorDiv,e.cursors),B(this.cm.display.selectionDiv,e.selection)},ge.prototype.rememberSelection=function(){var e=this.getSelection();this.lastAnchorNode=e.anchorNode,this.lastAnchorOffset=e.anchorOffset,this.lastFocusNode=e.focusNode,this.lastFocusOffset=e.focusOffset},ge.prototype.selectionInEditor=function(){var e=this.getSelection();if(!e.rangeCount)return!1;var t=e.getRangeAt(0).commonAncestorContainer;return Fe(this.div,t)},ge.prototype.focus=function(){this.cm.options.readOnly!="nocursor"&&((!this.selectionInEditor()||me(Ne(this.div))!=this.div)&&this.showSelection(this.prepareSelection(),!0),this.div.focus())},ge.prototype.blur=function(){this.div.blur()},ge.prototype.getField=function(){return this.div},ge.prototype.supportsTouch=function(){return!0},ge.prototype.receivedFocus=function(){var e=this,t=this;this.selectionInEditor()?setTimeout(function(){return e.pollSelection()},20):st(this.cm,function(){return t.cm.curOp.selectionChanged=!0});function r(){t.cm.state.focused&&(t.pollSelection(),t.polling.set(t.cm.options.pollInterval,r))}this.polling.set(this.cm.options.pollInterval,r)},ge.prototype.selectionChanged=function(){var e=this.getSelection();return e.anchorNode!=this.lastAnchorNode||e.anchorOffset!=this.lastAnchorOffset||e.focusNode!=this.lastFocusNode||e.focusOffset!=this.lastFocusOffset},ge.prototype.pollSelection=function(){if(!(this.readDOMTimeout!=null||this.gracePeriod||!this.selectionChanged())){var e=this.getSelection(),t=this.cm;if(de&&P&&this.cm.display.gutterSpecs.length&&Xd(e.anchorNode)){this.cm.triggerOnKeyDown({type:"keydown",keyCode:8,preventDefault:Math.abs}),this.blur(),this.focus();return}if(!this.composing){this.rememberSelection();var r=Ei(t,e.anchorNode,e.anchorOffset),n=Ei(t,e.focusNode,e.focusOffset);r&&n&&st(t,function(){Qe(t.doc,dn(r,n),ct),(r.bad||n.bad)&&(t.curOp.selectionChanged=!0)})}}},ge.prototype.pollContent=function(){this.readDOMTimeout!=null&&(clearTimeout(this.readDOMTimeout),this.readDOMTimeout=null);var e=this.cm,t=e.display,r=e.doc.sel.primary(),n=r.from(),i=r.to();if(n.ch==0&&n.line>e.firstLine()&&(n=E(n.line-1,Q(e.doc,n.line-1).length)),i.ch==Q(e.doc,i.line).text.length&&i.line<e.lastLine()&&(i=E(i.line+1,0)),n.line<t.viewFrom||i.line>t.viewTo-1)return!1;var a,o,s;n.line==t.viewFrom||(a=Mn(e,n.line))==0?(o=c(t.view[0].line),s=t.view[0].node):(o=c(t.view[a].line),s=t.view[a-1].node.nextSibling);var l=Mn(e,i.line),d,g;if(l==t.view.length-1?(d=t.viewTo-1,g=t.lineDiv.lastChild):(d=c(t.view[l+1].line)-1,g=t.view[l+1].node.previousSibling),!s)return!1;for(var v=e.doc.splitLines(qd(e,s,g,o,d)),A=Gt(e.doc,E(o,0),E(d,Q(e.doc,d).text.length));v.length>1&&A.length>1;)if(ce(v)==ce(A))v.pop(),A.pop(),d--;else if(v[0]==A[0])v.shift(),A.shift(),o++;else break;for(var k=0,L=0,D=v[0],O=A[0],H=Math.min(D.length,O.length);k<H&&D.charCodeAt(k)==O.charCodeAt(k);)++k;for(var W=ce(v),R=ce(A),F=Math.min(W.length-(v.length==1?k:0),R.length-(A.length==1?k:0));L<F&&W.charCodeAt(W.length-L-1)==R.charCodeAt(R.length-L-1);)++L;if(v.length==1&&A.length==1&&o==n.line)for(;k&&k>n.ch&&W.charCodeAt(W.length-L-1)==R.charCodeAt(R.length-L-1);)k--,L++;v[v.length-1]=W.slice(0,W.length-L).replace(/^\u200b+/,""),v[0]=v[0].slice(k).replace(/\u200b+$/,"");var Z=E(o,k),Y=E(d,A.length?ce(A).length-L:0);if(v.length>1||v[0]||U(Z,Y))return er(e.doc,v,Z,Y,"+input"),!0},ge.prototype.ensurePolled=function(){this.forceCompositionEnd()},ge.prototype.reset=function(){this.forceCompositionEnd()},ge.prototype.forceCompositionEnd=function(){this.composing&&(clearTimeout(this.readDOMTimeout),this.composing=null,this.updateFromDOM(),this.div.blur(),this.div.focus())},ge.prototype.readFromDOMSoon=function(){var e=this;this.readDOMTimeout==null&&(this.readDOMTimeout=setTimeout(function(){if(e.readDOMTimeout=null,e.composing)if(e.composing.done)e.composing=null;else return;e.updateFromDOM()},80))},ge.prototype.updateFromDOM=function(){var e=this;(this.cm.isReadOnly()||!this.pollContent())&&st(this.cm,function(){return et(e.cm)})},ge.prototype.setUneditable=function(e){e.contentEditable="false"},ge.prototype.onKeyPress=function(e){e.charCode==0||this.composing||(e.preventDefault(),this.cm.isReadOnly()||Re(this.cm,Ea)(this.cm,String.fromCharCode(e.charCode==null?e.keyCode:e.charCode),0))},ge.prototype.readOnlyChanged=function(e){this.div.contentEditable=String(e!="nocursor")},ge.prototype.onContextMenu=function(){},ge.prototype.resetPosition=function(){},ge.prototype.needsContentAttribute=!0;function Gs(e,t){var r=Zi(e,t.line);if(!r||r.hidden)return null;var n=Q(e.doc,t.line),i=yo(r,n,t.line),a=se(n,e.doc.direction),o="left";if(a){var s=en(a,t.ch);o=s%2?"right":"left"}var l=wo(i.map,t.ch,o);return l.offset=l.collapse=="right"?l.end:l.start,l}function Xd(e){for(var t=e;t;t=t.parentNode)if(/CodeMirror-gutter-wrapper/.test(t.className))return!0;return!1}function ar(e,t){return t&&(e.bad=!0),e}function qd(e,t,r,n,i){var a="",o=!1,s=e.doc.lineSeparator(),l=!1;function d(k){return function(L){return L.id==k}}function g(){o&&(a+=s,l&&(a+=s),o=l=!1)}function v(k){k&&(g(),a+=k)}function A(k){if(k.nodeType==1){var L=k.getAttribute("cm-text");if(L){v(L);return}var D=k.getAttribute("cm-marker"),O;if(D){var H=e.findMarks(E(n,0),E(i+1,0),d(+D));H.length&&(O=H[0].find(0))&&v(Gt(e.doc,O.from,O.to).join(s));return}if(k.getAttribute("contenteditable")=="false")return;var W=/^(pre|div|p|li|table|br)$/i.test(k.nodeName);if(!/^br$/i.test(k.nodeName)&&k.textContent.length==0)return;W&&g();for(var R=0;R<k.childNodes.length;R++)A(k.childNodes[R]);/^(pre|p)$/i.test(k.nodeName)&&(l=!0),W&&(o=!0)}else k.nodeType==3&&v(k.nodeValue.replace(/\u200b/g,"").replace(/\u00a0/g," "))}for(;A(t),t!=r;)t=t.nextSibling,l=!1;return a}function Ei(e,t,r){var n;if(t==e.display.lineDiv){if(n=e.display.lineDiv.childNodes[r],!n)return ar(e.clipPos(E(e.display.viewTo-1)),!0);t=null,r=0}else for(n=t;;n=n.parentNode){if(!n||n==e.display.lineDiv)return null;if(n.parentNode&&n.parentNode==e.display.lineDiv)break}for(var i=0;i<e.display.view.length;i++){var a=e.display.view[i];if(a.node==n)return $d(a,t,r)}}function $d(e,t,r){var n=e.text.firstChild,i=!1;if(!t||!Fe(n,t))return ar(E(c(e.line),0),!0);if(t==n&&(i=!0,t=n.childNodes[r],r=0,!t)){var a=e.rest?ce(e.rest):e.line;return ar(E(c(a),a.text.length),i)}var o=t.nodeType==3?t:null,s=t;for(!o&&t.childNodes.length==1&&t.firstChild.nodeType==3&&(o=t.firstChild,r&&(r=o.nodeValue.length));s.parentNode!=n;)s=s.parentNode;var l=e.measure,d=l.maps;function g(O,H,W){for(var R=-1;R<(d?d.length:0);R++)for(var F=R<0?l.map:d[R],Z=0;Z<F.length;Z+=3){var Y=F[Z+2];if(Y==O||Y==H){var ie=c(R<0?e.line:e.rest[R]),ye=F[Z]+W;return(W<0||Y!=O)&&(ye=F[Z+(W?1:0)]),E(ie,ye)}}}var v=g(o,s,r);if(v)return ar(v,i);for(var A=s.nextSibling,k=o?o.nodeValue.length-r:0;A;A=A.nextSibling){if(v=g(A,A.firstChild,0),v)return ar(E(v.line,v.ch-k),i);k+=A.textContent.length}for(var L=s.previousSibling,D=r;L;L=L.previousSibling){if(v=g(L,L.firstChild,-1),v)return ar(E(v.line,v.ch+D),i);D+=L.textContent.length}}var Ee=function(e){this.cm=e,this.prevInput="",this.pollingFast=!1,this.polling=new Et,this.hasSelection=!1,this.composing=null,this.resetting=!1};Ee.prototype.init=function(e){var t=this,r=this,n=this.cm;this.createField(e);var i=this.textarea;e.wrapper.insertBefore(this.wrapper,e.wrapper.firstChild),_&&(i.style.width="0px"),J(i,"input",function(){w&&I>=9&&t.hasSelection&&(t.hasSelection=null),r.poll()}),J(i,"paste",function(o){Ae(n,o)||Rs(o,n)||(n.state.pasteIncoming=+new Date,r.fastPoll())});function a(o){if(!Ae(n,o)){if(n.somethingSelected())Ti({lineWise:!1,text:n.getSelections()});else if(n.options.lineWiseCopyCut){var s=Bs(n);Ti({lineWise:!0,text:s.text}),o.type=="cut"?n.setSelections(s.ranges,null,ct):(r.prevInput="",i.value=s.text.join(`
`),xn(i))}else return;o.type=="cut"&&(n.state.cutIncoming=+new Date)}}J(i,"cut",a),J(i,"copy",a),J(e.scroller,"paste",function(o){if(!(Qt(e,o)||Ae(n,o))){if(!i.dispatchEvent){n.state.pasteIncoming=+new Date,r.focus();return}var s=new Event("paste");s.clipboardData=o.clipboardData,i.dispatchEvent(s)}}),J(e.lineSpace,"selectstart",function(o){Qt(e,o)||Ke(o)}),J(i,"compositionstart",function(){var o=n.getCursor("from");r.composing&&r.composing.range.clear(),r.composing={start:o,range:n.markText(o,n.getCursor("to"),{className:"CodeMirror-composing"})}}),J(i,"compositionend",function(){r.composing&&(r.poll(),r.composing.range.clear(),r.composing=null)})},Ee.prototype.createField=function(e){this.wrapper=Ws(),this.textarea=this.wrapper.firstChild;var t=this.cm.options;La(this.textarea,t.spellcheck,t.autocorrect,t.autocapitalize)},Ee.prototype.screenReaderLabelChanged=function(e){e?this.textarea.setAttribute("aria-label",e):this.textarea.removeAttribute("aria-label")},Ee.prototype.prepareSelection=function(){var e=this.cm,t=e.display,r=e.doc,n=Do(e);if(e.options.moveInputWithCursor){var i=At(e,r.sel.primary().head,"div"),a=t.wrapper.getBoundingClientRect(),o=t.lineDiv.getBoundingClientRect();n.teTop=Math.max(0,Math.min(t.wrapper.clientHeight-10,i.top+o.top-a.top)),n.teLeft=Math.max(0,Math.min(t.wrapper.clientWidth-10,i.left+o.left-a.left))}return n},Ee.prototype.showSelection=function(e){var t=this.cm,r=t.display;B(r.cursorDiv,e.cursors),B(r.selectionDiv,e.selection),e.teTop!=null&&(this.wrapper.style.top=e.teTop+"px",this.wrapper.style.left=e.teLeft+"px")},Ee.prototype.reset=function(e){if(!(this.contextMenuPending||this.composing&&e)){var t=this.cm;if(this.resetting=!0,t.somethingSelected()){this.prevInput="";var r=t.getSelection();this.textarea.value=r,t.state.focused&&xn(this.textarea),w&&I>=9&&(this.hasSelection=r)}else e||(this.prevInput=this.textarea.value="",w&&I>=9&&(this.hasSelection=null));this.resetting=!1}},Ee.prototype.getField=function(){return this.textarea},Ee.prototype.supportsTouch=function(){return!1},Ee.prototype.focus=function(){if(this.cm.options.readOnly!="nocursor"&&(!ee||me(Ne(this.textarea))!=this.textarea))try{this.textarea.focus()}catch{}},Ee.prototype.blur=function(){this.textarea.blur()},Ee.prototype.resetPosition=function(){this.wrapper.style.top=this.wrapper.style.left=0},Ee.prototype.receivedFocus=function(){this.slowPoll()},Ee.prototype.slowPoll=function(){var e=this;this.pollingFast||this.polling.set(this.cm.options.pollInterval,function(){e.poll(),e.cm.state.focused&&e.slowPoll()})},Ee.prototype.fastPoll=function(){var e=!1,t=this;t.pollingFast=!0;function r(){var n=t.poll();!n&&!e?(e=!0,t.polling.set(60,r)):(t.pollingFast=!1,t.slowPoll())}t.polling.set(20,r)},Ee.prototype.poll=function(){var e=this,t=this.cm,r=this.textarea,n=this.prevInput;if(this.contextMenuPending||this.resetting||!t.state.focused||rn(r)&&!n&&!this.composing||t.isReadOnly()||t.options.disableInput||t.state.keySeq)return!1;var i=r.value;if(i==n&&!t.somethingSelected())return!1;if(w&&I>=9&&this.hasSelection===i||Te&&/[\uf700-\uf7ff]/.test(i))return t.display.input.reset(),!1;if(t.doc.sel==t.display.selForContextMenu){var a=i.charCodeAt(0);if(a==8203&&!n&&(n="​"),a==8666)return this.reset(),this.cm.execCommand("undo")}for(var o=0,s=Math.min(n.length,i.length);o<s&&n.charCodeAt(o)==i.charCodeAt(o);)++o;return st(t,function(){Ea(t,i.slice(o),n.length-o,null,e.composing?"*compose":null),i.length>1e3||i.indexOf(`
`)>-1?r.value=e.prevInput="":e.prevInput=i,e.composing&&(e.composing.range.clear(),e.composing.range=t.markText(e.composing.start,t.getCursor("to"),{className:"CodeMirror-composing"}))}),!0},Ee.prototype.ensurePolled=function(){this.pollingFast&&this.poll()&&(this.pollingFast=!1)},Ee.prototype.onKeyPress=function(){w&&I>=9&&(this.hasSelection=null),this.fastPoll()},Ee.prototype.onContextMenu=function(e){var t=this,r=t.cm,n=r.display,i=t.textarea;t.contextMenuPending&&t.contextMenuPending();var a=Sn(r,e),o=n.scroller.scrollTop;if(!a||G)return;var s=r.options.resetSelectionOnContextMenu;s&&r.doc.sel.contains(a)==-1&&Re(r,Qe)(r.doc,dn(a),ct);var l=i.style.cssText,d=t.wrapper.style.cssText,g=t.wrapper.offsetParent.getBoundingClientRect();t.wrapper.style.cssText="position: static",i.style.cssText=`position: absolute; width: 30px; height: 30px;
      top: `+(e.clientY-g.top-5)+"px; left: "+(e.clientX-g.left-5)+`px;
      z-index: 1000; background: `+(w?"rgba(255, 255, 255, .05)":"transparent")+`;
      outline: none; border-width: 0; outline: none; overflow: hidden; opacity: .05; filter: alpha(opacity=5);`;var v;T&&(v=i.ownerDocument.defaultView.scrollY),n.input.focus(),T&&i.ownerDocument.defaultView.scrollTo(null,v),n.input.reset(),r.somethingSelected()||(i.value=t.prevInput=" "),t.contextMenuPending=k,n.selForContextMenu=r.doc.sel,clearTimeout(n.detectingSelectAll);function A(){if(i.selectionStart!=null){var D=r.somethingSelected(),O="​"+(D?i.value:"");i.value="⇚",i.value=O,t.prevInput=D?"":"​",i.selectionStart=1,i.selectionEnd=O.length,n.selForContextMenu=r.doc.sel}}function k(){if(t.contextMenuPending==k&&(t.contextMenuPending=!1,t.wrapper.style.cssText=d,i.style.cssText=l,w&&I<9&&n.scrollbars.setScrollTop(n.scroller.scrollTop=o),i.selectionStart!=null)){(!w||w&&I<9)&&A();var D=0,O=function(){n.selForContextMenu==r.doc.sel&&i.selectionStart==0&&i.selectionEnd>0&&t.prevInput=="​"?Re(r,ls)(r):D++<10?n.detectingSelectAll=setTimeout(O,500):(n.selForContextMenu=null,n.input.reset())};n.detectingSelectAll=setTimeout(O,200)}}if(w&&I>=9&&A(),yn){tn(e);var L=function(){Ve(window,"mouseup",L),setTimeout(k,20)};J(window,"mouseup",L)}else setTimeout(k,50)},Ee.prototype.readOnlyChanged=function(e){e||this.reset(),this.textarea.disabled=e=="nocursor",this.textarea.readOnly=!!e},Ee.prototype.setUneditable=function(){},Ee.prototype.needsContentAttribute=!1;function ec(e,t){if(t=t?ae(t):{},t.value=e.value,!t.tabindex&&e.tabIndex&&(t.tabindex=e.tabIndex),!t.placeholder&&e.placeholder&&(t.placeholder=e.placeholder),t.autofocus==null){var r=me(Ne(e));t.autofocus=r==e||e.getAttribute("autofocus")!=null&&r==document.body}function n(){e.value=s.getValue()}var i;if(e.form&&(J(e.form,"submit",n),!t.leaveSubmitMethodAlone)){var a=e.form;i=a.submit;try{var o=a.submit=function(){n(),a.submit=i,a.submit(),a.submit=o}}catch{}}t.finishInit=function(l){l.save=n,l.getTextArea=function(){return e},l.toTextArea=function(){l.toTextArea=isNaN,n(),e.parentNode.removeChild(l.getWrapperElement()),e.style.display="",e.form&&(Ve(e.form,"submit",n),!t.leaveSubmitMethodAlone&&typeof e.form.submit=="function"&&(e.form.submit=i))}},e.style.display="none";var s=xe(function(l){return e.parentNode.insertBefore(l,e.nextSibling)},t);return s}function tc(e){e.off=Ve,e.on=J,e.wheelEventPixels=ld,e.Doc=tt,e.splitLines=mt,e.countColumn=he,e.findColumn=It,e.isWordChar=hr,e.Pass=Xt,e.signal=Ce,e.Line=Gn,e.changeEnd=cn,e.scrollbarModel=Ro,e.Pos=E,e.cmpPos=U,e.modes=Hn,e.mimeModes=wt,e.resolveMode=Rn,e.getMode=Un,e.modeExtensions=an,e.extendMode=Bn,e.copyState=Dt,e.startState=Wn,e.innerMode=vr,e.commands=Wr,e.keyMap=_t,e.keyName=As,e.isModifierKey=ks,e.lookupKey=nr,e.normalizeKeyMap=Id,e.StringStream=Se,e.SharedTextMarker=Rr,e.TextMarker=fn,e.LineWidget=Hr,e.e_preventDefault=Ke,e.e_stopPropagation=Nn,e.e_stop=tn,e.addClass=Ie,e.contains=Fe,e.rmClass=V,e.keyNames=pn}Qd(xe),Zd(xe);var nc="iter insert remove copy getEditor constructor".split(" ");for(var Li in tt.prototype)tt.prototype.hasOwnProperty(Li)&&re(nc,Li)<0&&(xe.prototype[Li]=(function(e){return function(){return e.apply(this.doc,arguments)}})(tt.prototype[Li]));return yt(tt),xe.inputStyles={textarea:Ee,contenteditable:ge},xe.defineMode=function(e){!xe.defaults.mode&&e!="null"&&(xe.defaults.mode=e),kt.apply(this,arguments)},xe.defineMIME=kn,xe.defineMode("null",function(){return{token:function(e){return e.skipToEnd()}}}),xe.defineMIME("text/plain","null"),xe.defineExtension=function(e,t){xe.prototype[e]=t},xe.defineDocExtension=function(e,t){tt.prototype[e]=t},xe.fromTextArea=ec,tc(xe),xe.version="5.65.20",xe}))})(zi)),zi.exports}var Ac=rl();const Sc=kc(Ac);var Js={exports:{}},Zs;function Mc(){return Zs||(Zs=1,(function(y,u){(function(h){h(rl())})(function(h){h.defineMode("javascript",function(f,p){var b=f.indentUnit,C=p.statementIndent,M=p.jsonld,w=p.json||M,I=p.trackScope!==!1,T=p.typescript,j=p.wordCharacters||/[\w$\xa1-\uffff]/,P=(function(){function c(Oe){return{type:Oe,style:"keyword"}}var m=c("keyword a"),z=c("keyword b"),N=c("keyword c"),E=c("keyword d"),U=c("operator"),fe={type:"atom",style:"atom"};return{if:c("if"),while:m,with:m,else:z,do:z,try:z,finally:z,return:E,break:E,continue:E,new:c("new"),delete:N,void:N,throw:N,debugger:c("debugger"),var:c("var"),const:c("var"),let:c("var"),function:c("function"),catch:c("catch"),for:c("for"),switch:c("switch"),case:c("case"),default:c("default"),in:U,typeof:U,instanceof:U,true:fe,false:fe,null:fe,undefined:fe,NaN:fe,Infinity:fe,this:c("this"),class:c("class"),super:c("atom"),yield:N,export:c("export"),import:c("import"),extends:N,await:N}})(),K=/[+\-*&%=<>!?|~^@]/,G=/^@(context|id|value|language|type|container|list|set|reverse|index|base|vocab|graph)"/;function X(c){for(var m=!1,z,N=!1;(z=c.next())!=null;){if(!m){if(z=="/"&&!N)return;z=="["?N=!0:N&&z=="]"&&(N=!1)}m=!m&&z=="\\"}}var oe,le;function _(c,m,z){return oe=c,le=z,m}function de(c,m){var z=c.next();if(z=='"'||z=="'")return m.tokenize=ee(z),m.tokenize(c,m);if(z=="."&&c.match(/^\d[\d_]*(?:[eE][+\-]?[\d_]+)?/))return _("number","number");if(z=="."&&c.match(".."))return _("spread","meta");if(/[\[\]{}\(\),;\:\.]/.test(z))return _(z);if(z=="="&&c.eat(">"))return _("=>","operator");if(z=="0"&&c.match(/^(?:x[\dA-Fa-f_]+|o[0-7_]+|b[01_]+)n?/))return _("number","number");if(/\d/.test(z))return c.match(/^[\d_]*(?:n|(?:\.[\d_]*)?(?:[eE][+\-]?[\d_]+)?)?/),_("number","number");if(z=="/")return c.eat("*")?(m.tokenize=Te,Te(c,m)):c.eat("/")?(c.skipToEnd(),_("comment","comment")):ft(c,m,1)?(X(c),c.match(/^\b(([gimyus])(?![gimyus]*\2))+\b/),_("regexp","string-2")):(c.eat("="),_("operator","operator",c.current()));if(z=="`")return m.tokenize=ht,ht(c,m);if(z=="#"&&c.peek()=="!")return c.skipToEnd(),_("meta","meta");if(z=="#"&&c.eatWhile(j))return _("variable","property");if(z=="<"&&c.match("!--")||z=="-"&&c.match("->")&&!/\S/.test(c.string.slice(0,c.start)))return c.skipToEnd(),_("comment","comment");if(K.test(z))return(z!=">"||!m.lexical||m.lexical.type!=">")&&(c.eat("=")?(z=="!"||z=="=")&&c.eat("="):/[<>*+\-|&?]/.test(z)&&(c.eat(z),z==">"&&c.eat(z))),z=="?"&&c.eat(".")?_("."):_("operator","operator",c.current());if(j.test(z)){c.eatWhile(j);var N=c.current();if(m.lastType!="."){if(P.propertyIsEnumerable(N)){var E=P[N];return _(E.type,E.style,N)}if(N=="async"&&c.match(/^(\s|\/\*([^*]|\*(?!\/))*?\*\/)*[\[\(\w]/,!1))return _("async","keyword",N)}return _("variable","variable",N)}}function ee(c){return function(m,z){var N=!1,E;if(M&&m.peek()=="@"&&m.match(G))return z.tokenize=de,_("jsonld-keyword","meta");for(;(E=m.next())!=null&&!(E==c&&!N);)N=!N&&E=="\\";return N||(z.tokenize=de),_("string","string")}}function Te(c,m){for(var z=!1,N;N=c.next();){if(N=="/"&&z){m.tokenize=de;break}z=N=="*"}return _("comment","comment")}function ht(c,m){for(var z=!1,N;(N=c.next())!=null;){if(!z&&(N=="`"||N=="$"&&c.eat("{"))){m.tokenize=de;break}z=!z&&N=="\\"}return _("quasi","string-2",c.current())}var Le="([{}])";function at(c,m){m.fatArrowAt&&(m.fatArrowAt=null);var z=c.string.indexOf("=>",c.start);if(!(z<0)){if(T){var N=/:\s*(?:\w+(?:<[^>]*>|\[\])?|\{[^}]*\})\s*$/.exec(c.string.slice(c.start,z));N&&(z=N.index)}for(var E=0,U=!1,fe=z-1;fe>=0;--fe){var Oe=c.string.charAt(fe),$e=Le.indexOf(Oe);if($e>=0&&$e<3){if(!E){++fe;break}if(--E==0){Oe=="("&&(U=!0);break}}else if($e>=3&&$e<6)++E;else if(j.test(Oe))U=!0;else if(/["'\/`]/.test(Oe))for(;;--fe){if(fe==0)return;var Fn=c.string.charAt(fe-1);if(Fn==Oe&&c.string.charAt(fe-2)!="\\"){fe--;break}}else if(U&&!E){++fe;break}}U&&!E&&(m.fatArrowAt=fe)}}var be={atom:!0,number:!0,variable:!0,string:!0,regexp:!0,this:!0,import:!0,"jsonld-keyword":!0};function yn(c,m,z,N,E,U){this.indented=c,this.column=m,this.type=z,this.prev=E,this.info=U,N!=null&&(this.align=N)}function Tt(c,m){if(!I)return!1;for(var z=c.localVars;z;z=z.next)if(z.name==m)return!0;for(var N=c.context;N;N=N.prev)for(var z=N.vars;z;z=z.next)if(z.name==m)return!0}function V(c,m,z,N,E){var U=c.cc;for(S.state=c,S.stream=E,S.marked=null,S.cc=U,S.style=m,c.lexical.hasOwnProperty("align")||(c.lexical.align=!0);;){var fe=U.length?U.pop():w?re:he;if(fe(z,N)){for(;U.length&&U[U.length-1].lex;)U.pop()();return S.marked?S.marked:z=="variable"&&Tt(c,N)?"variable-2":m}}}var S={state:null,marked:null,cc:null};function B(){for(var c=arguments.length-1;c>=0;c--)S.cc.push(arguments[c])}function x(){return B.apply(null,arguments),!0}function ve(c,m){for(var z=m;z;z=z.next)if(z.name==c)return!0;return!1}function ue(c){var m=S.state;if(S.marked="def",!!I){if(m.context){if(m.lexical.info=="var"&&m.context&&m.context.block){var z=Fe(c,m.context);if(z!=null){m.context=z;return}}else if(!ve(c,m.localVars)){m.localVars=new Rt(c,m.localVars);return}}p.globalVars&&!ve(c,m.globalVars)&&(m.globalVars=new Rt(c,m.globalVars))}}function Fe(c,m){if(m)if(m.block){var z=Fe(c,m.prev);return z?z==m.prev?m:new Ie(z,m.vars,!0):null}else return ve(c,m.vars)?m:new Ie(m.prev,new Rt(c,m.vars),!1);else return null}function me(c){return c=="public"||c=="private"||c=="protected"||c=="abstract"||c=="readonly"}function Ie(c,m,z){this.prev=c,this.vars=m,this.block=z}function Rt(c,m){this.name=c,this.next=m}var xn=new Rt("this",new Rt("arguments",null));function dt(){S.state.context=new Ie(S.state.context,S.state.localVars,!1),S.state.localVars=xn}function vt(){S.state.context=new Ie(S.state.context,S.state.localVars,!0),S.state.localVars=null}dt.lex=vt.lex=!0;function Ne(){S.state.localVars=S.state.context.vars,S.state.context=S.state.context.prev}Ne.lex=!0;function te(c,m){var z=function(){var N=S.state,E=N.indented;if(N.lexical.type=="stat")E=N.lexical.indented;else for(var U=N.lexical;U&&U.type==")"&&U.align;U=U.prev)E=U.indented;N.lexical=new yn(E,S.stream.column(),c,null,N.lexical,m)};return z.lex=!0,z}function q(){var c=S.state;c.lexical.prev&&(c.lexical.type==")"&&(c.indented=c.lexical.indented),c.lexical=c.lexical.prev)}q.lex=!0;function ae(c){function m(z){return z==c?x():c==";"||z=="}"||z==")"||z=="]"?B():x(m)}return m}function he(c,m){return c=="var"?x(te("vardef",m),Nn,ae(";"),q):c=="keyword a"?x(te("form"),Xt,he,q):c=="keyword b"?x(te("form"),he,q):c=="keyword d"?S.stream.match(/^\s*$/,!1)?x():x(te("stat"),Lt,ae(";"),q):c=="debugger"?x(ae(";")):c=="{"?x(te("}"),vt,zt,q,Ne):c==";"?x():c=="if"?(S.state.lexical.info=="else"&&S.state.cc[S.state.cc.length-1]==q&&S.state.cc.pop()(),x(te("form"),Xt,he,q,On)):c=="function"?x(mt):c=="for"?x(te("form"),vt,qr,he,Ne,q):c=="class"||T&&m=="interface"?(S.marked="keyword",x(te("form",c=="class"?c:m),Hn,q)):c=="variable"?T&&m=="declare"?(S.marked="keyword",x(he)):T&&(m=="module"||m=="enum"||m=="type")&&S.stream.match(/^\s*\w/,!1)?(S.marked="keyword",m=="enum"?x(Q):m=="type"?x($r,ae("operator"),se,ae(";")):x(te("form"),qe,ae("{"),te("}"),zt,q,q)):T&&m=="namespace"?(S.marked="keyword",x(te("form"),re,he,q)):T&&m=="abstract"?(S.marked="keyword",x(he)):x(te("stat"),Oi):c=="switch"?x(te("form"),Xt,ae("{"),te("}","switch"),vt,zt,q,q,Ne):c=="case"?x(re,ae(":")):c=="default"?x(ae(":")):c=="catch"?x(te("form"),dt,Et,he,q,Ne):c=="export"?x(te("stat"),Rn,q):c=="import"?x(te("stat"),an,q):c=="async"?x(he):m=="@"?x(re,he):B(te("stat"),re,ae(";"),q)}function Et(c){if(c=="(")return x(bt,ae(")"))}function re(c,m){return ct(c,m,!1)}function _e(c,m){return ct(c,m,!0)}function Xt(c){return c!="("?B():x(te(")"),Lt,ae(")"),q)}function ct(c,m,z){if(S.state.fatArrowAt==S.stream.start){var N=z?bn:ce;if(c=="(")return x(dt,te(")"),ze(bt,")"),q,ae("=>"),N,Ne);if(c=="variable")return B(dt,qe,ae("=>"),N,Ne)}var E=z?It:ut;return be.hasOwnProperty(c)?x(E):c=="function"?x(mt,E):c=="class"||T&&m=="interface"?(S.marked="keyword",x(te("form"),Ui,q)):c=="keyword c"||c=="async"?x(z?_e:re):c=="("?x(te(")"),Lt,ae(")"),q,E):c=="operator"||c=="spread"?x(z?_e:re):c=="["?x(te("]"),Se,q,E):c=="{"?qt(Bt,"}",null,E):c=="quasi"?B(Ut,E):c=="new"?x(Ni(z)):x()}function Lt(c){return c.match(/[;\}\)\],]/)?B():B(re)}function ut(c,m){return c==","?x(Lt):It(c,m,!1)}function It(c,m,z){var N=z==!1?ut:It,E=z==!1?re:_e;if(c=="=>")return x(dt,z?bn:ce,Ne);if(c=="operator")return/\+\+|--/.test(m)||T&&m=="!"?x(N):T&&m=="<"&&S.stream.match(/^([^<>]|<[^<>]*>)*>\s*\(/,!1)?x(te(">"),ze(se,">"),q,N):m=="?"?x(re,ae(":"),E):x(E);if(c=="quasi")return B(Ut,N);if(c!=";"){if(c=="(")return qt(_e,")","call",N);if(c==".")return x(hr,N);if(c=="[")return x(te("]"),Lt,ae("]"),q,N);if(T&&m=="as")return S.marked="keyword",x(se,N);if(c=="regexp")return S.state.lastType=S.marked="operator",S.stream.backUp(S.stream.pos-S.stream.start-1),x(E)}}function Ut(c,m){return c!="quasi"?B():m.slice(m.length-2)!="${"?x(Ut):x(Lt,pr)}function pr(c){if(c=="}")return S.marked="string-2",S.state.tokenize=ht,x(Ut)}function ce(c){return at(S.stream,S.state),B(c=="{"?he:re)}function bn(c){return at(S.stream,S.state),B(c=="{"?he:_e)}function Ni(c){return function(m){return m=="."?x(c?Jr:_r):m=="variable"&&T?x(ot,c?It:ut):B(c?_e:re)}}function _r(c,m){if(m=="target")return S.marked="keyword",x(ut)}function Jr(c,m){if(m=="target")return S.marked="keyword",x(It)}function Oi(c){return c==":"?x(q,he):B(ut,ae(";"),q)}function hr(c){if(c=="variable")return S.marked="property",x()}function Bt(c,m){if(c=="async")return S.marked="property",x(Bt);if(c=="variable"||S.style=="keyword"){if(S.marked="property",m=="get"||m=="set")return x(Zr);var z;return T&&S.state.fatArrowAt==S.stream.start&&(z=S.stream.match(/^\s*:\s*/,!1))&&(S.state.fatArrowAt=S.stream.pos+z[0].length),x(Wt)}else{if(c=="number"||c=="string")return S.marked=M?"property":S.style+" property",x(Wt);if(c=="jsonld-keyword")return x(Wt);if(T&&me(m))return S.marked="keyword",x(Bt);if(c=="[")return x(re,$t,ae("]"),Wt);if(c=="spread")return x(_e,Wt);if(m=="*")return S.marked="keyword",x(Bt);if(c==":")return B(Wt)}}function Zr(c){return c!="variable"?B(Wt):(S.marked="property",x(mt))}function Wt(c){if(c==":")return x(_e);if(c=="(")return B(mt)}function ze(c,m,z){function N(E,U){if(z?z.indexOf(E)>-1:E==","){var fe=S.state.lexical;return fe.info=="call"&&(fe.pos=(fe.pos||0)+1),x(function(Oe,$e){return Oe==m||$e==m?B():B(c)},N)}return E==m||U==m?x():z&&z.indexOf(";")>-1?B(c):x(ae(m))}return function(E,U){return E==m||U==m?x():B(c,N)}}function qt(c,m,z){for(var N=3;N<arguments.length;N++)S.cc.push(arguments[N]);return x(te(m,z),ze(c,m),q)}function zt(c){return c=="}"?x():B(he,zt)}function $t(c,m){if(T){if(c==":")return x(se);if(m=="?")return x($t)}}function wn(c,m){if(T&&(c==":"||m=="in"))return x(se)}function en(c){if(T&&c==":")return S.stream.match(/^\s*\w+\s+is\b/,!1)?x(re,Hi,se):x(se)}function Hi(c,m){if(m=="is")return S.marked="keyword",x()}function se(c,m){if(m=="keyof"||m=="typeof"||m=="infer"||m=="readonly")return S.marked="keyword",x(m=="typeof"?_e:se);if(c=="variable"||m=="void")return S.marked="type",x(gt);if(m=="|"||m=="&")return x(se);if(c=="string"||c=="number"||c=="atom")return x(gt);if(c=="[")return x(te("]"),ze(se,"]",","),q,gt);if(c=="{")return x(te("}"),J,q,gt);if(c=="(")return x(ze(Ae,")"),Xr,gt);if(c=="<")return x(ze(se,">"),se);if(c=="quasi")return B(Ve,gt)}function Xr(c){if(c=="=>")return x(se)}function J(c){return c.match(/[\}\)\]]/)?x():c==","||c==";"?x(J):B(Ft,J)}function Ft(c,m){if(c=="variable"||S.style=="keyword")return S.marked="property",x(Ft);if(m=="?"||c=="number"||c=="string")return x(Ft);if(c==":")return x(se);if(c=="[")return x(ae("variable"),wn,ae("]"),Ft);if(c=="(")return B(rn,Ft);if(!c.match(/[;\}\)\],]/))return x()}function Ve(c,m){return c!="quasi"?B():m.slice(m.length-2)!="${"?x(Ve):x(se,Ce)}function Ce(c){if(c=="}")return S.marked="string-2",S.state.tokenize=ht,x(Ve)}function Ae(c,m){return c=="variable"&&S.stream.match(/^\s*[?:]/,!1)||m=="?"?x(Ae):c==":"?x(se):c=="spread"?x(Ae):B(se)}function gt(c,m){if(m=="<")return x(te(">"),ze(se,">"),q,gt);if(m=="|"||c=="."||m=="&")return x(se);if(c=="[")return x(se,ae("]"),gt);if(m=="extends"||m=="implements")return S.marked="keyword",x(se);if(m=="?")return x(se,ae(":"),se)}function ot(c,m){if(m=="<")return x(te(">"),ze(se,">"),q,gt)}function yt(){return B(se,Ke)}function Ke(c,m){if(m=="=")return x(se)}function Nn(c,m){return m=="enum"?(S.marked="keyword",x(Q)):B(qe,$t,xt,Ri)}function qe(c,m){if(T&&me(m))return S.marked="keyword",x(qe);if(c=="variable")return ue(m),x();if(c=="spread")return x(qe);if(c=="[")return qt(gr,"]");if(c=="{")return qt(tn,"}")}function tn(c,m){return c=="variable"&&!S.stream.match(/^\s*:/,!1)?(ue(m),x(xt)):(c=="variable"&&(S.marked="property"),c=="spread"?x(qe):c=="}"?B():c=="["?x(re,ae("]"),ae(":"),tn):x(ae(":"),qe,xt))}function gr(){return B(qe,xt)}function xt(c,m){if(m=="=")return x(_e)}function Ri(c){if(c==",")return x(Nn)}function On(c,m){if(c=="keyword b"&&m=="else")return x(te("form","else"),he,q)}function qr(c,m){if(m=="await")return x(qr);if(c=="(")return x(te(")"),mr,q)}function mr(c){return c=="var"?x(Nn,nn):c=="variable"?x(nn):B(nn)}function nn(c,m){return c==")"?x():c==";"?x(nn):m=="in"||m=="of"?(S.marked="keyword",x(re,nn)):B(re,nn)}function mt(c,m){if(m=="*")return S.marked="keyword",x(mt);if(c=="variable")return ue(m),x(mt);if(c=="(")return x(dt,te(")"),ze(bt,")"),q,en,he,Ne);if(T&&m=="<")return x(te(">"),ze(yt,">"),q,mt)}function rn(c,m){if(m=="*")return S.marked="keyword",x(rn);if(c=="variable")return ue(m),x(rn);if(c=="(")return x(dt,te(")"),ze(bt,")"),q,en,Ne);if(T&&m=="<")return x(te(">"),ze(yt,">"),q,rn)}function $r(c,m){if(c=="keyword"||c=="variable")return S.marked="type",x($r);if(m=="<")return x(te(">"),ze(yt,">"),q)}function bt(c,m){return m=="@"&&x(re,bt),c=="spread"?x(bt):T&&me(m)?(S.marked="keyword",x(bt)):T&&c=="this"?x($t,xt):B(qe,$t,xt)}function Ui(c,m){return c=="variable"?Hn(c,m):wt(c,m)}function Hn(c,m){if(c=="variable")return ue(m),x(wt)}function wt(c,m){if(m=="<")return x(te(">"),ze(yt,">"),q,wt);if(m=="extends"||m=="implements"||T&&c==",")return m=="implements"&&(S.marked="keyword"),x(T?se:re,wt);if(c=="{")return x(te("}"),kt,q)}function kt(c,m){if(c=="async"||c=="variable"&&(m=="static"||m=="get"||m=="set"||T&&me(m))&&S.stream.match(/^\s+#?[\w$\xa1-\uffff]/,!1))return S.marked="keyword",x(kt);if(c=="variable"||S.style=="keyword")return S.marked="property",x(kn,kt);if(c=="number"||c=="string")return x(kn,kt);if(c=="[")return x(re,$t,ae("]"),kn,kt);if(m=="*")return S.marked="keyword",x(kt);if(T&&c=="(")return B(rn,kt);if(c==";"||c==",")return x(kt);if(c=="}")return x();if(m=="@")return x(re,kt)}function kn(c,m){if(m=="!"||m=="?")return x(kn);if(c==":")return x(se,xt);if(m=="=")return x(_e);var z=S.state.lexical.prev,N=z&&z.info=="interface";return B(N?rn:mt)}function Rn(c,m){return m=="*"?(S.marked="keyword",x(Wn,ae(";"))):m=="default"?(S.marked="keyword",x(re,ae(";"))):c=="{"?x(ze(Un,"}"),Wn,ae(";")):B(he)}function Un(c,m){if(m=="as")return S.marked="keyword",x(ae("variable"));if(c=="variable")return B(_e,Un)}function an(c){return c=="string"?x():c=="("?B(re):c=="."?B(ut):B(Bn,Dt,Wn)}function Bn(c,m){return c=="{"?qt(Bn,"}"):(c=="variable"&&ue(m),m=="*"&&(S.marked="keyword"),x(vr))}function Dt(c){if(c==",")return x(Bn,Dt)}function vr(c,m){if(m=="as")return S.marked="keyword",x(Bn)}function Wn(c,m){if(m=="from")return S.marked="keyword",x(re)}function Se(c){return c=="]"?x():B(ze(_e,"]"))}function Q(){return B(te("form"),qe,ae("{"),te("}"),ze(Gt,"}"),q,q)}function Gt(){return B(qe,xt)}function yr(c,m){return c.lastType=="operator"||c.lastType==","||K.test(m.charAt(0))||/[,.]/.test(m.charAt(0))}function ft(c,m,z){return m.tokenize==de&&/^(?:operator|sof|keyword [bcd]|case|new|export|default|spread|[\[{}\(,;:]|=>)$/.test(m.lastType)||m.lastType=="quasi"&&/\{\s*$/.test(c.string.slice(0,c.pos-(z||0)))}return{startState:function(c){var m={tokenize:de,lastType:"sof",cc:[],lexical:new yn((c||0)-b,0,"block",!1),localVars:p.localVars,context:p.localVars&&new Ie(null,null,!1),indented:c||0};return p.globalVars&&typeof p.globalVars=="object"&&(m.globalVars=p.globalVars),m},token:function(c,m){if(c.sol()&&(m.lexical.hasOwnProperty("align")||(m.lexical.align=!1),m.indented=c.indentation(),at(c,m)),m.tokenize!=Te&&c.eatSpace())return null;var z=m.tokenize(c,m);return oe=="comment"?z:(m.lastType=oe=="operator"&&(le=="++"||le=="--")?"incdec":oe,V(m,z,oe,le,c))},indent:function(c,m){if(c.tokenize==Te||c.tokenize==ht)return h.Pass;if(c.tokenize!=de)return 0;var z=m&&m.charAt(0),N=c.lexical,E;if(!/^\s*else\b/.test(m))for(var U=c.cc.length-1;U>=0;--U){var fe=c.cc[U];if(fe==q)N=N.prev;else if(fe!=On&&fe!=Ne)break}for(;(N.type=="stat"||N.type=="form")&&(z=="}"||(E=c.cc[c.cc.length-1])&&(E==ut||E==It)&&!/^[,\.=+\-*:?[\(]/.test(m));)N=N.prev;C&&N.type==")"&&N.prev.type=="stat"&&(N=N.prev);var Oe=N.type,$e=z==Oe;return Oe=="vardef"?N.indented+(c.lastType=="operator"||c.lastType==","?N.info.length+1:0):Oe=="form"&&z=="{"?N.indented:Oe=="form"?N.indented+b:Oe=="stat"?N.indented+(yr(c,m)?C||b:0):N.info=="switch"&&!$e&&p.doubleIndentSwitch!=!1?N.indented+(/^(?:case|default)\b/.test(m)?b:2*b):N.align?N.column+($e?0:1):N.indented+($e?0:b)},electricInput:/^\s*(?:case .*?:|default:|\{|\})$/,blockCommentStart:w?null:"/*",blockCommentEnd:w?null:"*/",blockCommentContinue:w?null:" * ",lineComment:w?null:"//",fold:"brace",closeBrackets:"()[]{}''\"\"``",helperType:w?"json":"javascript",jsonldMode:M,jsonMode:w,expressionAllowed:ft,skipExpression:function(c){V(c,"atom","atom","true",new h.StringStream("",2,null))}}}),h.registerHelper("wordChars","javascript",/[\w$]/),h.defineMIME("text/javascript","javascript"),h.defineMIME("text/ecmascript","javascript"),h.defineMIME("application/javascript","javascript"),h.defineMIME("application/x-javascript","javascript"),h.defineMIME("application/ecmascript","javascript"),h.defineMIME("application/json",{name:"javascript",json:!0}),h.defineMIME("application/x-json",{name:"javascript",json:!0}),h.defineMIME("application/manifest+json",{name:"javascript",json:!0}),h.defineMIME("application/ld+json",{name:"javascript",jsonld:!0}),h.defineMIME("text/typescript",{name:"javascript",typescript:!0}),h.defineMIME("application/typescript",{name:"javascript",typescript:!0})})})()),Js.exports}Mc();document.addEventListener("DOMContentLoaded",function(){let y;try{y=localStorage.getItem("compomint-theme")}catch(p){console.warn("Couldn't access localStorage:",p)}const u=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches,h=y==="dark"||y===null&&u;h?(document.documentElement.classList.add("dark"),document.body.classList.add("dark-mode"),document.documentElement.setAttribute("data-theme","dark")):(document.documentElement.classList.remove("dark"),document.body.classList.remove("dark-mode"),document.documentElement.setAttribute("data-theme","light")),ne.addTmpls(`
    <template id="ui-ThemeSwitcher">
      ##
      status.isDarkMode = status.isDarkMode !== undefined ? status.isDarkMode : ${h};
      ##
      <div class="fixed bottom-4 right-4 z-50">
        <button 
          class="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-full shadow-lg flex items-center justify-center transition-colors duration-200"
          data-co-event="##:{
            click: function() {
              toggleTheme();
            }
          }##"
        >
          <svg id="light-icon" class="##=status.isDarkMode ? 'hidden' : 'block'## w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
          </svg>
          <svg id="dark-icon" class="##=status.isDarkMode ? 'block' : 'hidden'## w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16.95 6.343l-.707.707M6.343 6.343l-.707-.707"></path>
          </svg>
        </button>
      </div>
      ##
        // Apply initial theme based on status
        if (status.isDarkMode) {
          applyDarkMode();
        } else {
          applyLightMode();
        }
        
        // Toggle theme function
        function toggleTheme() {
          status.isDarkMode = !status.isDarkMode;
          
          // Save preference to localStorage
          try {
            localStorage.setItem('compomint-theme', status.isDarkMode ? 'dark' : 'light');
          } catch (e) {
            console.warn("Couldn't save theme preference:", e);
          }

          if (status.isDarkMode) {
            applyDarkMode();
          } else {
            applyLightMode();
          }
          
          // Refresh component to update UI
          component.refresh();
        }
        
        // Apply dark mode
        function applyDarkMode() {
          document.documentElement.classList.add('dark');
          document.body.classList.add('dark-mode');
          document.documentElement.setAttribute('data-theme', 'dark');
        }
        
        // Apply light mode
        function applyLightMode() {
          document.documentElement.classList.remove('dark');
          document.body.classList.remove('dark-mode');
          document.documentElement.setAttribute('data-theme', 'light');
        }
      ##
    </template>
  `);const f=dr.ui.ThemeSwitcher({});if(document.body.appendChild(f.element),window.matchMedia){const p=window.matchMedia("(prefers-color-scheme: dark)");p.addEventListener&&p.addEventListener("change",function(b){localStorage.getItem("compomint-theme")||(f.status.isDarkMode=b.matches,b.matches?(document.documentElement.classList.add("dark"),document.body.classList.add("dark-mode")):(document.documentElement.classList.remove("dark"),document.body.classList.remove("dark-mode")),f.refresh())})}});document.addEventListener("DOMContentLoaded",function(){function y(){const u=document.querySelectorAll("pre code");if(!u.length){setTimeout(y,100);return}u.forEach(function(h){let f=h.textContent;if(h.innerHTML!==f)return;const p={keyword:/\b(const|let|var|function|return|if|else|for|while|switch|case|break|continue|new|this|typeof|instanceof|null|undefined|true|false|try|catch|finally|throw|class|extends|import|export|from|as|async|await|yield)\b/g,compomintKeyword:/\b(data|status|component|i18n|compomint|tmpl)\b/g,string:/((['"])(?:\\.|[^\\])*?\2)|(`(?:\\.|[^\\])*?`)/g,comment:/(\/\/.*?$)|(\/\*[\s\S]*?\*\/)/gm,function:/\b([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(/g,number:/\b(\d+(?:\.\d+)?)\b/g,tag:/(&lt;[^>]*&gt;)/g,compomintTemplate:/(##[=%\-!*]?[\s\S]*?##)/g},b={keyword:"text-pink-500",compomintKeyword:"text-purple-400",string:"text-green-400",comment:"text-gray-500",function:"text-blue-400",number:"text-yellow-500",tag:"text-cyan-400",compomintTemplate:"text-orange-400"};f=f.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");for(const[C,M]of Object.entries(p))f=f.replace(M,function(w){if(C==="function"){const I=w.slice(0,-1);return`<span class="${b[C]}">${I}</span>(`}return`<span class="${b[C]}">${w}</span>`});h.innerHTML=f})}y(),setTimeout(y,500)});const Tc="https://compomint.dev",Pn=["en","ko","ja","zh"],Xe="en",Ec={en:"en_US",ko:"ko_KR",ja:"ja_JP",zh:"zh_CN"},vn={home:{slug:"",sectionId:"home",priority:"1.0",changefreq:"weekly",meta:{en:{title:"Compomint - Lightweight JavaScript Component Engine",description:"Compomint is a lightweight JavaScript template-based component engine for web applications with zero build step required."},ko:{title:"Compomint - 경량 JavaScript 컴포넌트 엔진",description:"Compomint는 별도 빌드 과정 없이 웹 애플리케이션을 구축할 수 있는 경량 JavaScript 템플릿 기반 컴포넌트 엔진입니다."},ja:{title:"Compomint - 軽量JavaScriptコンポーネントエンジン",description:"Compomintは、ビルド不要でWebアプリケーションを構築できる軽量JavaScriptテンプレートベースのコンポーネントエンジンです。"},zh:{title:"Compomint - 轻量级 JavaScript 组件引擎",description:"Compomint 是一个无需构建步骤即可构建 Web 应用的轻量级 JavaScript 模板组件引擎。"}}},features:{slug:"features",sectionId:"features",priority:"0.8",changefreq:"weekly",meta:{en:{title:"Features | Compomint Component Engine",description:"Explore Compomint features: lightweight footprint, template-based UI components, built-in i18n, state management, and event binding."},ko:{title:"주요 기능 | Compomint 컴포넌트 엔진",description:"초경량 번들, 템플릿 기반 UI 컴포넌트, 내장 다국어(i18n), 상태 관리 및 이벤트 바인딩 등 Compomint의 핵심 기능을 확인하세요."},ja:{title:"主な機能 | Compomint コンポーネントエンジン",description:"軽量フットプリント、テンプレートベースのUIコンポーネント、組み込みi18n、状態管理、イベントバインディングなどのCompomintの機能を紹介します。"},zh:{title:"核心特性 | Compomint 组件引擎",description:"了解 Compomint 的核心特性：轻量体积、模板驱动 UI 组件、内置国际化 (i18n)、状态管理与事件绑定。"}}},docs:{slug:"docs",sectionId:"documentation",priority:"0.9",changefreq:"weekly",meta:{en:{title:"Documentation | Compomint Component Engine",description:"Complete documentation for Compomint JavaScript component engine: API reference, template lifecycle, state management, and i18n."},ko:{title:"공식 문서 | Compomint 컴포넌트 엔진",description:"Compomint JavaScript 컴포넌트 엔진의 API 레퍼런스, 템플릿 생명주기, 상태 관리 및 다국어(i18n) 가이드를 확인하세요."},ja:{title:"ドキュメント | Compomint コンポーネントエンジン",description:"Compomint JavaScriptコンポーネントエンジンのAPIリファレンス、テンプレートライフサイクル、状態管理、i18nガイド。"},zh:{title:"官方文档 | Compomint 组件引擎",description:"Compomint JavaScript 组件引擎完整文档：API 参考、模板生命周期、状态管理与国际化指南。"}}},"vscode-extension":{slug:"vscode-extension",sectionId:"vscode-extension",priority:"0.7",changefreq:"monthly",meta:{en:{title:"VS Code Extension | Compomint",description:"Syntax highlighting, IntelliSense, and template preview support for .cmint files with the official Compomint VS Code extension."},ko:{title:"VS Code 확장 프로그램 | Compomint",description:"공식 Compomint VS Code 확장 프로그램으로 .cmint 파일의 구문 강조, 자동 완성 및 템플릿 미리보기를 사용해 보세요."},ja:{title:"VS Code 拡張機能 | Compomint",description:"公式Compomint VS Code拡張機能による.cmintファイルのシンタックスハイライト、補完、テンプレートプレビュー機能。"},zh:{title:"VS Code 扩展 | Compomint",description:"使用官方 Compomint VS Code 扩展，为 .cmint 文件提供语法高亮、智能提示和模板预览支持。"}}},installation:{slug:"installation",sectionId:"installation",priority:"0.8",changefreq:"weekly",meta:{en:{title:"Installation & Setup | Compomint",description:"Get started with Compomint in minutes via npm or CDN script tag. No complex bundler configuration required."},ko:{title:"설치 및 시작하기 | Compomint",description:"npm 설치 또는 CDN 스크립트 태그로 복잡한 번들러 설정 없이 몇 분 만에 Compomint를 시작하세요."},ja:{title:"インストールとセットアップ | Compomint",description:"npmまたはCDNスクリプトタグで複雑なバンドラー設定なしに数分でCompomintを始められます。"},zh:{title:"安装与快速开始 | Compomint",description:"通过 npm 或 CDN 脚本标签快速安装并上手 Compomint，无需复杂的打包器配置。"}}},architecture:{slug:"architecture",sectionId:"architecture",priority:"0.7",changefreq:"monthly",meta:{en:{title:"Architecture | Compomint Component Engine",description:"Understand Compomint's template-compiled component architecture, DOM event binding, and lightweight rendering pipeline."},ko:{title:"아키텍처 | Compomint 컴포넌트 엔진",description:"Compomint의 템플릿 컴파일 기반 컴포넌트 아키텍처, DOM 이벤트 바인딩 및 경량 렌더링 파이프라인을 살펴보세요."},ja:{title:"アーキテクチャ | Compomint コンポーネントエンジン",description:"Compomintのテンプレートコンパイル型コンポーネントアーキテクチャ、DOMイベントバインディング、軽量レンダリング設計。"},zh:{title:"架构设计 | Compomint 组件引擎",description:"深入了解 Compomint 的模板编译组件架构、DOM 事件绑定与轻量级渲染管线。"}}},syntax:{slug:"syntax",sectionId:"syntax",priority:"0.8",changefreq:"weekly",meta:{en:{title:"Template Syntax Guide | Compomint",description:"Learn Compomint template syntax: data interpolation, JavaScript blocks, nested components, event handlers, and i18n expressions."},ko:{title:"템플릿 문법 가이드 | Compomint",description:"데이터 바인딩, JavaScript 코드 블록, 중첩 컴포넌트, 이벤트 핸들러 및 i18n 표현식 등 Compomint 템플릿 문법을 알아보세요."},ja:{title:"テンプレート構文ガイド | Compomint",description:"データ補間、JavaScriptブロック、ネストコンポーネント、イベントハンドラ、i18n表現などCompomintテンプレート構文を解説。"},zh:{title:"模板语法指南 | Compomint",description:"学习 Compomint 模板语法：数据插值、JavaScript 代码块、嵌套组件、事件处理器与国际化表达式。"}}},examples:{slug:"examples",sectionId:"examples",priority:"0.9",changefreq:"weekly",meta:{en:{title:"Interactive Examples & Playground | Compomint",description:"Try live interactive Compomint examples: Counter, Todo List, Data Fetcher, Data Table, and multi-template apps right in your browser."},ko:{title:"인터랙티브 예제 & 플레이그라운드 | Compomint",description:"카운터, Todo 리스트, 데이터 페처, 데이터 테이블 등 다양한 Compomint 실전 예제를 브라우저에서 직접 실행해 보세요."},ja:{title:"インタラクティブ例 & プレイグラウンド | Compomint",description:"カウンター、Todoリスト、データフェッチャー、データテーブルなどCompomintの実践的なコードをブラウザ上で直接試せます。"},zh:{title:"交互式示例与演练场 | Compomint",description:"在浏览器中直接运行 Compomint 实时示例：计数器、待办列表、数据加载、数据表格与多模板应用。"}}},integrations:{slug:"integrations",sectionId:"integrations",priority:"0.8",changefreq:"weekly",meta:{en:{title:"React & Vue Integrations | Compomint",description:"Use Compomint templates seamlessly inside React, Vue, and existing JavaScript applications with live interactive integration demos."},ko:{title:"React & Vue 통합 가이드 | Compomint",description:"React, Vue 및 기존 JavaScript 프로젝트 안에서 Compomint 템플릿을 함께 사용하는 방법과 라이브 데모를 확인하세요."},ja:{title:"React & Vue 統合ガイド | Compomint",description:"ReactやVue、既存のJavaScriptプロジェクト内でCompomintテンプレートをシームレスに活用する方法とライブデモ。"},zh:{title:"React 与 Vue 集成指南 | Compomint",description:"了解如何在 React、Vue 及现有 JavaScript 项目中无缝集成 Compomint 模板，并体验交互式示例。"}}},"ai-training-data":{slug:"ai-training-data",sectionId:"ai-training-data",priority:"0.7",changefreq:"monthly",meta:{en:{title:"AI Coding Guides & LLM Reference | Compomint",description:"Download structured Compomint coding guides optimized for AI coding assistants and LLMs."},ko:{title:"AI 코딩 가이드 & LLM 레퍼런스 | Compomint",description:"AI 코딩 어시스턴트와 LLM에 최적화된 Compomint 코딩 가이드 문서를 다운로드하고 활용해 보세요."},ja:{title:"AIコーディングガイド & LLMリファレンス | Compomint",description:"AIコーディングアシスタントやLLM向けに最適化されたCompomintコーディングガイドをダウンロードできます。"},zh:{title:"AI 编程指南与 LLM 参考 | Compomint",description:"下载专为 AI 编程助手与大语言模型优化的 Compomint 编码指南文档。"}}},tutorial:{slug:"tutorial",sectionId:null,isDedicatedPage:!0,priority:"0.9",changefreq:"weekly",meta:{en:{title:"Interactive Tutorial | Compomint",description:"Step-by-step interactive Compomint tutorial: create your first template, bind data, manage component state, and build dynamic UIs."},ko:{title:"인터랙티브 튜토리얼 | Compomint",description:"첫 번째 템플릿 작성부터 데이터 바인딩, 상태 관리, 동적 UI 구축까지 단계별로 배우는 Compomint 인터랙티브 튜토리얼."},ja:{title:"インタラクティブ・チュートリアル | Compomint",description:"最初のテンプレート作成からデータバインディング、状態管理、動的UI構築まで段階的に学べるCompomintチュートリアル。"},zh:{title:"交互式教程 | Compomint",description:"循序渐进学习 Compomint：从创建第一个模板、数据绑定、状态管理到构建动态 UI。"}}}},Ba={home:"home",features:"features",documentation:"docs",docs:"docs","vscode-extension":"vscode-extension",installation:"installation",architecture:"architecture",syntax:"syntax",examples:"examples",integrations:"integrations","ai-training-data":"ai-training-data",tutorial:"tutorial"},Wa=Object.entries(vn).reduce((y,[u,h])=>(y[h.slug]=u,y),{});Wa.documentation="docs";function Yr(y="home",u=Xe){const h=Pn.includes(u)?u:Xe,f=vn[y]||vn.home,p=[];return h!==Xe&&p.push(h),f.slug&&p.push(f.slug),p.length===0?"/":`/${p.join("/")}/`}function Oa(y="home",u=Xe){return`${Tc}${Yr(y,u)}`}function Lc(y="home",u=Xe){const h=Pn.includes(u)?u:Xe,f=vn[y]||vn.home;return f.meta[h]||f.meta[Xe]}function jn(y=window.location){const h=(y.pathname||"/").replace(/\/index\.html$/i,"").split("/").filter(Boolean);let f=null,p=!1,b=!1;h.length>0&&Pn.includes(h[0])&&(f=h.shift(),p=!0);let C="home";if(h.length>0){const T=h[0].replace(/\.html$/i,"");Wa[T]&&(C=Wa[T])}const w=new URLSearchParams(y.search||"").get("lang");w&&Pn.includes(w)&&(f=w,p=!0,b=!0);const I=(y.hash||"").replace(/^#/,"");return I&&Ba[I]&&(C=Ba[I],b=!0),f||(f=Xe),{lang:f,routeKey:C,hasExplicitLang:p,hadLegacyQueryOrHash:b}}function ur(y="home",u=Xe){const h=Pn.includes(u)?u:Xe,f=vn[y]?y:"home",p=Lc(f,h),b=Oa(f,h);document.documentElement.lang=h,document.title=p.title;const C=(M,w,I)=>{const T=document.querySelector(M);T&&T.setAttribute(w,I)};C('meta[name="description"]',"content",p.description),C('link[rel="canonical"]',"href",b),C('meta[property="og:url"]',"content",b),C('meta[property="og:title"]',"content",p.title),C('meta[property="og:description"]',"content",p.description),C('meta[property="og:locale"]',"content",Ec[h]||"en_US"),C('meta[name="twitter:url"]',"content",b),C('meta[name="twitter:title"]',"content",p.title),C('meta[name="twitter:description"]',"content",p.description),Pn.forEach(M=>{C(`link[rel="alternate"][hreflang="${M}"]`,"href",Oa(f,M))}),C('link[rel="alternate"][hreflang="x-default"]',"href",Oa(f,Xe))}function ji(y,u="smooth"){const h=vn[y];if(!h||y==="home")return window.scrollTo({top:0,behavior:u}),!0;if(!h.sectionId)return!1;const f=document.getElementById(h.sectionId);return f?(window.scrollTo({top:Math.max(0,f.offsetTop-70),behavior:u}),!0):!1}function Pi(y="home",u=document.documentElement.lang||Xe,{replace:h=!1,scrollBehavior:f="smooth"}={}){const p=Pn.includes(u)?u:Xe,b=vn[y]?y:"home",C=document.documentElement.lang||Xe,M=Yr(b,p);if(window.location.pathname!==M||window.location.search||window.location.hash){const w={routeKey:b,lang:p};h?window.history.replaceState(w,"",M):window.history.pushState(w,"",M)}window.currentRouteKey=b;try{localStorage.setItem("compomint-lang",p)}catch{}ur(b,p),b==="tutorial"?typeof window.showPage=="function"&&window.currentPage!=="tutorial"?window.showPage("tutorial",{skipHistory:!0}):C!==p&&typeof window.showPage=="function"&&window.showPage("tutorial",{skipHistory:!0}):(typeof window.showPage=="function"&&window.currentPage!=="home"&&window.showPage("home",{skipHistory:!0}),C!==p&&window.appLayout&&typeof window.appLayout.changeI18n=="function"&&window.appLayout.changeI18n(),setTimeout(()=>{ji(b,f)},60)),window.dispatchEvent(new CustomEvent("compomint:routechange",{detail:{routeKey:b,lang:p,path:M}}))}window.compomintRouter={buildRoutePath:Yr,parseCurrentUrl:jn,navigateTo:Pi,updateRouteMetaTags:ur,scrollToRouteSection:ji,getCurrentLang:()=>document.documentElement.lang||Xe,getCurrentRouteKey:()=>window.currentRouteKey||jn().routeKey};window.updateMetaTags=function(){const{routeKey:y}=jn(),u=document.documentElement.lang||Xe;ur(window.currentRouteKey||y,u)};document.addEventListener("DOMContentLoaded",function(){ne.addI18ns({app:{"page-title":{en:"Compomint - Lightweight Component Engine",ko:"Compomint - 경량 컴포넌트 엔진",ja:"Compomint - 軽量コンポーネントエンジン",zh:"Compomint - 轻量级组件引擎"},"meta-description":{en:"Compomint is a lightweight JavaScript template-based component engine for web applications",ko:"Compomint는 웹 애플리케이션을 위한 경량 JavaScript 템플릿 기반 컴포넌트 엔진입니다",ja:"Compomintは、Webアプリケーション向けの軽量JavaScriptテンプレートベースコンポーネントエンジンです",zh:"Compomint是一个用于Web应用程序的轻量级JavaScript模板组件引擎"},"og-image-alt":{en:"Compomint logo and code example screen",ko:"Compomint 로고 및 코드 예제 화면",ja:"Compomintロゴとコード例の画面",zh:"Compomint标志和代码示例屏幕"},examplesTitle:{en:"Code Examples",ko:"코드 예제",ja:"コード例",zh:"代码示例"}}});function y(){const{lang:u,routeKey:h}=jn();window.currentRouteKey=h,document.documentElement.lang=u;try{localStorage.setItem("compomint-lang",u)}catch(f){console.warn("Failed to save language preference to localStorage:",f)}ur(h,u)}y()});const Ic=`<!-- Main App Layout -->
<template id="app-Layout">
  ##
  // Refresh for adapt i18n

  component.changeI18n = () => {
    if (data.hero) data.hero.refresh();
    if (data.kurukonaShowcase) data.kurukonaShowcase.refresh();
    else if (data.zidexShowcase) data.zidexShowcase.refresh();
    if (data.aiTrainingData) data.aiTrainingData.refresh();
    if (data.header) data.header.refresh();
    if (data.features) data.features.refresh();
    if (data.vscodeExtension) data.vscodeExtension.refresh();
    if (data.architecture) data.architecture.refresh();
    if (data.syntax) data.syntax.refresh();
    if (data.installation) data.installation.refresh();

    if (data.examples) data.examples.refresh();
    if (data.integrations) data.integrations.refresh();
    if (data.advancedExamples) data.advancedExamples.refresh();

    if (data.documentation) data.documentation.refresh();
    if (data.footer) data.footer.refresh();
  }
  ##
  <div class="app-Layout min-h-screen flex flex-col">
    ##%data.header##
    <main class="flex-grow">
      ##%data.hero##
      ##%data.kurukonaShowcase || data.zidexShowcase##
      ##%data.aiTrainingData##
      ##%data.features##
      ##%data.documentation##
      ##%data.vscodeExtension##
      ##%data.installation##
      ##%data.architecture##
      ##%data.syntax##
      ##%data.examples##
      ##%data.integrations##
      ##%data.advancedExamples##
    </main>
    ##%data.footer##
  </div>
</template>`,zc=`<!-- Header Component -->
<template id="layout-Header">
  ##!
    compomint.addI18ns({
      'layout-Header': {
        'home': {
          'en': 'Home',
          'ko': '홈',
          'ja': 'ホーム',
          'zh': '首页'
        },
        'features': {
          'en': 'Features',
          'ko': '특징',
          'ja': '機能',
          'zh': '特性'
        },
        'vscode': {
          'en': 'VSCode',
          'ko': 'VSCode',
          'ja': 'VSCode',
          'zh': 'VSCode'
        },
        'examples': {
          'en': 'Examples',
          'ko': '예제',
          'ja': '例',
          'zh': '示例'
        },
        'integrations': {
          'en': 'Integrations',
          'ko': '통합',
          'ja': '統合',
          'zh': '集成'
        },
        'documentation': {
          'en': 'Documentation',
          'ko': '문서',
          'ja': 'ドキュメント',
          'zh': '文档'
        }
      }
    });
  ##
  ##
    const currentLang = document.documentElement.lang || 'en';
    const routeHref = (routeKey) =>
      window.compomintRouter ? window.compomintRouter.buildRoutePath(routeKey, currentLang) : '/';

    // Mobile menu state
    status.mobileMenuOpen = status.mobileMenuOpen || false;

    function toggleMobileMenu() {
      status.mobileMenuOpen = !status.mobileMenuOpen;
      component.refresh();
    }

    function closeMobileMenu() {
      if (status.mobileMenuOpen) {
        status.mobileMenuOpen = false;
        component.refresh();
      }
    }

    // Scroll spy functionality
    status.activeSection = status.activeSection || 'home';

    function updateActiveSection() {
      const sections = ['home', 'features', 'documentation', 'vscode-extension', 'examples', 'integrations'];
      const scrollPosition = window.scrollY + 100; // Offset for header height

      let currentSection = 'home';

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element && element.offsetTop <= scrollPosition) {
          currentSection = sectionId;
        }
      }

      if (currentSection !== status.activeSection) {
        status.activeSection = currentSection;
        component.refresh();
      }
    }

    // Throttled scroll handler
    let scrollTimeout;
    function handleScroll() {
      if (scrollTimeout) return;
      scrollTimeout = setTimeout(() => {
        updateActiveSection();
        scrollTimeout = null;
      }, 100);
    }

    function handleRouteChange() {
      setTimeout(updateActiveSection, 120);
      closeMobileMenu();
    }

    // Add scroll & route listeners
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('compomint:routechange', handleRouteChange);

    // Clean up on component removal
    component.onRemove = function() {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('compomint:routechange', handleRouteChange);
    };

    // Initial check
    setTimeout(updateActiveSection, 500);
  ##
  <header class="layout-Header bg-white shadow-sm sticky top-0 z-50 dark:bg-gray-800">
    <div class="container mx-auto px-4 py-3">
      <div class="flex justify-between items-center">
        <!-- Logo -->
        <a href="##=routeHref('home')##" class="flex items-center space-x-2">
          <picture>
            <source srcset="/img/icon-32w.webp 32w, /img/icon-64w.webp 64w" type="image/webp">
            <img src="/img/icon-32w.png"
                 srcset="/img/icon-32w.png 32w, /img/icon-64w.png 64w"
                 alt="Compomint Logo"
                 class="w-8 h-8 logo-primary"
                 loading="eager">
          </picture>
          <span class="text-xl font-bold text-indigo-600 dark:text-indigo-400">Compomint</span>
        </a>

        <!-- Mobile Menu Button -->
        <button
          class="md:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400"
          data-co-event="##:{click: toggleMobileMenu}##"
          aria-label="Toggle menu">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            ##=status.mobileMenuOpen
              ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>'
              : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>'##
          </svg>
        </button>

        <!-- Desktop Navigation -->
        <nav class="hidden md:block">
          <ul class="flex items-center space-x-6 text-sm lg:text-base text-gray-600 dark:text-gray-300">
            <li>
              <a href="##=routeHref('home')##" class="block py-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 ##=status.activeSection === 'home' ? 'text-indigo-600 dark:text-indigo-400 font-medium' : ''##">
                ##=i18n.home##
              </a>
            </li>
            <li>
              <a href="##=routeHref('features')##" class="block py-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 ##=status.activeSection === 'features' ? 'text-indigo-600 dark:text-indigo-400 font-medium' : ''##">
                ##=i18n.features##
              </a>
            </li>
            <li>
              <a href="##=routeHref('docs')##" class="block py-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 ##=status.activeSection === 'documentation' ? 'text-indigo-600 dark:text-indigo-400 font-medium' : ''##">
                ##=i18n.documentation##
              </a>
            </li>
            <li>
              <a href="##=routeHref('vscode-extension')##" class="block py-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 ##=status.activeSection === 'vscode-extension' ? 'text-indigo-600 dark:text-indigo-400 font-medium' : ''##">
                ##=i18n.vscode##
              </a>
            </li>
            <li>
              <a href="##=routeHref('examples')##" class="block py-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 ##=status.activeSection === 'examples' ? 'text-indigo-600 dark:text-indigo-400 font-medium' : ''##">
                ##=i18n.examples##
              </a>
            </li>
            <li>
              <a href="##=routeHref('integrations')##" class="block py-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 ##=status.activeSection === 'integrations' ? 'text-indigo-600 dark:text-indigo-400 font-medium' : ''##">
                ##=i18n.integrations##
              </a>
            </li>
            <li>
              <a href="https://github.com/kurukona/compomint" target="_blank" rel="noopener"
                 class="flex items-center space-x-1 py-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd"></path>
                </svg>
                <span>GitHub</span>
              </a>
            </li>
            <li>
              ##%tmpl.ui.LanguageSwitcher({})##
            </li>
          </ul>
        </nav>
      </div>

      <!-- Mobile Navigation Menu -->
      <nav class="md:hidden ##=status.mobileMenuOpen ? 'block' : 'hidden'## mt-4 pb-2">
        <ul class="flex flex-col space-y-2 text-gray-600 dark:text-gray-300">
          <li>
            <a href="##=routeHref('home')##"
               data-co-event="##:{click: closeMobileMenu}##"
               class="block py-3 px-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 ##=status.activeSection === 'home' ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-medium' : ''##">
              ##=i18n.home##
            </a>
          </li>
          <li>
            <a href="##=routeHref('features')##"
               data-co-event="##:{click: closeMobileMenu}##"
               class="block py-3 px-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 ##=status.activeSection === 'features' ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-medium' : ''##">
              ##=i18n.features##
            </a>
          </li>
          <li>
            <a href="##=routeHref('docs')##"
               data-co-event="##:{click: closeMobileMenu}##"
               class="block py-3 px-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 ##=status.activeSection === 'documentation' ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-medium' : ''##">
              ##=i18n.documentation##
            </a>
          </li>
          <li>
            <a href="##=routeHref('vscode-extension')##"
               data-co-event="##:{click: closeMobileMenu}##"
               class="block py-3 px-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 ##=status.activeSection === 'vscode-extension' ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-medium' : ''##">
              ##=i18n.vscode##
            </a>
          </li>
          <li>
            <a href="##=routeHref('examples')##"
               data-co-event="##:{click: closeMobileMenu}##"
               class="block py-3 px-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 ##=status.activeSection === 'examples' ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-medium' : ''##">
              ##=i18n.examples##
            </a>
          </li>
          <li>
            <a href="##=routeHref('integrations')##"
               data-co-event="##:{click: closeMobileMenu}##"
               class="block py-3 px-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200 ##=status.activeSection === 'integrations' ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-medium' : ''##">
              ##=i18n.integrations##
            </a>
          </li>
          <li>
            <a href="https://github.com/kurukona/compomint" target="_blank" rel="noopener"
               class="flex items-center space-x-2 py-3 px-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd"></path>
              </svg>
              <span>GitHub</span>
            </a>
          </li>
          <li class="pt-2 border-t border-gray-200 dark:border-gray-700">
            <div class="px-4 py-2">
              ##%tmpl.ui.LanguageSwitcher({})##
            </div>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>`,Dc=`<!-- Footer -->
<template id="layout-Footer">
  ##!
    compomint.addI18ns({
      'layout-Footer': {
        'links_section': {
          'en': 'Links',
          'ko': '링크',
          'ja': 'リンク',
          'zh': '链接'
        },
        'contact_section': {
          'en': 'Contact',
          'ko': '연락처',
          'ja': 'お問い合わせ',
          'zh': '联系我们'
        },
        'license_text': {
          'en': 'Available under MIT License.',
          'ko': 'MIT 라이센스에 따라 사용 가능합니다.',
          'ja': 'MITライセンスの下で利用可能です.',
          'zh': '根据MIT许可证可用.'
        },
        'manage_cookies': {
          'en': 'Manage Cookies',
          'ko': '쿠키 관리',
          'ja': 'クッキー管理',
          'zh': '管理Cookie'
        },
        links: {
          home: {
            en: "Home",
            ko: "홈",
            ja: "ホーム",
            zh: "首页",
          },
          features: {
            en: "Features",
            ko: "특징",
            ja: "機能",
            zh: "特性",
          },
          examples: {
            en: "Examples",
            ko: "예제",
            ja: "例",
            zh: "示例",
          },
          docs: {
            en: "Documentation",
            ko: "문서",
            ja: "ドキュメント",
            zh: "文档",
          },
        },
      }
    });
  ##
  ##
    const cookieConsent = tmpl.ui.CookieConsent({});
    const currentLang = document.documentElement.lang || 'en';
    const routeHref = (routeKey) =>
      window.compomintRouter ? window.compomintRouter.buildRoutePath(routeKey, currentLang) : '/';
    
    // Default footer data if not provided
    const footerData = {
      description: data.description || compomint.i18n.footer?.description("Compomint is a lightweight JavaScript framework for creating web applications with a component-based architecture."),
      links: data.links || [
        { label: i18n.links.home("Home"), url: routeHref("home") },
        { label: i18n.links.features("Features"), url: routeHref("features") },
        { label: i18n.links.examples("Examples"), url: routeHref("examples") },
        { label: i18n.links.docs("Documentation"), url: routeHref("docs") },
        { label: "GitHub", url: "https://github.com/kurukona/compomint" }
      ],
      email: data.email || "support@kurukona.net",
      github: data.github || "kurukona/compomint",
      year: data.year || new Date().getFullYear(),
      copyright: data.copyright || "Compomint"
    };
  ##
  
  <footer class="layout-Footer bg-gray-800 text-gray-300 py-12">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div class="flex items-center space-x-2 mb-6">
            <picture>
              <source srcset="/img/icon-32w.webp 32w, /img/icon-64w.webp 64w" type="image/webp">
              <img src="/img/icon-32w.png" 
                   srcset="/img/icon-32w.png 32w, /img/icon-64w.png 64w"
                   alt="Compomint Logo" 
                   class="w-8 h-8 logo-light"
                   loading="lazy">
            </picture>
            <span class="text-xl font-bold text-white">Compomint</span>
          </div>
          <p class="text-gray-400">##=footerData.description##</p>
        </div>
        
        <div>
          <h3 class="text-lg font-semibold mb-4 text-white">##=i18n.links_section('Links')##</h3>
          <ul class="space-y-2">
            ##footerData.links.forEach(link => {##
              <li>
                <a href="##=link.url##" class="hover:text-indigo-300 transition-colors duration-200">
                  ##=link.label##
                </a>
              </li>
            ##})##
          </ul>
        </div>
        
        <div>
          <h3 class="text-lg font-semibold mb-4 text-white">##=i18n.contact_section('Contact')##</h3>
          <ul class="space-y-2">
            <li class="flex items-center space-x-2">
              <svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
              <a href="mailto:##=footerData.email##" class="hover:text-indigo-300 transition-colors duration-200">
                ##=footerData.email##
              </a>
            </li>
            <li class="flex items-center space-x-2">
              <svg class="w-5 h-5 text-indigo-400" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd"></path>
              </svg>
              <a href="https://github.com/##=footerData.github##" target="_blank" rel="noopener" class="hover:text-indigo-300 transition-colors duration-200">
                ##=footerData.github##
              </a>
            </li>
          </ul>
          <ul class="space-y-2 pt-16">
            <li class="flex items-center space-x-2">
              <button data-co-event="##:{click: cookieConsent.openCookieBanner}##" class="hover:text-indigo-300 transition-colors duration-200">##=i18n.manage_cookies('Manage Cookies')##</button>
            </li>
          </ul>
        </div>
      </div>
      
      <div class="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400">
        <p>© ##=footerData.year## ##=footerData.copyright##. ##=i18n.license_text('Available under MIT License.')##</p>
      </div>
    </div>
  </footer>
  
  <!-- Cookie Consent Component -->
  ##%cookieConsent##
</template>`,jc=`<!-- Hero Section -->
<template id="section-Hero">
  ##!
    compomint.addI18ns({
      'section-Hero': {
        'title': {
          'en': 'How to Create Web Components Easily',
          'ko': '웹 컴포넌트를 간단하게 만드는 방법',
          'ja': 'Webコンポーネントを簡単に作成する方法',
          'zh': '如何轻松创建Web组件'
        },
        'subtitle': {
          'en': 'Compomint is a lightweight JavaScript framework that provides a template-based component system.',
          'ko': 'Compomint는 템플릿 기반 컴포넌트 시스템을 제공하는 경량 JavaScript 프레임워크입니다.',
          'ja': 'Compomintは、テンプレートベースのコンポーネントシステムを提供する軽量JavaScriptフレームワークです。',
          'zh': 'Compomint是一个轻量级JavaScript框架，提供基于模板的组件系统。'
        },
        'getStarted': {
          'en': 'Get Started',
          'ko': '시작하기',
          'ja': '始めましょう',
          'zh': '开始使用'
        }
      }
    });
  ##
  <section id="home" class="section-Hero bg-gradient-to-br from-indigo-500 to-purple-600 text-white py-12 md:py-20">
    <div class="container mx-auto px-4 flex flex-col md:flex-row items-center">
      <div class="md:w-1/2 mb-8 md:mb-0">
        <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight">
          ##=i18n.title##
        </h1>
        <p class="text-lg sm:text-xl md:text-2xl mb-6 md:mb-8 text-indigo-100">
          ##=i18n.subtitle##
        </p>
        <div class="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <a href="##=window.compomintRouter ? window.compomintRouter.buildRoutePath('docs', document.documentElement.lang || 'en') : '/docs/'##" class="bg-white text-indigo-600 dark:text-indigo-400 px-6 py-3 rounded-lg font-medium text-center hover:bg-gray-100 transition-colors duration-200 min-h-[48px] flex items-center justify-center">
            ##=i18n.getStarted##
          </a>
          <a href="https://github.com/kurukona/compomint" class="border-2 border-white text-white px-6 py-3 rounded-lg font-medium text-center hover:bg-white/10 transition-colors duration-200 min-h-[48px] flex items-center justify-center">
            GitHub
          </a>
        </div>
      </div>
      <div class="md:w-1/2 md:pl-6 lg:pl-10 w-full">
        <div class="bg-white rounded-xl shadow-2xl overflow-hidden text-gray-800">
          <div class="bg-gray-800 px-3 py-2 flex items-center space-x-2">
            <div class="flex space-x-1">
              <div class="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500"></div>
              <div class="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500"></div>
              <div class="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500"></div>
            </div>
            <div class="text-gray-400 text-xs sm:text-sm">example.html</div>
          </div>
          <pre class="p-3 sm:p-4 text-xs sm:text-sm font-mono overflow-x-auto"><code>&lt;template id="hello-world"&gt;
  &lt;style id="style-hello-world"&gt;
    .hello-world {
      color: ##=data.color || 'black'##
    }
  &lt;/style&gt;
  &lt;div class="hello-world"&gt;
    &lt;h1&gt;##=data.title || 'Hello'##&lt;/h1&gt;
    &lt;p&gt;##=data.message##&lt;/p&gt;
  &lt;/div&gt;
&lt;/template&gt;

// Create and use component
const hello = compomint.tmpl('hello-world')({
  title: 'Hello Compomint!',
  message: 'Easy and simple',
  color: '#4F46E5'
});

document.body.appendChild(hello.element);</code></pre>
        </div>
      </div>
    </div>
  </section>
</template>`,Pc=`<!-- Showcase Section (KuruKona, IKUMAP, ZEVMAP & Kurukona Tools) -->
<template id="section-KurukonaShowcase">
  ##!
    compomint.addI18ns({
      'section-KurukonaShowcase': {
        'title': { 'en': 'Built with Compomint', 'ko': 'Compomint로 만들어진 서비스', 'ja': 'Compomintで構築されたサービス', 'zh': '使用Compomint构建的服务' },
        'subtitle': { 'en': 'Real-world production services powered by Compomint', 'ko': '실제 글로벌 프로덕션에서 서비스 중인 Compomint 기반 웹 애플리케이션', 'ja': '実際のグローバル本番環境で稼働するCompomintベースのサービス', 'zh': '在实际全球生产环境中运行的Compomint驱动服务' },

        // KuruKona i18n
        'appTitle': { 'en': 'KuruKona — All-in-One Event Management Platform', 'ko': 'KuruKona (くるこな) — 올인원 모임·이벤트 관리 플랫폼', 'ja': 'くるこな (KuruKona) — オールインワン・イベント管理プラットフォーム', 'zh': 'KuruKona — 一站式活动与聚会综合管理平台' },
        'appSubtitle': { 'en': 'Smart RSVP, Meeting Polls, Shift Timetables & Bill Splitting', 'ko': '출결 확인·일정 투표·타임테이블 시프트·스마트 N분의1 정산', 'ja': '出欠確認・日程投票・タイムテーブル・スマート割り勘', 'zh': '出勤确认·日程投票·轮班排表·智能差额AA' },
        'appDesc': {
          'en': 'KuruKona is an all-in-one event platform built entirely with Compomint. It features 4 powerful micro-apps (Kurukona, Itsukuru, Itsudare, Pattowari) showcasing fast reactivity, zero-build templates, and seamless 4-language i18n support.',
          'ko': 'KuruKona는 100% Compomint로 프론트엔드가 구축된 올인원 이벤트 플랫폼입니다. 출결/사진공유(Kurukona), 일정투표(Itsukuru), 시프트조정(Itsudare), 스마트정산(Pattowari) 등 4대 핵심 앱을 통해 가볍고 빠른 반응형 웹을 구현했습니다.',
          'ja': 'KuruKonaはCompomintでフロントエンドが完全に構築されたイベント管理プラットフォームです。出欠・写真共有（くるこな）、日程投票（いつくる）、シフト管理（いつだれ）、スマート割り勘（パッと割り）の4大アプリを備えています。',
          'zh': 'KuruKona是完全基于Compomint构建前端的一站式活动平台。包含出勤相册(Kurukona)、日程投票(Itsukuru)、分工时间表(Itsudare)与智能差额分摊(Pattowari)四大核心微应用，展现了极速响应与多语言实力。'
        },
        'visitSite': { 'en': 'Visit KuruKona Platform', 'ko': 'KuruKona 웹사이트 방문', 'ja': 'KuruKona Webサイトを訪問', 'zh': '访问KuruKona平台' },
        'app1': { 'en': 'Kurukona: RSVP & Photos', 'ko': 'くるこな: 출결 & 사진공유', 'ja': 'くるこな: 出欠・アルバム', 'zh': 'Kurukona: 出勤与相册' },
        'app2': { 'en': 'Itsukuru: Instant Polls', 'ko': 'いつくる: 로그인 없는 투표', 'ja': 'いつくる: ログイン不要日程投票', 'zh': 'Itsukuru: 免登录日程投票' },
        'app3': { 'en': 'Itsudare: Shifts & Roles', 'ko': 'いつだれ: 타임테이블 시프트', 'ja': 'いつだれ: タイムテーブル・シフト', 'zh': 'Itsudare: 轮班排表分工' },
        'app4': { 'en': 'Pattowari: Smart Splitting', 'ko': 'パッと割り: 스마트 N분의1 정산', 'ja': 'パッと割り: スマート傾斜精算', 'zh': 'Pattowari: 智能AA制精算' },

        // IKUMAP i18n
        'ikumapTitle': {
          'en': 'IKUMAP — Universal Map & Field History Platform',
          'ko': 'IKUMAP (いくまっぷ) — 차세대 범용 지도 협업·방문 관리 플랫폼',
          'ja': 'いくまっぷ (IKUMAP) — 次世代ユニバーサルマップ協業・訪問履歴管理プラットフォーム',
          'zh': 'IKUMAP — 次世代通用地图协作与拜访历史管理平台'
        },
        'ikumapSubtitle': {
          'en': 'Area Polygons, Multi-Unit Tracking & Dynamic Form Workflows',
          'ko': '다각형 구역 분할·건물 호실별 방문 이력·노코드 동적 폼',
          'ja': '階層ポリゴンエリア・号室別訪問履歴・ノーコード動的フォーム',
          'zh': '多边形网格分区·建筑单元拜访追踪·无代码动态表单'
        },
        'ikumapDesc': {
          'en': 'IKUMAP is a universal map-based collaboration and visit-history tracking platform built with Compomint. Designed for field operations, facility inspection, maintenance, and community care, it delivers snappy real-time map interactions, multi-unit building visit logs, and customizable dynamic form schemas with native 4-language support.',
          'ko': 'IKUMAP(いくまっぷ)은 Compomint로 프론트엔드가 구축된 차세대 범용 지도 협업 및 방문 이력 관리 플랫폼입니다. 현장 영업, 시설 점검, 설비 보수, 방문 돌봄 등 다양한 현장 활동을 위해 지도 기반의 다각형(Polygon) 영역 관리, 건물 호실(Unit)별 방문 이력 추적, 노코드 동적 입력 폼, LINE 간편 로그인을 지원합니다.',
          'ja': 'いくまっぷ(IKUMAP)はCompomintでフロントエンドが構築された次世代ユニバーサルマップ協業・訪問履歴管理プラットフォームです。フィールド営業、設備点検、保守、訪問介護などの現場活動向けに、階層型ポリゴンエリア管理、建物号室別の訪問履歴、ノーコード動的フォーム、LINE連携を提供します。',
          'zh': 'IKUMAP是完全基于Compomint构建前端的新一代通用地图协作与拜访历史管理平台。专为外勤销售、设施巡检、设备运维与社区看护打造，支持层级多边形区域划分、建筑单元级拜访记录、无代码动态表单定制与LINE便捷登录。'
        },
        'visitIkumapSite': {
          'en': 'Visit IKUMAP Platform',
          'ko': 'IKUMAP 웹사이트 방문',
          'ja': 'IKUMAP Webサイトを訪問',
          'zh': '访问IKUMAP平台'
        },
        'ikuApp1': {
          'en': 'Places & Multi-Unit Tracking',
          'ko': '장소 및 호실(Unit)별 이력 관리',
          'ja': '地点・建物号室別の訪問履歴',
          'zh': '地点与建筑单元独立追踪'
        },
        'ikuApp2': {
          'en': 'Hierarchical Area Polygons',
          'ko': '계층형 폴리곤 구역 할당',
          'ja': '階層型ポリゴンエリア管理',
          'zh': '多层级多边形网格划分'
        },
        'ikuApp3': {
          'en': 'No-Code Dynamic Forms',
          'ko': '노코드 맞춤형 동적 폼',
          'ja': 'ノーコード動的フォーム作成',
          'zh': '无代码动态表单定制'
        },
        'ikuApp4': {
          'en': 'LINE Integration & 4 Languages',
          'ko': 'LINE 간편 연동 & 4개 국어 지원',
          'ja': 'LINE連携・4言語リアルタイム対応',
          'zh': 'LINE登录联动与四语即时切换'
        },

        // Kurukona Tools i18n
        'toolsTitle': {
          'en': 'Kurukona Tools — 100% Local Browser Utility Suite',
          'ko': 'Kurukona Tools — 100% 브라우저 로컬 무료 웹 도구 모음',
          'ja': 'Kurukona Tools — 100%ローカル完結・無料Webユーティリティ集',
          'zh': 'Kurukona Tools — 100% 本地运行的免费在线工具箱'
        },
        'toolsSubtitle': {
          'en': 'Image/Video Editing, String/CSV/JSON/Markdown & Dual N-Back',
          'ko': '이미지 압축·연결, GPU 동영상 자르기, 데이터 뷰어 & 두뇌 훈련',
          'ja': '画像圧縮・縦結合・GPU動画カット・データ変換・脳トレ',
          'zh': '图片压缩拼接·GPU视频裁剪·文本数据工具·脑力训练'
        },
        'toolsDesc': {
          'en': 'Kurukona Tools is a free, privacy-first web utility suite built with Compomint that runs 100% locally in the browser with zero server uploads. It packs an Image Compressor & Resizer, Vertical Image Stitcher, WebCodecs GPU Video Cropper, String/CSV/JSON/Markdown (Mermaid) viewers, and a Dual N-Back brain trainer with multi-tab workspaces, local IndexedDB history, and 4-language support.',
          'ko': 'Kurukona Tools는 서버 전송 없이 브라우저에서 100% 로컬로 동작하는 Compomint 기반 프라이버시 중심 무료 웹 도구 모음입니다. 이미지 압축·리사이즈, 이미지 세로 연결, WebCodecs GPU 동영상 자르기, 문자열·CSV·JSON·Markdown(Mermaid) 뷰어, Dual N-Back 두뇌 트레이닝까지 멀티탭 워크스페이스와 로컬 이력 저장, 4개 국어 지원으로 가볍고 빠르게 제공합니다.',
          'ja': 'Kurukona Toolsはサーバー送信なしでブラウザ上で100%ローカル動作するCompomint製の無料ユーティリティ集です。画像圧縮・リサイズ、画像縦結合、WebCodecs GPU動画カット＆クロップ、文字列・CSV・JSON・Markdown（Mermaid対応）ビューア、Dual N-Back脳トレをマルチタブとローカル履歴・4言語対応で軽快に利用できます。',
          'zh': 'Kurukona Tools 是基于 Compomint 构建的隐私优先免费在线工具箱，100% 在浏览器本地运行，无需上传服务器。内置图片压缩缩放、图片纵向拼接、WebCodecs GPU 视频裁剪、字符串/CSV/JSON/Markdown（支持 Mermaid 图表）工具及 Dual N-Back 记忆训练，支持多标签工作区、本地历史记录与四语切换。'
        },
        'visitToolsSite': {
          'en': 'Visit Kurukona Tools',
          'ko': 'Kurukona Tools 웹사이트 방문',
          'ja': 'Kurukona Tools を開く',
          'zh': '访问 Kurukona Tools'
        },
        'toolsApp1': {
          'en': 'Image Compressor & Vertical Stitcher',
          'ko': '이미지 압축·리사이즈 & 세로 연결',
          'ja': '画像圧縮・リサイズ & 縦結合',
          'zh': '图片压缩缩放与纵向拼接'
        },
        'toolsApp2': {
          'en': 'WebCodecs GPU Video Cropper',
          'ko': 'WebCodecs GPU 동영상 자르기',
          'ja': 'WebCodecs GPU 動画カット＆クロップ',
          'zh': 'WebCodecs GPU 视频裁剪'
        },
        'toolsApp3': {
          'en': 'String, CSV, JSON & Markdown',
          'ko': '문자열·CSV·JSON·Markdown 뷰어',
          'ja': '文字列・CSV・JSON・Markdown',
          'zh': '字符串·CSV·JSON·Markdown 工具'
        },
        'toolsApp4': {
          'en': '100% Local Privacy & Dual N-Back',
          'ko': '100% 로컬 처리 & Dual N-Back',
          'ja': '100%ローカル処理 & Dual N-Back',
          'zh': '100% 本地隐私与 Dual N-Back'
        },

        // ZEVMAP i18n
        'zevmapTitle': {
          'en': 'ZEVMAP — Japan EV Charging Map & Compatibility DB',
          'ko': 'ZEVMAP — 일본 EV 충전소 지도 & 충전기 궁합 DB',
          'ja': 'ZEVMAP — 日本EV充電マップ・充電器相性DB',
          'zh': 'ZEVMAP — 日本EV充电地图与充电桩兼容性数据库'
        },
        'zevmapSubtitle': {
          'en': 'Real-Time Charging Map, Output Engine, Efficiency Log & Power Plans',
          'ko': '실시간 충전소 맵·실출력 엔진·전비 노트·전력 플랜 비교',
          'ja': 'リアルタイム充電マップ・実出力エンジン・電費ノート・電力プラン比較',
          'zh': '实时充电地图·实测功率引擎·电耗笔记·电力套餐对比'
        },
        'zevmapDesc': {
          'en': 'ZEVMAP is a comprehensive EV charging portal for drivers in Japan built with Compomint. It combines a real-time charging station map, a physics-based real output engine across 32+ charger models and 13 EVs, personal efficiency logs, and EV electricity plan comparisons with native 4-language support.',
          'ko': 'ZEVMAP은 일본 EV 오너 및 방일 EV 렌터카 이용자를 위한 Compomint 기반 통합 충전 포털입니다. 실시간 충전소 지도, 8개 제조사 32종+ 급속충전기와 13종 EV 간의 물리 공식 실출력 엔진 및 궁합 DB, 개인 전비 노트, EV 전력 플랜 비교를 4개 국어로 제공합니다.',
          'ja': 'ZEVMAPは日本のEVオーナーおよび訪日EVレンタカー利用者のためのCompomint製統合充電ポータルです。リアルタイム充電マップ、8メーカー32種以上の急速充電器と13車種の物理公式ベース実出力エンジン＆相性DB、個人の電費ノート、EV電力プラン比較を4言語で提供します。',
          'zh': 'ZEVMAP 是基于 Compomint 构建的日本 EV 充电综合门户，面向日本 EV 车主与赴日 EV 租车游客。整合实时充电站地图、覆盖 8 家厂商 32+ 款快充桩与 13 款 EV 的物理公式实测功率引擎及兼容性数据库、个人电耗笔记与 EV 电力套餐对比，原生支持四语切换。'
        },
        'visitZevmapSite': {
          'en': 'Visit ZEVMAP Platform',
          'ko': 'ZEVMAP 웹사이트 방문',
          'ja': 'ZEVMAP Webサイトを訪問',
          'zh': '访问 ZEVMAP 平台'
        },
        'zevApp1': {
          'en': 'Real-Time EV Charging Map',
          'ko': '실시간 EV 충전소 지도',
          'ja': 'リアルタイム充電ステーションマップ',
          'zh': '实时 EV 充电站地图'
        },
        'zevApp2': {
          'en': 'Charger Compatibility & Output Engine',
          'ko': '충전기 궁합 DB & 실출력 엔진',
          'ja': '充電器相性DB & 実出力エンジン',
          'zh': '充电桩兼容性与实测功率引擎'
        },
        'zevApp3': {
          'en': 'Efficiency Log & Cost Calculator',
          'ko': '전비 노트 & 충전비 계산기',
          'ja': '電費ノート & 充電コスト試算',
          'zh': '电耗笔记与充电费用计算'
        },
        'zevApp4': {
          'en': 'EV Power Plans & 4 Languages',
          'ko': 'EV 전력 플랜 비교 & 4개 국어',
          'ja': 'EV電力プラン比較 & 4言語対応',
          'zh': 'EV 电力套餐对比与四语支持'
        }
      }
    });
  ##
  <section id="showcase" class="section-KurukonaShowcase py-12 md:py-16 bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/50 dark:from-gray-900 dark:via-gray-850 dark:to-gray-800">
    <div class="container mx-auto px-4">
      <div class="text-center mb-10 md:mb-12">
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4 text-gray-900 dark:text-white">##=i18n.title##</h2>
        <p class="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">##=i18n.subtitle##</p>
      </div>

      <div class="max-w-5xl mx-auto space-y-8 md:space-y-10">
        <!-- KuruKona Showcase Card -->
        <div class="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:shadow-2xl">
          <div class="flex flex-col lg:flex-row">
            <div class="lg:w-2/5 bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 p-8 sm:p-10 flex flex-col items-center justify-center text-center text-white">
              <img src="/img/kurukona-logo.webp" alt="KuruKona Logo" class="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl mb-5 object-cover" />
              <h3 class="text-2xl sm:text-3xl font-extrabold mb-1 tracking-tight">KuruKona</h3>
              <p class="text-xs sm:text-sm text-indigo-100/90 font-medium max-w-xs">##=i18n.appSubtitle##</p>
              <div class="mt-5 inline-flex items-center gap-1.5 px-3 py-1 bg-white/15 backdrop-blur-md rounded-full text-xs font-semibold text-white">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Production Active
              </div>
            </div>

            <div class="lg:w-3/5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h4 class="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3">##=i18n.appTitle##</h4>
                <p class="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-5 leading-relaxed">##=i18n.appDesc##</p>

                <div class="grid grid-cols-2 gap-2 mb-6 text-xs sm:text-sm">
                  <div class="p-2.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-medium flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>##=i18n.app1##
                  </div>
                  <div class="p-2.5 rounded-xl bg-purple-50/70 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 font-medium flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-purple-500"></span>##=i18n.app2##
                  </div>
                  <div class="p-2.5 rounded-xl bg-sky-50/70 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300 font-medium flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-sky-500"></span>##=i18n.app3##
                  </div>
                  <div class="p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 font-medium flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>##=i18n.app4##
                  </div>
                </div>
              </div>

              <div class="pt-4 border-t border-gray-100 dark:border-gray-700">
                <a href="https://kurukona.net" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg transition-all text-center">
                  <span>##=i18n.visitSite##</span>
                  <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- IKUMAP Showcase Card -->
        <div class="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:shadow-2xl">
          <div class="flex flex-col lg:flex-row">
            <div class="lg:w-2/5 bg-gradient-to-br from-amber-500 via-orange-600 to-rose-600 p-8 sm:p-10 flex flex-col items-center justify-center text-center text-white">
              <img src="/img/ikumap-logo.webp" alt="IKUMAP Logo" class="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl mb-5 object-cover bg-white" />
              <h3 class="text-2xl sm:text-3xl font-extrabold mb-1 tracking-tight">IKUMAP</h3>
              <p class="text-xs sm:text-sm text-amber-100/90 font-medium max-w-xs">##=i18n.ikumapSubtitle##</p>
              <div class="mt-5 inline-flex items-center gap-1.5 px-3 py-1 bg-white/15 backdrop-blur-md rounded-full text-xs font-semibold text-white">
                <span class="w-2 h-2 rounded-full bg-sky-300 animate-pulse"></span> Open Beta
              </div>
            </div>

            <div class="lg:w-3/5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h4 class="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3">##=i18n.ikumapTitle##</h4>
                <p class="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-5 leading-relaxed">##=i18n.ikumapDesc##</p>

                <div class="grid grid-cols-2 gap-2 mb-6 text-xs sm:text-sm">
                  <div class="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 font-medium flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>##=i18n.ikuApp1##
                  </div>
                  <div class="p-2.5 rounded-xl bg-orange-50/70 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 font-medium flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-orange-500"></span>##=i18n.ikuApp2##
                  </div>
                  <div class="p-2.5 rounded-xl bg-rose-50/70 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 font-medium flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-rose-500"></span>##=i18n.ikuApp3##
                  </div>
                  <div class="p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 font-medium flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>##=i18n.ikuApp4##
                  </div>
                </div>
              </div>

              <div class="pt-4 border-t border-gray-100 dark:border-gray-700">
                <a href="https://ikumap.com" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg transition-all text-center">
                  <span>##=i18n.visitIkumapSite##</span>
                  <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- ZEVMAP Showcase Card -->
        <div class="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:shadow-2xl">
          <div class="flex flex-col lg:flex-row">
            <div class="lg:w-2/5 bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 p-8 sm:p-10 flex flex-col items-center justify-center text-center text-white">
              <img src="/img/zevmap-logo.webp" alt="ZEVMAP Logo" class="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl mb-5 object-cover" />
              <h3 class="text-2xl sm:text-3xl font-extrabold mb-1 tracking-tight">ZEVMAP</h3>
              <p class="text-xs sm:text-sm text-emerald-100/90 font-medium max-w-xs">##=i18n.zevmapSubtitle##</p>
              <div class="mt-5 inline-flex items-center gap-1.5 px-3 py-1 bg-white/15 backdrop-blur-md rounded-full text-xs font-semibold text-white">
                <span class="w-2 h-2 rounded-full bg-sky-300 animate-pulse"></span> Open Beta
              </div>
            </div>

            <div class="lg:w-3/5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h4 class="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3">##=i18n.zevmapTitle##</h4>
                <p class="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-5 leading-relaxed">##=i18n.zevmapDesc##</p>

                <div class="grid grid-cols-2 gap-2 mb-6 text-xs sm:text-sm">
                  <div class="p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 font-medium flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>##=i18n.zevApp1##
                  </div>
                  <div class="p-2.5 rounded-xl bg-teal-50/70 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 font-medium flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-teal-500"></span>##=i18n.zevApp2##
                  </div>
                  <div class="p-2.5 rounded-xl bg-cyan-50/70 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 font-medium flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>##=i18n.zevApp3##
                  </div>
                  <div class="p-2.5 rounded-xl bg-sky-50/70 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300 font-medium flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-sky-500"></span>##=i18n.zevApp4##
                  </div>
                </div>
              </div>

              <div class="pt-4 border-t border-gray-100 dark:border-gray-700">
                <a href="https://zevmap.com" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg transition-all text-center">
                  <span>##=i18n.visitZevmapSite##</span>
                  <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Kurukona Tools Showcase Card -->
        <div class="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:shadow-2xl">
          <div class="flex flex-col lg:flex-row">
            <div class="lg:w-2/5 bg-gradient-to-br from-teal-600 via-cyan-700 to-slate-800 p-8 sm:p-10 flex flex-col items-center justify-center text-center text-white">
              <img src="/img/kurukona-tools-logo.webp" alt="Kurukona Tools Logo" class="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl mb-5 object-cover" />
              <h3 class="text-2xl sm:text-3xl font-extrabold mb-1 tracking-tight">Kurukona Tools</h3>
              <p class="text-xs sm:text-sm text-cyan-100/90 font-medium max-w-xs">##=i18n.toolsSubtitle##</p>
              <div class="mt-5 inline-flex items-center gap-1.5 px-3 py-1 bg-white/15 backdrop-blur-md rounded-full text-xs font-semibold text-white">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Production Active
              </div>
            </div>

            <div class="lg:w-3/5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h4 class="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3">##=i18n.toolsTitle##</h4>
                <p class="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-5 leading-relaxed">##=i18n.toolsDesc##</p>

                <div class="grid grid-cols-2 gap-2 mb-6 text-xs sm:text-sm">
                  <div class="p-2.5 rounded-xl bg-teal-50/70 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 font-medium flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-teal-500"></span>##=i18n.toolsApp1##
                  </div>
                  <div class="p-2.5 rounded-xl bg-cyan-50/70 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 font-medium flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>##=i18n.toolsApp2##
                  </div>
                  <div class="p-2.5 rounded-xl bg-sky-50/70 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300 font-medium flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-sky-500"></span>##=i18n.toolsApp3##
                  </div>
                  <div class="p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 font-medium flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>##=i18n.toolsApp4##
                  </div>
                </div>
              </div>

              <div class="pt-4 border-t border-gray-100 dark:border-gray-700">
                <a href="https://tools.kurukona.net/" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg transition-all text-center">
                  <span>##=i18n.visitToolsSite##</span>
                  <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
`,Nc=`<!-- Features Section -->
<template id="section-Features">
  ##!
    compomint.addI18ns({
      'section-Features': {
        'title': {
          'en': 'Why Use Compomint?',
          'ko': '왜 Compomint를 사용해야 할까요?',
          'ja': 'なぜCompomintを使用するのですか？',
          'zh': '为什么使用Compomint？'
        },
        'features': {
          'lightweight': {
            'title': {
              'en': 'Lightweight Size',
              'ko': '가벼운 크기',
              'ja': '軽量サイズ',
              'zh': '轻量级大小'
            },
            'description': {
              'en': 'Fast loading and execution with a small footprint.',
              'ko': '작은 크기로 빠른 로딩과 실행이 가능합니다.',
              'ja': '小さなフットプリントで高速なロードと実行が可能です。',
              'zh': '小体积实现快速加载和执行。'
            }
          },
          'template': {
            'title': {
              'en': 'Template-Based',
              'ko': '템플릿 기반',
              'ja': 'テンプレートベース',
              'zh': '基于模板'
            },
            'description': {
              'en': 'Use a simple yet powerful string-based template syntax with JavaScript evaluation.',
              'ko': 'JavaScript 평가가 가능한 간단하고 강력한 문자열 기반 템플릿 구문을 사용합니다.',
              'ja': 'JavaScript評価が可能なシンプルで強力な文字列ベースのテンプレート構文を使用します。',
              'zh': '使用简单而强大的基于字符串的模板语法，支持JavaScript评估。'
            }
          },
          'component': {
            'title': {
              'en': 'Component-Oriented',
              'ko': '컴포넌트 지향',
              'ja': 'コンポーネント指向',
              'zh': '组件导向'
            },
            'description': {
              'en': 'Build reusable UI components with proper encapsulation.',
              'ko': '적절한 캡슐화와 함께 재사용 가능한 UI 컴포넌트를 구축합니다.',
              'ja': '適切なカプセル化を備えた再利用可能なUIコンポーネントを構築します。',
              'zh': '构建具有适当封装的可重用UI组件。'
            }
          },
          'easy': {
            'title': {
              'en': 'Component Composition',
              'ko': '컴포넌트 구성',
              'ja': 'コンポーネントの構成',
              'zh': '组件组合'
            },
            'description': {
              'en': 'Combine components like building blocks to create complex UIs.',
              'ko': '복잡한 UI를 구성하기 위해 블록처럼 컴포넌트를 조합할 수 있습니다.',
              'ja': '複雑なUIを作成するために、ビルディングブロックのようにコンポーネントを組み合わせます。',
              'zh': '像积木一样组合组件，创建复杂的UI。'
            }
          },
          'responsive': {
            'title': {
              'en': 'State Management',
              'ko': '상태 관리',
              'ja': '状態管理',
              'zh': '状态管理'
            },
            'description': {
              'en': 'Manage component state efficiently with automatic updates.',
              'ko': '자동 업데이트와 함께 컴포넌트 상태를 효율적으로 관리합니다.',
              'ja': '自動更新でコンポーネントの状態を効率的に管理します。',
              'zh': '通过自动更新高效管理组件状态。'
            }
          },
          'i18n': {
            'title': {
              'en': 'Internationalization',
              'ko': '다국어 지원',
              'ja': '国際化',
              'zh': '国际化'
            },
            'description': {
              'en': 'Built-in support for multiple languages with i18n system.',
              'ko': '여러 언어를 지원하는 내장된 국제화(i18n) 시스템을 제공합니다.',
              'ja': '複数言語をサポートする組み込みの国際化（i18n）システムを提供します。',
              'zh': '内置的i18n系统支持多种语言。'
            }
          }
        }
      }
    });
  ##
  ##
    // Feature icons
    const featureIcons = {
      lightweight: \`<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
      </svg>\`,
      template: \`<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"></path>
      </svg>\`,
      component: \`<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"></path>
      </svg>\`,
      responsive: \`<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
      </svg>\`,
      easy: \`<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>\`,
      i18n: \`<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"></path>
      </svg>\`
    };
  ##
  <section id="features" class="section-Features py-16 bg-white dark:bg-gray-800">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-gray-100">##=i18n.title##</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div class="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg hover:shadow-md transition-shadow duration-200">
          <div class="text-indigo-600 dark:text-indigo-400 mb-4 w-12 h-12 rounded-lg bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center">
            ##%featureIcons.lightweight##
          </div>
          <h3 class="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">##=i18n.features.lightweight.title##</h3>
          <p class="text-gray-600 dark:text-gray-300">##=i18n.features.lightweight.description##</p>
        </div>
        <div class="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg hover:shadow-md transition-shadow duration-200">
          <div class="text-indigo-600 dark:text-indigo-400 mb-4 w-12 h-12 rounded-lg bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center">
            ##%featureIcons.template##
          </div>
          <h3 class="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">##=i18n.features.template.title##</h3>
          <p class="text-gray-600 dark:text-gray-300">##=i18n.features.template.description##</p>
        </div>
        <div class="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg hover:shadow-md transition-shadow duration-200">
          <div class="text-indigo-600 dark:text-indigo-400 mb-4 w-12 h-12 rounded-lg bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center">
            ##%featureIcons.component##
          </div>
          <h3 class="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">##=i18n.features.component.title##</h3>
          <p class="text-gray-600 dark:text-gray-300">##=i18n.features.component.description##</p>
        </div>
        <div class="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg hover:shadow-md transition-shadow duration-200">
          <div class="text-indigo-600 dark:text-indigo-400 mb-4 w-12 h-12 rounded-lg bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center">
            ##%featureIcons.easy##
          </div>
          <h3 class="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">##=i18n.features.easy.title##</h3>
          <p class="text-gray-600 dark:text-gray-300">##=i18n.features.easy.description##</p>
        </div>
        <div class="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg hover:shadow-md transition-shadow duration-200">
          <div class="text-indigo-600 dark:text-indigo-400 mb-4 w-12 h-12 rounded-lg bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center">
            ##%featureIcons.responsive##
          </div>
          <h3 class="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">##=i18n.features.responsive.title##</h3>
          <p class="text-gray-600 dark:text-gray-300">##=i18n.features.responsive.description##</p>
        </div>
        <div class="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg hover:shadow-md transition-shadow duration-200">
          <div class="text-indigo-600 dark:text-indigo-400 mb-4 w-12 h-12 rounded-lg bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center">
            ##%featureIcons.i18n##
          </div>
          <h3 class="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">##=i18n.features.i18n.title##</h3>
          <p class="text-gray-600 dark:text-gray-300">##=i18n.features.i18n.description##</p>
        </div>
      </div>
    </div>
  </section>
</template>`,Oc=`<!-- VSCode Extension Section -->
<template id="section-VSCodeExtension">
  ##!
    compomint.addI18ns({
      'section-VSCodeExtension': {
        'title': {
          'en': 'VSCode Extension',
          'ko': 'VSCode 확장 기능',
          'ja': 'VSCode拡張機能',
          'zh': 'VSCode扩展'
        },
        'subtitle': {
          'en': 'Boost your Compomint development with powerful VSCode extension that provides syntax highlighting, auto-completion, and live preview.',
          'ko': '구문 하이라이팅, 자동 완성, 라이브 미리보기를 제공하는 강력한 VSCode 확장 기능으로 Compomint 개발을 향상시키세요.',
          'ja': '構文ハイライト、自動補完、ライブプレビューを提供する強力なVSCode拡張機能でCompomint開発を向上させましょう。',
          'zh': '使用提供语法高亮、自动完成和实时预览的强大VSCode扩展来提升您的Compomint开发体验。'
        },
        'install': {
          'en': 'Install Extension',
          'ko': '확장 기능 설치',
          'ja': '拡張機能をインストール',
          'zh': '安装扩展'
        },
        'features': {
          'syntax': {
            'title': {
              'en': 'Syntax Highlighting',
              'ko': '구문 하이라이팅',
              'ja': '構文ハイライト',
              'zh': '语法高亮'
            },
            'description': {
              'en': 'Colored syntax highlighting for Compomint templates and expressions.',
              'ko': 'Compomint 템플릿과 표현식을 위한 컬러 구문 하이라이팅을 제공합니다.',
              'ja': 'Compomintテンプレートと式のカラー構文ハイライトを提供します。',
              'zh': '为Compomint模板和表达式提供彩色语法高亮。'
            }
          },
          'autocomplete': {
            'title': {
              'en': 'Auto-completion',
              'ko': '자동 완성',
              'ja': '自動補完',
              'zh': '自动完成'
            },
            'description': {
              'en': 'Smart auto-completion for Compomint APIs and template syntax.',
              'ko': 'Compomint API와 템플릿 구문을 위한 스마트 자동 완성 기능을 제공합니다.',
              'ja': 'Compomint APIとテンプレート構文のスマート自動補完を提供します。',
              'zh': '为Compomint API和模板语法提供智能自动完成。'
            }
          },
          'snippets': {
            'title': {
              'en': 'Code Snippets',
              'ko': '코드 스니펫',
              'ja': 'コードスニペット',
              'zh': '代码片段'
            },
            'description': {
              'en': 'Ready-to-use code snippets for common Compomint patterns.',
              'ko': '일반적인 Compomint 패턴을 위한 즉시 사용 가능한 코드 스니펫을 제공합니다.',
              'ja': '一般的なCompomintパターン用のすぐに使えるコードスニペットを提供します。',
              'zh': '为常见的Compomint模式提供即用型代码片段。'
            }
          },
          'preview': {
            'title': {
              'en': 'Live Preview',
              'ko': '라이브 미리보기',
              'ja': 'ライブプレビュー',
              'zh': '实时预览'
            },
            'description': {
              'en': 'Real-time preview of your Compomint templates and components.',
              'ko': 'Compomint 템플릿과 컴포넌트의 실시간 미리보기를 제공합니다.',
              'ja': 'Compomintテンプレートとコンポーネントのリアルタイムプレビューを提供します。',
              'zh': '为您的Compomint模板和组件提供实时预览。'
            }
          }
        },
        'screenshots': {
          'template': {
            'title': {
              'en': 'Template Support',
              'ko': '템플릿 지원',
              'ja': 'テンプレートサポート',
              'zh': '模板支持'
            },
            'description': {
              'en': 'Advanced template editing with syntax highlighting and IntelliSense.',
              'ko': '구문 하이라이팅과 IntelliSense를 통한 고급 템플릿 편집 기능입니다.',
              'ja': '構文ハイライトとIntelliSenseによる高度なテンプレート編集機能です。',
              'zh': '通过语法高亮和IntelliSense提供高级模板编辑功能。'
            }
          },
          'preview': {
            'title': {
              'en': 'Live Preview',
              'ko': '라이브 미리보기',
              'ja': 'ライブプレビュー',
              'zh': '实时预览'
            },
            'description': {
              'en': 'See your components rendered in real-time as you code.',
              'ko': '코딩하는 동시에 컴포넌트가 실시간으로 렌더링되는 것을 확인할 수 있습니다.',
              'ja': 'コーディング中にコンポーネントがリアルタイムでレンダリングされるのを確認できます。',
              'zh': '在编码时实时查看组件的渲染效果。'
            }
          }
        }
      }
    });
  ##
  ##
    // VSCode Extension icons
    const vscodeIcons = {
      syntax: \`<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
      </svg>\`,
      autocomplete: \`<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
      </svg>\`,
      snippets: \`<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"/>
      </svg>\`,
      preview: \`<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
      </svg>\`
    };
  ##
  <section id="vscode-extension" class="section-VSCodeExtension py-16 bg-indigo-50 dark:bg-gray-800">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">##=i18n.title##</h2>
        <p class="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">##=i18n.subtitle##</p>
      </div>
      
      <div class="max-w-6xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <!-- Left side - Features -->
          <div class="space-y-6">
            <div class="flex items-start space-x-4">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-indigo-500 text-white rounded-full flex items-center justify-center">
                  ##%vscodeIcons.syntax##
                </div>
              </div>
              <div>
                <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">##=i18n.features.syntax.title##</h3>
                <p class="text-gray-600 dark:text-gray-300">##=i18n.features.syntax.description##</p>
              </div>
            </div>
            <div class="flex items-start space-x-4">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-indigo-500 text-white rounded-full flex items-center justify-center">
                  ##%vscodeIcons.autocomplete##
                </div>
              </div>
              <div>
                <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">##=i18n.features.autocomplete.title##</h3>
                <p class="text-gray-600 dark:text-gray-300">##=i18n.features.autocomplete.description##</p>
              </div>
            </div>
            <div class="flex items-start space-x-4">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-indigo-500 text-white rounded-full flex items-center justify-center">
                  ##%vscodeIcons.snippets##
                </div>
              </div>
              <div>
                <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">##=i18n.features.snippets.title##</h3>
                <p class="text-gray-600 dark:text-gray-300">##=i18n.features.snippets.description##</p>
              </div>
            </div>
            <div class="flex items-start space-x-4">
              <div class="flex-shrink-0">
                <div class="w-8 h-8 bg-indigo-500 text-white rounded-full flex items-center justify-center">
                  ##%vscodeIcons.preview##
                </div>
              </div>
              <div>
                <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">##=i18n.features.preview.title##</h3>
                <p class="text-gray-600 dark:text-gray-300">##=i18n.features.preview.description##</p>
              </div>
            </div>
            
            <div class="pt-4">
              <a href="https://marketplace.visualstudio.com/items?itemName=compomint.compomint-vscode" 
                 target="_blank" 
                 rel="noopener"
                 class="inline-flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200">
                <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z"/>
                </svg>
                ##=i18n.install##
              </a>
            </div>
          </div>
          
          <!-- Right side - Screenshots -->
          <div class="space-y-4">
            <div class="bg-white dark:bg-gray-700 rounded-lg shadow-lg overflow-hidden">
              <picture>
                <source 
                  srcset="/img/compomint-template-support-380w.webp 380w, /img/compomint-template-support-760w.webp 760w, /img/compomint-template-support-1106w.webp 1106w"
                  sizes="(max-width: 768px) 380px, (max-width: 1200px) 760px, 1106px"
                  type="image/webp">
                <img src="/img/compomint-template-support-380w.png" 
                     srcset="/img/compomint-template-support-380w.png 380w, /img/compomint-template-support-760w.png 760w"
                     sizes="(max-width: 768px) 380px, 760px"
                     alt="Compomint Template Support in VSCode" 
                     class="w-full h-auto"
                     loading="lazy">
              </picture>
              <div class="p-4">
                <h4 class="font-medium text-gray-900 dark:text-gray-100 mb-1">##=i18n.screenshots.template.title##</h4>
                <p class="text-sm text-gray-600 dark:text-gray-300">##=i18n.screenshots.template.description##</p>
              </div>
            </div>
            <div class="bg-white dark:bg-gray-700 rounded-lg shadow-lg overflow-hidden">
              <picture>
                <source 
                  srcset="/img/template-preview-380w.webp 380w, /img/template-preview-760w.webp 760w, /img/template-preview-1650w.webp 1650w"
                  sizes="(max-width: 768px) 380px, (max-width: 1200px) 760px, 1650px"
                  type="image/webp">
                <img src="/img/template-preview-380w.png" 
                     srcset="/img/template-preview-380w.png 380w, /img/template-preview-760w.png 760w"
                     sizes="(max-width: 768px) 380px, 760px"
                     alt="Template Preview Feature" 
                     class="w-full h-auto"
                     loading="lazy">
              </picture>
              <div class="p-4">
                <h4 class="font-medium text-gray-900 dark:text-gray-100 mb-1">##=i18n.screenshots.preview.title##</h4>
                <p class="text-sm text-gray-600 dark:text-gray-300">##=i18n.screenshots.preview.description##</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>`,Hc=`<!-- Code Examples Section -->
<template id="section-Examples">
  ##!
    compomint.addI18ns({
      'section-Examples': {
        'title': {
          'en': 'Code Examples',
          'ko': '코드 예제',
          'ja': 'コード例',
          'zh': '代码示例'
        },
        'result': {
          'en': 'Result:',
          'ko': '결과:',
          'ja': '結果:',
          'zh': '结果:'
        },
      },
    });
  ##
  ##
    // Use examples data passed from main.js
    const examples = data.examples ? data.examples() : [];

    const imports = [];
    imports.push({type: 'js', text: 'https://cdn.jsdelivr.net/gh/kurukona/compomint@latest/dist/compomint.umd.min.js'});
    document.querySelectorAll('link[rel="stylesheet"]').forEach(css => {
      if (css.href.includes('/output')) imports.push({type: 'css', text: css.href});
    });
  ##

  <section id="examples" class="section-Examples py-16 bg-gray-100 dark:bg-gray-900">
    <div class="container mx-auto px-4">
      <h2 class="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-gray-100">##=i18n.title##</h2>
      
      <div class="mx-auto">
        ##examples.forEach((example, index) => {##
          <div class="mb-10 bg-white dark:bg-gray-800 shadow rounded-lg rounded-br-none overflow-hidden">
            <div class="p-6 border-b dark:border-gray-700">
              <h3 class="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">##=example.title##</h3>
              <p class="text-gray-600 dark:text-gray-300">##=example.description##</p>
            </div>
            
            ##if (example.interactive) {##
              <!-- Interactive Example using pg-TestArea -->
              <div class="resize-y overflow-hidden p-3 ##=example.class##">
              ##%tmpl.cmint.Playground({
                imports: imports.concat(example.imports || []),
                template: example.template || null,
                code: example.code,
                type: example.type || 'code',
                showConsole: example.showConsole || false,
                renderingAreaOnload: (iframeWindow) => {
                  iframeWindow.compomint = iframeWindow.Compomint.compomint;
                  iframeWindow.tmpl = iframeWindow.Compomint.tmpl;

                  iframeWindow.document.body.appendChild = function(element) {
                    return iframeWindow.document.getElementById('render-container').appendChild(element);
                  };
                }
              })##
              </div>
            ##} else {##
              <!-- Static Code Example -->
              <div class="bg-gray-800 dark:bg-gray-900 text-white p-4 font-mono text-sm overflow-x-auto">
                <pre><code>##=example.code##</code></pre>
              </div>
              ##if (example.result) {##
                <div class="p-6 bg-gray-50 dark:bg-gray-700 border-t dark:border-gray-600">
                  <h4 class="text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">##=i18n.result('Result:')##</h4>
                  <div class="p-4 bg-gray-100 border border-gray-200 dark:border-gray-600 rounded">
                    ##%example.result##
                  </div>
                </div>
              ##}##
            ##}##
          </div>
        ##})##
      </div>
    </div>
  </section>
</template>`,Rc=`<!-- Internal Workings Section -->
<template id="section-Architecture">
  ##!
    compomint.addI18ns({
      'section-Architecture': {
        'title': {
          'en': 'Internal Workings',
          'ko': '내부 작동 원리',
          'ja': '内部動作',
          'zh': '内部工作原理'
        },
        'subtitle': {
          'en': 'Understanding how Compomint processes templates and manages components under the hood',
          'ko': 'Compomint가 템플릿을 처리하고 컴포넌트를 관리하는 내부 원리를 이해해보세요',
          'ja': 'Compomintがテンプレートを処理し、コンポーネントを管理する内部原理を理解する',
          'zh': '了解Compomint如何处理模板和管理组件的内部原理'
        },
        'compilationProcess': {
          'title': {
            'en': 'Template Compilation Process',
            'ko': '템플릿 컴파일 과정',
            'ja': 'テンプレートコンパイル過程',
            'zh': '模板编译过程'
          }
        },
        'parsing': {
          'title': {
            'en': 'Parsing',
            'ko': '파싱',
            'ja': 'パース',
            'zh': '解析'
          },
          'description': {
            'en': 'Template text is analyzed using regex patterns to identify code blocks and expressions',
            'ko': '정규식 패턴을 사용하여 코드 블록과 표현식을 식별하는 템플릿 텍스트 분석',
            'ja': '正規表現パターンを使用してコードブロックと式を識別するテンプレートテキストの解析',
            'zh': '使用正则表达式模式分析模板文本以识别代码块和表达式'
          }
        },
        'extraction': {
          'title': {
            'en': 'Extraction',
            'ko': '추출',
            'ja': '抽出',
            'zh': '提取'
          },
          'description': {
            'en': 'Code blocks, expressions, and template elements are extracted and categorized',
            'ko': '코드 블록, 표현식, 템플릿 요소를 추출하고 분류',
            'ja': 'コードブロック、式、テンプレート要素を抽出し分類',
            'zh': '提取和分类代码块、表达式和模板元素'
          }
        },
        'compilation': {
          'title': {
            'en': 'Compilation',
            'ko': '컴파일',
            'ja': 'コンパイル',
            'zh': '编译'
          },
          'description': {
            'en': 'JavaScript function is generated that produces HTML when executed with data',
            'ko': '데이터와 함께 실행될 때 HTML을 생성하는 JavaScript 함수 생성',
            'ja': 'データと一緒に実行されるとHTMLを生成するJavaScript関数の生成',
            'zh': '生成在与数据一起执行时产生HTML的JavaScript函数'
          }
        },
        'caching': {
          'title': {
            'en': 'Caching',
            'ko': '캐싱',
            'ja': 'キャッシュ',
            'zh': '缓存'
          },
          'description': {
            'en': 'Generated functions are stored for efficient reuse across multiple renders',
            'ko': '여러 렌더링에서 효율적인 재사용을 위해 생성된 함수 저장',
            'ja': '複数のレンダリングで効率的な再利用のため生成された関数を保存',
            'zh': '存储生成的函数以便在多次渲染中高效重用'
          }
        },
        'execution': {
          'title': {
            'en': 'Execution',
            'ko': '실행',
            'ja': '実行',
            'zh': '执行'
          },
          'description': {
            'en': 'Cached function is called with component data to generate final HTML output',
            'ko': '컴포넌트 데이터와 함께 캐시된 함수를 호출하여 최종 HTML 출력 생성',
            'ja': 'コンポーネントデータと共にキャッシュされた関数を呼び出し最終HTML出力を生成',
            'zh': '使用组件数据调用缓存函数以生成最终HTML输出'
          }
        },
        'domCreation': {
          'title': {
            'en': 'DOM Creation',
            'ko': 'DOM 생성',
            'ja': 'DOM作成',
            'zh': 'DOM创建'
          },
          'description': {
            'en': 'Generated HTML is converted to DOM elements and inserted into the document',
            'ko': '생성된 HTML을 DOM 요소로 변환하고 문서에 삽입',
            'ja': '生成されたHTMLをDOM要素に変換し文書に挿入',
            'zh': '将生成的HTML转换为DOM元素并插入到文档中'
          }
        },
        'postProcessing': {
          'title': {
            'en': 'Post-processing',
            'ko': '후처리',
            'ja': 'ポストプロセシング',
            'zh': '后处理'
          },
          'description': {
            'en': 'Lazy evaluation handlers are applied for deferred operations and event binding',
            'ko': '지연된 작업과 이벤트 바인딩을 위한 지연 평가 핸들러 적용',
            'ja': '遅延操作とイベントバインディングのための遅延評価ハンドラーを適用',
            'zh': '应用延迟评估处理程序进行延迟操作和事件绑定'
          }
        },
        'scopeCreation': {
          'title': {
            'en': 'Scope Creation',
            'ko': '스코프 생성',
            'ja': 'スコープ作成',
            'zh': '作用域创建'
          },
          'description': {
            'en': 'Template scope object is created with properties and methods for component control',
            'ko': '컴포넌트 제어를 위한 속성과 메서드가 있는 템플릿 스코프 객체 생성',
            'ja': 'コンポーネント制御のためのプロパティとメソッドを持つテンプレートスコープオブジェクトを作成',
            'zh': '创建具有组件控制属性和方法的模板作用域对象'
          }
        },
        'templateScope': {
          'title': {
            'en': 'Template Scope Architecture',
            'ko': '템플릿 스코프 아키텍처',
            'ja': 'テンプレートスコープアーキテクチャ',
            'zh': '模板作用域架构'
          }
        },
        'properties': {
          'title': {
            'en': 'Properties',
            'ko': '속성',
            'ja': 'プロパティ',
            'zh': '属性'
          }
        },
        'methods': {
          'title': {
            'en': 'Methods',
            'ko': '메서드',
            'ja': 'メソッド',
            'zh': '方法'
          }
        },
        'lazyEvaluation': {
          'title': {
            'en': 'Lazy Evaluation System',
            'ko': '지연 평가 시스템',
            'ja': '遅延評価システム',
            'zh': '延迟评估系统'
          }
        },
        'placeholders': {
          'title': {
            'en': 'Placeholder Insertion',
            'ko': '플레이스홀더 삽입',
            'ja': 'プレースホルダー挿入',
            'zh': '占位符插入'
          },
          'description': {
            'en': 'Special placeholders are inserted during template rendering for deferred operations',
            'ko': '지연된 작업을 위해 템플릿 렌더링 중에 특수 플레이스홀더 삽입',
            'ja': '遅延操作のためにテンプレートレンダリング中に特別なプレースホルダーを挿入',
            'zh': '在模板渲染期间插入特殊占位符以进行延迟操作'
          }
        },
        'deferredProcessing': {
          'title': {
            'en': 'Deferred Processing',
            'ko': '지연 처리',
            'ja': '遅延処理',
            'zh': '延迟处理'
          },
          'description': {
            'en': 'After DOM creation, placeholders are processed to execute complex operations',
            'ko': 'DOM 생성 후 플레이스홀더를 처리하여 복잡한 작업 실행',
            'ja': 'DOM作成後、プレースホルダーを処理して複雑な操作を実行',
            'zh': 'DOM创建后，处理占位符以执行复杂操作'
          }
        },
        'eventAttachment': {
          'title': {
            'en': 'Event Attachment',
            'ko': '이벤트 연결',
            'ja': 'イベントアタッチメント',
            'zh': '事件附加'
          },
          'description': {
            'en': 'Events are attached and dynamic actions are performed at the optimal time',
            'ko': '최적의 시간에 이벤트를 연결하고 동적 작업 수행',
            'ja': '最適なタイミングでイベントをアタッチし動的アクションを実行',
            'zh': '在最佳时机附加事件并执行动态操作'
          }
        },
        'timingControl': {
          'title': {
            'en': 'Timing Control',
            'ko': '타이밍 제어',
            'ja': 'タイミング制御',
            'zh': '时序控制'
          },
          'description': {
            'en': 'Ensures proper timing for DOM manipulation and component initialization',
            'ko': 'DOM 조작과 컴포넌트 초기화를 위한 적절한 타이밍 보장',
            'ja': 'DOM操作とコンポーネント初期化のための適切なタイミングを保証',
            'zh': '确保DOM操作和组件初始化的正确时序'
          }
        },
        'flow': {
          'templateText': {
            'title': {
              'en': 'Template Text',
              'ko': '템플릿 텍스트',
              'ja': 'テンプレートテキスト',
              'zh': '模板文本'
            },
            'description': {
              'en': 'Raw template with expressions',
              'ko': '표현식이 포함된 원시 템플릿',
              'ja': '式を含む生のテンプレート',
              'zh': '包含表达式的原始模板'
            }
          },
          'parseExtract': {
            'title': {
              'en': 'Parse & Extract',
              'ko': '파싱 & 추출',
              'ja': 'パース & 抽出',
              'zh': '解析 & 提取'
            },
            'description': {
              'en': 'Analyze and categorize elements',
              'ko': '요소를 분석하고 분류',
              'ja': '要素を分析し分類',
              'zh': '分析和分类元素'
            }
          },
          'generateFunction': {
            'title': {
              'en': 'Generate Function',
              'ko': '함수 생성',
              'ja': '関数生成',
              'zh': '生成函数'
            },
            'description': {
              'en': 'Compile to JavaScript function',
              'ko': 'JavaScript 함수로 컴파일',
              'ja': 'JavaScript関数にコンパイル',
              'zh': '编译为JavaScript函数'
            }
          },
          'executeRender': {
            'title': {
              'en': 'Execute & Render',
              'ko': '실행 & 렌더링',
              'ja': '実行 & レンダリング',
              'zh': '执行 & 渲染'
            },
            'description': {
              'en': 'Generate DOM elements',
              'ko': 'DOM 요소 생성',
              'ja': 'DOM要素を生成',
              'zh': '生成DOM元素'
            }
          }
        },
        'propertiesDescriptions': {
          'element': {
            'en': 'Rendered DOM element ready for insertion',
            'ko': '삽입 준비가 완료된 렌더링된 DOM 요소',
            'ja': '挿入準備が完了したレンダリングされたDOM要素',
            'zh': '准备插入的渲染DOM元素'
          },
          'data': {
            'en': 'Data object used for template rendering',
            'ko': '템플릿 렌더링에 사용되는 데이터 객체',
            'ja': 'テンプレートレンダリングに使用されるデータオブジェクト',
            'zh': '用于模板渲染的数据对象'
          },
          'status': {
            'en': 'Persistent component state object',
            'ko': '지속적인 컴포넌트 상태 객체',
            'ja': '永続的なコンポーネント状態オブジェクト',
            'zh': '持久化组件状态对象'
          },
          'id': {
            'en': 'Unique template instance identifier',
            'ko': '고유한 템플릿 인스턴스 식별자',
            'ja': '一意のテンプレートインスタンス識別子',
            'zh': '唯一的模板实例标识符'
          }
        },
        'methodsDescriptions': {
          'render': {
            'en': 'Complete re-render with new data',
            'ko': '새로운 데이터로 완전 재렌더링',
            'ja': '新しいデータで完全再レンダリング',
            'zh': '使用新数据完全重新渲染'
          },
          'refresh': {
            'en': 'Partial update with incremental data',
            'ko': '증분 데이터로 부분 업데이트',
            'ja': '増分データで部分更新',
            'zh': '使用增量数据部分更新'
          },
          'remove': {
            'en': 'Remove component from DOM tree',
            'ko': 'DOM 트리에서 컴포넌트 제거',
            'ja': 'DOMツリーからコンポーネントを削除',
            'zh': '从DOM树中删除组件'
          },
          'replace': {
            'en': 'Replace with another template instance',
            'ko': '다른 템플릿 인스턴스로 교체',
            'ja': '別のテンプレートインスタンスに置換',
            'zh': '替换为另一个模板实例'
          }
        }
      }
    });
  ##
  
  <section id="architecture" class="section-Architecture py-16 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
    <div class="container mx-auto px-4">
      <!-- Header -->
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100">##=i18n.title##</h2>
        <p class="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">##=i18n.subtitle##</p>
      </div>

      <!-- Template Compilation Process -->
      <div class="mb-16">
        <h3 class="text-3xl font-semibold text-center mb-12 text-gray-900 dark:text-gray-100">##=i18n.compilationProcess.title##</h3>
        
        <!-- Flow Diagram -->
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700 mb-12">
          <div class="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0 lg:space-x-4">
            <!-- Step 1: Parsing -->
            <div class="flex-1 text-center">
              <div class="w-16 h-16 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg class="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
              <h4 class="font-semibold text-gray-900 dark:text-gray-100 mb-2">##=i18n.flow.templateText.title##</h4>
              <p class="text-sm text-gray-600 dark:text-gray-300">##=i18n.flow.templateText.description##</p>
            </div>

            <div class="hidden lg:block">
              <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </div>

            <!-- Step 2: Parse & Extract -->
            <div class="flex-1 text-center">
              <div class="w-16 h-16 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg class="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"></path>
                </svg>
              </div>
              <h4 class="font-semibold text-gray-900 dark:text-gray-100 mb-2">##=i18n.flow.parseExtract.title##</h4>
              <p class="text-sm text-gray-600 dark:text-gray-300">##=i18n.flow.parseExtract.description##</p>
            </div>

            <div class="hidden lg:block">
              <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </div>

            <!-- Step 3: Generate Function -->
            <div class="flex-1 text-center">
              <div class="w-16 h-16 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg class="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                </svg>
              </div>
              <h4 class="font-semibold text-gray-900 dark:text-gray-100 mb-2">##=i18n.flow.generateFunction.title##</h4>
              <p class="text-sm text-gray-600 dark:text-gray-300">##=i18n.flow.generateFunction.description##</p>
            </div>

            <div class="hidden lg:block">
              <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </div>

            <!-- Step 4: Execute & Render -->
            <div class="flex-1 text-center">
              <div class="w-16 h-16 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg class="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                </svg>
              </div>
              <h4 class="font-semibold text-gray-900 dark:text-gray-100 mb-2">##=i18n.flow.executeRender.title##</h4>
              <p class="text-sm text-gray-600 dark:text-gray-300">##=i18n.flow.executeRender.description##</p>
            </div>
          </div>
        </div>

        <!-- Process Steps -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <!-- Parsing -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                <svg class="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v1m9 0V7a2 2 0 00-2-2H9m2 0h2m-2 0v6m2-6h2"></path>
                </svg>
              </div>
              <h4 class="text-lg font-semibold text-gray-900 dark:text-gray-100">##=i18n.parsing.title##</h4>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.parsing.description##</p>
          </div>

          <!-- Extraction -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                <svg class="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"></path>
                </svg>
              </div>
              <h4 class="text-lg font-semibold text-gray-900 dark:text-gray-100">##=i18n.extraction.title##</h4>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.extraction.description##</p>
          </div>

          <!-- Compilation -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                <svg class="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                </svg>
              </div>
              <h4 class="text-lg font-semibold text-gray-900 dark:text-gray-100">##=i18n.compilation.title##</h4>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.compilation.description##</p>
          </div>

          <!-- Execution -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                <svg class="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h4 class="text-lg font-semibold text-gray-900 dark:text-gray-100">##=i18n.execution.title##</h4>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.execution.description##</p>
          </div>
        </div>
      </div>

      <!-- Template Scope Architecture -->
      <div class="mb-16">
        <h3 class="text-3xl font-semibold text-center mb-12 text-gray-900 dark:text-gray-100">##=i18n.templateScope.title##</h3>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Properties -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
            <h4 class="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">##=i18n.properties.title##</h4>
            <div class="space-y-4">
              <div class="flex items-start space-x-3">
                <div class="bg-blue-500 text-white rounded-lg p-2 text-sm font-mono">.element</div>
                <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.propertiesDescriptions.element##</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="bg-green-500 text-white rounded-lg p-2 text-sm font-mono">.data</div>
                <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.propertiesDescriptions.data##</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="bg-purple-500 text-white rounded-lg p-2 text-sm font-mono">.status</div>
                <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.propertiesDescriptions.status##</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="bg-orange-500 text-white rounded-lg p-2 text-sm font-mono">._id</div>
                <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.propertiesDescriptions.id##</p>
              </div>
            </div>
          </div>

          <!-- Methods -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
            <h4 class="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">##=i18n.methods.title##</h4>
            <div class="space-y-4">
              <div class="flex items-start space-x-3">
                <div class="bg-indigo-500 text-white rounded-lg p-2 text-sm font-mono">.render()</div>
                <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.methodsDescriptions.render##</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="bg-teal-500 text-white rounded-lg p-2 text-sm font-mono">.refresh()</div>
                <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.methodsDescriptions.refresh##</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="bg-red-500 text-white rounded-lg p-2 text-sm font-mono">.remove()</div>
                <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.methodsDescriptions.remove##</p>
              </div>
              <div class="flex items-start space-x-3">
                <div class="bg-gray-500 text-white rounded-lg p-2 text-sm font-mono">.replace()</div>
                <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.methodsDescriptions.replace##</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Lazy Evaluation System -->
      <div>
        <h3 class="text-3xl font-semibold text-center mb-12 text-gray-900 dark:text-gray-100">##=i18n.lazyEvaluation.title##</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <!-- Placeholders -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                <svg class="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
                </svg>
              </div>
              <h4 class="text-lg font-semibold text-gray-900 dark:text-gray-100">##=i18n.placeholders.title##</h4>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.placeholders.description##</p>
          </div>

          <!-- Deferred Processing -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                <svg class="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h4 class="text-lg font-semibold text-gray-900 dark:text-gray-100">##=i18n.deferredProcessing.title##</h4>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.deferredProcessing.description##</p>
          </div>

          <!-- Event Attachment -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                <svg class="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                </svg>
              </div>
              <h4 class="text-lg font-semibold text-gray-900 dark:text-gray-100">##=i18n.eventAttachment.title##</h4>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.eventAttachment.description##</p>
          </div>

          <!-- Timing Control -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                <svg class="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h4 class="text-lg font-semibold text-gray-900 dark:text-gray-100">##=i18n.timingControl.title##</h4>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.timingControl.description##</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>`,Uc=`<!-- Syntax Guide Section -->
<template id="section-Syntax">
  ##!
    compomint.addI18ns({
      'section-Syntax': {
        'title': {
          'en': 'Template Syntax Guide',
          'ko': '템플릿 문법 가이드',
          'ja': 'テンプレート構文ガイド',
          'zh': '模板语法指南'
        },
        'subtitle': {
          'en': 'Master Compomint\\'s powerful template expression system',
          'ko': 'Compomint의 강력한 템플릿 표현식 시스템을 마스터하세요',
          'ja': 'Compomintの強力なテンプレート表現システムをマスター',
          'zh': '掌握Compomint强大的模板表达式系统'
        },
        'expressions': {
          'title': {
            'en': 'Template Expressions',
            'ko': '템플릿 표현식',
            'ja': 'テンプレート表現',
            'zh': '模板表达式'
          }
        },
        'dataOutput': {
          'title': {
            'en': 'Data Output',
            'ko': '데이터 출력',
            'ja': 'データ出力',
            'zh': '数据输出'
          },
          'syntax': {
            'en': 'Data interpolation - outputs values directly',
            'ko': '데이터 보간 - 값을 직접 출력합니다',
            'ja': 'データ補間 - 値を直接出力',
            'zh': '数据插值 - 直接输出值'
          }
        },
        'htmlEscape': {
          'title': {
            'en': 'HTML Escaped Output',
            'ko': 'HTML 이스케이프 출력',
            'ja': 'HTMLエスケープ出力',
            'zh': 'HTML转义输出'
          },
          'syntax': {
            'en': 'Safe HTML rendering - prevents XSS attacks',
            'ko': '안전한 HTML 렌더링 - XSS 공격을 방지합니다',
            'ja': '安全なHTMLレンダリング - XSS攻撃を防ぐ',
            'zh': '安全的HTML渲染 - 防止XSS攻击'
          }
        },
        'elementInsertion': {
          'title': {
            'en': 'Element Insertion',
            'ko': '요소 삽입',
            'ja': '要素挿入',
            'zh': '元素插入'
          },
          'syntax': {
            'en': 'Embed components and DOM elements',
            'ko': '컴포넌트와 DOM 요소를 삽입합니다',
            'ja': 'コンポーネントとDOM要素を埋め込み',
            'zh': '嵌入组件和DOM元素'
          }
        },
        'codeBlocks': {
          'title': {
            'en': 'JavaScript Code',
            'ko': 'JavaScript 코드',
            'ja': 'JavaScriptコード',
            'zh': 'JavaScript代码'
          },
          'syntax': {
            'en': 'Execute JavaScript logic and define functions',
            'ko': 'JavaScript 로직을 실행하고 함수를 정의합니다',
            'ja': 'JavaScriptロジックを実行し関数を定義',
            'zh': '执行JavaScript逻辑并定义函数'
          }
        },
        'preEvaluation': {
          'title': {
            'en': 'Pre-evaluation',
            'ko': '사전 평가',
            'ja': '事前評価',
            'zh': '预评估'
          },
          'syntax': {
            'en': 'Runs once when template loads - i18n setup',
            'ko': '템플릿 로드 시 한 번 실행 - i18n 설정',
            'ja': 'テンプレート読み込み時に一度実行 - i18n設定',
            'zh': '模板加载时运行一次 - i18n设置'
          }
        },
        'lazyEvaluation': {
          'title': {
            'en': 'Lazy Evaluation',
            'ko': '지연 평가',
            'ja': '遅延評価',
            'zh': '延迟评估'
          },
          'syntax': {
            'en': 'Executes after DOM render - event binding',
            'ko': 'DOM 렌더링 후 실행 - 이벤트 바인딩',
            'ja': 'DOMレンダリング後に実行 - イベントバインディング',
            'zh': 'DOM渲染后执行 - 事件绑定'
          }
        },
        'attributes': {
          'title': {
            'en': 'HTML Attributes',
            'ko': 'HTML 속성',
            'ja': 'HTML属性',
            'zh': 'HTML属性'
          }
        },
        'eventHandling': {
          'title': {
            'en': 'Event Handling',
            'ko': '이벤트 처리',
            'ja': 'イベント処理',
            'zh': '事件处理'
          },
          'description': {
            'en': 'Attach event listeners to elements',
            'ko': '요소에 이벤트 리스너를 연결합니다',
            'ja': '要素にイベントリスナーをアタッチ',
            'zh': '为元素附加事件监听器'
          }
        },
        'namedElement': {
          'title': {
            'en': 'Named Elements',
            'ko': '명명된 요소',
            'ja': '名前付き要素',
            'zh': '命名元素'
          },
          'description': {
            'en': 'Create references to DOM elements',
            'ko': 'DOM 요소에 대한 참조를 생성합니다',
            'ja': 'DOM要素への参照を作成',
            'zh': '创建对DOM元素的引用'
          }
        },
        'elementRef': {
          'title': {
            'en': 'Element Variables',
            'ko': '요소 변수',
            'ja': '要素変数',
            'zh': '元素变量'
          },
          'description': {
            'en': 'Store element references in variables',
            'ko': '요소 참조를 변수에 저장합니다',
            'ja': '要素参照を変数に格納',
            'zh': '将元素引用存储在变量中'
          }
        },
        'loadCallback': {
          'title': {
            'en': 'Load Callbacks',
            'ko': '로드 콜백',
            'ja': 'ロードコールバック',
            'zh': '加载回调'
          },
          'description': {
            'en': 'Execute functions when element loads',
            'ko': '요소가 로드될 때 함수를 실행합니다',
            'ja': '要素の読み込み時に関数を実行',
            'zh': '元素加载时执行函数'
          }
        },
        'builtinVars': {
          'title': {
            'en': 'Built-in Variables',
            'ko': '내장 변수',
            'ja': '組み込み変数',
            'zh': '内置变量'
          }
        },
        'dataVar': {
          'description': {
            'en': 'Data passed to the component',
            'ko': '컴포넌트에 전달된 데이터',
            'ja': 'コンポーネントに渡されたデータ',
            'zh': '传递给组件的数据'
          }
        },
        'statusVar': {
          'description': {
            'en': 'Component state (persists across refreshes)',
            'ko': '컴포넌트 상태 (새로고침 시에도 유지)',
            'ja': 'コンポーネント状態 (更新時も維持)',
            'zh': '组件状态（刷新时保持）'
          }
        },
        'componentVar': {
          'description': {
            'en': 'Component instance with methods',
            'ko': '메서드가 있는 컴포넌트 인스턴스',
            'ja': 'メソッド付きコンポーネントインスタンス',
            'zh': '带有方法的组件实例'
          }
        },
        'i18nVar': {
          'description': {
            'en': 'Internationalization object',
            'ko': '국제화 객체',
            'ja': '国際化オブジェクト',
            'zh': '国际化对象'
          }
        },
        'tmplVar': {
          'description': {
            'en': 'Template registry for component access',
            'ko': '컴포넌트 접근을 위한 템플릿 레지스트리',
            'ja': 'コンポーネントアクセス用テンプレートレジストリ',
            'zh': '用于组件访问的模板注册表'
          }
        },
        'examples': {
          'title': {
            'en': 'Interactive Examples',
            'ko': '인터랙티브 예제',
            'ja': 'インタラクティブ例',
            'zh': '交互式示例'
          }
        },
        'basicExample': {
          'title': {
            'en': 'Basic Template',
            'ko': '기본 템플릿',
            'ja': '基本テンプレート',
            'zh': '基础模板'
          },
          'description': {
            'en': 'Simple data binding and output',
            'ko': '간단한 데이터 바인딩과 출력',
            'ja': '簡単なデータバインディングと出力',
            'zh': '简单的数据绑定和输出'
          }
        },
        'interactiveExample': {
          'title': {
            'en': 'Interactive Component',
            'ko': '인터랙티브 컴포넌트',
            'ja': 'インタラクティブコンポーネント',
            'zh': '交互式组件'
          },
          'description': {
            'en': 'Event handling and state management',
            'ko': '이벤트 처리와 상태 관리',
            'ja': 'イベント処理と状態管理',
            'zh': '事件处理和状态管理'
          }
        }
      }
    });
  ##

  <section id="syntax" class="section-Syntax py-16 bg-white dark:bg-gray-800">
    <div class="container mx-auto px-4">
      <!-- Header -->
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100">##=i18n.title##</h2>
        <p class="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">##=i18n.subtitle##</p>
      </div>

      <!-- Template Expressions -->
      <div class="mb-16">
        <h3 class="text-3xl font-semibold text-center mb-12 text-gray-900 dark:text-gray-100">##=i18n.expressions.title##</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Data Output -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                <svg class="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
              <h4 class="text-xl font-semibold text-gray-900 dark:text-gray-100">##=i18n.dataOutput.title##</h4>
            </div>
            <div class="bg-gray-800 rounded-lg p-3 mb-3">
              <code class="text-green-400 font-mono text-sm">#\\#=data.name#\\#</code>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.dataOutput.syntax##</p>
          </div>

          <!-- HTML Escape -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                <svg class="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <h4 class="text-xl font-semibold text-gray-900 dark:text-gray-100">##=i18n.htmlEscape.title##</h4>
            </div>
            <div class="bg-gray-800 rounded-lg p-3 mb-3">
              <code class="text-green-400 font-mono text-sm">#\\#-data.html#\\#</code>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.htmlEscape.syntax##</p>
          </div>

          <!-- Element Insertion -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                <svg class="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                </svg>
              </div>
              <h4 class="text-xl font-semibold text-gray-900 dark:text-gray-100">##=i18n.elementInsertion.title##</h4>
            </div>
            <div class="bg-gray-800 rounded-lg p-3 mb-3">
              <code class="text-green-400 font-mono text-sm">#\\#%component#\\#</code>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.elementInsertion.syntax##</p>
          </div>

          <!-- JavaScript Code -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                <svg class="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                </svg>
              </div>
              <h4 class="text-xl font-semibold text-gray-900 dark:text-gray-100">##=i18n.codeBlocks.title##</h4>
            </div>
            <div class="bg-gray-800 rounded-lg p-3 mb-3">
              <code class="text-green-400 font-mono text-sm">#\\# let x = 5; #\\#</code>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.codeBlocks.syntax##</p>
          </div>

          <!-- Pre-evaluation -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                <svg class="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h4 class="text-xl font-semibold text-gray-900 dark:text-gray-100">##=i18n.preEvaluation.title##</h4>
            </div>
            <div class="bg-gray-800 rounded-lg p-3 mb-3">
              <code class="text-green-400 font-mono text-sm">#\\#! setup() #\\#</code>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.preEvaluation.syntax##</p>
          </div>

          <!-- Lazy Evaluation -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                <svg class="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h4 class="text-xl font-semibold text-gray-900 dark:text-gray-100">##=i18n.lazyEvaluation.title##</h4>
            </div>
            <div class="bg-gray-800 rounded-lg p-3 mb-3">
              <code class="text-green-400 font-mono text-sm">#\\#\\# initEvents() #\\#</code>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.lazyEvaluation.syntax##</p>
          </div>
        </div>
      </div>

      <!-- HTML Attributes -->
      <div class="mb-16">
        <h3 class="text-3xl font-semibold text-center mb-12 text-gray-900 dark:text-gray-100">##=i18n.attributes.title##</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <!-- Event Handling -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <h4 class="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">##=i18n.eventHandling.title##</h4>
            <div class="bg-gray-800 rounded-lg p-3 mb-3">
              <code class="text-green-400 font-mono text-sm">data-co-event="#\\#:{click: handleClick}#\\#"</code>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.eventHandling.description##</p>
          </div>

          <!-- Named Elements -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <h4 class="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">##=i18n.namedElement.title##</h4>
            <div class="bg-gray-800 rounded-lg p-3 mb-3">
              <code class="text-green-400 font-mono text-sm">data-co-named-element="#\\\\#:'inputField'#\\\\#"</code>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.namedElement.description##</p>
          </div>

          <!-- Element Variables -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <h4 class="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">##=i18n.elementRef.title##</h4>
            <div class="bg-gray-800 rounded-lg p-3 mb-3">
              <code class="text-green-400 font-mono text-sm">data-co-element-ref="#\\#:container#\\#"</code>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.elementRef.description##</p>
          </div>

          <!-- Load Callbacks -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <h4 class="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">##=i18n.loadCallback.title##</h4>
            <div class="bg-gray-800 rounded-lg p-3 mb-3">
              <code class="text-green-400 font-mono text-sm">data-co-load="#\\#:initElement#\\#"</code>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.loadCallback.description##</p>
          </div>
        </div>
      </div>

      <!-- Built-in Variables -->
      <div class="mb-16">
        <h3 class="text-3xl font-semibold text-center mb-12 text-gray-900 dark:text-gray-100">##=i18n.builtinVars.title##</h3>
        
        <div class="bg-gray-50 dark:bg-gray-700 rounded-xl p-8">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div class="flex items-start space-x-3">
              <div class="bg-blue-500 text-white rounded-lg p-2 text-sm font-mono">data</div>
              <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.dataVar.description##</p>
            </div>
            <div class="flex items-start space-x-3">
              <div class="bg-green-500 text-white rounded-lg p-2 text-sm font-mono">status</div>
              <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.statusVar.description##</p>
            </div>
            <div class="flex items-start space-x-3">
              <div class="bg-purple-500 text-white rounded-lg p-2 text-sm font-mono">component</div>
              <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.componentVar.description##</p>
            </div>
            <div class="flex items-start space-x-3">
              <div class="bg-orange-500 text-white rounded-lg p-2 text-sm font-mono">i18n</div>
              <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.i18nVar.description##</p>
            </div>
            <div class="flex items-start space-x-3">
              <div class="bg-red-500 text-white rounded-lg p-2 text-sm font-mono">tmpl</div>
              <p class="text-gray-600 dark:text-gray-300 text-sm">##=i18n.tmplVar.description##</p>
            </div>
            <div class="flex items-start space-x-3">
              <div class="bg-indigo-500 text-white rounded-lg p-2 text-sm font-mono">compomint</div>
              <p class="text-gray-600 dark:text-gray-300 text-sm">Global compomint object</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>`,Bc=`<!-- Installation Guide Section -->
<template id="section-Installation">
  ##!
    compomint.addI18ns({
      'section-Installation': {
        'title': {
          'en': 'Getting Started',
          'ko': '시작하기',
          'ja': '始める',
          'zh': '开始使用'
        },
        'subtitle': {
          'en': 'Learn how to install Compomint and set up your first project with template loading',
          'ko': 'Compomint를 설치하고 템플릿 로딩으로 첫 프로젝트를 설정하는 방법을 알아보세요',
          'ja': 'Compomintをインストールし、テンプレートローディングで最初のプロジェクトを設定する方法を学習',
          'zh': '学习如何安装Compomint并使用模板加载设置您的第一个项目'
        },
        'installation': {
          'title': {
            'en': 'Installation Methods',
            'ko': '설치 방법',
            'ja': 'インストール方法',
            'zh': '安装方法'
          }
        },
        'npm': {
          'title': {
            'en': 'NPM Package',
            'ko': 'NPM 패키지',
            'ja': 'NPMパッケージ',
            'zh': 'NPM包'
          },
          'description': {
            'en': 'Install Compomint as a dependency in your Node.js project',
            'ko': 'Node.js 프로젝트에서 Compomint를 의존성으로 설치',
            'ja': 'Node.jsプロジェクトでCompomintを依存関係としてインストール',
            'zh': '在Node.js项目中将Compomint作为依赖项安装'
          }
        },
        'cdn': {
          'title': {
            'en': 'CDN Import',
            'ko': 'CDN 가져오기',
            'ja': 'CDNインポート',
            'zh': 'CDN导入'
          },
          'description': {
            'en': 'Include Compomint directly in your HTML using jsDelivr CDN',
            'ko': 'jsDelivr CDN을 사용하여 HTML에서 직접 Compomint 포함',
            'ja': 'jsDelivr CDNを使用してHTMLに直接Compomintを含める',
            'zh': '使用jsDelivr CDN在HTML中直接包含Compomint'
          }
        },
        'module': {
          'title': {
            'en': 'ES Module',
            'ko': 'ES 모듈',
            'ja': 'ESモジュール',
            'zh': 'ES模块'
          },
          'description': {
            'en': 'Import Compomint as an ES module in modern browsers',
            'ko': '모던 브라우저에서 ES 모듈로 Compomint 가져오기',
            'ja': 'モダンブラウザでESモジュールとしてCompomintをインポート',
            'zh': '在现代浏览器中将Compomint作为ES模块导入'
          }
        },
        'download': {
          'title': {
            'en': 'Direct Download',
            'ko': '직접 다운로드',
            'ja': '直接ダウンロード',
            'zh': '直接下载'
          },
          'description': {
            'en': 'Download the compiled library file for local hosting',
            'ko': '로컬 호스팅을 위한 컴파일된 라이브러리 파일 다운로드',
            'ja': 'ローカルホスティング用のコンパイルされたライブラリファイルをダウンロード',
            'zh': '下载编译后的库文件进行本地托管'
          }
        },
        'templateLoading': {
          'title': {
            'en': 'Template Loading Methods',
            'ko': '템플릿 로딩 방법',
            'ja': 'テンプレートローディング方法',
            'zh': '模板加载方法'
          }
        },
        'basicUsage': {
          'title': {
            'en': 'Basic Usage',
            'ko': '기본 사용법',
            'ja': '基本的な使用法',
            'zh': '基本用法'
          },
          'description': {
            'en': 'Simple template loading from a single file',
            'ko': '단일 파일에서 간단한 템플릿 로딩',
            'ja': '単一ファイルからの簡単なテンプレートローディング',
            'zh': '从单个文件简单加载模板'
          }
        },
        'multipleFiles': {
          'title': {
            'en': 'Multiple Files',
            'ko': '여러 파일',
            'ja': '複数ファイル',
            'zh': '多个文件'
          },
          'description': {
            'en': 'Load templates from multiple files simultaneously',
            'ko': '여러 파일에서 동시에 템플릿 로딩',
            'ja': '複数のファイルから同時にテンプレートをロード',
            'zh': '同时从多个文件加载模板'
          }
        },
        'asyncAwait': {
          'title': {
            'en': 'Async/Await',
            'ko': 'Async/Await',
            'ja': 'Async/Await',
            'zh': 'Async/Await'
          },
          'description': {
            'en': 'Modern async/await syntax for template loading',
            'ko': '템플릿 로딩을 위한 최신 async/await 문법',
            'ja': 'テンプレートローディングのためのモダンなasync/await構文',
            'zh': '用于模板加载的现代async/await语法'
          }
        },
        'loadingOptions': {
          'title': {
            'en': 'Loading Options',
            'ko': '로딩 옵션',
            'ja': 'ローディングオプション',
            'zh': '加载选项'
          },
          'description': {
            'en': 'Advanced options for loading scripts, styles, and links',
            'ko': '스크립트, 스타일, 링크 로딩을 위한 고급 옵션',
            'ja': 'スクリプト、スタイル、リンクのローディングのための高度なオプション',
            'zh': '用于加载脚本、样式和链接的高级选项'
          }
        },
        'moduleBundler': {
          'title': {
            'en': 'Module Bundler',
            'ko': '모듈 번들러',
            'ja': 'モジュールバンドラー',
            'zh': '模块打包器'
          },
          'description': {
            'en': 'Import templates as raw strings via loaders and use addTmpls',
            'ko': '로더를 통해 템플릿을 문자열로 가져와서 addTmpls 사용',
            'ja': 'ローダーを通じてテンプレートを文字列としてインポートし、addTmplsを使用',
            'zh': '通过加载器将模板作为字符串导入并使用addTmpls'
          }
        },
        'projectStructure': {
          'title': {
            'en': 'Recommended Project Structure',
            'ko': '권장 프로젝트 구조',
            'ja': '推奨プロジェクト構造',
            'zh': '推荐的项目结构'
          }
        },
        'quickStart': {
          'title': {
            'en': 'Quick Start Example',
            'ko': '빠른 시작 예제',
            'ja': 'クイックスタート例',
            'zh': '快速开始示例'
          }
        }
      }
    });
  ##

  <section id="installation" class="section-Installation py-16 bg-white dark:bg-gray-800">
    <div class="container mx-auto px-4">
      <!-- Header -->
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100">##=i18n.title##</h2>
        <p class="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">##=i18n.subtitle##</p>
      </div>

      <!-- Installation Methods -->
      <div class="mb-16">
        <h3 class="text-3xl font-semibold text-center mb-12 text-gray-900 dark:text-gray-100">##=i18n.installation.title##</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <!-- NPM Package -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                <svg class="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
              <h4 class="text-xl font-semibold text-gray-900 dark:text-gray-100">##=i18n.npm.title##</h4>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm mb-4">##=i18n.npm.description##</p>
            <div class="bg-gray-800 rounded-lg p-4">
              <code class="text-green-400 font-mono text-sm">npm install compomint</code>
            </div>
          </div>

          <!-- CDN Import -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                <svg class="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"></path>
                </svg>
              </div>
              <h4 class="text-xl font-semibold text-gray-900 dark:text-gray-100">##=i18n.cdn.title##</h4>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm mb-4">##=i18n.cdn.description##</p>
            <div class="bg-gray-800 rounded-lg p-4">
              <code class="text-green-400 font-mono text-sm break-all">
                &lt; script src="https://cdn.jsdelivr.net/npm/compomint@latest/dist/compomint.min.js"&gt;&lt; /script &gt;
              </code>
            </div>
          </div>

          <!-- ES Module -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                <svg class="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                </svg>
              </div>
              <h4 class="text-xl font-semibold text-gray-900 dark:text-gray-100">##=i18n.module.title##</h4>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm mb-4">##=i18n.module.description##</p>
            <div class="bg-gray-800 rounded-lg p-4">
              <code class="text-green-400 font-mono text-sm">
                import { compomint, tmpl } from "compomint";
              </code>
            </div>
          </div>

          <!-- Direct Download -->
          <div class="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                <svg class="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
              <h4 class="text-xl font-semibold text-gray-900 dark:text-gray-100">##=i18n.download.title##</h4>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm mb-4">##=i18n.download.description##</p>
            <div class="bg-gray-800 rounded-lg p-4">
              <code class="text-green-400 font-mono text-sm break-all">
                https://github.com/kurukona/compomint/releases
              </code>
            </div>
          </div>
        </div>
      </div>

      <!-- Template Loading -->
      <div class="mb-16">
        <h3 class="text-3xl font-semibold text-center mb-12 text-gray-900 dark:text-gray-100">##=i18n.templateLoading.title##</h3>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Basic Usage -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div class="flex items-center mb-4">
              <div class="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3">
                <svg class="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
              <h4 class="text-lg font-semibold text-gray-900 dark:text-gray-100">##=i18n.basicUsage.title##</h4>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm mb-4">##=i18n.basicUsage.description##</p>
            <div class="bg-gray-800 rounded-lg p-4">
              <pre class="text-green-400 font-mono text-sm overflow-x-auto">
// Load single template file
compomint.addTmplByUrl(
  "templates.html", 
  function() {
    console.log("Templates loaded!");
    const component = tmpl.my.Component({});
    document.body.appendChild(component.element);
});
</pre>
            </div>
          </div>

          <!-- Multiple Files -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div class="flex items-center mb-4">
              <div class="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mr-3">
                <svg class="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                </svg>
              </div>
              <h4 class="text-lg font-semibold text-gray-900 dark:text-gray-100">##=i18n.multipleFiles.title##</h4>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm mb-4">##=i18n.multipleFiles.description##</p>
            <div class="bg-gray-800 rounded-lg p-4">
              <pre class="text-green-400 font-mono text-sm overflow-x-auto">// Load multiple template files
compomint.addTmplByUrl([
  "templates/header.html",
  "templates/main.html",
  "templates/footer.html"
], function() {
  console.log("All templates loaded!");
  initializeApp();
});
</pre>
            </div>
          </div>

          <!-- Async/Await -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div class="flex items-center mb-4">
              <div class="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mr-3">
                <svg class="w-5 h-5 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h4 class="text-lg font-semibold text-gray-900 dark:text-gray-100">##=i18n.asyncAwait.title##</h4>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm mb-4">##=i18n.asyncAwait.description##</p>
            <div class="bg-gray-800 rounded-lg p-4">
              <pre class="text-green-400 font-mono text-sm overflow-x-auto">
// Modern async/await syntax
async function loadAndInitialize() {
  try {
    await compomint.addTmplByUrl("templates.html");
    console.log("Templates loaded successfully!");
    const app = tmpl.app.Main({});
    document.body.appendChild(app.element);
  } catch (error) {
    console.error("Failed to load templates:", error);
  }
}</pre>
            </div>
          </div>

          <!-- Loading Options -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div class="flex items-center mb-4">
              <div class="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mr-3">
                <svg class="w-5 h-5 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
              <h4 class="text-lg font-semibold text-gray-900 dark:text-gray-100">##=i18n.loadingOptions.title##</h4>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm mb-4">##=i18n.loadingOptions.description##</p>
            <div class="bg-gray-800 rounded-lg p-4">
              <pre class="text-green-400 font-mono text-sm overflow-x-auto">
// Advanced loading options
await compomint.addTmplByUrl(
  [
    "templates.html"
  ],
  {
    loadScript: true,  // Load script tags
    loadStyle: true,   // Load style tags
    loadLink: true     // Load link tags
  });
</pre>
            </div>
          </div>

          <!-- Module Bundler -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div class="flex items-center mb-4">
              <div class="w-10 h-10 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center mr-3">
                <svg class="w-5 h-5 text-pink-600 dark:text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                </svg>
              </div>
              <h4 class="text-lg font-semibold text-gray-900 dark:text-gray-100">##=i18n.moduleBundler.title##</h4>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm mb-4">##=i18n.moduleBundler.description##</p>
            <div class="bg-gray-800 rounded-lg p-4">
              <pre class="text-green-400 font-mono text-sm overflow-x-auto">
// Load as string via bundler (e.g. raw-loader or ?raw)
import myTmpl from './my-tmpl.cmint?raw';

compomint.addTmpls(myTmpl);
const component = tmpl.my.Component({});
document.body.appendChild(component.element);
</pre>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>`,Wc=`<!-- Documentation Section -->
<template id="section-Documentation">
  ##!
    compomint.addI18ns({
      'section-Documentation': {
        'title': {
          'en': 'Learn More',
          'ko': '더 알아보기',
          'ja': 'もっと詳しく',
          'zh': '了解更多'
        },
        'description': {
          'en': 'Check out detailed documentation and resources for Compomint.',
          'ko': 'Compomint에 대한 자세한 정보와 문서를 확인하세요.',
          'ja': 'Compomintの詳細なドキュメントとリソースをご覧ください。',
          'zh': '查看Compomint的详细文档和资源。'
        }
      }
    });
  ##
  <section id="documentation" class="py-16 bg-white dark:bg-gray-800">
    <div class="container mx-auto px-4 text-center">
      <h2 class="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">##=i18n.title##</h2>
      <p class="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">##=i18n.description##</p>
      <div class="flex flex-wrap justify-center gap-4">
        <a href="##=window.compomintRouter ? window.compomintRouter.buildRoutePath('tutorial', document.documentElement.lang || 'en') : '/tutorial/'##" class="bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-600 hover:to-blue-700 text-white px-6 py-3 rounded-lg font-semibold text-lg shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h1m4 0h1"></path>
          </svg>
          <span>Interactive Tutorial</span>
        </a>
        <a href="https://kurukona.github.io/compomint/" class="bg-indigo-50 dark:bg-indigo-900 hover:bg-indigo-100 dark:hover:bg-indigo-800 text-indigo-700 dark:text-indigo-200 px-6 py-3 rounded-lg font-medium transition-colors duration-200">
          Getting Started
        </a>
        <a href="https://kurukona.github.io/compomint/#basic-usage" class="bg-indigo-50 dark:bg-indigo-900 hover:bg-indigo-100 dark:hover:bg-indigo-800 text-indigo-700 dark:text-indigo-200 px-6 py-3 rounded-lg font-medium transition-colors duration-200">
          Basic Usage
        </a>
        <a href="https://kurukona.github.io/compomint/#template-syntax" class="bg-indigo-50 dark:bg-indigo-900 hover:bg-indigo-100 dark:hover:bg-indigo-800 text-indigo-700 dark:text-indigo-200 px-6 py-3 rounded-lg font-medium transition-colors duration-200">
          Template Syntax
        </a>
        <a href="https://kurukona.github.io/compomint/#api-reference" class="bg-indigo-50 dark:bg-indigo-900 hover:bg-indigo-100 dark:hover:bg-indigo-800 text-indigo-700 dark:text-indigo-200 px-6 py-3 rounded-lg font-medium transition-colors duration-200">
          API Reference
        </a>
        <a href="https://github.com/kurukona/compomint/tree/master/examples" class="bg-indigo-50 dark:bg-indigo-900 hover:bg-indigo-100 dark:hover:bg-indigo-800 text-indigo-700 dark:text-indigo-200 px-6 py-3 rounded-lg font-medium transition-colors duration-200">
          Examples
        </a>
        <a href="https://github.com/kurukona/compomint" class="bg-indigo-50 dark:bg-indigo-900 hover:bg-indigo-100 dark:hover:bg-indigo-800 text-indigo-700 dark:text-indigo-200 px-6 py-3 rounded-lg font-medium transition-colors duration-200">
          GitHub
        </a>
      </div>
    </div>
  </section>
</template>`,Fc=`<!-- Framework Integrations Section -->
<template id="section-Integrations">
  ##!
    compomint.addI18ns({
      'section-Integrations': {
        'title': {
          'en': 'Framework Integrations',
          'ko': '프레임워크 통합',
          'ja': 'フレームワーク統合',
          'zh': '框架集成'
        },
        'subtitle': {
          'en': 'Compomint can be integrated with popular UI frameworks with careful consideration',
          'ko': 'Compomint는 신중한 고려를 통해 인기있는 UI 프레임워크와 통합할 수 있습니다',
          'ja': 'Compomintは慎重な検討により人気のあるUIフレームワークと統合できます',
          'zh': 'Compomint可以通过仔细考虑与流行的UI框架集成'
        },
        'description': {
          'en': 'Compomint can be integrated with existing UI frameworks as a complementary templating solution. While full integration requires careful consideration of each framework\\'s architecture, Compomint can work alongside React, Vue, and others for specific use cases. Please review the examples and limitations below.',
          'ko': 'Compomint는 기존 UI 프레임워크와 보완적인 템플릿 솔루션으로 통합될 수 있습니다. 완전한 통합은 각 프레임워크의 아키텍처를 신중히 고려해야 하지만, Compomint는 특정 사용 사례에서 React, Vue 등과 함께 작동할 수 있습니다. 아래 예시와 제약사항을 확인해주세요.',
          'ja': 'Compomintは既存のUIフレームワークと補完的なテンプレートソリューションとして統合できます。完全な統合には各フレームワークのアーキテクチャを慎重に検討する必要がありますが、Compomintは特定の使用例でReact、Vueなどと併用できます。以下の例と制限事項をご確認ください。',
          'zh': 'Compomint可以作为补充模板解决方案与现有UI框架集成。虽然完全集成需要仔细考虑每个框架的架构，但Compomint可以在特定用例中与React、Vue等一起工作。请查看下面的示例和限制。'
        },
        'benefits': {
          'title': {
            'en': 'Integration Benefits',
            'ko': '통합 이점',
            'ja': '統合の利点',
            'zh': '集成优势'
          },
          'items': {
            'gradual': {
              'en': 'Gradual adoption - Start small and scale progressively',
              'ko': '점진적 도입 - 작게 시작하여 점진적으로 확장',
              'ja': '段階的な採用 - 小さく始めて段階的に拡張',
              'zh': '渐进式采用 - 从小规模开始，逐步扩展'
            },
            'coexistence': {
              'en': 'Peaceful coexistence - Works alongside existing components',
              'ko': '평화로운 공존 - 기존 컴포넌트와 함께 작동',
              'ja': '平和な共存 - 既存のコンポーネントと一緒に動作',
              'zh': '和谐共存 - 与现有组件并行工作'
            },
            'enhanced': {
              'en': 'Enhanced templating - Powerful template syntax without complexity',
              'ko': '향상된 템플릿 - 복잡성 없는 강력한 템플릿 문법',
              'ja': '強化されたテンプレート - 複雑さなしで強力なテンプレート構文',
              'zh': '增强的模板 - 无复杂性的强大模板语法'
            },
            'lightweight': {
              'en': 'Lightweight footprint - Small size with no performance impact',
              'ko': '가벼운 용량 - 성능 영향 없이 작은 크기',
              'ja': '軽量フットプリント - 性能影響なしで小さなサイズ',
              'zh': '轻量级 - 小体积，无性能影响'
            }
          }
        },
        'react': {
          'title': {
            'en': 'React Integration',
            'ko': 'React 통합',
            'ja': 'React統合',
            'zh': 'React集成'
          },
          'description': {
            'en': 'Use Compomint templates within React components for flexible UI templating',
            'ko': '유연한 UI 템플릿을 위해 React 컴포넌트 내에서 Compomint 템플릿 사용',
            'ja': '柔軟なUIテンプレートのためにReactコンポーネント内でCompomintテンプレートを使用',
            'zh': '在React组件中使用Compomint模板以获得灵活的UI模板'
          }
        },
        'vue': {
          'title': {
            'en': 'Vue Integration',
            'ko': 'Vue 통합',
            'ja': 'Vue統合',
            'zh': 'Vue集成'
          },
          'description': {
            'en': 'Combine Vue\\'s reactivity with Compomint\\'s powerful templating system',
            'ko': 'Vue의 반응성과 Compomint의 강력한 템플릿 시스템 결합',
            'ja': 'VueのリアクティブさとCompomintの強力なテンプレートシステムを組み合わせ',
            'zh': '将Vue的响应性与Compomint的强大模板系统结合'
          }
        },
        'other': {
          'title': {
            'en': 'Other Frameworks',
            'ko': '기타 프레임워크',
            'ja': 'その他のフレームワーク',
            'zh': '其他框架'
          },
          'description': {
            'en': 'Integration with Angular, Svelte, Solid.js, and other frameworks requires careful evaluation of compatibility',
            'ko': 'Angular, Svelte, Solid.js 및 기타 프레임워크와의 통합은 호환성에 대한 신중한 평가가 필요합니다',
            'ja': 'Angular、Svelte、Solid.js、その他のフレームワークとの統合には、互換性の慎重な評価が必要です',
            'zh': '与Angular、Svelte、Solid.js和其他框架的集成需要仔细评估兼容性'
          }
        },
      }
    });
  ##
  ##
    // Use integration examples data passed from main.js
    const integrationExamples = data.integrationExamples ? data.integrationExamples() : [];

    const imports = [];
    imports.push({type: 'js', text: 'https://cdn.jsdelivr.net/gh/kurukona/compomint@latest/dist/compomint.umd.min.js'});
    document.querySelectorAll('link[rel="stylesheet"]').forEach(css => {
      if (css.href.includes('/output')) imports.push({type: 'css', text: css.href});
    });
  ##

  <section id="integrations" class="section-Integrations py-16 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold mb-4 text-gray-900 dark:text-gray-100">##=i18n.title##</h2>
        <p class="text-lg text-gray-600 dark:text-gray-300 mb-6">##=i18n.subtitle##</p>
        <div class="max-w-4xl mx-auto text-gray-700 dark:text-gray-300">
          <p>##=i18n.description##</p>
        </div>
      </div>

      <!-- Integration Benefits -->
      <div class="mb-16">
        <h3 class="text-2xl font-semibold text-center mb-8 text-gray-900 dark:text-gray-100">##=i18n.benefits.title##</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <div class="flex items-start gap-4 sm:block">
              <div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center flex-shrink-0 sm:mb-4">
                <svg class="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <div>
                <h4 class="font-semibold text-gray-900 dark:text-gray-100 mb-2">##=i18n.benefits.items.gradual().split(' - ')[0]##</h4>
                <p class="text-sm text-gray-600 dark:text-gray-300">##=i18n.benefits.items.gradual().split(' - ')[1]##</p>
              </div>
            </div>
          </div>
          
          <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <div class="flex items-start gap-4 sm:block">
              <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center flex-shrink-0 sm:mb-4">
                <svg class="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
              </div>
              <div>
                <h4 class="font-semibold text-gray-900 dark:text-gray-100 mb-2">##=i18n.benefits.items.coexistence().split(' - ')[0]##</h4>
                <p class="text-sm text-gray-600 dark:text-gray-300">##=i18n.benefits.items.coexistence().split(' - ')[1]##</p>
              </div>
            </div>
          </div>
          
          <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <div class="flex items-start gap-4 sm:block">
              <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center flex-shrink-0 sm:mb-4">
                <svg class="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                </svg>
              </div>
              <div>
                <h4 class="font-semibold text-gray-900 dark:text-gray-100 mb-2">##=i18n.benefits.items.enhanced().split(' - ')[0]##</h4>
                <p class="text-sm text-gray-600 dark:text-gray-300">##=i18n.benefits.items.enhanced().split(' - ')[1]##</p>
              </div>
            </div>
          </div>
          
          <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <div class="flex items-start gap-4 sm:block">
              <div class="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center flex-shrink-0 sm:mb-4">
                <svg class="w-6 h-6 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <div>
                <h4 class="font-semibold text-gray-900 dark:text-gray-100 mb-2">##=i18n.benefits.items.lightweight().split(' - ')[0]##</h4>
                <p class="text-sm text-gray-600 dark:text-gray-300">##=i18n.benefits.items.lightweight().split(' - ')[1]##</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Integration Examples -->
      <div class="space-y-12">
        ##integrationExamples.forEach((example, index) => {##
          <div class="bg-white dark:bg-gray-800 shadow-lg rounded-lg rounded-br-none overflow-hidden">
            <div class="p-6 border-b dark:border-gray-700">
              <div class="flex items-center mb-4">
                <div class="w-10 h-10 bg-gradient-to-r ##=example.gradient## rounded-lg flex items-center justify-center mr-4">
                  <span class="text-white font-bold text-lg">##=example.icon##</span>
                </div>
                <div>
                  <h3 class="text-xl font-semibold text-gray-900 dark:text-gray-100">##=example.title##</h3>
                  <p class="text-gray-600 dark:text-gray-300">##=example.description##</p>
                </div>
              </div>
            </div>
            
            <!-- Interactive Example -->
            <div class="resize-y overflow-hidden p-3 ##=example.class##">
              ##%tmpl.cmint.Playground({
                imports: imports.concat(example.imports || []),
                template: example.template || null,
                code: example.code,
                type: example.type || 'code',
                showConsole: example.showConsole || false,
                renderingAreaOnload: (iframeWindow) => {
                  iframeWindow.compomint = iframeWindow.Compomint.compomint;
                  iframeWindow.tmpl = iframeWindow.Compomint.tmpl;

                  iframeWindow.document.body.appendChild = function(element) {
                    return iframeWindow.document.getElementById('render-container').appendChild(element);
                  };
                }
              })##
            </div>
          </div>
        ##})##
      </div>


    </div>
  </section>
</template>`,Gc=`<!-- AI Training Data Section -->
<template id="section-AiTrainingData">
  ##!
    compomint.addI18ns({
      'section-AiTrainingData': {
        'title': {
          'en': 'AI Training Data',
          'ko': 'AI 학습 데이터',
          'ja': 'AIトレーニングデータ',
          'zh': 'AI训练数据'
        },
        'subtitle': {
          'en': 'Download Compomint coding guides for AI assistants',
          'ko': 'AI 어시스턴트를 위한 Compomint 코딩 가이드 다운로드',
          'ja': 'AIアシスタント向けCompomintコーディングガイドをダウンロード',
          'zh': '下载AI助手的Compomint编码指南'
        },
        'description': {
          'en': 'Train your AI coding assistants with comprehensive Compomint framework guides. These markdown files contain detailed instructions, best practices, and examples for effective Compomint development.',
          'ko': 'AI 코딩 어시스턴트를 위한 포괄적인 Compomint 프레임워크 가이드입니다. 이 마크다운 파일들은 효과적인 Compomint 개발을 위한 상세한 지침, 모범 사례 및 예제를 포함하고 있습니다.',
          'ja': 'AIコーディングアシスタントに包括的なCompomintフレームワークガイドでトレーニングしましょう。これらのマークダウンファイルには、効果的なCompomint開発のための詳細な手順、ベストプラクティス、例が含まれています。',
          'zh': '使用全面的Compomint框架指南训练您的AI编码助手。这些markdown文件包含详细说明、最佳实践和示例，用于有效的Compomint开发。'
        },
        'guides': {
          'type1': {
            'title': {
              'en': 'Type 1: Coding Standards',
              'ko': 'Type 1: 코딩 표준',
              'ja': 'Type 1: コーディング規約',
              'zh': 'Type 1: 编码规范'
            },
            'description': {
              'en': 'Project coding standards with basic setup, template structure, and naming conventions',
              'ko': '기본 설정, 템플릿 구조 및 네이밍 규칙을 포함한 프로젝트 코딩 표준',
              'ja': '基本設定、テンプレート構造、命名規則を含むプロジェクトコーディング規約',
              'zh': '包含基本设置、模板结构和命名约定的项目编码规范'
            }
          },
          'type2': {
            'title': {
              'en': 'Type 2: HTML Conversion Guide',
              'ko': 'Type 2: HTML 변환 가이드',
              'ja': 'Type 2: HTML変換ガイド',
              'zh': 'Type 2: HTML转换指南'
            },
            'description': {
              'en': 'Comprehensive guide for converting HTML to Compomint templates with detailed examples',
              'ko': '상세한 예제와 함께 HTML을 Compomint 템플릿으로 변환하는 종합 가이드',
              'ja': '詳細な例を含むHTMLからCompomintテンプレートへの変換総合ガイド',
              'zh': '包含详细示例的HTML转换为Compomint模板的综合指南'
            }
          },
          'type3': {
            'title': {
              'en': 'Type 3: Quick Reference',
              'ko': 'Type 3: 빠른 참조',
              'ja': 'Type 3: クイックリファレンス',
              'zh': 'Type 3: 快速参考'
            },
            'description': {
              'en': 'Concise quick reference focusing on essential syntax and common patterns',
              'ko': '필수 문법과 일반적인 패턴에 중점을 둔 간결한 빠른 참조 가이드',
              'ja': '必須構文と一般的なパターンに焦点を当てたクイックリファレンス',
              'zh': '专注于基本语法和常见模式的快速参考指南'
            }
          }
        },
        'downloadButton': {
          'en': 'Download',
          'ko': '다운로드',
          'ja': 'ダウンロード',
          'zh': '下载'
        },
        'forAiAssistants': {
          'en': 'For AI Assistants',
          'ko': 'AI 어시스턴트용',
          'ja': 'AIアシスタント向け',
          'zh': 'AI助手专用'
        },
        'usageTitle': {
          'en': 'Usage:',
          'ko': '사용 방법:',
          'ja': '使用方法：',
          'zh': '使用方法：'
        },
        'usageDescription': {
          'en': 'Add these guide files as project documentation to AI coding assistants like Claude or ChatGPT for more accurate and efficient code generation when developing with the Compomint framework.',
          'ko': '이 가이드 파일들을 Claude, ChatGPT 등의 AI 코딩 어시스턴트에 프로젝트 문서로 추가하면, Compomint 프레임워크 개발 시 더욱 정확하고 효율적인 코드 생성이 가능합니다.',
          'ja': 'これらのガイドファイルをClaude、ChatGPTなどのAIコーディングアシスタントのプロジェクトドキュメントとして追加すると、Compomintフレームワーク開発時により正確で効率的なコード生成が可能になります。',
          'zh': '将这些指南文件添加到Claude、ChatGPT等AI编码助手的项目文档中，可以在Compomint框架开发时实现更准确、更高效的代码生成。'
        }
      }
    });
  ##
  ##
    const trainingFiles = [
      {
        id: 'type1',
        filename: 'compomint-coding-guide_type1.md',
        path: '/ai-training-data/compomint-coding-guide_type1.md',
        size: '22KB',
        icon: '📘'
      },
      {
        id: 'type2',
        filename: 'compomint-coding-guide-type2.md',
        path: '/ai-training-data/compomint-coding-guide-type2.md',
        size: '27KB',
        icon: '📗'
      },
      {
        id: 'type3',
        filename: 'compomint-coding-guide-type3.md',
        path: '/ai-training-data/compomint-coding-guide-type3.md',
        size: '11KB',
        icon: '📙'
      }
    ];

    function downloadFile(filename, path) {
      const link = document.createElement('a');
      link.href = path;
      link.download = filename;
      link.click();
    }
  ##
  <section id="ai-training-data" class="section-AiTrainingData py-12 md:py-16 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
    <div class="container mx-auto px-4">
      <!-- Section Header -->
      <div class="text-center mb-10 md:mb-12">
        <div class="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-600 rounded-full shadow-md mb-4">
          <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9,10A3.04,3.04 0 0,1 12,7A3.04,3.04 0 0,1 15,10A3.04,3.04 0 0,1 12,13A3.04,3.04 0 0,1 9,10M12,19L16,20V16.92A7.54,7.54 0 0,1 12,18A7.54,7.54 0 0,1 8,16.92V20M12,4A5.78,5.78 0 0,0 7.76,5.74A5.78,5.78 0 0,0 6,10A5.78,5.78 0 0,0 7.76,14.23A5.78,5.78 0 0,0 12,16A5.78,5.78 0 0,0 16.24,14.23A5.78,5.78 0 0,0 18,10A5.78,5.78 0 0,0 16.24,5.74A5.78,5.78 0 0,0 12,4M20,10A8,8 0 0,1 12,18A8,8 0 0,1 4,10A8,8 0 0,1 12,2A8,8 0 0,1 20,10Z"/>
          </svg>
          <span class="text-sm font-bold text-white">
            ##=i18n.forAiAssistants##
          </span>
        </div>
        <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4 text-gray-900 dark:text-white">
          ##=i18n.title##
        </h2>
        <p class="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-4">
          ##=i18n.subtitle##
        </p>
        <p class="text-sm sm:text-base text-gray-500 dark:text-gray-400 max-w-3xl mx-auto">
          ##=i18n.description##
        </p>
      </div>

      <!-- Download Cards Grid -->
      <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        ##
          trainingFiles.forEach((file, index) => {
        ##
        <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-2xl hover:scale-[1.03]">
          <!-- Card Header -->
          <div class="bg-gradient-to-br from-purple-500 to-blue-600 p-6 text-center">
            <div class="text-5xl mb-3">##=file.icon##</div>
            <div class="text-white text-xs font-medium px-3 py-1 bg-white/20 rounded-full inline-block">
              ##=file.size##
            </div>
          </div>

          <!-- Card Content -->
          <div class="p-6">
            <h3 class="text-lg font-bold mb-2 text-gray-900 dark:text-white">
              ##=i18n.guides[file.id].title##
            </h3>
            <p class="text-sm text-gray-600 dark:text-gray-300 mb-6 leading-relaxed min-h-[4.5rem]">
              ##=i18n.guides[file.id].description##
            </p>

            <!-- Download Button -->
            <button
              data-co-event="##:{click: () => downloadFile(file.filename, file.path)}##"
              class="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"/>
              </svg>
              ##=i18n.downloadButton##
            </button>
          </div>
        </div>
        ##
          });
        ##
      </div>

      <!-- Additional Info -->
      <div class="max-w-4xl mx-auto mt-10 p-6 bg-white/50 dark:bg-gray-800/50 rounded-xl backdrop-blur-sm border border-gray-200 dark:border-gray-700">
        <div class="flex items-start gap-4">
          <div class="flex-shrink-0">
            <svg class="w-6 h-6 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13,9H11V7H13M13,17H11V11H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"/>
            </svg>
          </div>
          <div class="flex-1 text-sm text-gray-600 dark:text-gray-300">
            <p class="font-semibold mb-2">
              ##=i18n.usageTitle##
            </p>
            <p>
              ##=i18n.usageDescription##
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
`,Vc=`<!-- Interactive Tutorial Page -->
<template id="page-Tutorial">
  ##!
    compomint.addI18ns({
      'page-Tutorial': {
        'title': {
          'en': 'Interactive Compomint Tutorial',
          'ko': '대화형 Compomint 튜토리얼',
          'ja': 'インタラクティブCompomintチュートリアル',
          'zh': '交互式Compomint教程'
        },
        'subtitle': {
          'en': 'Learn Compomint through hands-on examples and live code playground',
          'ko': '실습 예제와 라이브 코드 플레이그라운드로 Compomint를 배워보세요',
          'ja': 'ハンズオン例とライブコードプレイグラウンドでCompomintを学習',
          'zh': '通过实践示例和实时代码游乐场学习Compomint'
        },
        'gettingStarted': {
          'en': 'Getting Started',
          'ko': '시작하기',
          'ja': '始める',
          'zh': '开始'
        },
        'basicUsage': {
          'en': 'Basic Usage',
          'ko': '기본 사용법',
          'ja': '基本的な使用法',
          'zh': '基本用法'
        },
        'templateSyntax': {
          'en': 'Template Syntax',
          'ko': '템플릿 문법',
          'ja': 'テンプレート構文',
          'zh': '模板语法'
        },
        'componentCreation': {
          'en': 'Component Creation',
          'ko': '컴포넌트 생성',
          'ja': 'コンポーネント作成',
          'zh': '组件创建'
        },
        'advancedFeatures': {
          'en': 'Advanced Features',
          'ko': '고급 기능',
          'ja': '高度な機能',
          'zh': '高级功能'
        },
        'tryItOut': {
          'en': 'Try it out!',
          'ko': '직접 해보세요!',
          'ja': '試してみよう！',
          'zh': '试试看！'
        },
        'backToHome': {
          'en': 'Back to Home',
          'ko': '홈으로 돌아가기',
          'ja': 'ホームに戻る',
          'zh': '返回首页'
        },
        'quickReference': {
          'en': 'Quick Reference',
          'ko': '빠른 참조',
          'ja': 'クイックリファレンス',
          'zh': '快速参考'
        },
        'templateExpressions': {
          'en': 'Template Expressions',
          'ko': '템플릿 표현식',
          'ja': 'テンプレート表現',
          'zh': '模板表达式'
        },
        'componentMethods': {
          'en': 'Component Methods',
          'ko': '컴포넌트 메서드',
          'ja': 'コンポーネントメソッド',
          'zh': '组件方法'
        }
      }
    });
  ##
  ##
    // examples 데이터는 main.js에서 주입받습니다
    const examples = data.examples || [];

    const imports = [];
    imports.push({type: 'js', text: 'https://cdn.jsdelivr.net/gh/kurukona/compomint@latest/dist/compomint.umd.min.js'});
    document.querySelectorAll('link[rel="stylesheet"]').forEach(css => {
      if (css.href.includes('/output')) imports.push({type: 'css', text: css.href});
    });
  ##
<div class="page-Tutorial page-content">
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
    <div class="container mx-auto px-4">
      <!-- Header -->
      <div class="text-center mb-8">
        <div class="mb-4">
          <a href="##=window.compomintRouter ? window.compomintRouter.buildRoutePath('home', document.documentElement.lang || 'en') : '/'##" class="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
            </svg>
            ##=i18n.backToHome('Back to Home')##
          </a>
        </div>
        <h1 class="text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100">##=i18n.title##</h1>
        <p class="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">##=i18n.subtitle##</p>
      </div>
      
      <!-- Quick Reference -->
      <div class="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-8">
        <h2 class="text-2xl font-bold text-center mb-8 text-gray-900 dark:text-gray-100">##=i18n.quickReference('Quick Reference')##</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">##=i18n.templateExpressions('Template Expressions')##</h3>
            <div class="space-y-3 text-sm">
              <div class="flex items-start gap-3">
                <code class="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded font-mono text-xs">#\\#= #\\#</code>
                <span class="text-gray-600 dark:text-gray-300">Data interpolation - outputs values</span>
              </div>
              <div class="flex items-start gap-3">
                <code class="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded font-mono text-xs">#\\#- #\\#</code>
                <span class="text-gray-600 dark:text-gray-300">HTML escaped output - safe HTML rendering</span>
              </div>
              <div class="flex items-start gap-3">
                <code class="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded font-mono text-xs">#\\#% #\\#</code>
                <span class="text-gray-600 dark:text-gray-300">Element insertion - embed components</span>
              </div>
              <div class="flex items-start gap-3">
                <code class="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded font-mono text-xs">#\\# #\\#</code>
                <span class="text-gray-600 dark:text-gray-300">JavaScript code blocks - logic and functions</span>
              </div>
            </div>
          </div>
          
          <div class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">##=i18n.componentMethods('Component Methods')##</h3>
            <div class="space-y-3 text-sm">
              <div class="flex items-start gap-3">
                <code class="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded font-mono text-xs">component.render(data)</code>
                <span class="text-gray-600 dark:text-gray-300">Re-render with new data</span>
              </div>
              <div class="flex items-start gap-3">
                <code class="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded font-mono text-xs">component.refresh(data)</code>
                <span class="text-gray-600 dark:text-gray-300">Update with partial data</span>
              </div>
              <div class="flex items-start gap-3">
                <code class="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded font-mono text-xs">component.remove()</code>
                <span class="text-gray-600 dark:text-gray-300">Remove from DOM</span>
              </div>
              <div class="flex items-start gap-3">
                <code class="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 rounded font-mono text-xs">component.element</code>
                <span class="text-gray-600 dark:text-gray-300">Access DOM element</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Interactive Examples -->
      <div class="mt-16 space-y-12">
        ##examples.forEach((example, index) => {##
          <div class="bg-white dark:bg-gray-800 rounded-xl rounded-br-none shadow-lg overflow-hidden">
            <div class="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 class="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                ##=(index + 1)##. ##=example.title##
              </h2>
              <p class="text-gray-600 dark:text-gray-300 mb-4">##=example.description##</p>
              <div class="inline-flex items-center text-sm text-blue-600 dark:text-blue-400 font-medium bg-blue-50 dark:bg-blue-900 px-3 py-1 rounded-full">
                <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h1m4 0h1"></path>
                </svg>
                ##=i18n.tryItOut('Try it out!')##
              </div>
            </div>
            
            <div class="p-6 bg-gray-50 dark:bg-gray-700">
              <div class="resize-y overflow-hidden h-[500px] bg-white dark:bg-gray-800 rounded-lg overflow-hidden">
                ##%tmpl.cmint.Playground({
                  imports: imports.concat(example.imports || []),
                  template: null,
                  code: example.code,
                  type: 'code',
                  showConsole: example.showConsole,
                  renderingAreaOnload: (iframeWindow) => {
                    iframeWindow.compomint = iframeWindow.Compomint.compomint;
                    iframeWindow.tmpl = iframeWindow.Compomint.tmpl;

                    iframeWindow.document.body.appendChild = function(element) {
                      return iframeWindow.document.getElementById('render-container').appendChild(element);
                    };
                  }
                })##
              </div>
            </div>
          </div>
        ##})##
      </div>

    </div>
  </div>
</div>
</template>

`,Kc=`<!-- Cookie Consent Component -->
<template id="ui-CookieConsent">
  ##!
    compomint.addI18ns({
      'ui-CookieConsent': {
        'cookie_consent_title': {
          'en': 'We use cookies',
          'ko': '쿠키를 사용합니다',
          'ja': 'クッキーを使用します',
          'zh': '我们使用Cookie'
        },
        'cookie_consent_message': {
          'en': 'This website uses cookies to enhance your browsing experience and provide personalized content. By continuing to use this site, you agree to our use of cookies.',
          'ko': '이 웹사이트는 브라우징 경험을 향상시키고 개인화된 콘텐츠를 제공하기 위해 쿠키를 사용합니다. 이 사이트를 계속 사용하면 쿠키 사용에 동의하는 것입니다.',
          'ja': 'このウェブサイトは、ブラウジング体験を向上させ、パーソナライズされたコンテンツを提供するためにクッキーを使用しています。このサイトを継続して使用することで、クッキーの使用に同意したことになります。',
          'zh': '本网站使用Cookie来增强您的浏览体验并提供个性化内容。继续使用本站即表示您同意我们使用Cookie。'
        },
        'accept_all': {
          'en': 'Accept All',
          'ko': '모두 허용',
          'ja': 'すべて受け入れる',
          'zh': '接受全部'
        },
        'essential_only': {
          'en': 'Essential Only',
          'ko': '필수만',
          'ja': '必須のみ',
          'zh': '仅必要'
        },
        'cookie_settings': {
          'en': 'Cookie Settings',
          'ko': '쿠키 설정',
          'ja': 'クッキー設定',
          'zh': 'Cookie设置'
        },
        'analytics_cookies': {
          'en': 'Analytics Cookies',
          'ko': '분석 쿠키',
          'ja': '分析クッキー',
          'zh': '分析Cookie'
        },
        'analytics_description': {
          'en': 'These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.',
          'ko': '이 쿠키는 방문자가 웹사이트와 상호 작용하는 방식을 이해하는 데 도움이 되도록 정보를 익명으로 수집하고 보고합니다.',
          'ja': 'これらのクッキーは、匿名で情報を収集・報告することで、訪問者がウェブサイトとどのように関わっているかを理解するのに役立ちます。',
          'zh': '这些Cookie通过匿名收集和报告信息来帮助我们了解访问者如何与我们的网站互动。'
        },
        'save_preferences': {
          'en': 'Save Preferences',
          'ko': '설정 저장',
          'ja': '設定を保存',
          'zh': '保存偏好'
        },
        'close': {
          'en': 'Close',
          'ko': '닫기',
          'ja': '閉じる',
          'zh': '关闭'
        }
      }
    });
  ##
  ##
    status.cookieConsentShown = status.cookieConsentShown !== undefined ? status.cookieConsentShown : !localStorage.getItem('cookieConsent');
    status.showCookieModal = status.showCookieModal || false;
    status.analyticsEnabled = status.analyticsEnabled !== undefined ? status.analyticsEnabled : (localStorage.getItem('analyticsEnabled') === 'true');
    
    function openCookieBanner() {
      status.cookieConsentShown = true;
      component.refresh();
    }
    component.openCookieBanner = openCookieBanner;
    

    // Cookie consent functions
    function acceptAll() {
      localStorage.setItem('cookieConsent', 'accepted');
      localStorage.setItem('analyticsEnabled', 'true');
      status.cookieConsentShown = false;
      status.analyticsEnabled = true;
      enableAnalytics();
      component.refresh();
    }
    
    function acceptEssential() {
      localStorage.setItem('cookieConsent', 'essential');
      localStorage.setItem('analyticsEnabled', 'false');
      status.cookieConsentShown = false;
      status.analyticsEnabled = false;
      disableAnalytics();
      component.refresh();
    }
    
    function openCookieSettings() {
      status.showCookieModal = true;
      component.refresh();
    }
    
    function closeCookieModal() {
      status.showCookieModal = false;
      component.refresh();
    }
    
    function toggleAnalytics() {
      status.analyticsEnabled = !status.analyticsEnabled;
      component.refresh();
    }
    
    function savePreferences() {
      localStorage.setItem('cookieConsent', 'customized');
      localStorage.setItem('analyticsEnabled', status.analyticsEnabled.toString());
      status.cookieConsentShown = false;
      status.showCookieModal = false;
      
      if (status.analyticsEnabled) {
        enableAnalytics();
      } else {
        disableAnalytics();
      }
      
      component.refresh();
    }
    
    function enableAnalytics() {
      // Enable Google Analytics
      if (window.gtag) {
        window.gtag('consent', 'update', {
          'analytics_storage': 'granted'
        });
      }
      
      // Initialize gtag if not already loaded
      if (!window.gtag) {
        const script = document.createElement('script');
        script.async = true;
        script.src = 'https://www.googletagmanager.com/gtag/js?id=G-6X8Q36NXSW';
        document.head.appendChild(script);
        
        script.onload = function() {
          window.dataLayer = window.dataLayer || [];
          function gtag() {
            dataLayer.push(arguments);
          }
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', 'G-6X8Q36NXSW');
        };
      }
    }
    
    function disableAnalytics() {
      if (window.gtag) {
        window.gtag('consent', 'update', {
          'analytics_storage': 'denied'
        });
      }
    }

    // Initialize analytics based on consent
    if (status.analyticsEnabled && localStorage.getItem('cookieConsent')) {
      enableAnalytics();
    }
  ##

<div class="ui-CookieConsent">
  <!-- Cookie Consent Banner -->
  ##if (status.cookieConsentShown) {##
    <div class="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-4 z-50 border-t border-gray-700">
      <div class="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex-1">
          <h3 class="font-semibold mb-2">##=i18n.cookie_consent_title##</h3>
          <p class="text-sm text-gray-300">##=i18n.cookie_consent_message##</p>
        </div>
        <div class="flex flex-col sm:flex-row gap-2 flex-shrink-0 w-full sm:w-auto">
          <button 
            class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors text-sm"
            data-co-event="##:{click: acceptAll}##"
          >
            ##=i18n.accept_all##
          </button>
          <button 
            class="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors text-sm"
            data-co-event="##:{click: acceptEssential}##"
          >
            ##=i18n.essential_only##
          </button>
          <button 
            class="px-4 py-2 bg-transparent border border-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors text-sm"
            data-co-event="##:{click: openCookieSettings}##"
          >
            ##=i18n.cookie_settings##
          </button>
        </div>
      </div>
    </div>
  ##}##
  
  <!-- Cookie Settings Modal -->
  ##if (status.showCookieModal) {##
    <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full max-h-[80vh] overflow-y-auto">
        <div class="p-6">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-xl font-semibold text-gray-900 dark:text-white">##=i18n.cookie_settings##</h2>
            <button 
              class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              data-co-event="##:{click: closeCookieModal}##"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          
          <div class="space-y-4">
            <div class="border-b border-gray-200 dark:border-gray-700 pb-4">
              <div class="flex items-center justify-between">
                <div>
                  <h3 class="font-medium text-gray-900 dark:text-white">##=i18n.analytics_cookies##</h3>
                  <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">##=i18n.analytics_description##</p>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    class="sr-only peer" 
                    ##if (status.analyticsEnabled) {##checked##}##
                    data-co-event="##:{change: toggleAnalytics}##"
                  >
                  <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
                </label>
              </div>
            </div>
          </div>
          
          <div class="flex justify-end gap-3 mt-6">
            <button 
              class="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
              data-co-event="##:{click: closeCookieModal}##"
            >
              ##=i18n.close##
            </button>
            <button 
              class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
              data-co-event="##:{click: savePreferences}##"
            >
              ##=i18n.save_preferences##
            </button>
          </div>
        </div>
      </div>
    </div>
  ##}##
</div>
</template>`,Qc=`<!-- Language Switcher Component -->
<template id="ui-LanguageSwitcher">
  ##!
    compomint.addI18ns({
      'ui-LanguageSwitcher': {
        'language': {
          'en': 'Language',
          'ko': '언어',
          'ja': '言語',
          'zh': '语言'
        },
        'en': {
          'en': 'English',
          'ko': 'English',
          'ja': 'English',
          'zh': 'English'
        },
        'ko': {
          'en': '한국어',
          'ko': '한국어',
          'ja': '한국어',
          'zh': '한국어'
        },
        'ja': {
          'en': '日本語',
          'ko': '日本語',
          'ja': '日本語',
          'zh': '日本語'
        },
        'zh': {
          'en': '中文',
          'ko': '中文',
          'ja': '中文',
          'zh': '中文'
        }
      }
    });
  ##
  ##
    const langs = ['en', 'ko', 'ja', 'zh'];
    
    // Get current language and route
    const currentLang = document.documentElement.lang || 'en';
    const currentRouteKey = window.compomintRouter
      ? window.compomintRouter.getCurrentRouteKey()
      : 'home';

    const getLangHref = (lang) =>
      window.compomintRouter
        ? window.compomintRouter.buildRoutePath(currentRouteKey, lang)
        : (lang === 'en' ? '/' : '/' + lang + '/');
    
    // Initialize state
    status.isOpen = status.isOpen || false;

    // Function to set language via History API router
    function setLanguage(lang, event) {
      if (event) {
        event.preventDefault();
      }

      status.isOpen = false;

      if (window.compomintRouter) {
        const routeKey = window.compomintRouter.getCurrentRouteKey();
        window.compomintRouter.navigateTo(routeKey, lang);
      } else {
        document.documentElement.lang = lang;
        try {
          localStorage.setItem('compomint-lang', lang);
        } catch (e) {
          console.warn('Failed to save language preference to localStorage:', e);
        }
        if (window.appLayout && typeof window.appLayout.changeI18n === 'function') {
          window.appLayout.changeI18n();
        }
      }
    }

    // Close dropdown when clicking outside
    document.addEventListener('click', function (event) {
      if (status.isOpen && !event.target.closest('.ui-LanguageSwitcher')) {
        status.isOpen = false;
        component.refresh();
      }
    });
  ##
  
  <div class="ui-LanguageSwitcher relative inline-block text-left">
    <button 
      class="flex items-center space-x-1 text-gray-600 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200"
      data-co-event="##:{
        click: function() {
          status.isOpen = !status.isOpen;
          component.refresh();
        }
      }##"
    >
      <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"></path>
      </svg>
      <span>##=i18n.language##</span>
      <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
      </svg>
    </button>
    
    <div class="##=status.isOpen ? 'block' : 'hidden'## absolute left-0 md:left-auto md:right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 z-50 text-gray-800 dark:text-gray-200">
      ##langs.forEach(lang => {##
        <a href="##=getLangHref(lang)##"
          hreflang="##=lang##"
          class="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 ##=currentLang === lang ? 'bg-indigo-50 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-200' : ''##"
          data-co-event="##:{
            click: function(e) {
              setLanguage(lang, e);
            }
          }##"
        >
          ##=i18n[lang]##
        </a>
      ##});##
    </div>
  </div>
</template>
`,Yc=`<body>
  <template id="brui-BeforeLoad" data-co-load-script="true">
  ##
  // https://www.iconfinder.com/icons/778138/cursor_direction_drag_move_icon#size=24
  // https://www.iconfinder.com/HazelDev
  // https://www.iconfinder.com/iconsets/outline-style-1
  // https://www.iconfinder.com/iconsets/slim-square-icons-basics

  var BridgeUi = window.BridgeUi = window.BridgeUi || {};

  BridgeUi.toStyle = function(obj) {
    if (!obj) {
      return '';
    }
    var keys = Object.keys(obj);
    if (keys.length === 0) {
      return '';
    }

    return keys.map(function(name) {
      return name + ': ' + obj[name];
    }).join('; ') + ';';
  }

  BridgeUi.HtmlObj = {
      doc: document,
      head: document.head,
      body: document.body,
      query: function(selector) {return this.doc.querySelector(selector);},
      element: function(tagName){return this.doc.createElement(tagName);},
      id: function(id) {this.doc.getElementById(id);},
      tag: function(tagName, attrs) {
          attrs = attrs || [];
          var element = this.element(tagName);
          Object.keys(attrs).forEach(function(key) {
              //element.setAttribute(key, attrs[key]);
              element[key] = attrs[key];
          });
          return element;
      },
      event: function(obj, eventName, func) {
          obj.addEventListener(eventName, func);
      }
  }

  var iconSize = BridgeUi.iconSize = 20;
  var runIconSize = BridgeUi.runIconSize = 40;
  var splitterSize = BridgeUi.splitterSize = 4;
  var windowTitleHeight = BridgeUi.windowTitleHeight = 20;

  BridgeUi.WindowStyle = {
    '.brui-WindowIcon': {
      'z-index': 10,
      position: 'absolute',
      cursor: 'pointer',
      width: iconSize + 'px',
      height: iconSize + 'px',
      opacity: 0.4,
      //border: '1px solid #c8ccd0',
      'background-color': 'rgba(255,255,255,0.8)'
    },

    '.brui-Window .brui-WindowIcon': {
      opacity: '0'
    },
    '.brui-Window:hover .brui-WindowIcon': {
      opacity: '0.4'
    },
    '.brui-Window:hover .brui-WindowIcon:hover': {
      opacity: '1'
    },

    '.brui-Window .brui-Window-Title': {
      height: windowTitleHeight + 'px',
      'text-align': 'center',
      'border-bottom': '1px solid rgba(0,0,0,0.3)',
      'box-shadow': '0px 3px 5px -3px #c8ccd0',

      'color': '#333',
      'font-family': 'Segoe UI Regular WestEuropean,Segoe UI,Tahoma,Arial,sans-serif',
      'font-size': '12px',
      'font-weight': '400'
    },

    '.brui-WindowCloser': {
      background: 'url(data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiA/PjwhRE9DVFlQRSBzdmcgIFBVQkxJQyAnLS8vVzNDLy9EVEQgU1ZHIDEuMS8vRU4nICAnaHR0cDovL3d3dy53My5vcmcvR3JhcGhpY3MvU1ZHLzEuMS9EVEQvc3ZnMTEuZHRkJz48c3ZnIGhlaWdodD0iNTEycHgiIHN0eWxlPSJlbmFibGUtYmFja2dyb3VuZDpuZXcgMCAwIDUxMiA1MTI7IiB2ZXJzaW9uPSIxLjEiIHZpZXdCb3g9IjAgMCA1MTIgNTEyIiB3aWR0aD0iNTEycHgiIHhtbDpzcGFjZT0icHJlc2VydmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPjxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+CjwhW0NEQVRBWwoJLnN0MHtkaXNwbGF5OmlubGluZTt9Cgkuc3Qxe2ZpbGw6bm9uZTtzdHJva2U6IzAwMDAwMDtzdHJva2Utd2lkdGg6MTY7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjEwO30KCS5zdDJ7ZGlzcGxheTpub25lO30KXV0+Cjwvc3R5bGU+PGcgY2xhc3M9InN0MiIgaWQ9ImNyb3NzIj48ZyBjbGFzcz0ic3QwIj48bGluZSBjbGFzcz0ic3QxIiB4MT0iMTEyLjUiIHgyPSI0MDEiIHkxPSIxMTIuNSIgeTI9IjQwMSIvPjxsaW5lIGNsYXNzPSJzdDEiIHgxPSI0MDEiIHgyPSIxMTIuNSIgeTE9IjExMi41IiB5Mj0iNDAxIi8+PC9nPjwvZz48ZyBpZD0iY3Jvc3NfY29weSI+PHBhdGggZD0iTTI2OC4wNjQsMjU2Ljc1bDEzOC41OTMtMTM4LjU5M2MzLjEyNC0zLjEyNCwzLjEyNC04LjE4OSwwLTExLjMxM2MtMy4xMjUtMy4xMjQtOC4xODktMy4xMjQtMTEuMzE0LDBMMjU2Ljc1LDI0NS40MzYgICBMMTE4LjE1NywxMDYuODQzYy0zLjEyNC0zLjEyNC04LjE4OS0zLjEyNC0xMS4zMTMsMGMtMy4xMjUsMy4xMjQtMy4xMjUsOC4xODksMCwxMS4zMTNMMjQ1LjQzNiwyNTYuNzVMMTA2Ljg0MywzOTUuMzQzICAgYy0zLjEyNSwzLjEyNS0zLjEyNSw4LjE4OSwwLDExLjMxNGMxLjU2MiwxLjU2MiwzLjYwOSwyLjM0Myw1LjY1NywyLjM0M3M0LjA5NS0wLjc4MSw1LjY1Ny0yLjM0M0wyNTYuNzUsMjY4LjA2NGwxMzguNTkzLDEzOC41OTMgICBjMS41NjMsMS41NjIsMy42MDksMi4zNDMsNS42NTcsMi4zNDNzNC4wOTUtMC43ODEsNS42NTctMi4zNDNjMy4xMjQtMy4xMjUsMy4xMjQtOC4xODksMC0xMS4zMTRMMjY4LjA2NCwyNTYuNzV6Ii8+PC9nPjwvc3ZnPg==) center/80% no-repeat'
      //background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAABEklEQVRIS+1VyRGDMAy0gUlogl5owk+XQA/0oqdrogeenhwkYwYHYyzJJMMv/GCs3ZW0a6Q4+ZEn44s/ATvh3Yi01i9fBQCFEOLzjqFFNRtMksABAgC5J631JMS6y/g8S0CRhMqDrqVSqjTGPN23pDqs0IM4gLquH/HIUt1i7cul9Q2G3wknICyi5psi8Qvf1FlrKz+SuCs2aCm1IQhnApbAgWEkHDi65KhNNyrniJ2YnJywHWSMiAzjoRAhSZ4AoMRSjhIgVpzV/mTTvu+LYRjmFGJu6bruOo6j/SpolPIQMEdI0kUxAWXFVCeHLrscn7dtWzVNcw8vO/aqUEpdjDG3xfvs/4A6x+aA/WUxB04neAMaIYoZ/zJr8gAAAABJRU5ErkJggg==) center/80% no-repeat'
    },
    '.brui-WindowResize': {
      //background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAr0lEQVRIS8WWUQ6AIAxD4aCcjoNq+MDAWGcdI/qJpt26B5jT4Scf1k//GpRSrtZhrXUqBK1racAOuog0QOvtO81YNdgRlwUtBpHizUzN1hOLNqvJILryPvCnA21AzEBR5YuBRMwrLgv9RNGIorU/xnc0RR5xmiKvOEXRjrhqgM4dNnMJi3maekiiKPLGohUUhinqNgRTK0rqsLMis8ThPmBJehNfDNAPwM7VefzSvwETvugZx8YDUAAAAABJRU5ErkJggg==) center/80% no-repeat',
      // https://www.iconfinder.com/icons/103302/arrow_lowerright_sans_icon#size=128
      background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAADZklEQVR4Xu2d0WocQQwE118ef3o4YhPH8d2OpndnJHUt+MkSSF11Ah+YfTt4rBN4s96e5Q8EMJcAARDAPAHz9bkACGCegPn6XAAEME/AfH0uAAKYJ2C+PhcAAcwTMF+fC4AA5gmYr88FQADzBMzX5wIggHkC5utzARDAPAHz9bkACGCegPn6XAAEME/AfH0uAAKYJ2C+PhcAAcwTMF+fC4AA5gmYr88FQADzBGqv/34cx+Nn+uECTEe3vfEB/tdxaP/ijwDbOU4N8An/0SwxlJqnRqdJTeArfARQ0yzW/x0+AhQDqIz7E3wEUBIt1PsMPgIUgjg76iv4CDCbapG+M/gIUATkzJgj8BFgJtkCPaPwEaAAzOiIEfgIEE03eX0UPgIkBxoZbwY+AkQSTlw7Cx8BEkMdHU2BjwCjKSetU+EjQFKwI2NdAR8BRpJOWHMVfARICPdspCvhI8BZ2sl+fzV8BEgG+NU4d8BHgCIC3AUfAQoIcCd8BEguwN3wESCxACvgI0BSAVbBR4CEAqyEjwDJBFgNHwESCbADPgIkEWAXfARIIMBO+AiwWYDd8BFgowAZ4CPAJgGywEeADQJkgo8AiwXIBh8BFgqQET4CLBIgK3wEWCBAZvgIcLMA2eEjwI0CVICPADcJUAU+AtwgQCX4CHCxANXgI8CFAlSEjwAXCVAVPgJcIEBl+AggClAdPgIIAnSAjwCTAnSBjwATAnSCjwBBAbrBR4CAAB3hI8CgAF3hI8CAAJ3hI8CJAN3hI8ALARzgI8ATAVzgI8APAjjBR4BvArjBR4AvAjjCR4APAVzhI8DH69Mfb9F2faT3P0vNCRJ3/uR/xi8xlJo3CwD8PwAkhlLzRgGA/zd8iaHUvEkA4P8bvMRQat4gAPD/D11iKDUvFgD4PwcuMZSaFwoA/OdhSwyl5kUCAP910BJDqXmBAMA/D1liKDWfzyZVAH8sPomh1Dw231QV8MdjkxhKzeMzhiqBH4qr1zeBwI/Bb/VVMPDj8NsIAPw5+C0EAP48/BYCaOvTLSWQ8a8AaSGaYwkgQCyvdtUI0A5pbCEEiOXVrhoB2iGNLYQAsbzaVSNAO6SxhRAglle7agRohzS2EALE8mpXjQDtkMYWQoBYXu2qEaAd0thCCBDLq101ArRDGlvoN+inUIFR5rRYAAAAAElFTkSuQmCC) center/80% no-repeat'
    },
    '.brui-WindowDrag': {
      //background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAbklEQVRIS+2V4QoAEAyEedA93R6UUoTGDknC73O3fbRZs/nYzf7mB6iEpxERkeu5M3PwfjhAwpNjExFpXDXmjwVEhj0sEpJaX3xT5EJugOh/QBoXrTc7h0gdk5VguIM7A0arRvTT+wAxX1o4aIAHbFxkGVl7oCMAAAAASUVORK5CYII=) left/80% no-repeat'
    },
    '.brui-WindowMinimizar': {
      background: 'url(data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiA/PjwhRE9DVFlQRSBzdmcgIFBVQkxJQyAnLS8vVzNDLy9EVEQgU1ZHIDEuMS8vRU4nICAnaHR0cDovL3d3dy53My5vcmcvR3JhcGhpY3MvU1ZHLzEuMS9EVEQvc3ZnMTEuZHRkJz48c3ZnIGhlaWdodD0iNTEycHgiIHN0eWxlPSJlbmFibGUtYmFja2dyb3VuZDpuZXcgMCAwIDUxMiA1MTI7IiB2ZXJzaW9uPSIxLjEiIHZpZXdCb3g9IjAgMCA1MTIgNTEyIiB3aWR0aD0iNTEycHgiIHhtbDpzcGFjZT0icHJlc2VydmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPjxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+CjwhW0NEQVRBWwoJLnN0MHtkaXNwbGF5OmlubGluZTt9Cgkuc3Qxe2ZpbGw6bm9uZTtzdHJva2U6IzAwMDAwMDtzdHJva2Utd2lkdGg6MTY7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjEwO30KCS5zdDJ7ZGlzcGxheTpub25lO30KXV0+Cjwvc3R5bGU+PGcgY2xhc3M9InN0MiIgaWQ9ImxheWVyIj48ZyBjbGFzcz0ic3QwIj48cG9seWxpbmUgY2xhc3M9InN0MSIgcG9pbnRzPSIyNTYsNDExIDEwNSwyNjAgMjU2LDQxMSA0MDcsMjYwICAgIi8+PHBvbHlsaW5lIGNsYXNzPSJzdDEiIHBvaW50cz0iMjU2LDI1MiAxMDUsMTAxIDI1NiwyNTIgNDA3LDEwMSAgICIvPjwvZz48L2c+PGcgaWQ9ImxheWVyX2NvcHkiPjxnPjxwYXRoIGQ9Ik0yNTYsNDE5Yy0yLjA0NywwLTQuMDk1LTAuNzgxLTUuNjU3LTIuMzQzbC0xNTEtMTUxQzk3Ljc4MSwyNjQuMDk1LDk3LDI2Mi4wNDgsOTcsMjYwczAuNzgxLTQuMDk1LDIuMzQzLTUuNjU3ICAgIGMzLjEyNC0zLjEyNCw4LjE4OS0zLjEyNCwxMS4zMTMsMEwyNTYsMzk5LjY4N2wxNDUuMzQzLTE0NS4zNDNjMy4xMjUtMy4xMjQsOC4xODktMy4xMjQsMTEuMzE0LDAgICAgYzMuMTI0LDMuMTI1LDMuMTI0LDguMTg5LDAsMTEuMzE0bC0xNTEsMTUxQzI2MC4wOTUsNDE4LjIxOSwyNTguMDQ4LDQxOSwyNTYsNDE5eiIvPjwvZz48Zz48cGF0aCBkPSJNMjU2LDI2MGMtMi4wNDcsMC00LjA5NS0wLjc4MS01LjY1Ny0yLjM0M2wtMTUxLTE1MUM5Ny43ODEsMTA1LjA5NSw5NywxMDMuMDQ3LDk3LDEwMXMwLjc4MS00LjA5NSwyLjM0My01LjY1NyAgICBjMy4xMjQtMy4xMjQsOC4xODktMy4xMjQsMTEuMzEzLDBMMjU2LDI0MC42ODZMNDAxLjM0Myw5NS4zNDNjMy4xMjUtMy4xMjQsOC4xODktMy4xMjQsMTEuMzE0LDAgICAgYzMuMTI0LDMuMTI0LDMuMTI0LDguMTg5LDAsMTEuMzEzbC0xNTEsMTUxQzI2MC4wOTUsMjU5LjIxOSwyNTguMDQ4LDI2MCwyNTYsMjYweiIvPjwvZz48L2c+PC9zdmc+) center/80% no-repeat'
      //background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAA0klEQVRIS+1Uyw3DIAw1STsJM3FkF+/C0UuwC0vk0J9ApaJusFHU9FDFEif8/Pz8M7CzmZ3jAycwzrmJiG6ZGBENIt4BIL9N9nMFm7KUQIcCtaRfLZFzbiaia8v6QeC9LyO5LMuJO0vpVlwI4S1mlyAH4849ghp8DSMSDJAY731ZymqqguzYZiSRcL+U0jnGeBF7UD852Fo7I+IrW+2/xhGnaEXJ9FQolmVIQU8Jb7Q2CEN7wJU0Dc2KxEs7RAAA6rT0RniUoOB7y3RcU/Vi/neJHpNRWBlx1GFvAAAAAElFTkSuQmCC) center/80% no-repeat'
    },
    '.brui-WindowMaximizar.minIcon': {
      background: 'url(data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiA/PjwhRE9DVFlQRSBzdmcgIFBVQkxJQyAnLS8vVzNDLy9EVEQgU1ZHIDEuMS8vRU4nICAnaHR0cDovL3d3dy53My5vcmcvR3JhcGhpY3MvU1ZHLzEuMS9EVEQvc3ZnMTEuZHRkJz48c3ZnIGhlaWdodD0iNTEycHgiIHN0eWxlPSJlbmFibGUtYmFja2dyb3VuZDpuZXcgMCAwIDUxMiA1MTI7IiB2ZXJzaW9uPSIxLjEiIHZpZXdCb3g9IjAgMCA1MTIgNTEyIiB3aWR0aD0iNTEycHgiIHhtbDpzcGFjZT0icHJlc2VydmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPjxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+CjwhW0NEQVRBWwoJLnN0MHtkaXNwbGF5OmlubGluZTtmaWxsOm5vbmU7c3Ryb2tlOiMwMDAwMDA7c3Ryb2tlLXdpZHRoOjE2O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDoxMDt9Cgkuc3Qxe2Rpc3BsYXk6bm9uZTt9Cl1dPgo8L3N0eWxlPjxnIGNsYXNzPSJzdDEiIGlkPSJsYXllciI+PHJlY3QgY2xhc3M9InN0MCIgaGVpZ2h0PSI0MTAiIHdpZHRoPSI0MTAiIHg9IjUxIiB5PSI1MSIvPjxwYXRoIGNsYXNzPSJzdDAiIGQ9Ik01MSwxNjJoNDEwSDUxeiIvPjwvZz48ZyBpZD0ibGF5ZXJfY29weSI+PHBhdGggZD0iTTQ2MSw0M0g1MWMtNC40MTgsMC04LDMuNTgyLTgsOHY0MTBjMCw0LjQxOCwzLjU4Miw4LDgsOGg0MTBjNC40MTgsMCw4LTMuNTgyLDgtOFY1MUM0NjksNDYuNTgyLDQ2NS40MTgsNDMsNDYxLDQzeiAgICBNNDUzLDU5djk1SDU5VjU5SDQ1M3ogTTU5LDQ1M1YxNzBoMzk0djI4M0g1OXoiLz48L2c+PC9zdmc+) center/80% no-repeat'
      //background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAaUlEQVRIS2NkoDFgBJkfGxv7H589ixcvBqtDB8Too68FuFxKaijCfAYyD8UHoxbAgnIYBhGpqYQU9VgzECkGEFI7agGhEGKgTxAhZwyCTiJCwTDMaKNBhKsqxahwcCWQwV8nE5G0yVYCAMNPgBkweU7MAAAAAElFTkSuQmCC) center/80% no-repeat'
    },
    '.brui-WindowMaximizar.maxIcon': {
      background: 'url(data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiA/PjwhRE9DVFlQRSBzdmcgIFBVQkxJQyAnLS8vVzNDLy9EVEQgU1ZHIDEuMS8vRU4nICAnaHR0cDovL3d3dy53My5vcmcvR3JhcGhpY3MvU1ZHLzEuMS9EVEQvc3ZnMTEuZHRkJz48c3ZnIGhlaWdodD0iNTEycHgiIHN0eWxlPSJlbmFibGUtYmFja2dyb3VuZDpuZXcgMCAwIDUxMiA1MTI7IiB2ZXJzaW9uPSIxLjEiIHZpZXdCb3g9IjAgMCA1MTIgNTEyIiB3aWR0aD0iNTEycHgiIHhtbDpzcGFjZT0icHJlc2VydmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPjxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+CjwhW0NEQVRBWwoJLnN0MHtkaXNwbGF5OmlubGluZTtmaWxsOm5vbmU7c3Ryb2tlOiMwMDAwMDA7c3Ryb2tlLXdpZHRoOjE2O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDoxMDt9Cgkuc3Qxe2Rpc3BsYXk6bm9uZTt9Cl1dPgo8L3N0eWxlPjxnIGNsYXNzPSJzdDEiIGlkPSJsYXllciI+PHBvbHlsaW5lIGNsYXNzPSJzdDAiIHBvaW50cz0iMjg2LDUxIDQ2MSw1MSA0NjEsMjI2ICAiLz48cG9seWxpbmUgY2xhc3M9InN0MCIgcG9pbnRzPSI1MSwyMjYgNTEsNTEgMjI2LDUxICAiLz48cG9seWxpbmUgY2xhc3M9InN0MCIgcG9pbnRzPSI0NjEsMjg2IDQ2MSw0NjEgMjg2LDQ2MSAgIi8+PHBvbHlsaW5lIGNsYXNzPSJzdDAiIHBvaW50cz0iMjI2LDQ2MSA1MSw0NjEgNTEsMjg2ICAiLz48L2c+PGcgaWQ9ImxheWVyX2NvcHkiPjxnPjxwYXRoIGQ9Ik00NjEsMjM0Yy00LjQxOCwwLTgtMy41ODItOC04VjU5SDI4NmMtNC40MTgsMC04LTMuNTgyLTgtOHMzLjU4Mi04LDgtOGgxNzVjNC40MTgsMCw4LDMuNTgyLDgsOHYxNzUgICAgQzQ2OSwyMzAuNDE4LDQ2NS40MTgsMjM0LDQ2MSwyMzR6Ii8+PC9nPjxnPjxwYXRoIGQ9Ik01MSwyMzRjLTQuNDE4LDAtOC0zLjU4Mi04LThWNTFjMC00LjQxOCwzLjU4Mi04LDgtOGgxNzVjNC40MTgsMCw4LDMuNTgyLDgsOHMtMy41ODIsOC04LDhINTl2MTY3ICAgIEM1OSwyMzAuNDE4LDU1LjQxOCwyMzQsNTEsMjM0eiIvPjwvZz48Zz48cGF0aCBkPSJNNDYxLDQ2OUgyODZjLTQuNDE4LDAtOC0zLjU4Mi04LThzMy41ODItOCw4LThoMTY3VjI4NmMwLTQuNDE4LDMuNTgyLTgsOC04czgsMy41ODIsOCw4djE3NSAgICBDNDY5LDQ2NS40MTgsNDY1LjQxOCw0NjksNDYxLDQ2OXoiLz48L2c+PGc+PHBhdGggZD0iTTIyNiw0NjlINTFjLTQuNDE4LDAtOC0zLjU4Mi04LThWMjg2YzAtNC40MTgsMy41ODItOCw4LThzOCwzLjU4Miw4LDh2MTY3aDE2N2M0LjQxOCwwLDgsMy41ODIsOCw4UzIzMC40MTgsNDY5LDIyNiw0Njl6ICAgICIvPjwvZz48L2c+PC9zdmc+) center/80% no-repeat'
      //background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAeklEQVRIS+1VQQ7AIAjTh/I6HjqjiYmbwYJGsgNcFUor1JwuR671iehZ4TBzu/cNTZ4vgNSpVcXOrNZ7MXADQNpKjHqDkEEATBJZ5xu9wXi+tUABAL3pfxKNY6VxV8QgNll0b7XZWf1fcgL//wBNh9WzJgbXAE41X+UXRaC4GdcbTgQAAAAASUVORK5CYII=) center/80% no-repeat'
    },

    '.brui-Window-Wrapper': {
      position: 'absolute',
      top: '0',
      width: '100%',
      height: '100%',
      visibility: 'hidden',
    },
    '.brui-Window': {
      'min-width': '100px',
      'min-height': '100px',
      'position': 'absolute',
      'border': '1px solid #c8ccd0',
      'box-shadow': '0 0 8px 0 rgba(0,0,0,0.3)',
      'background-color': '#FFFFFF',
      visibility: 'visible',
    },
    '.brui-Window .brui-Window-Content': {
      padding: '0px',
      //height: 'calc(100% - 10px)',
      //display: 'flex',

      overflow: 'auto',
      position: 'absolute',

      //padding: '10px',
      //'margin-top': '10px',
      top: (windowTitleHeight + 1) + 'px',
      bottom: '0',
      left: '0',
      right: '0',
      'border-top': 'solid 1px #ccc'
    },

    '.brui-Splitter-Layout': {
      width: '100%',
      height: '100%'
    },

    '.brui-RunIcon': {
      width: runIconSize + 'px',
      height: runIconSize + 'px',
      'line-height': runIconSize + 'px',
      'text-align': 'center',
      'white-space': 'nowrap',
      'border-radius': '50%',
      position: 'absolute',
      'background-color': 'white',
      'box-shadow': '0 0 8px 0 rgba(0,0,0,0.3)',
      visibility: 'visible',
    },
    //'.brui-RunIcon .brui-RunIcon-Label': {
    //  'background-color': '#fed9cc',
    //},
    '.brui-RunIcon .brui-WindowDrag': {
      width: '100%',
      height: '100%',
      'background-image': 'none',
    },

    '.brui-SplitterIcon': {
      position: 'absolute',
      width: iconSize + 'px',
      height: iconSize + 'px',
      //border: '1px solid #c8ccd0',
      'background-color': 'rgba(255,255,255,0.8)',
      'z-index': 10,
    },

    '.brui-Splitter': {
      //border: '1px solid #c8ccd0',
      'background-color': '#c8ccd0',
      position: 'relative',
    },

    '.brui-Splitter.brui-Splitter-vertical': {
      cursor: 'n-resize',
      width: '100%',
      height: splitterSize + 'px',
    },
    '.brui-Splitter.brui-Splitter-horizontal': {
      float: 'left',
      cursor: 'e-resize',
      width: splitterSize + 'px',
      height: '100%',
    },
    '.brui-Splitter .brui-SplitterIcon': {
      //opacity: '0'
    },
    //'.brui-Splitter:hover .brui-SplitterIcon': {
    '.brui-Splitter .brui-SplitterIcon:hover': {
      opacity: '0.4',
      width: '30px',
      height: '30px',
      'z-index': '10000',
      'border-radius': '50%'
    },
    //'.brui-Splitter:hover .brui-SplitterIcon:hover': {
    '.brui-Splitter .brui-SplitterIcon:active': {
      opacity: '1',
      width: '30px',
      height: '30px',
      'z-index': '10000',
      'border-radius': '50%'
    },
    '.brui-Splitter-horizontal .brui-SplitterIcon': {
      cursor: 'e-resize',
      top: 'calc(50% - 13px)',
      //left: '-10px',
      height: '30px',
      width: '4px',
      background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAADQ0lEQVR4Xu2dMU5DQQxEHQm4JUg0KbgQBRISXBOQUOhZSzvF2p6Xeq2/nnkZ7yfJ5xK8rBW4WHdP8wEA5hAAAACYK2DePgkAAOYKmLdPAgCAuQLm7ZMAAGCugHn7JAAAmCtg3j4JAADmCpi3TwIAgLkC5u2TAABgroB5+yQAAJgrYN4+CQAA5gqYt08CAMB4BT4i4mmzy7eIuG7WtiibngB3EfElOPEdEfdCfflSAFhb9BMRN4jGvgAAAMbCfWtMHQEkQHM8ACAxkBHACGj+Hl9vnwQgAaTbQM4AzfOBBCABSIAVAxwCOQQ2D3kOgZKBJAAJIAFUvVg9BN4+SHqo3qSyv+kJcNPmPSKeN0V6jYiXzdoWZQ4AtDDi1CYB4JTyRa4LAEWMOLUNADilfJHrAkARI05tAwBOKV/kugBQxIhT2wCAU8oXuS4AFDHi1DYA4JTyRa4LAEWMOLUNADilfJHrAkARI05tAwBOKV/kugBQxIhT2wCAU8oXua4DADwfYAHbdADUr4TxfIAiSbW7DRUAfhm0q3yROgBIjGAErAUiAYq8k3e3QQKQAPw2cMUAI4ARsJuuLeoYAYwARgAjYD+suAvY165EJSOAEcAIYATshxEjYF+7EpXqCOD5ACVs1DbB8wGMPw7W0DGonv6XQAMLtRYBQNOvfTUAtLdQawAANP3aVwNAewu1BgBA0699NQC0t1BrAAA0/dpXA0B7C7UGAEDTr301ALS3UGsAADT92lcDQHsLtQYAQNOvfTUAtLdQa8ABgM+IeNyU6S0irpu1LcqmA6B+JYznA7TA+P9NqgDwpVAA+PsX9GNfjIC1tSRAc/QZAYmBJAAJ0Pw9vt4+CUAC8NvAFQOMAEYAI2ChAHcBzfHgDMAZgDMAZ4D9GGME7GtXolIdATwfoISN2iZ4PsBCv+m3gRo6BtUAYGCy8yHQ3N68fRIg12j0CgAYbW/eHADkGo1eAQCj7c2bA4Bco9ErAGC0vXlzAJBrNHoFAIy2N28OAHKNRq8AgNH25s0BQK7R6BUAMNrevDkAyDUavQIARtubNwcAuUajVwDAaHvz5gAg12j0CgAYbW/eHADkGo1eAQCj7c2bA4Bco9ErfgHIAWCBRNuSUAAAAABJRU5ErkJggg==) rgba(0,0,0,0.2) center/80% no-repeat',
      //background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAh0lEQVRIS+2UQQ7AIAgE8aG8zoe24UBCEbt4oJfiyQRkzeyGQcVnFM+nHwkw8yU455zD3hHiNKIWWFAKEuGtBYTI9+u70IPIxIyAhsD+dhHQQb45K+DfPQTs8F38bEzfIqp4vxWQH5UiihJzkqKUyXZgWUwj81CKdob3LoIEYAPa96jeAogQ3VFmsBlbASBkAAAAAElFTkSuQmCC) rgba(0,0,0,0.2) center no-repeat',
      'background-size': '16px'
    },
    //'.brui-Splitter-horizontal:hover .brui-SplitterIcon': {
    '.brui-Splitter-horizontal .brui-SplitterIcon:hover, .brui-Splitter-horizontal .brui-SplitterIcon:active': {
      left: '-13px'
    },
    '.brui-Splitter-horizontal .brui-SplitterIcon.maxPrev': {
      cursor: 'pointer',
      top: '0',
      width: '30px',
      'z-index': '10000',
      'border-radius': '50%',
      background: 'url(data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiA/PjwhRE9DVFlQRSBzdmcgIFBVQkxJQyAnLS8vVzNDLy9EVEQgU1ZHIDEuMS8vRU4nICAnaHR0cDovL3d3dy53My5vcmcvR3JhcGhpY3MvU1ZHLzEuMS9EVEQvc3ZnMTEuZHRkJz48c3ZnIGVuYWJsZS1iYWNrZ3JvdW5kPSJuZXcgMCAwIDEwMCAxMDAiIGlkPSJMYXllcl8xIiB2ZXJzaW9uPSIxLjEiIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiB4bWw6c3BhY2U9InByZXNlcnZlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj48cG9seWdvbiBmaWxsPSIjMDEwMTAxIiBwb2ludHM9IjMwLjQsMjAuNiA2Ni43LDQ5LjEgMzAuNCw3Ny42IDMxLjYsNzkuMSA2OS45LDQ5LjEgMzEuNiwxOS4xIDMwLjQsMjAuNiAiLz48L3N2Zz4=) rgba(0,0,0,0.2) center/80% no-repeat',
      //background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAABGElEQVRIS91VUQ6DIAwVXRbv4UW4hJ/cpXfh00t4EU+yzS1tKMEKgkaXbPyYgPS9vvZRVV281MXxq/8CwGzeoWQAUAPAzN8jcnqJtNa3cRyfLgiBGWM8oLV2IefWWUgkWYMwAF7YAoidM4gH6Pu+GYZhlszd5VrKh/uCxMNae5cyMoDSWjcoUY65CKCMMUjKL8zUkX3hpgfYw7wEZCWRZN51XYMdVNo5qcwpg8hhVPMMWFQu3Fz0/l7mOblWALIdSyXC/7C4bduyl+iqQpdO00QV53UEJBWHanACSEx/quPCaDK90kwSTYLcPcCpRgsfR59BuFnq5hRzAMDakoe+99g5MPbEked6NU9kBtEfUj7g+ZEbRr8/kz+hh8VF66UplQAAAABJRU5ErkJggg==) rgba(0,0,0,0.2) center no-repeat',
    },
    '.brui-Splitter-horizontal .brui-SplitterIcon.maxNext': {
      cursor: 'pointer',
      top: 'initial',
      bottom: 0,
      'z-index': '10000',
      'border-radius': '50%',
      background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAh0lEQVRIS+2UQQ7AIAgE8aG8zoe24UBCEbt4oJfiyQRkzeyGQcVnFM+nHwkw8yU455zD3hHiNKIWWFAKEuGtBYTI9+u70IPIxIyAhsD+dhHQQb45K+DfPQTs8F38bEzfIqp4vxWQH5UiihJzkqKUyXZgWUwj81CKdob3LoIEYAPa96jeAogQ3VFmsBlbASBkAAAAAElFTkSuQmCC) rgba(0,0,0,0.2) center/80% no-repeat',
    },
    '.brui-Splitter-vertical .brui-SplitterIcon': {
      cursor: 'n-resize',
      //top: '-10px',
      left: 'calc(50% - 13px)',
      height: '4px',
      width: '30px',
      background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAADEUlEQVR4Xu2ZwWoVURBEOyD+ZQQ3WfhFghDQ35QQCRgQJK9hxnJSnPPW9/btqjpTm3c3/tAO3KHVK34EAA6BAAgA3AG4fBtAAOAOwOXbAAIAdwAu3wYQALgDcPk2gADAHYDLtwEEAO4AXL4NIABwB+DybQABgDsAl28DCADcAbh8G0AA4A7A5dsAAgB3AC7fBhAAuANw+TaAAMAdgMu3AQQA7gBcvg0gAHAH4PJtAAGAOwCXbwMIANwBuHwbQADgDsDl2wACAHcALt8GEAC4A3D5NoAAwB2Ay7cBBADuAFy+DSAAcAfg8m0AAYA7AJdvAwgA3AG4fBtAAOAOwOXbAAIQd+D7zHw6+Mq3mXk4ePf12tXv/5iZ+4Ma/oX+m0+nG+DDzPw8KP712pkd6e+v1p8xdx0+M/QArta/ZvTeAXj6DdEq5I0DZwNof3/1TQBuWyQAK0K3D9C/wKv1r/HZADbACsmZA1d/AfT31+xsABtgheTMAfoXeLX+NTsbwAZYITlz4OovgP7+mp0NYAOskJw5QP8Cr9a/ZvfeG+Dlj6SPq4q3D5wNoP391bo0AC8LPM7M53WTvw88z8zXmfly4O6fV+jv37TvfwBwMj+vJx0QgKS7BbMFoCCk5IoCkHS3YLYAFISUXFEAku4WzBaAgpCSKwpA0t2C2QJQEFJyRQFIulswWwAKQkquKABJdwtmC0BBSMkVBSDpbsFsASgIKbmiACTdLZgtAAUhJVcUgKS7BbMFoCCk5IoCkHS3YLYAFISUXFEAku4WzBaAgpCSKwpA0t2C2QJQEFJyRQFIulswWwAKQkquKABJdwtmC0BBSMkVBSDpbsFsASgIKbmiACTdLZgtAAUhJVcUgKS7BbMFoCCk5IoCkHS3YLYAFISUXFEAku4WzBaAgpCSKwpA0t2C2QJQEFJyRQFIulswWwAKQkquKABJdwtmC0BBSMkVBSDpbsFsASgIKbmiACTdLZgtAAUhJVcUgKS7BbMFoCCk5IoCkHS3YLYAFISUXFEAku4WzBaAgpCSKwpA0t2C2b8AGu5dgZpJiAYAAAAASUVORK5CYII=) rgba(0,0,0,0.2) center/80% no-repeat',
      //background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAgElEQVRIS9WVUQ7AIAhD9aCcjoNu8YPEsGwtH9Xpr4YHLWBv4tPF8du/AGZ2jYrdnU6MfhjBQ1IWQgFy8AoEAt6CsxAImLtM6sEAnQFAmqPBzN318EAOQBlW79dXsFWiM9r0y0RJBcgTtFWpXSTdpiGZ9D/IECTL7CMlUXV6lwJu4PtIGZKJjy4AAAAASUVORK5CYII=) rgba(0,0,0,0.2) center/80% no-repeat',
      'background-size': '16px'
    },
    //'.brui-Splitter-vertical:hover .brui-SplitterIcon': {
    '.brui-Splitter-vertical .brui-SplitterIcon:hover, .brui-Splitter-vertical .brui-SplitterIcon:active': {
      top: '-13px'
    },
    '.brui-Splitter-vertical .brui-SplitterIcon.maxPrev': {
      cursor: 'pointer',
      left: 0,
      background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAgElEQVRIS9WVUQ7AIAhD9aCcjoNu8YPEsGwtH9Xpr4YHLWBv4tPF8du/AGZ2jYrdnU6MfhjBQ1IWQgFy8AoEAt6CsxAImLtM6sEAnQFAmqPBzN318EAOQBlW79dXsFWiM9r0y0RJBcgTtFWpXSTdpiGZ9D/IECTL7CMlUXV6lwJu4PtIGZKJjy4AAAAASUVORK5CYII=) rgba(0,0,0,0.2) center/80% no-repeat',
    },

    '.brui-Splitter-vertical .brui-SplitterIcon.maxNext': {
      cursor: 'pointer',
      left: 'initial',
      right: 0,
      background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAgElEQVRIS9WVUQ7AIAhD9aCcjoNu8YPEsGwtH9Xpr4YHLWBv4tPF8du/AGZ2jYrdnU6MfhjBQ1IWQgFy8AoEAt6CsxAImLtM6sEAnQFAmqPBzN318EAOQBlW79dXsFWiM9r0y0RJBcgTtFWpXSTdpiGZ9D/IECTL7CMlUXV6lwJu4PtIGZKJjy4AAAAASUVORK5CYII=) rgba(0,0,0,0.2) center/80% no-repeat',
    },

    '.brui-Splitter-item': {
      height: '100%',
      position: 'relative',
      //'overflow': 'auto',
      //padding: '1px',
    },


    '.brui-icon': {
      width: iconSize + 'px',
      height: iconSize + 'px',
      border: '1px solid #f4f4f4',
    },
    '.brui-icon-minus': {
      //background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAb0lEQVRIS2NkoDFgpLH5DKMWEAzh0SAaWkEEi6//DAzg5A2iCYJhFsmxsbFEeZtguDAwMCxevBgcOihBNPQtIMLrRKcemFnkpCLk5ErQTSRZEBoayrx69ep/UFOJShAkWUDQuVgUjFpAMNSGfhABAFEHFRld8A+ZAAAAAElFTkSuQmCC) center center no-repeat',
    },
    '.brui-icon-plus': {
      //background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAqklEQVRIS+1TwQ3DIAw0STZhLu/iXfxkJvbgk6blYRQiKhNSR2pVfgi4891xDoyXM8aHP4Hq8CmLEHETRGbuett1SUB/jmACgGLZuzCGLfLez0T00FIeJrgacibO8vcDbI2Q5Z4IOe7rJu8BNOnauSisLPp+Ak22ddEcIpZvycwf70FFYNGDewlSSksIYdVy624yEU0xxgJ4tcnNwax/keZG87zboiH016MnBcZUGWDpJGwAAAAASUVORK5CYII=) center center no-repeat',
    }

  }

  BridgeUi.WindowFunc = {
    maxZindex : function() {
      var zindex = 101;
      var nodes = document.querySelectorAll('.brui-Window, .brui-Window-Wrapper');
      nodes = [].slice.call(nodes);
      nodes.sort(function(a, b) {
        return parseInt(a.style.zIndex) - parseInt(b.style.zIndex);
      });
      nodes.forEach(function(node) {
        node.style.zIndex = zindex++;
      });
      return zindex;
    }
  }

/*
  BridgeUi.WindowEvents = {
    mouseover: function(e) {
      this.style.opacity = 1;
    },
    mouseout: function(e) {
      this.style.opacity = 0.2;
    }
  }
*/
  ##
</template>

  <template id="brui-WindowResize">
  ##
  var dragCallback = data.dragCallback;
  var clickPosition = null;
  var startPosition = null;
  var startSize = null;

  var event = Object.assign({}, BridgeUi.WindowEvents, {
    mousedown: function(e) {
      e = e.touches ? e.touches[0] : e;
      var target = this.parentElement;

      startSize = {x: target.clientWidth, y: target.clientHeight};
      startPosition = {x: e.pageX, y: e.pageY};
      clickPosition = {x: e.layerX, y: e.layerY};
    },
    drag: function(e, eventFuncParams) {
      var target = this.parentElement;
      e = e.touches ? e.touches[0] : e;

      if (e.pageX == 0 //|| isOverflowed(target, e)
      ) {
        return;
      }

      if (target.scrollWidth <= (target.clientWidth) || startPosition.x < e.x) {
        target.style.width = (e.pageX - startPosition.x + startSize.x + 2) + 'px';
      }

      if (target.scrollHeight <= (target.clientHeight) || startPosition.y < e.y) {
        target.style.height = (e.pageY - startPosition.y + startSize.y + 2) + 'px';
      }

      if (dragCallback) dragCallback(e, eventFuncParams);
    },
    touchstart: function(e) {
      //event.mouseover.call(this, e);
      event.mousedown.call(this, e);
    },
    /*
    touchend: function(e) {
      var self = this;
      setTimeout(function() {
        event.mouseout.call(self, e);
      }, 1500);
    },
    */
    touchmove: function(e) {
      event.drag.call(this, e);
    }
  });
  ##
  <div style="##=data.style ? BridgeUi.toStyle(data.style) : ''##"
        class="brui-WindowIcon brui-WindowResize ##=data.class##"
        draggable="true"
        data-co-event="##:event##">
  </div>
</template>

  <template id="brui-WindowDrag">
  ##
  //var beforePosition = null;
  var clickPosition = null;
  var startPosition = null;
  var styleStatus = null;
  var dragStatus = {x: 0, y:0, count: 0};
  var deltaStatus = {x: 0, y:0};

  var target = null;
  var targetParent = null;

  var event = Object.assign({}, BridgeUi.WindowEvents, {
    /*
    mouseover: function(e, eventFuncParams) {
      e = e.touches ? e.touches[0] : e;
      target = this.parentElement;
      target.style.position = 'absolute';
      //this.style.opacity = 1;
    },
    */
    mousedown: function(e, eventFuncParams) {
      // console.log('mousedown');
      e = e.touches ? e.touches[0] : e;
      target = this.parentElement;
      targetParent = target.parentElement;
      clickPosition = {x: e.layerX || 0, y: e.layerY || 0};
      startPosition = {x: parseInt(e.pageX - target.offsetLeft) || 0, y: parseInt(e.pageY - target.offsetTop) || 0};
      styleStatus = {};
      target.style.cssText.split(';').forEach(function(str) {
        var keyValue = str.split(':');
        if (keyValue.length > 1) styleStatus[keyValue[0]] = keyValue[1].trim();
      });
      dragStatus.x = e.pageX;
      dragStatus.y = e.pageY;
      dragStatus.count = 0;
    },
    mouseup: function(e, eventFuncParams) {
    },
    mouseover: function(e, eventFuncParams) {
      //console.log('mouseover: ', {x:e.pageX, y:e.pageY});
    },
    mousemove: function(e, eventFuncParams) {
      //console.log('mousemove: ', {x:e.pageX, y:e.pageY});
    },
    dragstart: function(e, eventFuncParams) {

/*
      console.log('dragstart');
      if (e.dataTransfer && e.dataTransfer.setDragImage) {
        e.dataTransfer.setDragImage(e.target.parentElement, startPosition.x, startPosition.y);
      }
*/
    },
    drag: function(e, eventFuncParams) {
      e = e.touches ? e.touches[0] : e;

      deltaStatus.x = e.pageX - dragStatus.x;
      deltaStatus.y = e.pageY - dragStatus.y;
      dragStatus.count++;
      //console.log(dragStatus)
      if (e.x == 0
        || Math.abs(deltaStatus.x) > 80 || Math.abs(deltaStatus.y) > 80
        || dragStatus.count % 2 != 0
      ) {
        //console.log(dragStatus, deltaStatus, e.pageX, e.pageY)
        return;
      }
      //console.log('render')

      // https://ja.javascript.info/mouse-drag-and-drop
      // https://stackoverflow.com/questions/5758090/dragging-a-div-in-jquery-fine-when-mouse-is-slow-but-fails-on-fast-mouse-move

      //target.style.left = Math.max(0, e.pageX - startPosition.x)+ 'px';
      //target.style.top = Math.max(0, e.pageY - startPosition.y) + 'px';

      //target.style.left = Math.min(Math.max(0, e.pageX - startPosition.x), targetParent.offsetWidth - target.offsetWidth)+ 'px';
      //target.style.top = Math.min(Math.max(0, e.pageY - startPosition.y), targetParent.offsetHeight - target.offsetHeight) + 'px';

      var left = Math.min(Math.max(0, e.pageX - startPosition.x), targetParent.offsetWidth - target.offsetWidth)+ 'px';
      //var left = (e.pageX - startPosition.x) + 'px';
      styleStatus.left = left;
      var top = Math.min(Math.max(0, e.pageY - startPosition.y), targetParent.offsetHeight - target.offsetHeight) + 'px';
      //var top = (e.pageY - startPosition.y) + 'px';
      styleStatus.top = top;

      var styleStrArray = [];
      Object.keys(styleStatus).forEach(function(key) {
        if (styleStatus[key]) styleStrArray.push(key + ':' + styleStatus[key] + ';');
      });
      target.style.cssText = styleStrArray.join('; ');
      //startPosition = {x: parseInt(e.pageX - target.offsetLeft) || 0, y: parseInt(e.pageY - target.offsetTop) || 0};
      dragStatus.x = e.pageX;
      dragStatus.y = e.pageY;

      //console.log('drag2: ', 'pageXY', {x: e.pageX, y: e.pageY}, 'deltaXY', deltaStatus, 'clientXY', {x: e.clientX, y: e.clientY}, 'offsetXY', {x: e.offsetX, y: e.offsetY}, 'styleStatus', styleStatus);

    },
    touchstart: function(e, eventFuncParams) {
      //event.mouseover.call(this, e);
      event.mousedown.call(this, e);
    },
    /*
    touchend: function(e, eventFuncParams) {
      var self = this;
      setTimeout(function() {
        event.mouseout.call(self, e);
      }, 1500);
    },
    */
    touchmove: function(e, eventFuncParams) {
      event.drag.call(this, e);
    }
  });

  //var dragEvent = event.drag;
  //delete event.drag;

  ##
  <div style="##=data.style ? BridgeUi.toStyle(data.style) : ''##"
        class="brui-WindowIcon brui-WindowDrag ##=data.class##"
        draggable="true"
        data-co-event="##:event##">
  </div>
</template>

  <template id="brui-WindowMaximizar">
  ##
  var clickCallback = data.clickCallback;
  var isFull = false;
  var beforePosition = {};

  var icon = null;

  var event = Object.assign({}, BridgeUi.WindowEvents, {
    click: function(e, eventFuncParams) {
      var target = this.parentElement;
      var classList = e.currentTarget.classList;

      if (!isFull) {
        beforePosition = {
          left: target.style.left,
          top: target.style.top,
          width: target.style.width,
          height: target.style.height,
          maxWidth: target.style.maxWidth,
          maxHeight: target.style.maxHeight
        }

        target.style.left = 0;
        target.style.top = 0;
        target.style.bottom = 0;
        target.style.right = 0;
        target.style.width = 'initial';
        target.style.maxWidth = 'initial';
        target.style.height = 'initial';
        target.style.maxHeight = 'initial';
        isFull = true;

        classList.remove('maxIcon');
        classList.add('minIcon');

      } else {
        target.style.left = beforePosition.left;
        target.style.top = beforePosition.top;
        target.style.bottom = 'initial';
        target.style.right = 'initial';
        target.style.width = beforePosition.width;
        target.style.height = beforePosition.height;
        target.style.maxWidth = beforePosition.maxWidth;
        target.style.maxHeight = beforePosition.maxHeight;
        isFull = false;

        classList.remove('minIcon');
        classList.add('maxIcon');
      }
      if (clickCallback) clickCallback(e, eventFuncParams);
    }
  });
  ##
  <div style="##=data.style ? BridgeUi.toStyle(data.style) : ''##"
        class="brui-WindowIcon brui-WindowMaximizar maxIcon ##=data.class##"
        draggable="false"
        data-co-event="##:event##">
  </div>
</template>

  <template id="brui-WindowMinimizar">
  ##
  var clickCallback = data.clickCallback;
  var runIconCallback = data.runIconCallback;
  var isMin = false;
  var beforeHeight = null;
  var beforeOverflow = null;
  var beforeContentDisplay = null;
  var target = null;

  var runIcon = data.runIcon || {};
  var runIconStyle = runIcon.style;
  var runIconKeep = runIcon.keep;

  var runIconScope = tmpl.brui.RunIcon(Object.assign(runIcon, {event: function(e, {data, componentElement, component, compomint}) {
    runIconStyle = Object.assign(runIconStyle || {}, {left: componentElement.offsetLeft + 'px', top: componentElement.offsetTop + 'px'});
    if (!data.keep) runIconScope.remove();
    component.element.parentElement.style.zIndex = BridgeUi.WindowFunc.maxZindex() + 1;
    component.element.parentElement.style.display = beforeContentDisplay;
    isMin = false;
  }}));
  if (runIconKeep) {
    document.body.appendChild(runIconScope.element);
    runIconScope.element.style.left = '0px';
    runIconScope.element.style.top = '0px';
  }
  component.runIconScope = runIconScope;
  if (runIconCallback) runIconCallback(runIconScope);

  var event = Object.assign({}, BridgeUi.WindowEvents, {
    click: function(e, eventFuncParams) {
      target = this.parentElement;
      //var content = target.querySelector('.brui-Window-Content');
      //var icons = target.querySelectorAll('.brui-WindowIcon');

      runIconScope = runIconScope.refresh({style: runIconStyle || {left: target.offsetLeft + 'px', top: target.offsetTop + 'px'}});
      beforeContentDisplay = target.style.display;
      target.style.display = 'none';
      target.parentElement.appendChild(runIconScope.element || runIconScope);
      isMin = true;

      if (clickCallback) clickCallback(e, eventFuncParams, component, runIconScope);

      /*
      if (!isMin) {
        beforeHeight = target.style.height;
        beforeOverflow = target.style.overflow;
        target.style.height = e.target.style.height;
        target.style.overflow = 'hidden';
        isMin = true;
      } else {
        target.style.height = beforeHeight;
        target.style.overflow = beforeOverflow;
        isMin = false;
      }
      */
    }
  });
  ##
  <div style="##=data.style ? BridgeUi.toStyle(data.style) : ''##"
      class="brui-WindowIcon brui-WindowMinimizar ##=data.class##"
      draggable="false"
      data-co-event="##:event##">
  </div>
  ###
  component.toIcon = event.click;
  ##
</template>


  <template id="brui-RunIcon">
  <div style="##=data.style ? BridgeUi.toStyle(data.style) : ''##"
        class="brui-RunIcon ##=data.class##"
        draggable="false"
        data-co-event="##:data.event##">
    ##%tmpl.brui.WindowDrag(data.windowDrag || {style: {}})##
    <span class="brui-RunIcon-Label">##=data.label##</span>
  </div>
</template>

  <template id="brui-WindowCloser">
  ##
  var event = Object.assign({}, BridgeUi.WindowEvents, {
    click: function() {
      var target = this.parentElement;
      target.remove();
      if (data.clickCallback) data.clickCallback();
    }
  });
  ##
  <div style="##=data.style ? BridgeUi.toStyle(data.style) : ''##"
        class="brui-WindowIcon brui-WindowCloser ##=data.class##"
        draggable="false"
        data-co-event="##:event##">
  </div>
</template>

  <template id="brui-Window">
  ##
  var startLeft = data.startLeft != undefined ? parseInt(data.startLeft) : 0;
  var startTop = data.startTop != undefined ? parseInt(data.startTop) : 0;
  var shiftLeft = data.shiftLeft != undefined ? parseInt(data.shiftLeft) : 20;
  var shiftTop = data.shiftTop != undefined ? parseInt(data.shiftTop) : 20;

  var dialogs = document.querySelectorAll('.brui-Window');
  var dialogCount = dialogs.length;
  var idx = 0;
  for (idx=0; idx < dialogCount; idx++) {
    if (!Array.prototype.find.call(dialogs, (dialog) => dialog.offsetWidth != 0 && dialog.offsetLeft == startLeft + (idx * shiftLeft) && dialog.offsetTop == startTop + (idx * shiftTop))) break;
  }
  component.remove = function() {
    component.element.remove();
    if (windowMinimizar) windowMinimizar.runIconScope.remove();
  }
  var windowMinimizar = null;
  ##
  <div style="left: ##=startLeft + (idx * shiftLeft)##px; top: ##=startTop + (idx * shiftTop)##px; z-index: ##=BridgeUi.WindowFunc.maxZindex() + 1##; ##=data.style##"
        class="brui-Window ##=data.class##"
        data-co-event="##:data.event || function(e, {componentElement, component, compomint}){
          componentElement.style.zIndex = BridgeUi.WindowFunc.maxZindex() + 1;
          if (data.clickCallback) data.clickCallback();
        }##">

    ##%windowMinimizar = tmpl.brui.WindowMinimizar(Object.assign({style: {left:'0', top: '0'}, runIcon : data.runIcon || {label: data.title || data.runIconLabel}}, data.windowMin))##
    ##%tmpl.brui.WindowDrag(Object.assign({style: {left:'20px', right:'40px', top: '0', width: 'initial'}}, data.windowDrag))##
    ##%tmpl.brui.WindowMaximizar(Object.assign({style: {right:'20px', top: '0'}}, data.windowMax))##
    ##%tmpl.brui.WindowCloser(Object.assign({style: {right:'0', top: '0'}}, data.windowClose))##
    ##if (data.title) { ##<div class="brui-Window-Title ##=data.titleClass##" data-co-named-element="##:'title'##">##=data.title##</div>##}##
    ##if (data.content) { ##<div class="brui-Window-Content ##=data.contentClass##" style="##=data.contentStyle##">##%data.content##</div>##}##
    ##if (data.footer) { ##<div class="brui-Window-Footer ##=data.footerClass##" style="##=data.footerStyle##">##%data.footer##</div>##}##
    ##%compomint.tmpl('brui-WindowResize')(Object.assign({style: {right:'0', bottom: '0'}}, data.windowResize))##
  </div>
</template>

  <template id="brui-Splitter">
  ##
  var blankWhenMove = data.blankWhenMove != undefined ? data.blankWhenMove : false;
  var dragCallback = data.dragCallback;
  var direction = data.direction != 'vertical' ? 'horizontal' : 'vertical';
  var widthMargin = data.widthMargin || BridgeUi.splitterSize + 'px';
  var minSize = data.minSize || 5;

  var splitterSize = null;
  var targetStartSize = null;
  var targetPrevStartSize = null;
  var clickPosition = null;
  var startPosition = null;
  var fullWidth = null;
  var fullPercentageWidth = null;
  var fullHeight = null;
  var fullPercentageHeight = null;

  //var parent = null;
  var targetNext = null;
  var targetPrev = null;

  var isMove = false;

  var isOverflowed = function(direction, nextTarget, prevTarget, event) {
    if (direction == 'horizontal') {
      var isPrevOver = prevTarget.scrollWidth > prevTarget.clientWidth;
      var isPrevStartOver = startPosition.x <= event.pageX;
      var isOver = nextTarget.scrollWidth > nextTarget.clientWidth;
      var isStartOver = startPosition.x >= event.pageX;
      var result = (isPrevStartOver ? false : isPrevOver) || (isStartOver ? false : isOver);
      return result;
    } else {
      //var isPrevOver = prevTarget.offsetHeight > prevTarget.scrollHeight;
      var isPrevOver = prevTarget.scrollHeight > prevTarget.clientHeight;
      var isPrevStartOver = startPosition.y <= event.pageY;
      //var isOver = nextTarget.offsetHeight > nextTarget.scrollHeight;
      var isOver = nextTarget.scrollHeight > nextTarget.clientHeight;
      var isStartOver = startPosition.y >= event.pageY;
      var result = (isPrevStartOver ? false : isPrevOver) || (isStartOver ? false : isOver);
//console.log(isPrevOver, isPrevStartOver, isOver, result);
      return result;
    }
  }

  var findFullSize = function() {
    var pattern = /(\\d+[.\\d]*)/ig;
    if (targetPrev.style.width) {
      fullWidth = targetPrev.clientWidth + targetNext.clientWidth;
      fullPercentageWidth = parseFloat(targetPrev.style.width.match(pattern)[0]) + parseFloat(targetNext.style.width.match(pattern)[0]);
    }
    if (targetPrev.style.height) {
      fullHeight = targetPrev.clientHeight + targetNext.clientHeight;
      fullPercentageHeight = parseFloat(targetPrev.style.height.match(pattern)[0]) + parseFloat(targetNext.style.height.match(pattern)[0]);
    }
  }

  var blankMove = function(target, value) {
    if (blankWhenMove) {
      var children = target.children;
      for (var i = 0, length = children.length; i < length; i++) {
        children[i].style.display = value;
      }
    }
  }

  var crt = document.createElement('img');
  crt.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVQYV2NgYAAAAAMAAWgmWQ0AAAAASUVORK5CYII=";
  crt.style.visibility = "hidden";
  var skipRendering = 0;
  var event = Object.assign({}, BridgeUi.WindowEvents, {
    dragstart: function(e) {

      if (e.dataTransfer && e.dataTransfer.setDragImage) {
        e.dataTransfer.setDragImage(crt, 0, 0);
      }

      e = e.touches ? e.touches[0] : e;
      targetNext = this.parentElement.nextElementSibling;
      targetPrev = this.parentElement.previousElementSibling;
      //parent = targetNext.parentElement;
      splitterSize = {x: e.target.offsetWidth, y: e.target.offsetHeight};
      targetStartSize = {x: targetNext.offsetWidth, y: targetNext.offsetHeight};
      targetPrevStartSize = {x: targetPrev.offsetWidth, y: targetPrev.offsetHeight};

      //clickPosition = {x: e.layerX || 0, y: e.layerY || 0};
      startPosition = {x: parseInt(e.pageX) || 0, y: parseInt(e.pageY) || 0};

      findFullSize();
      isMove = true;
      blankMove(targetPrev, 'none');
      blankMove(targetNext, 'none');
    },

    dragend: function(e) {
//console.log('dragend');
      blankMove(targetPrev, '');
      blankMove(targetNext, '');
      isMove = false;
    },
    drag: function(e, eventFuncParams) {
      skipRendering++;
      if (skipRendering % 2 !== 0) return;
      skipRendering = 0;
      e = e.touches ? e.touches[0] : e;
//console.log('drag', isMove, e.screenX);
      if (!isMove || e.pageX == 0 //|| isOverflowed(direction, targetNext, targetPrev, e)
      ) return;
//console.log('drag1', isMove, e.pageX, e.x, e.clientX, e.screenX, e.layerX, e.offsetX );
//console.log('drag2', isMove, e.pageY, e.y, e.clientY, e.screenY, e.layerY, e.offsetY );

      if (direction == 'horizontal') {
        var moveSize = e.pageX - startPosition.x;
        var afterTargePrevWidth = (targetPrevStartSize.x + moveSize) * fullPercentageWidth / fullWidth;
        var afterTargeWidth = fullPercentageWidth - afterTargePrevWidth;

        if (afterTargePrevWidth < minSize || afterTargeWidth < minSize) return;

        targetPrev.style.width = 'calc(' + afterTargePrevWidth + '% - ' + widthMargin + ')';
        targetNext.style.width = 'calc(' + afterTargeWidth + '% - ' + widthMargin + ')';
      } else {
        var moveSize = e.pageY - startPosition.y;
        var afterTargePrevHeight = (targetPrevStartSize.y + moveSize) * fullPercentageHeight / fullHeight;
        var afterTargeHeight = fullPercentageHeight - afterTargePrevHeight;

        if (afterTargePrevHeight < minSize || afterTargeHeight < minSize) return;

        targetPrev.style.height = 'calc(' + afterTargePrevHeight + '% - ' + widthMargin + ')';
        targetNext.style.height = 'calc(' + afterTargeHeight + '% - ' + widthMargin + ')';
      }
      if (dragCallback) dragCallback(e, eventFuncParams);
    },
    touchstart: function(e) {
//console.log('touchstart');
      event.dragstart.call(this, e);
    },
    touchend: function(e, eventFuncParams) {
      //isMove = false;
      event.dragend.call(this, e, eventFuncParams);
    },
    touchmove: function(e, eventFuncParams) {
      //e.preventDefault();
//console.log('touchmove');
      event.drag.call(this, e, eventFuncParams);
    }
  });

  component.toMax = function() {
    targetNext = this.element.nextElementSibling;
    targetPrev = this.element.previousElementSibling;

    findFullSize();

    var side = fullPercentage = margin = null;
    if (direction == 'horizontal') {
      side = 'width';
      fullPercentage = fullPercentageWidth;
      margin = widthMargin;
    } else {
      side = 'height';
      fullPercentage = fullPercentageHeight;
      margin = heightMargin;
    }
    targetPrev.style[side] = 'calc(' + 0 + '% - ' + margin + ')';
    targetNext.style[side] = 'calc(' + fullPercentage + '% - ' + margin + ')';
  }

  component.toMin = function() {
    targetNext = this.element.nextElementSibling;
    targetPrev = this.element.previousElementSibling;

    findFullSize();

    var side = fullPercentage = margin = null;
    if (direction == 'horizontal') {
      side = 'width';
      fullPercentage = fullPercentageWidth;
      margin = widthMargin;
    } else {
      side = 'height';
      fullPercentage = fullPercentageHeight;
      margin = heightMargin;
    }
    targetPrev.style[side] = 'calc(' + fullPercentage + '% - ' + margin + ')';
    targetNext.style[side] = 'calc(' + 0 + '% - ' + margin + ')';
  }

  var isMax = false;
  var beforeMax = null;
  ##
  <div style="##=data.style ? typeof item === 'object' ? BridgeUi.toStyle(data.style) : data.style : ''##"
        class="brui-Splitter brui-Splitter-##=direction## ##=data.class##"
        draggable="true">
    ##
    if (data.minMax) {
      var minMax = (data.minMax || {});
      var beforeMaxPrev = null;
      var beforeMaxNext = null;
      var sideClass = minMax.side == 'prev' ? 'maxPrev' : 'maxNext';

      var minMaxEvent = function() {
        isMax = !isMax;
        var side = minMax.side;
        var targetMax = null;
        var targetMin = null;
        if (side == 'prev') {
          targetMax = targetPrev;
          targetMin = targetNext;
        } else {
          targetMax = targetNext;
          targetMin = targetPrev;
        }

        var target = (direction == 'horizontal') ? 'width' : 'height';
        if (isMax === true) {
          component.element.style.width = '0px';
          component.resizeIcon.style.display = 'none';
          var prev = targetMax ? parseFloat(targetMax.style[target].match(/calc\\((.*)%/)[1]) : null;
          var next = parseFloat(targetMin.style[target].match(/calc\\((.*)%/)[1]);
          beforeMaxPrev = prev;
          beforeMaxNext = next;
          if (targetMax) targetMax.style[target] = 'calc(' + (prev + next) + '% - ' + widthMargin + ')';
          targetMin.style[target] = 'calc(0% - ' + widthMargin + ')';
        } else if (isMax === false) {
          component.element.style.width = '';
          component.resizeIcon.style.display = '';
          if (beforeMaxNext) {
            var prev = targetMax ? parseFloat(targetMax.style[target].match(/calc\\((.*)%/)[1]) : null;
            if (targetMax) targetMax.style[target] = 'calc(' + (prev - beforeMaxNext) + '% - ' + widthMargin + ')';
            targetMin.style[target] = 'calc(' + beforeMaxNext + '% - ' + widthMargin + ')';
          }
        }
      }

      component.minMax = {
        open: function() {
          if (!isMax) return;
          isMax = true;
          component.trigger.minMax.click();
        },
        close: function() {
          if (isMax) return;
          isMax = false;
          component.trigger.minMax.click();
        }
      };
    ##
    <span style="##=minMax.style##" class="brui-SplitterIcon ##=sideClass## ##=minMax.class##" data-co-event="##:{triggerKey: 'minMax', click: minMaxEvent, load: function() {
      setTimeout(function() {
        targetNext = component.element.nextElementSibling;
        targetPrev = component.element.previousElementSibling;
        if (minMax.closeStart) {
          component.minMax.close();
        } else {
          component.minMax.open();
        }
      }, 10);
    }}##"></span>
    ##}##
    <span class="brui-SplitterIcon" data-co-named-element="##:'resizeIcon'##" data-co-event="##:event##" draggable="true"></span>
  </div>
</template>

  <template id="brui-Splitter-Layout">
  <div class="brui-Splitter-Layout ##=data.class##" style="##=data.style##">
  ##
  var direction = data.direction;
  var dragCallback = data.dragCallback;
  var blankWhenMove = data.blankWhenMove;
  var style = data.style;
  var direction = component.direction = data.direction != 'vertical' && data.direction != 'v' ? 'horizontal' : 'vertical';
  var items = data.items || [];
  var layoutStyle = null;

  var splitters = component.splitters = [];
  var splitterDivs = component.splitterDivs = [];
  var setSplitterDiv = function(target, index) {
    splitterDivs[index] = target;
  }

  var spanSizeSum = 0;
  var contentItems = [];

  items.forEach(function(item, index) {
    if (item instanceof Node || item instanceof Array) {
      item = {content: item, span: 1};
    } else if(item.element) {
      item = {content: item.element, span: 1};
    } else {
      if (!item.span) item.span = 1;
    }
    contentItems.push(item);
    spanSizeSum += item.span;
  });

  var lastPercent = 100;
  var spanPercent = Math.floor(100 / spanSizeSum * 100) / 100;
  var lastIndex = items.length - 1;
  var calcPercent = null;
  var sizeValue = null;

  contentItems.forEach(function(contentItem, index) {
    calcPercent = spanPercent * contentItem.span;

    if (index != lastIndex) {
      sizeValue = 'calc(' + calcPercent + '% - ' + BridgeUi.splitterSize + 'px)';
      lastPercent -= calcPercent;
    } else {
      sizeValue = 'calc(' + lastPercent + '%)';
    }

    if (direction == 'horizontal') {
      layoutStyle = {
        'width':  sizeValue,
        'float': 'left',
      }
    } else {
      layoutStyle = {
        'height': sizeValue,
      }
    }

    var splitter = (index == 0 && !data.splitter && !contentItem.splitter)
      ? null
      : tmpl.brui.Splitter(Object.assign({direction: direction, dragCallback: dragCallback, blankWhenMove: blankWhenMove}, contentItem.splitter, data.splitter));
    if (splitter) splitters.push(splitter);
    var style = BridgeUi.toStyle(layoutStyle) + " ";
  ##
    ##%splitter##
    <div class="brui-Splitter-item ##=contentItem.class##" style="##=BridgeUi.toStyle(layoutStyle)## ##=contentItem.style##" data-co-load="##:setSplitterDiv::index##">
      ##if (typeof contentItem.content === 'string') {##
        ##=contentItem.content##
      ##} else {##
        ##%contentItem.content##
      ##}##
    </div>
  ##})##
  </div>
</template>

  <template id="brui-Layout">
  <div class="brui-Layout">
  ##
  var style = data.style;
  var direction = data.direction != 'vertical' ? 'horizontal' : 'vertical';
  //var widthMargin = data.widthMargin || '4px';
  var items = data.items || [];
  var layoutStyle = null;

  var divs = [];
  var setDiv = function(target, index) {
    divs[index] = target;
  }

  component.divs = divs;

  var spanSizeSum = 0;
  items.forEach(function(item, index) {
    if (item instanceof Node || item instanceof Array) {
      item = items[index] = {content: item, span: 1};
    } else {
      if (!item.span) item.span = 1;
    }
    spanSizeSum += item.span;
  });

  var lastPercent = 100;
  var spanPercent = Math.floor(100 / spanSizeSum * 100) / 100;
  var lastIndex = items.length - 1;
  var calcPercent = null;
  var sizeValue = null;
  items.forEach(function(item, index) {
    calcPercent = spanPercent * item.span;

    if (index != lastIndex) {
      sizeValue = 'calc(' + calcPercent + '%)';
      lastPercent -= calcPercent;
    } else {
      sizeValue = 'calc(' + lastPercent + '%)';
    }

    if (direction == 'horizontal') {
      layoutStyle = {
        'float': 'left',
        'width':  sizeValue,
      }
    } else {
      layoutStyle = {
        'height': sizeValue,
      }
    }
  ##
    <div class="brui-Layout-item ##=item.class##" style="##=style## ##=BridgeUi.toStyle(layoutStyle)## ##=item.style##" data-co-load="##:setDiv::index##">
      ##%item.content##
    </div>
  ##})##
  </div>
</template>

  <template id="brui-GanttChart-Content-Line">
  ##
//console.log(data.item);
  var item = data.item || [];
  var itemKey = Object.assign({label: 'label', items: 'items', 'items.label': 'label', 'items.startDate': 'startDate', 'items.endDate': 'endDate', 'items.color': 'color'}, data.itemKey || {});
  var datePeriodArray = data.datePeriodArray || [];
  var weekColor = data.weekColor || [];
  var nowTime = data.nowTime;
  if (!nowTime) {
    var nowDate = new Date();
    nowDate.setHours(0, 0, 0, 0);
    nowTime = nowDate.getTime();
  }
  var dayHeight = data.dayHeight || 24;
  var oneDayWidth = data.oneDayWidth || 20;
  var lineHeight = data.lineHeight || 10;

  var eventData = {};
  var itemKeyItemsLabel = itemKey['items.label'];
  var itemKeyItemsStartDate = itemKey['items.startDate'];
  var itemKeyItemsEndDate = itemKey['items.endDate'];
  var itemKeyItemsColor = itemKey['items.color'];

  var eventItems = item[itemKey.items] || [];
  eventItems.forEach(function(item, index) {
    var date = new Date(item[itemKeyItemsStartDate]);
    date.setHours(0, 0, 0, 0)
    var key = date.getTime();
    if (!eventData[key]) eventData[key] = [];
    eventData[key].push(item);
  });

  var lineCount = 0;
  ##
  <div class="brui-GanttChart-Content-Line" style="font-size: 0px;">
    <div class="label" style="height: ##=dayHeight + (lineHeight * eventItems.length)##px;">##=itemKey.label instanceof Function ? itemKey.label(item) : item[itemKey.label]##</div>
    <div class="cell">
      ##datePeriodArray.forEach(function(date, index) {
        var dateTime = date.getTime();
      ##
      <div class="date ##=weekColor[date.getDay()] || ''## ##=dateTime == nowTime ? 'now' : ''##" style="width: ##=oneDayWidth - 1##px; height: ##=dayHeight + (lineHeight * eventItems.length)##px;">
        ##var eventDataArray = eventData[dateTime];
          if (eventDataArray) {
            eventDataArray.forEach(function(event) {
              lineCount++;
              var startDate = itemKeyItemsStartDate instanceof Function ? itemKeyItemsStartDate(event, eventItems) : event[itemKeyItemsStartDate];
              var endDate = itemKeyItemsEndDate instanceof Function ? itemKeyItemsEndDate(event, eventItems) : event[itemKeyItemsEndDate];
              if (startDate && !(startDate instanceof Date)) startDate = new Date(startDate);
              if (!endDate) endDate = new Date(startDate.getTime());
              if (endDate && !(endDate instanceof Date)) endDate = new Date(endDate);
              var lineColor = itemKeyItemsColor instanceof Function ? itemKeyItemsColor(event) : event[itemKeyItemsColor];
              var diffTime = endDate.getTime() - startDate.getTime();
        ##
              <div class="line" style="##=lineColor ? 'background-color: ' + lineColor + ';' : ''## top: ##=lineHeight * lineCount##px; width: ##=oneDayWidth * ((diffTime > 0 ? diffTime : 0) + 86400000) / 86400000##px;">
                ##=itemKeyItemsLabel instanceof Function ? itemKeyItemsLabel(event) : event[itemKeyItemsLabel]##
              </div>
        ##  });
          }##
      </div>
      ##});##
    </div>
  </div>
</template>
  <template id="brui-GanttChart">
  <style id="style-brui-GanttChart">
    .brui-GanttChart .brui-GanttChart-contetnt {
      overflow: auto;
      white-space: nowrap;

      /*position: absolute;*/
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
    }
    .brui-GanttChart .cell > div {
      display: inline-block;
      text-align: center;
      font-size: 12pt;
      border: 1px solid #EAEAEA;
      border-left-width: 0px;
      height: 24px;
      vertical-align: top;
    }
    .brui-GanttChart .cell > .year {
      line-height: 24px;
    }
    .brui-GanttChart .cell > .day {

    }
    .brui-GanttChart .cell > .date {
      position: relative;
    }
    .brui-GanttChart .cell > .saturday {
      background-color: #C7E0F4;
    }
    .brui-GanttChart .cell > .sunday {
      background-color: #fde7e9;
    }
    .brui-GanttChart .cell > .now {
      /*border: 1px solid #0078d7;*/
      margin-left: -1px;
      background: repeating-linear-gradient(-45deg, transparent, transparent 3px, rgba(234,234,234,0.8) 3px, rgba(234,234,234,0.8) 5px);
    }
    .brui-GanttChart .cell > .sunday.now {
      background: repeating-linear-gradient(-45deg, transparent, transparent 3px, rgba(253,231,233,0.8) 3px, rgba(253,231,233,0.8) 5px);
    }
    .brui-GanttChart .cell > .saturday.now {
      background: repeating-linear-gradient(-45deg, transparent, transparent 3px, rgba(199,224,244,0.8) 3px, rgba(199,224,244,0.8) 5px);
    }
    .brui-GanttChart .label {
      /*width: 100px;*/
      text-align: left;
      font-size: 12pt;
      border: 1px solid #EAEAEA;
      border-left-width: 0px;
      padding-left: 5px;
      position: absolute;
      background-color: #f4f4f4;
      z-index: 2;
    }
    .brui-GanttChart .chart-header .label {
      height: 50px;
    }

    .brui-GanttChart .line {
      position: absolute;
      height: 10px;
      background-color: red;
      font-size: 10px;
      color: white;
      z-index: 1;
      font-family: sans-serif;
    }

    .brui-GanttChart .brui-GanttChart-Content-Line {
      /*position: relative;*/
    }
  </style>
  ##
  var items = data.items || [];
  var itemKey = data.itemKey || {};
  var oneDayWidth = data.oneDayWidth || 20;

  var startDate = typeof data.startDate === 'string' ? new Date(data.startDate)  : data.startDate;
  startDate.setHours(0, 0, 0, 0);
  var endDate = typeof data.endDate === 'string' ? new Date(data.endDate)  : data.endDate;
  endDate.setHours(0, 0, 0, 0);

  var period = data.period;
  var itemsList = data.itemList || [];

  var datePeriodArray = [startDate];
  var yearArray = [{year: startDate.getFullYear(), month: startDate.getMonth() + 1}];
  var tempDate = startDate;
  var beforeDate = startDate;
  var days = 0;
  while (tempDate.getTime() < endDate.getTime()) {
    days++;
    tempDate = new Date(tempDate.getTime());
    tempDate.setDate(tempDate.getDate()+1)
    datePeriodArray.push(tempDate);
    if (beforeDate.getMonth() != tempDate.getMonth()) {
      yearArray[yearArray.length - 1].span = days;
      yearArray.push({year: tempDate.getFullYear(), month: tempDate.getMonth() + 1});
      days = 0;
    }
    beforeDate = tempDate;
  }
  yearArray[yearArray.length - 1].span = days + 1;

  var weekColor = {
    6: 'saturday',
    0: 'sunday'
  };

  var nowDate = new Date();
  nowDate.setHours(0, 0, 0, 0);
  var nowTime = nowDate.getTime();
  ##
  <div class="brui-GanttChart">
    <div class="brui-GanttChart brui-GanttChart-header"></div>
    <div class="brui-GanttChart brui-GanttChart-contetnt">
      <div class="chart-wrapper">
        <div class="chart-header" style="font-size: 0px;">
          <div class="label"></div>
          <div class="cell">
            ##yearArray.forEach(function(item) {##
            <div class="year" style="width: ##=(oneDayWidth * item.span) - 1##px;">##=item.year##-##=('0' + item.month).slice(-2)##</div>
            ##});##
            <br/>
            ##datePeriodArray.forEach(function(date) {##
            <div class="day ##=weekColor[date.getDay()] || ''## ##=date.getTime() == nowTime ? 'now' : ''##" style="width: ##=oneDayWidth - 1##px; ">##=date.getDate()##</div>
            ##});##
          </div>
        </div>
        ##items.forEach(function(item) {##
          ##%tmpl.brui.GanttChartContentLine({item: item, itemKey: itemKey, datePeriodArray: datePeriodArray, weekColor: weekColor, nowTime: nowTime, oneDayWidth: oneDayWidth})##
        ##});##

      </div>
    </div>
    <div class="brui-GanttChart brui-GanttChart-footer"></div>
  </div>
  ###
  var content = this.querySelector('.brui-GanttChart-contetnt');
  var now = this.querySelector('.now');
  var labels = this.querySelectorAll('.label');
  var cells = this.querySelectorAll('.cell');
  setTimeout(function() {
    var widhtArray =Array.prototype.map.call(labels, function(elem){
      return elem.offsetWidth;
    });
    //var maxWidth = Math.max(...widhtArray);
    var maxWidth = Math.max(null, widhtArray);
    Array.prototype.forEach.call(labels, function(elem){
      elem.style.width = maxWidth + 'px';
    });
    Array.prototype.forEach.call(cells, function(elem){
      elem.style.paddingLeft = (maxWidth + 5) + 'px';
    });
    content.scrollLeft = now.offsetLeft - (content.offsetWidth / 2); //+ oneDayWidth;
  }, 0);
  ##
</template>

  <template id="brui-Div">
  &lt;div  ##=data.class ? 'class="' + data.class + '"' : '' ## ##=data.style ? 'style="' + data.style + '"' : '' ## data-co-event="##:data.event##"&gt;
  ##if (typeof data.content === 'string') {##
    ##=data.content##
  ##} else {##
    ##%data.content##
  ##}##
  </div>
</template>

  <template id="brui-Input">
  &lt;input type="##=data.type##" value="##=data.value##" ##=data.class ? 'class="' + data.class + '"' : '' ## ##=data.style ? 'style="' + data.style + '"' : '' ## data-co-event="##:data.event##"/&gt;
</template>


  <template id="brui-Style">
    ##
    const styleTag = document.createElement('style');
    styleTag.id = "style-brui-style";
    Object.keys(data).forEach(function(key) {
      styleTag.textContent += \`\${key} { \${BridgeUi.toStyle(data[key])} }\`
    });
    document.head.appendChild(styleTag);
    ##
</template>


  <template id="brui-Tag">
  ##%BridgeUi.HtmlObj.tag(data[0], data[1])##
</template>


  <template id="brui-Viewport">
  ##
  var min = (data.min || 50) - 1;
  var max = data.max || 150;
  var step = data.step || 5;
  var setScale = function(value) {
    var viewport = document.querySelector('meta[name="viewport"]');
    viewport.content = 'width=device-width, initial-scale=' + value + ', maximum-scale=' + value + ', user-scalable=no';
  }
  ##
  <select data-co-event="##:{change: function(e) {
        var value = e.target.value;
        localStorage['viewport_scale'] = e.target.value;
        setScale(value);
      }}##"
      id="viewport-scale"
      class="brui-Viewport ##=data.class##">
    ##
    var sv = 0;
    var selected = false;
    var value = localStorage['viewport_scale'] || 1;
    setScale(value);
    for (var i=max; i > min; i=i-step) {
        sv = i / 100;
        selected = value == sv;
    ##
    &lt;option value="##=sv##" ##=selected ? 'selected="selected"' : ""##&gt;x ##=sv##&lt;/option&gt;
    ##}##
  </select>
</template>

  <template id="brui-RangeButton">
  ##
  var min = data.min;
  var max = data.max;
  var prefix = data.prefix;
  var subfix = data.subfix;
  var step = data.step || 1;
  var value = data.value || 0;
  var valueElement = BridgeUi.HtmlObj.tag('span', {innerText: value});
  var changeEvent = data.changeEvent;
  ##
  <div class="brui-RangeButton ##=data.class##" style="##=data.style##">
    <button type="button" class="brui-icon brui-icon-plus" data-co-event="##:function(e, {componentElement, component, compomint}) {
      if (value + step > max) return;
      value += step;
      componentElement.value = valueElement.innerText = value;
      if (changeEvent) changeEvent.call(this, e, value, componentElement);
    }##"> + </button>
    ##=prefix####%valueElement####=subfix##
    <button type="button" class="brui-icon brui-icon-minus" data-co-event="##:function(e, {componentElement, component, compomint}) {
      if (value - step < min) return;
      value -= step;
      componentElement.value = valueElement.innerText = value;
      if (changeEvent) changeEvent.call(this, e, value, componentElement);
    }##"> - </button>
  </div>
</template>



  <template id="brui-AfterLoad" data-co-load-script="true">
  ##
  var windowStyle = tmpl.brui.Style(BridgeUi.WindowStyle);
  document.head.appendChild(windowStyle.element || windowStyle);
  ##
</template>




  <script>
    if (window.Compomint && window.Compomint.compomint) {
      var HTMLImports = HTMLImports;
      window.Compomint.compomint.addTmpls(
        HTMLImports && HTMLImports.importForElement ? HTMLImports.importForElement(document.currentScript) :
        (document._currentScript || document.currentScript).ownerDocument.body);
      console.log('compomint.ui.components.html');
    }
  <\/script>

</body>
`,_c=`<body>
<template id="cmint-Playground">
  <style id="style-cmint-Playground">
    .cmint-Playground {
      border-radius: 8px;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
      background: white;
      overflow: hidden;
      position: relative;
    }
    
    .dark .cmint-Playground {
      background: #1f2937;
      border-color: #374151;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2);
    }

    /*
    .cmint-Playground.console {
      height: 545px;
    }
    .cmint-Playground.template {
      height: 667px;
    }
    .cmint-Playground.template.console {
      height: 867px;
    }
    */
    
    /* console 상태에서 controlArea가 console 바로 위에 위치하도록 */
    .cmint-Playground.console .controlArea {
      z-index: 20; /* console보다 위에 표시 */
      position: relative;
      left: 0;
      right: 0;
    }
    
    /* 콘솔 영역의 z-index 설정 */
    .cmint-Playground-Console-Area {
      z-index: 5;
    }

    .cmint-Playground .brui-Splitter-Layout.code,
    .cmint-Playground .brui-Splitter-Layout.template {
      height: calc(100% - 40px);
    }
    .cmint-Playground.template .brui-Splitter-Layout.template .brui-Splitter-Layout.code {
      height: 100%;
    }
    .cmint-Playground.console .brui-Splitter-Layout.code,
    .cmint-Playground.console .brui-Splitter-Layout.template {
      height: calc(100% - 250px);
    }
    
    .cmint-Playground .cmint-Playground-Rendering-Area {
      height: calc(100% - 32px);
    }
    
    /* 제어 영역 스타일 개선 */
    .cmint-Playground .controlArea {
      background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
      border-top: 1px solid #e2e8f0;
      padding: 8px 12px;
      display: flex;
      align-items: center;
      gap: 8px;
      height: 40px;
      box-sizing: border-box;
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 10;
    }
    
    .dark .cmint-Playground .controlArea {
      background: linear-gradient(135deg, #374151 0%, #4b5563 100%);
      border-top: 1px solid #4b5563;
    }
    
    /* 스플리터 제목 스타일 개선 */
    .cmint-Playground .splitter-title {
      background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
      border-bottom: 1px solid #e2e8f0;
      font-size: 12px;
      font-weight: 600;
      color: #374151;
      padding: 8px 12px;
      height: 32px;
      line-height: 16px;
      display: flex;
      align-items: center;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      box-sizing: border-box;
    }
    
    .dark .cmint-Playground .splitter-title {
      background: linear-gradient(135deg, #4b5563 0%, #374151 100%);
      border-bottom: 1px solid #6b7280;
      color: #f3f4f6;
    }
  </style>
  ##
  let imports = data.imports;
  let template = data.template;
  let hasTemplate = !!template;
  let code = data.code;
  let type = data.type;
  let showConsole = data.showConsole !== undefined ? data.showConsole : false;
  let autoRefresh = data.autoRefresh !== undefined ? data.autoRefresh : true;
  let runOnStart = data.runOnStart !== undefined ? data.runOnStart : true;

  const renderingAreaOnload = data.renderingAreaOnload;

  const runCodeArea = tmpl.cmint.PlaygroundCodeMirrorArea({
    value: code,
    changeEvent: function(cMirror) {
      if (autoRefresh) renderingArea.refreshCode({code: cMirror.getValue(), type: type});
    }
  });
  const consoleArea = tmpl.cmint.PlaygroundConsoleArea({show: showConsole});
  const renderingArea = tmpl.cmint.PlaygroundRenderingArea({
    imports: imports, 
    code: code, 
    type: type, 
    template: template, 
    runOnStart: runOnStart,
    renderingAreaOnload: renderingAreaOnload,
    loadCallback: function(iframe) {
    //setTimeout(function() {
      consoleArea.setWindow(iframe.contentWindow);
    //}, 10);
  }});

  var codeSpliteArea = compomint.tmpl('brui-Splitter-Layout')({
    class: 'code',
    direction: 'horizontal',
    items: [[compomint.tmpl('co-Element')({tag: 'div', props: {class: 'splitter-title'}, content: 'Run Code'}), runCodeArea], [compomint.tmpl('co-Element')({tag: 'div', props: {class: 'splitter-title'}, content: 'Result'}), renderingArea]]
  });

  var templateSpliteArea, templateCodeArea = null;
  if (hasTemplate) {
    templateCodeArea = tmpl.cmint.PlaygroundCodeMirrorArea({
      value: template,
      changeEvent: function(cMirror) {
        if (autoRefresh) renderingArea.refreshCode({template: cMirror.getValue(), type: type});
      }
    });
    templateSpliteArea = compomint.tmpl('brui-Splitter-Layout')({
      class: 'template',
      direction: 'vertical',
      items: [[compomint.tmpl('co-Element')({tag: 'div', props: {class: 'splitter-title'}, content: 'Template'}), templateCodeArea], codeSpliteArea]
    });
  }


  ##
  <div class="cmint-Playground h-full mb-1.5 ##=hasTemplate ? 'template' : ''## ##=showConsole ? 'console' : ''##">
    ##%templateSpliteArea || codeSpliteArea##
    <div class="controlArea">
      ##%tmpl.cmint.PlaygroundButton({label: 'AUTO REFRESH', icon: 'refresh', styleClass: 'xs ' + (autoRefresh ? 'btn-success' : 'btn-default'), event: function(e, {element, componentElement, component, compomint}) {
        autoRefresh = !autoRefresh;
        element.style.backgroundColor = autoRefresh ? '#10b981' : '#f3f4f6';
        element.style.color = autoRefresh ? 'white' : '#374151';
        element.style.borderColor = autoRefresh ? '#10b981' : '#d1d5db';
      }})##
      ##%tmpl.cmint.PlaygroundButton({label: 'CODE RESET', icon: 'repeat', styleClass: 'xs btn-default', event: function() {
        runCodeArea.codeMirror.setValue(code);
      }})##
      ##%tmpl.cmint.PlaygroundButton({label: 'RUN', icon: 'play', styleClass: 'xs btn-primary', event: function() {
        renderingArea.refreshCode({template: templateCodeArea ? templateCodeArea.codeMirror.getValue() : null, code: runCodeArea.codeMirror.getValue()});
      }})##
      ##%tmpl.cmint.PlaygroundButton({label: 'CONSOLE', icon: '', styleClass: 'xs right ' + (showConsole ? 'btn-info' : 'btn-default'), event: function(e, {element, componentElement}) {
        showConsole = !showConsole;
        consoleArea.show(showConsole);
        component.element.classList[showConsole ? 'add' : 'remove']('console');
        element.style.backgroundColor = showConsole ? '#3b82f6' : '#f3f4f6';
        element.style.color = showConsole ? 'white' : '#374151';
        element.style.borderColor = showConsole ? '#3b82f6' : '#d1d5db';
      }})##
    </div>
    ##%consoleArea##
  </div>
  ###
  // RenderingArea handles lazy initialization via IntersectionObserver when runOnStart is true
  ##
</template>

<template id="cmint-Playground-Component-PlayGround">
  <style id="style-cmint-Playground-Component-PlayGround">
    .cmint-Playground-Component-PlayGround {
      height: 200px;
      border: 1px solid #d1d5db;
      margin: 10px 0;
    }
    .cmint-Playground-Component-PlayGround .renderingArea {
      width: 200px;
      height: 100%;
      float: left;
    }
    .cmint-Playground-Component-PlayGround .renderingArea .cmint-Playground-Rendering-Area {
      height: calc(100% - 22px);
      padding: 20px;
    }
    .cmint-Playground-Component-PlayGround .runCodeArea {
      width: calc(100% - 201px);
      height: 100%;
      float: right;
      position: relative;
      border-left: 1px solid #d1d5db;
    }
    .cmint-Playground-Component-PlayGround .runCodeArea .cmint-Playground-CodeMirror-Area {
      /* 스타일 추가 예정 */
    }
    .cmint-Playground-Component-PlayGround .runCodeAreaTitle {
      background-color: #f3f4f6;
      border-bottom: 1px solid #d1d5db;
      height: 20px;
      padding-left: 6px;
    }
    .cmint-Playground-Component-PlayGround .runCodeAreaTitle .control {
      float: right;
    }
    .cmint-Playground-Component-PlayGround .runCodeAreaTitle .btn {
      border-radius: 0;
      padding: 0 4px;
      vertical-align: top;
      height: 19px;
      margin-left: 10px;
    }
  </style>
  ##
  var imports = data.imports;
  var importTmpls = data.importTmpls;
  var code = data.code;
  var runCode = data.runCode;
  var type = data.type;

  var autoRefresh = true;

  var toRenderingCode = function() {
    var realCode = "compomint.addTmplByUrl([" +
        "'" + importTmpls.join("', '") + "'" +
      "], {loadScript: false, loadLink: false}, function() {" +
        (runCode || code) +
    "});";
    return realCode;
  }
  var renderingArea = tmpl.cmint.PlaygroundRenderingArea({imports: imports, code: toRenderingCode(), type: type});
  var runCodeArea = tmpl.cmint.PlaygroundCodeMirrorArea({
    value: code,
    changeEvent: function(cMirror) {
      if (autoRefresh) renderingArea.refreshCode({code: cMirror.getValue(), type: type});
    }
  });
  ##
  <div class="cmint-Playground-Component-PlayGround">
    <div class="renderingArea">##%renderingArea##</div>
    <div class="runCodeArea">
      <div class="runCodeAreaTitle">
        <span>Code</span>
        <div class="control">
          ##%tmpl.cmint.PlaygroundButton({label: 'AUTO REFRESH', icon: 'refresh', styleClass: 'xs ' + (autoRefresh ? 'btn-success' : 'btn-default'), event: function(e, {element, componentElement, component, compomint}) {
            autoRefresh = !autoRefresh;
            element.style.backgroundColor = autoRefresh ? '#10b981' : '#f3f4f6';
            element.style.color = autoRefresh ? 'white' : '#374151';
            element.style.borderColor = autoRefresh ? '#10b981' : '#d1d5db';
          }})##
        </div>
      </div>
      ##%runCodeArea##
    </div>
  </div>
</template>

<template id="cmint-Playground-CodeMirror-Area">
  <style id="style-cmint-Playground-CodeMirror-Area">
    .cmint-Playground-CodeMirror-Area .CodeMirror {
      height: 100%;
    }
    .cmint-Playground-CodeMirror-Area {
      position: absolute;
      top: 32px;
      bottom: 0;
      left: 0;
      right: 0;
    }
    

  </style>
  ##
  var value = data.value;
  var changeEvent = data.changeEvent;
  ##
  <div class="cmint-Playground-CodeMirror-Area"></div>
  ###
  var element = this;
  setTimeout(function() {
    var isDark = document.documentElement.classList.contains('dark');
    var codeMirror = component.codeMirror = CodeMirror(element, {
      value: value || '',
      lineNumbers: true,
      mode: "javascript",
      theme: isDark ? 'monokai' : 'default',
      indentUnit: 2,
      tabSize: 2,
      lineWrapping: false,  // 수평 스크롤을 위해 줄바꿈 비활성화
      scrollbarStyle: "native",  // 네이티브 스크롤바 사용
      viewportMargin: Infinity  // 전체 문서 렌더링으로 스크롤 성능 개선
    });
    
    if (changeEvent) codeMirror.on('change', changeEvent);
    
    // 다크 모드 변경 감지
    var observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        if (mutation.attributeName === 'class') {
          var isDark = document.documentElement.classList.contains('dark');
          codeMirror.setOption('theme', isDark ? 'monokai' : 'default');
        }
      });
    });
    
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });
    
    // 컴포넌트 제거시 observer 정리
    component.destroy = function() {
      observer.disconnect();
    };
  });
  ##
</template>

<template id="cmint-Playground-Rendering-Area">
  <style id="style-cmint-Playground-Rendering-Area">
    .cmint-Playground-Rendering-Area .render-container {
      border: 1px solid #e5e7eb;
      width: 100%;
      height: 100%;
      overflow: auto;
      background-color: white;
      padding: 10px;
      box-sizing: border-box;
    }
    
    .dark .cmint-Playground-Rendering-Area .render-container {
      border: 1px solid #4b5563;
      background-color: #1f2937;
      color: #f3f4f6;
    }
  </style>
  ##
  let imports = data.imports || [];
  let template = data.template;
  let code = data.code;
  let type = data.type;
  let loadCallback = data.loadCallback;
  let loadCount = 0;
  let hasImport = false;
  let renderingAreaOnload = data.renderingAreaOnload;

  var importOptionTags = {
    css: function(item) {
      return compomint.tmpl('co-Ele')(['link', {href: item.text, rel: "stylesheet", type: "text/css"}]);
    },
    css_text: function(item) {
      return compomint.tmpl('co-Ele')(['style', {innerHTML: item.text, type: "text/css"}]);
    },
    js: function(item) {
      loadCount++;
      return compomint.tmpl('co-Ele')(['script', {src: item.text, defer: true, onload: function () {
        loadCount--;
        if (loadCount == 0) {
          execScript(code);
        }
      }}]);
    },
    addTmplByUrl: function(item) {
      loadCount++;
      var loader = 'compomint.addTmplByUrl(' + item.text + ', function() {' +
        'loadCount--;' +
        'if (loadCount == 0) {' +
        '  execScript(code);' +
        '}' +
      '});';
      return compomint.tmpl('co-Ele')(['script', {innerHTML: loader}]);
    },
    import: function(item) {
      hasImport = true;
      loadCount++;
      return compomint.tmpl('co-Ele')(['link', {href: item.text, rel: "import", onload: function () {
        loadCount--;
        if (loadCount == 0) {
          execScript(code);
        }
      }}]);
    },
    tmpl: function(item) {
      hasImport = true;
      loadCount++;
      return compomint.tmpl('co-Ele')(['link', {href: '/tmpls?template_group_id=' + item.text, rel: "import", onload: function () {
        loadCount--;
        if (loadCount == 0) {
          setTimeout(function() {
            execScript(code);
          });
        }
      }}]);
    }
  }

  var createImportElement = function(item) {
    var tag = importOptionTags[item.type];
    return tag ? tag(item) : null;
  }

  const importStrings = imports.map(obj => createImportElement(obj).element.outerHTML).join('');
  let iframeElement = null;

  function genSrcDoc() {
    const codeLine = Function('return (function() {/*' + code + ' */}).toString().match(/\\\\/\\\\*([^]*)\\\\*\\\\//)[1];')();
    const isDarkMode = document.body.classList.contains('dark-mode');
    return \`&lt;!DOCTYPE html>
        &lt;html class="w-full h-full \${isDarkMode ? 'dark' : ''}" data-theme="\${isDarkMode ? 'dark' : ''}" class="w-full h-full">
          &lt;head>
            &lt;base href="\${location.origin + location.pathname}">
            \${importStrings}
            &lt;script type="module">
              // import { compomint, tmpl } from "https://cdn.jsdelivr.net/gh/kurukona/compomint@latest/dist/compomint.esm.min.js";
              window.rendering = function() {
                try {
                  \${codeLine}
                } catch(e) {
                  document.body.innerHTML= e;
                  console.error(e);
                }
              };
            &lt;/script>
          &lt;/head>
          
          &lt;body class="w-full h-full bg-gray-50 text-gray-900 \${isDarkMode ? 'dark-mode' : ''}">
            &lt;div id="render-container" class="render-container w-full h-full text-gray-900 overflow-auto bg-white p-2.5 box-border">
            &lt;/div>
          &lt;/body>
        &lt;/html>\`;
  }


  var execScript = function(code) {
    if (!code) {
      console.warn('Cannot execute script: missing code');
      return;
    }
    /*
    var head = iframeDocument.head;
    var body = iframeDocument.body;

    if (template && type == 'codeIsTemplate') {
      var oldTemplateSctipt = iframeDocument.getElementById('templateScript');
      if (oldTemplateSctipt) head.removeChild(oldTemplateSctipt);
      template.forEach(function(tmplData) {
        iframeWindow.Compomint.compomint.addTmpl(tmplData.key, tmplData.code);
      });f
    } else if (template && type == 'codeIsTemplateFile') {
      var oldTemplateSctipt = iframeDocument.getElementById('templateScript');
      if (oldTemplateSctipt) head.removeChild(oldTemplateSctipt);
      iframeWindow.Compomint.compomint.addTmpls(template);
    }
    */

    if (type == 'codeIsPage') {
      iframeDocument.write(code);
    } else {
      iframeElement.srcdoc = genSrcDoc();
    }
  }

  //var iframeDocument, iframeWindow = null;

  var clearBody = function(iframeDocument) {
    var body = iframeDocument.body;
    while (body && body.firstChild) {
      body.removeChild(body.firstChild);
    }
  }

  let hasInitialized = false;
  let lazyObserver = null;
  const runOnStart = data.runOnStart !== undefined ? data.runOnStart : true;

  function initIframe() {
    if (hasInitialized || !renderingIframe) {
      return;
    }
    hasInitialized = true;
    if (lazyObserver) {
      lazyObserver.disconnect();
      lazyObserver = null;
    }
    renderingIframe.onload = (event) => {
      const iframeWindow = event.target.contentWindow;
      const iframeDocument = iframeWindow.contentDocument || iframeWindow.document;
      component.iframeWindow = iframeWindow;

      if (renderingAreaOnload) renderingAreaOnload(iframeWindow);

      if (template) {
        (iframeWindow.compomint || iframeWindow.Compomint.compomint).addTmpls(template);
      }
      iframeWindow.rendering();
      if (loadCallback) loadCallback({contentWindow: iframeWindow, contentDocument: iframeDocument});
    };
    renderingIframe.srcdoc = genSrcDoc();
  }

  component.refreshCode = function(newCode) {
    if (newCode && newCode.code) {
      code = data.code = newCode.code;
    }
    if (newCode && newCode.template) {
      template = data.template = newCode.template;
    }

    if (!hasInitialized) {
      initIframe();
      return;
    }

    if (!component.iframeWindow) {
      return;
    }

    clearBody(component.iframeWindow.document);

    //execScript(code);
    renderingIframe.srcdoc = genSrcDoc();
  };


  ##
  <div class="cmint-Playground-Rendering-Area">
    <iframe class="w-full h-full" data-co-element-ref="##:renderingIframe##" sandbox="allow-same-origin allow-scripts allow-modals allow-forms"
    ></iframe>
  </div>

  ###
  if (runOnStart) {
    if (typeof IntersectionObserver !== 'undefined' && component.element) {
      lazyObserver = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          initIframe();
        }
      }, {
        rootMargin: '250px 0px',
        threshold: 0.01
      });
      lazyObserver.observe(component.element);
    } else {
      initIframe();
    }
  }

  component.destroy = function() {
    if (lazyObserver) {
      lazyObserver.disconnect();
      lazyObserver = null;
    }
  };
  ##
</template>

<template id="cmint-Playground-Console-Area">
  <style id="style-cmint-Playground-Console-Area">
    .cmint-Playground-Console-Area {
      background: #f8fafc;
      border-top: 1px solid #e2e8f0;
    }
    
    .dark .cmint-Playground-Console-Area {
      background: #374151;
      border-top: 1px solid #4b5563;
    }
    
    .cmint-Playground-Console-Area .logArea {
      background: #ffffff;
      border: 1px solid #e5e7eb;
      border-radius: 4px;
      margin: 8px;
      padding: 8px;
    }
    
    .dark .cmint-Playground-Console-Area .logArea {
      background: #1f2937;
      border: 1px solid #4b5563;
      color: #f3f4f6;
    }
    
    .cmint-Playground-Console-Area .logArea p {
      margin: 0;
      margin-bottom: 4px;
    }
    .cmint-Playground-Console-Area .logArea pre {
      font-size: 11px;
      border: 0;
      margin: 0;
      margin-bottom: 2px;
      padding: 4px 8px;
      background: rgba(0, 0, 0, 0.02);
      border-radius: 3px;
      font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
    }
    
    .dark .cmint-Playground-Console-Area .logArea pre {
      background: rgba(255, 255, 255, 0.05);
      color: #e5e7eb;
    }
    
    .cmint-Playground-Console-Area .logArea .error {
      color: #dc2626;
      background: rgba(220, 38, 38, 0.1);
    }
    
    .dark .cmint-Playground-Console-Area .logArea .error {
      color: #f87171;
      background: rgba(248, 113, 113, 0.1);
    }
    
    .cmint-Playground-Console-Area .console-controlArea {
      background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
      border-top: 1px solid #e2e8f0;
      padding: 8px;
    }
    
    .dark .cmint-Playground-Console-Area .console-controlArea {
      background: linear-gradient(135deg, #4b5563 0%, #374151 100%);
      border-top: 1px solid #6b7280;
    }
  </style>
  ##
  var targetWindow = data.window;
  var show = !!data.show ? true : false;
  var autoScroll = data.autoScroll === false ? false : true;
  
  // 원본 console 백업
  var originalConsole = {
    log: console.log.bind(console),
    error: console.error.bind(console),
    warn: console.warn.bind(console)
  };

  component.clear = function() {
    var area = component.element.querySelector('.logArea');
    if (area) {
      while (area.firstChild) { area.removeChild(area.firstChild); }
    }
  }
  component.console = {
    log: function() {
      originalConsole.log.apply(null, arguments);
      for (var i = 0; i &lt; arguments.length; i++) {
        var target = arguments[i];
        if (target == undefined) {
          htmlString = undefined;
        } else if (target instanceof Function) {
          htmlString = target.toString(); //.split("\\n  ").join("\\n");
        } else if (target.outerHTML) {
          htmlString = compomint.tools.escapeHtml.escape(target.outerHTML);
        } else if (typeof target == 'object') {
          var seen = [];
          var replacer = function(key, value) {
            if (value != null && typeof value == "object") {
              if (seen.indexOf(value) >= 0) {
                return;
              }
              seen.push(value);
            }
            return value;
          };

          htmlString = (JSON && JSON.stringify ? JSON.stringify(target, replacer, 2) : target);
        } else {
          htmlString = target;
        }

        var ele = document.createElement('pre');
        ele.innerHTML = '> ' + (htmlString && htmlString.trim ? htmlString.trim() : htmlString);
        var area = component.element.querySelector('.logArea');
        if (area) {
          area.appendChild(ele);
          if (autoScroll) area.scrollTo(0, area.scrollHeight);
        }
      }
    },
    error: function(error) {
      var ele = document.createElement('pre');
      ele.classList.add('error');
      ele.innerHTML = error.stack;
      var area = component.element.querySelector('.logArea');
      if (area) {
        area.appendChild(ele);
        if (autoScroll) area.scrollTo(0, area.scrollHeight);
      }
    }
  }

  component.show = function(value) {
    component.element.style.display = value ? '' : 'none';
  }

  var consoleBackup = null;
  component.setWindow = function(target) {
    if (target) {
      var backup = {};
      for (var key in component.console) {
        backup[key] = target.console[key];
        target.console[key] = component.console[key];
      }
      consoleBackup = backup;
      targetWindow = target;
    }
  }

  // 초기에 global window console을 오버라이드
  if (targetWindow) component.setWindow(targetWindow);
  ##
  <div class="cmint-Playground-Console-Area h-[200px] clear-both flex flex-col bottom-0 left-0 right-0" style="##=show ? '' : 'display: none'##">
    <div class="logArea overflow-y-auto flex-1 border border-gray-300 rounded-md m-2 p-2 bg-white dark:bg-gray-800 dark:border-gray-600" data-co-element-ref="##:area##"></div>
    <div class="console-controlArea h-[50px] flex items-center gap-2 px-2 border-t border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700">
      ##%tmpl.cmint.PlaygroundField({containerClass: 'console-input-container flex-1 mr-2', size: 'sm', placeholder: 'Enter command...', enterKeyEvent: function(e) {
        var command = e.target.value.trim();
        e.target.value = '';
        if (!command) return;
        try {
          var result = targetWindow.eval(command);
          component.console.log(result);
        } catch(error) {
          component.console.error(error);
        }
      }})##
      ##%tmpl.cmint.PlaygroundButton({label: 'AUTO SCROLL', styleClass: 'xs ' + (autoScroll ? 'btn-success' : 'btn-default'), event: function(e, {element, componentElement, component, compomint}) {
        autoScroll = !autoScroll;
        element.style.backgroundColor = autoScroll ? '#10b981' : '#f3f4f6';
        element.style.color = autoScroll ? 'white' : '#374151';
        element.style.borderColor = autoScroll ? '#10b981' : '#d1d5db';
      }})##
      ##%tmpl.cmint.PlaygroundButton({label: 'CLEAR', styleClass: 'xs btn-default', event: function() {
        component.clear();
      }})##
    </div>
  </div>
</template>

<!-- Playground UI Components with Tailwind CSS -->
<template id="cmint-Playground-Button">
  ##
  var label = data.label || 'Button';
  var icon = data.icon || '';
  var styleClass = data.styleClass || '';
  var event = data.event;
  var className = data.className || '';
  
  // 기본 버튼 클래스
  var baseClass = 'inline-flex items-center font-medium rounded border cursor-pointer transition-all duration-200';
  
  // 크기별 클래스
  var sizeClass = 'px-3 py-1.5 text-sm'; // 기본 크기
  if (styleClass && styleClass.includes('xs')) {
    sizeClass = 'px-2 py-1 text-xs';
  }
  
  // 색상별 클래스
  var colorClass = 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200 dark:bg-gray-600 dark:text-gray-200 dark:border-gray-500 dark:hover:bg-gray-500'; // default
  if (styleClass && styleClass.includes('btn-success')) {
    colorClass = 'bg-emerald-500 text-white border-emerald-500 hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-700';
  } else if (styleClass && styleClass.includes('btn-info')) {
    colorClass = 'bg-blue-500 text-white border-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700';
  } else if (styleClass && styleClass.includes('btn-primary')) {
    colorClass = 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800';
  }
  
  // 위치 클래스
  var positionClass = '';
  if (styleClass && styleClass.includes('right')) {
    positionClass = 'ml-auto';
  }
  
  var finalClass = [baseClass, sizeClass, colorClass, positionClass].filter(Boolean).join(' ');
  ##
  <button class="##=finalClass##" data-co-event="##:{click: event}##">
    ##if (icon) {##<span class="icon-##=icon## mr-1"></span>##}##
    ##=label##
  </button>
</template>

<template id="cmint-Playground-Field">
  ##
  var type = data.type || 'text';
  var value = data.value || '';
  var placeholder = data.placeholder || '';
  var className = data.class || data.className || '';
  var size = data.size || '';
  var enterKeyEvent = data.enterKeyEvent;
  var onChange = data.onChange;
  var onInput = data.onInput;
  
  // 기본 Input 클래스
  var baseClass = 'block w-full border border-gray-300 rounded-md shadow-sm outline-none transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 dark:focus:ring-blue-400 dark:focus:border-blue-400';
  
  // 크기별 클래스
  var sizeClass = 'px-3 py-2 text-sm'; // 기본 크기
  if (size === 'sm') {
    sizeClass = 'px-2 py-1 text-sm';
  } else if (size === 'xs') {
    sizeClass = 'px-1.5 py-0.5 text-xs';
  }
  
  var finalClass = [baseClass, sizeClass].filter(Boolean).join(' ');
  ##
  <div class="##=data.containerClass || ''##">
    <input 
      type="##=type##" 
      class="##=finalClass##" 
      value="##=value##"
      ##if (placeholder) {## placeholder="##=placeholder##" ##}##
      ##if (enterKeyEvent) {## data-co-event="##:{keypress: function(e) { if (e.key === 'Enter') enterKeyEvent(e); }}##" ##}##
      ##if (onChange) {## data-co-event="##:{change: onChange}##" ##}##
      ##if (onInput) {## data-co-event="##:{input: onInput}##" ##}##
    />
  </div>
</template>

</body>`,Jc=`<template id="demo-Counter">
  ##!
  compomint.addI18ns({
    "demo-Counter": {
      title: {
        en: "Counter Component",
        ko: "카운터 컴포넌트",
        ja: "カウンターコンポーネント",
        zh: "计数器组件",
      },
    },
  });
  ##
  ##
  status.count = status.count || data.initialCount || 0;
  ##
  <div class="bg-white border border-gray-200 dark:border-gray-700 rounded p-4 max-w-xs mx-auto text-center">
    <h3 class="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">##=i18n.title##</h3>
    <p class="text-3xl font-bold mb-4 dark:text-white">Current value: <span>##=status.count##</span></p>
    <div class="flex justify-center space-x-2">
      <button data-co-event="##:() => { // default click
        status.count--;
        component.refresh();
      }##" class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">-</button>
      <button data-co-event="##:{
        click: function() {
          status.count++;
          component.refresh();
        }
      }##" class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded">+</button>
    </div>
  </div>
  ##
  // Initialize counter state
  status.count = status.count || data.initialCount || 0;
  ##
</template>`,Zc=`<template id="demo-TodoList">
  ##!
  compomint.addI18ns({
    "demo-TodoList": {
      title: {
        en: "Todo List",
        ko: "할 일 목록",
        ja: "Todoリスト",
        zh: "待办事项列表",
      },
      addTodo: {
        en: "Add",
        ko: "추가",
        ja: "追加",
        zh: "添加",
      },
      placeholder: {
        en: "Add a todo...",
        ko: "할 일 추가...",
        ja: "Todoを追加...",
        zh: "添加待办事项...",
      },
      empty: {
        en: "No todos yet. Add one above!",
        ko: "할 일이 없습니다. 새로운 항목을 추가해보세요!",
        ja: "まだTodoはありません。上に新しいものを追加してください！",
        zh: "暂无待办事项。请在上方添加！",
      },
      itemsLeft: {
        en: "item(s) left",
        ko: "항목 남음",
        ja: "アイテム残り",
        zh: "剩余项目",
      },
      clearCompleted: {
        en: "Clear completed",
        ko: "완료된 항목 지우기",
        ja: "完了したアイテムをクリア",
        zh: "清除已完成",
      },
    },
  });
  ##
  ##
  status.todos = status.todos || data.initialTodos ||[];

  // Initialize todo state
  status.todos = status.todos || data.initialTodos || [];
  
  // Add a new todo
  function addTodo() {
    const text = newTodoInput.value.trim();
    if (text) {
      status.todos.push({
        text: text,
        completed: false
      });
      newTodoInput.value = '';
      component.refresh();
    }
  }
  
  // Toggle todo completion status
  function toggleTodo(index) {
    status.todos[index].completed = !status.todos[index].completed;
    component.refresh();
  }
  
  // Remove a todo
  function removeTodo(index) {
    status.todos.splice(index, 1);
    component.refresh();
  }
  
  // Clear completed todos
  function clearCompleted() {
    status.todos = status.todos.filter(todo => !todo.completed);
    component.refresh();
  }
  ## 
  <div class="bg-white border border-gray-200 dark:border-gray-700 rounded p-4 max-w-md mx-auto">
    <h3 class="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">##=i18n.title##</h3>
    
    <div class="flex mb-4">
      <input 
        type="text" 
        placeholder="##=i18n.placeholder('Add a todo...')##" 
        class="flex-grow border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-l px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        data-co-element-ref="##:newTodoInput##"
        data-co-event="##:{
          keypress: function(event) {
            if (event.key === 'Enter') {
              addTodo();
            }
          }
        }##"
      >
      <button 
        class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-r"
        data-co-event="##:{
          click: addTodo
        }##"
      >
        ##=i18n.addTodo('Add')##
      </button>
    </div>
    
    <ul class="space-y-2 mb-4">
      ##if (status.todos.length === 0) {##
        <li class="text-gray-500 dark:text-gray-400 text-center py-2">##=i18n.empty('No todos yet. Add one above!')##</li>
      ##} else {##
        ##status.todos.forEach((todo, index) => {##
          <li class="flex items-center p-2 border-b border-gray-100 dark:border-gray-700">
            <input 
              type="checkbox" 
              ##=todo.completed ? 'checked' : ''##
              data-co-event="##:{
                change: function() {
                  toggleTodo(index);
                }
              }##"
              class="mr-2"
            >
            <span class="flex-grow ##=todo.completed ? 'line-through text-gray-400 dark:text-gray-500' : 'dark:text-gray-200'##">##=todo.text##</span>
            <button 
              class="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
              data-co-event="##:{
                click: function() {
                  removeTodo(index);
                }
              }##"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </li>
        ##})##
      ##}##
    </ul>
    
    ##if (status.todos.length > 0) {##
      <div class="text-sm text-gray-500 dark:text-gray-400 flex justify-between">
        <span>##=status.todos.filter(todo => !todo.completed).length## ##=i18n.itemsLeft('item(s) left')##</span>
        <button 
          class="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300"
          data-co-event="##:{
            click: clearCompleted
          }##"
        >
          ##=i18n.clearCompleted('Clear completed')##
        </button>
      </div>
    ##}##
  </div>
</template>`,Xc=`<!-- Data fetching component template -->
<template id="demo-DataFetcher">
  ##
    const dataFiles = data.dataFiles || [];
    // Initialize state
    status.currentIndex = status.currentIndex || 0;
    status.loading = status.loading || false;
    status.data = status.data || null;
    status.error = status.error || null;
    
    function fetchData(index) {
      status.loading = true;
      status.error = null;
  
      const response = fetch(dataFiles[index])
        .then((response) => {
          console.log(\`[Fetch] Response status: \${response.status}\`);
          if (!response.ok) {
            throw new Error(\`HTTP error! status: \${response.status}\`);
          }
          const data = response.json();
          console.log('[Fetch] Data loaded successfully:', data.title);
          return data;
        })
        .then((data) => {
          status.data = data;
          status.loading = false;
          component.refresh();
        }).catch(error => {
          console.error('[Fetch] Error loading data:', error.message);
          status.error = error.message;
          status.loading = false;
          //component.refresh();
        });
    }
    
    function nextData() {
      status.currentIndex = (status.currentIndex + 1) % dataFiles.length;
      console.log(\`[Navigation] Moving to index \${status.currentIndex}\`);
      fetchData(status.currentIndex);
    }
    
    function prevData() {
      status.currentIndex = status.currentIndex === 0 ? dataFiles.length - 1 : status.currentIndex - 1;
      console.log(\`[Navigation] Moving to index \${status.currentIndex}\`);
      fetchData(status.currentIndex);
    }
    
    // Load initial data if not loaded
    if (!status.data && !status.loading) {
      console.log('[Init] Loading initial data...');
      fetchData(status.currentIndex);
    }
  ##
  <div class="demo-DataFetcher p-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg max-w-2xl mx-auto">
    <div class="flex justify-between items-center mb-4">
      <h3 class="text-xl font-bold text-gray-900 dark:text-gray-100">Data Fetcher Demo</h3>
      <div class="text-sm text-gray-500 dark:text-gray-400">
        ##=status.currentIndex + 1## / ##=dataFiles.length##
      </div>
    </div>
    
    <div class="flex gap-2 mb-6">
      <button class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
              data-co-event="##:{click: prevData}##"
              ##=status.loading ? 'disabled' : ''##>
        ← Previous
      </button>
      <button class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
              data-co-event="##:{click: nextData}##"
              ##=status.loading ? 'disabled' : ''##>
        Next →
      </button>
    </div>
    
    ##if (status.loading) {##
      <div class="flex items-center justify-center py-8">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        <span class="ml-2 text-gray-600 dark:text-gray-300">Loading data...</span>
      </div>
    ##} else if (status.error) {##
      <div class="bg-red-100 dark:bg-red-900 border border-red-400 text-red-700 dark:text-red-200 px-4 py-3 rounded">
        <strong>Error:</strong> ##=status.error##
      </div>
    ##} else if (status.data) {##
      <div class="space-y-4">
        <div class="border-b pb-2">
          <h4 class="text-lg font-semibold text-gray-900 dark:text-gray-100">##=status.data.title##</h4>
          <div class="flex gap-2 mt-1">
            <span class="px-2 py-1 bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 text-xs rounded">
              ##=status.data.category##
            </span>
            ##status.data.tags.forEach(tag => {##
              <span class="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded">
                ##=tag##
              </span>
            ##})##
          </div>
        </div>
        
        <p class="text-gray-600 dark:text-gray-300">##=status.data.description##</p>
        
        <div class="bg-gray-50 dark:bg-gray-700 p-3 rounded">
          <p class="text-sm text-gray-700 dark:text-gray-300">##=status.data.content##</p>
        </div>
        
        <div class="text-sm text-gray-500 dark:text-gray-400">
          <div>By: ##=status.data.author.name## (##=status.data.author.email##)</div>
          <div class="mt-1">
            Views: ##=status.data.stats.views## | 
            Likes: ##=status.data.stats.likes## | 
            Comments: ##=status.data.stats.comments##
          </div>
        </div>
      </div>
    ##}##
  </div>
</template>`,qc=`<template id="demo-UserManagement">
  ##!
  compomint.addI18ns({
    'demo-UserManagement': {
      'title': { 'ko': '사용자 관리 시스템', 'en': 'User Management System', 'ja': 'ユーザー管理システム', 'zh': '用户管理系统' },
      'addUser': { 'ko': '사용자 추가', 'en': 'Add User', 'ja': 'ユーザー追加', 'zh': '添加用户' },
      'searchPlaceholder': { 'ko': '사용자 검색...', 'en': 'Search users...', 'ja': 'ユーザー検索...', 'zh': '搜索用户...' },
      'noUsers': { 'ko': '사용자가 없습니다.', 'en': 'No users found.', 'ja': 'ユーザーが見つかりません。', 'zh': '未找到用户。' }
    }
  });
  ##
  
  ##
  // Initialize users data
  status.users = status.users || data.users || [];
  
  status.selectedUser = status.selectedUser || null;
  status.showForm = status.showForm || false;
  status.searchQuery = status.searchQuery || '';
  
  // Filter users based on search query
  const filteredUsers = status.users.filter(user => 
    user.name.toLowerCase().includes(status.searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(status.searchQuery.toLowerCase())
  );

  function handleSearch(event) {
    status.searchQuery = event.target.value;

    const filteredUsers = status.users.filter(user => 
      user.name.toLowerCase().includes(status.searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(status.searchQuery.toLowerCase())
    );

    userList.refresh({
      filteredUsers: filteredUsers
    });

    console.log(status.searchQuery, filteredUsers)
  }
  
  function showAddForm() {
    status.selectedUser = null;
    status.showForm = true;
    component.refresh();
  }
  
  function handleUserEdit(user) {
    status.selectedUser = user;
    status.showForm = true;
    component.refresh();
  }
  
  function handleUserDelete(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
      status.users = status.users.filter(u => u.id !== userId);
      component.refresh();
    }
  }
  
  function handleFormSubmit(userData) {
    if (userData.id) {
      // Edit existing user
      const index = status.users.findIndex(u => u.id === userData.id);
      if (index !== -1) {
        status.users[index] = userData;
      }
    } else {
      // Add new user
      userData.id = Date.now();
      status.users.push(userData);
    }
    
    status.showForm = false;
    status.selectedUser = null;
    component.refresh();
  }
  
  function handleFormCancel() {
    status.showForm = false;
    status.selectedUser = null;
    component.refresh();
  }

  const userList = tmpl.demo.UserList({
    filteredUsers: filteredUsers,
    handleUserEdit: handleUserEdit,
    handleUserDelete: handleUserDelete
  });
  ##
  
  <div class="user-management bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 max-w-6xl mx-auto">
    <div class="mb-6">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">##=i18n.title##</h2>
      
      <!-- Search and Add User Controls -->
      <div class="flex flex-col sm:flex-row gap-4 mb-6">
        <div class="flex-1">
          <input 
            type="text" 
            placeholder="##=i18n.searchPlaceholder##"
            value="##=status.searchQuery##"
            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-100"
            data-co-event="##:{input: handleSearch}##"
          />
        </div>
        <button 
          class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md transition-colors"
          data-co-event="##:{click: showAddForm}##"
        >
          ##=i18n.addUser##
        </button>
      </div>
    </div>
    
    ##if (status.showForm) {##
      <!-- User Form -->
      <div class="mb-6">
        ##%tmpl.demo.UserForm({
          user: status.selectedUser,
          onSubmit: handleFormSubmit,
          onCancel: handleFormCancel
        })##
      </div>
    ##}##
    
    <!-- User List -->
    <div class="mb-6">
      ##%userList##
    </div>
    
    <!-- Statistics Dashboard -->
    <div class="mt-8">
      ##%tmpl.demo.UserStats({
        totalUsers: status.users.length,
        activeUsers: status.users.filter(u => u.active).length,
        recentUsers: status.users.filter(u => {
          const daysSinceJoined = (Date.now() - new Date(u.joinDate).getTime()) / (1000 * 60 * 60 * 24);
          return daysSinceJoined <= 30;
        }).length
      })##
    </div>
  </div>
</template>



<template id="demo-UserCard">
  ##!
  compomint.addI18ns({
    'demo-UserCard': {
      'edit': { 'ko': '편집', 'en': 'Edit', 'ja': '編集', 'zh': '编辑' },
      'delete': { 'ko': '삭제', 'en': 'Delete', 'ja': '削除', 'zh': '删除' },
      'active': { 'ko': '활성', 'en': 'Active', 'ja': 'アクティブ', 'zh': '活跃' },
      'inactive': { 'ko': '비활성', 'en': 'Inactive', 'ja': '非アクティブ', 'zh': '不活跃' },
      'joinDate': { 'ko': '가입일', 'en': 'Join Date', 'ja': '参加日', 'zh': '加入日期' },
      'role': { 'ko': '역할', 'en': 'Role', 'ja': '役割', 'zh': '角色' },
      'admin': { 'ko': '관리자', 'en': 'Admin', 'ja': '管理者', 'zh': '管理员' },
      'moderator': { 'ko': '조정자', 'en': 'Moderator', 'ja': 'モデレーター', 'zh': '版主' },
      'user': { 'ko': '사용자', 'en': 'User', 'ja': 'ユーザー', 'zh': '用户' }
    }
  });
  ##
  
  ##
  function handleEdit(event) {
    if (data.onEdit) {
      data.onEdit(data.user);
    }
  }
  
  function handleDelete(event) {
    if (data.onDelete) {
      data.onDelete(data.user.id);
    }
  }
  
  function getRoleColor(role) {
    switch(role) {
      case 'admin': return 'bg-red-500';
      case 'moderator': return 'bg-yellow-500';
      case 'user': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  }
  
  function getRoleText(role) {
    switch(role) {
      case 'admin': return i18n.admin;
      case 'moderator': return i18n.moderator;
      case 'user': return i18n.user;
      default: return role;
    }
  }
  ##
  
  <div class="user-card bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
    <div class="flex items-center mb-4">
      <div class="w-12 h-12 ##=getRoleColor(data.user.role)## rounded-full flex items-center justify-center text-white font-bold text-lg">
        ##=data.user.name.charAt(0).toUpperCase()##
      </div>
      <div class="ml-4 flex-1">
        <h4 class="text-lg font-semibold text-gray-900 dark:text-gray-100">##=data.user.name##</h4>
        <p class="text-sm text-gray-600 dark:text-gray-400">##=data.user.email##</p>
      </div>
    </div>
    
    <div class="space-y-2 mb-4">
      <div class="flex items-center justify-between">
        <span class="text-sm text-gray-600 dark:text-gray-400">##=i18n.role##:</span>
        <span class="text-sm font-medium px-2 py-1 rounded-full text-white ##=getRoleColor(data.user.role)##">
          ##=getRoleText(data.user.role)##
        </span>
      </div>
      
      <div class="flex items-center justify-between">
        <span class="text-sm text-gray-600 dark:text-gray-400">##=i18n.joinDate##:</span>
        <span class="text-sm font-medium text-gray-900 dark:text-gray-100">
          ##=new Date(data.user.joinDate).toLocaleDateString()##
        </span>
      </div>
      
      <div class="flex items-center justify-between">
        <span class="text-sm text-gray-600 dark:text-gray-400">Status:</span>
        <span class="text-sm font-medium ##=data.user.active ? 'text-green-600' : 'text-red-600'##">
          ##=data.user.active ? i18n.active : i18n.inactive##
        </span>
      </div>
    </div>
    
    <div class="flex space-x-2">
      <button 
        class="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm transition-colors"
        data-co-event="##:{click: handleEdit}##"
      >
        ##=i18n.edit##
      </button>
      <button 
        class="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded text-sm transition-colors"
        data-co-event="##:{click: handleDelete}##"
      >
        ##=i18n.delete##
      </button>
    </div>
  </div>
</template>


<template id="demo-UserForm">
  <style id="style-demo-UserForm">
    .slide-in { animation: slideIn 0.3s ease-out; }
    @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
  </style>
  ##!
  compomint.addI18ns({
    'demo-UserForm': {
      'addUser': { 'ko': '사용자 추가', 'en': 'Add User', 'ja': 'ユーザー追加', 'zh': '添加用户' },
      'editUser': { 'ko': '사용자 편집', 'en': 'Edit User', 'ja': 'ユーザー編集', 'zh': '编辑用户' },
      'name': { 'ko': '이름', 'en': 'Name', 'ja': '名前', 'zh': '姓名' },
      'email': { 'ko': '이메일', 'en': 'Email', 'ja': 'メール', 'zh': '邮箱' },
      'role': { 'ko': '역할', 'en': 'Role', 'ja': '役割', 'zh': '角色' },
      'active': { 'ko': '활성 상태', 'en': 'Active Status', 'ja': 'アクティブ状態', 'zh': '活跃状态' },
      'save': { 'ko': '저장', 'en': 'Save', 'ja': '保存', 'zh': '保存' },
      'cancel': { 'ko': '취소', 'en': 'Cancel', 'ja': 'キャンセル', 'zh': '取消' },
      'admin': { 'ko': '관리자', 'en': 'Admin', 'ja': '管理者', 'zh': '管理员' },
      'moderator': { 'ko': '조정자', 'en': 'Moderator', 'ja': 'モデレーター', 'zh': '版主' },
      'user': { 'ko': '사용자', 'en': 'User', 'ja': 'ユーザー', 'zh': '用户' }
    }
  });
  ##
  
  ##
  const isEdit = data.user && data.user.id;
  
  // Initialize form data
  status.formData = status.formData || {
    name: data.user?.name || '',
    email: data.user?.email || '',
    role: data.user?.role || 'user',
    active: data.user?.active !== undefined ? data.user.active : true
  };
  
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    const userData = {
      id: data.user?.id || null,
      name: formData.get('name'),
      email: formData.get('email'),
      role: formData.get('role'),
      active: formData.get('active') === 'on',
      joinDate: data.user?.joinDate || new Date().toISOString()
    };
    
    if (data.onSubmit) {
      data.onSubmit(userData);
    }
    
    // Reset form data
    status.formData = {
      name: '',
      email: '',
      role: 'user',
      active: true
    };
  }
  
  function handleCancel() {
    if (data.onCancel) {
      data.onCancel();
    }
    
    // Reset form data
    status.formData = {
      name: '',
      email: '',
      role: 'user',
      active: true
    };
  }
  
  function handleInputChange(event) {
    const name = event.target.name;
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    status.formData[name] = value;
  }
  ##
  <div class="absolute inset-0 z-50 flex items-center justify-center modal-overlay bg-black bg-opacity-50">
    <div class="user-form bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 w-full max-w-md slide-in">
      <h3 class="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
        ##=isEdit ? i18n.editUser : i18n.addUser##
      </h3>
      
      <form data-co-event="##:{submit: handleSubmit}##" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            ##=i18n.name##
          </label>
          <input 
            type="text" 
            name="name" 
            value="##=status.formData.name##"
            class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-100"
            data-co-event="##:{input: handleInputChange}##"
            required
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            ##=i18n.email##
          </label>
          <input 
            type="email" 
            name="email" 
            value="##=status.formData.email##"
            class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-100"
            data-co-event="##:{input: handleInputChange}##"
            required
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            ##=i18n.role##
          </label>
          <select 
            name="role" 
            value="##=status.formData.role##"
            class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-100"
            data-co-event="##:{change: handleInputChange}##"
          >
            <option value="user">##=i18n.user##</option>
            <option value="moderator">##=i18n.moderator##</option>
            <option value="admin">##=i18n.admin##</option>
          </select>
        </div>
        
        <div>
          <label class="flex items-center">
            <input 
              type="checkbox" 
              name="active" 
              ##=status.formData.active ? 'checked' : ''##
              class="mr-2"
              data-co-event="##:{change: handleInputChange}##"
            />
            <span class="text-sm font-medium text-gray-700 dark:text-gray-300">##=i18n.active##</span>
          </label>
        </div>
        
        <div class="flex space-x-2 pt-4">
          <button 
            type="submit"
            class="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition-colors"
          >
            ##=i18n.save##
          </button>
          <button 
            type="button"
            class="flex-1 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded transition-colors"
            data-co-event="##:{click: handleCancel}##"
          >
            ##=i18n.cancel##
          </button>
        </div>
      </form>
    </div>
  </div>
</template>


<template id="demo-UserList">
  ##!
  compomint.addI18ns({
    'demo-UserList': {
      'userList': { 'ko': '사용자 목록', 'en': 'User List', 'ja': 'ユーザーリスト', 'zh': '用户列表' },
    }
  });
  ##
  ##
  const filteredUsers = data.filteredUsers;
  const handleUserEdit = data.handleUserEdit;
  const handleUserDelete = data.handleUserDelete;
  ##
  <div class="demo-UserList">
    <h3 class="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">##=i18n.userList##</h3>
  ##if (filteredUsers.length === 0) {##
    <div class="text-center py-8 text-gray-500 dark:text-gray-400">
      ##=i18n.noUsers##
    </div>
  ##} else {##
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
      ##filteredUsers.forEach(user => {##
        ##%tmpl.demo.UserCard({
          user: user,
          onEdit: () => handleUserEdit(user),
          onDelete: () => handleUserDelete(user.id)
        })##
      ##})##
    </div>
  ##}##
  </div>
</template>

<template id="demo-UserStats">
  ##!
  compomint.addI18ns({
    'demo-UserStats': {
      'statistics': { 'ko': '통계', 'en': 'Statistics', 'ja': '統計', 'zh': '统计' },
      'totalUsers': { 'ko': '총 사용자', 'en': 'Total Users', 'ja': '総ユーザー', 'zh': '总用户' },
      'activeUsers': { 'ko': '활성 사용자', 'en': 'Active Users', 'ja': 'アクティブユーザー', 'zh': '活跃用户' },
      'recentUsers': { 'ko': '최근 가입자', 'en': 'Recent Users', 'ja': '最近のユーザー', 'zh': '最近用户' },
      'inactiveUsers': { 'ko': '비활성 사용자', 'en': 'Inactive Users', 'ja': '非アクティブユーザー', 'zh': '不活跃用户' }
    }
  });
  ##
  
  ##
  const inactiveUsers = data.totalUsers - data.activeUsers;
  const activePercentage = data.totalUsers > 0 ? Math.round((data.activeUsers / data.totalUsers) * 100) : 0;
  ##
  
  <div class="user-stats bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
    <h3 class="text-xl font-semibold mb-6 text-gray-900 dark:text-gray-100">##=i18n.statistics##</h3>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <div class="text-3xl font-bold text-blue-600 dark:text-blue-400">##=data.totalUsers##</div>
        <div class="text-sm text-gray-600 dark:text-gray-400 mt-1">##=i18n.totalUsers##</div>
      </div>
      
      <div class="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
        <div class="text-3xl font-bold text-green-600 dark:text-green-400">##=data.activeUsers##</div>
        <div class="text-sm text-gray-600 dark:text-gray-400 mt-1">##=i18n.activeUsers##</div>
        <div class="text-xs text-gray-500 dark:text-gray-500 mt-1">##=activePercentage##%</div>
      </div>
      
      <div class="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
        <div class="text-3xl font-bold text-red-600 dark:text-red-400">##=inactiveUsers##</div>
        <div class="text-sm text-gray-600 dark:text-gray-400 mt-1">##=i18n.inactiveUsers##</div>
        <div class="text-xs text-gray-500 dark:text-gray-500 mt-1">##=100 - activePercentage##%</div>
      </div>
      
      <div class="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
        <div class="text-3xl font-bold text-purple-600 dark:text-purple-400">##=data.recentUsers##</div>
        <div class="text-sm text-gray-600 dark:text-gray-400 mt-1">##=i18n.recentUsers##</div>
        <div class="text-xs text-gray-500 dark:text-gray-500 mt-1">Last 30 days</div>
      </div>
    </div>
    
    <!-- Activity Chart (Simple progress bar) -->
    <div class="mt-6">
      <div class="flex justify-between items-center mb-2">
        <span class="text-sm font-medium text-gray-700 dark:text-gray-300">User Activity</span>
        <span class="text-sm text-gray-600 dark:text-gray-400">##=activePercentage##% Active</span>
      </div>
      <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <div 
          class="bg-green-500 h-2 rounded-full transition-all duration-500" 
          style="width: ##=activePercentage##%"
        ></div>
      </div>
    </div>
  </div>
</template>
`,$c=`<template id="demo-UserManagementTable">
  <style id="style-demo-UserManagementTable">
    .user-management { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
    .user-card { transition: all 0.3s ease; }
    .user-card:hover { transform: translateY(-2px); box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
    .user-avatar { width: 48px; height: 48px; object-fit: cover; }
    .status-active { background-color: #10b981; }
    .status-inactive { background-color: #f59e0b; }
    .status-pending { background-color: #6b7280; }
    .modal-overlay { backdrop-filter: blur(4px); }
    .slide-in { animation: slideIn 0.3s ease-out; }
    @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
  </style>
  
  ##!
  compomint.addI18ns({
    'demo-UserManagementTable': {
      'title': { 'ko': '사용자 관리 시스템', 'en': 'User Management System', 'ja': 'ユーザー管理システム', 'zh': '用户管理系统' },
      'addUser': { 'ko': '사용자 추가', 'en': 'Add User', 'ja': 'ユーザーを追加', 'zh': '添加用户' },
      'searchPlaceholder': { 'ko': '사용자 검색...', 'en': 'Search users...', 'ja': 'ユーザーを検索...', 'zh': '搜索用户...' },
      'name': { 'ko': '이름', 'en': 'Name', 'ja': '名前', 'zh': '姓名' },
      'email': { 'ko': '이메일', 'en': 'Email', 'ja': 'メール', 'zh': '邮箱' },
      'role': { 'ko': '역할', 'en': 'Role', 'ja': '役割', 'zh': '角色' },
      'status': { 'ko': '상태', 'en': 'Status', 'ja': 'ステータス', 'zh': '状态' },
      'actions': { 'ko': '작업', 'en': 'Actions', 'ja': 'アクション', 'zh': '操作' },

      'save': { 'ko': '저장', 'en': 'Save', 'ja': '保存', 'zh': '保存' },
      'cancel': { 'ko': '취소', 'en': 'Cancel', 'ja': 'キャンセル', 'zh': '取消' },
      'active': { 'ko': '활성', 'en': 'Active', 'ja': 'アクティブ', 'zh': '活跃' },
      'inactive': { 'ko': '비활성', 'en': 'Inactive', 'ja': '非アクティブ', 'zh': '未活跃' },
      'pending': { 'ko': '대기중', 'en': 'Pending', 'ja': '保留中', 'zh': '待定' },

      'admin': { 'ko': '관리자', 'en': 'Admin', 'ja': '管理者', 'zh': '管理员' },
      'user': { 'ko': '사용자', 'en': 'User', 'ja': 'ユーザー', 'zh': '用户' },
      'moderator': { 'ko': '중재자', 'en': 'Moderator', 'ja': 'モデレータ', 'zh': '版主' },
      'totalUsers': { 'ko': '총 사용자', 'en': 'Total Users', 'ja': '総ユーザー数', 'zh': '总用户数' },
      'activeUsers': { 'ko': '활성 사용자', 'en': 'Active Users', 'ja': 'アクティブユーザー', 'zh': '活跃用户' },
      'newUserTitle': { 'ko': '새 사용자 추가', 'en': 'Add New User', 'ja': '新しいユーザーを追加', 'zh': '添加新用户' },
      'editUserTitle': { 'ko': '사용자 편집', 'en': 'Edit User', 'ja': 'ユーザーを編集', 'zh': '编辑用户' },
      'deleteConfirm': { 'ko': '이 사용자를 삭제하시겠습니까?', 'en': 'Are you sure you want to delete this user?', 'ja': 'このユーザーを削除してもよろしいですか？', 'zh': '您确定要删除此用户吗？' },
    }
  });
  ##
  
  ##
  // Initialize user data
  status.users = status.users || data.users || [];
  status.searchTerm = status.searchTerm || '';
  status.showModal = status.showModal || false;
  status.editingUser = status.editingUser || null;
  
  // Generate avatar URL
  function generateAvatarUrl(name) {
    return \`https://ui-avatars.com/api/?name=\${encodeURIComponent(name)}&background=random&color=fff&size=48\`;
  }
  
  // Search users
  function searchUsers() {
    status.searchTerm = searchInput.value;
    userManagementTableTbody.refresh();
    filteredUsersCount.innerText = userManagementTableTbody.filteredUsers.length;
  }
  
  // Show add user modal
  function showAddUserModal() {
    status.editingUser = null;
    status.showModal = true;
    component.refresh();
  }
  
  // Show edit user modal
  function showEditUserModal(userIndex) {
    const user = status.users[userIndex];
    status.editingUser = { ...user, index: userIndex };
    status.showModal = true;
    component.refresh();
  }
  
  // Close modal
  function closeModal() {
    status.showModal = false;
    status.editingUser = null;
    component.refresh();
  }
  
  // Save user
  function saveUser() {
    const name = modalNameInput.value.trim();
    const email = modalEmailInput.value.trim();
    const role = modalRoleSelect.value;
    const userStatus = modalStatusSelect.value;
    
    if (!name || !email) {
      alert('Please fill in all required fields');
      return;
    }
    
    if (status.editingUser) {
      // Edit existing user
      const index = status.editingUser.index;
      status.users[index] = { ...status.users[index], name, email, role, status: userStatus };
    } else {
      // Add new user
      status.users.push({
        id: Date.now(),
        name,
        email,
        role,
        status: userStatus,
        avatar: generateAvatarUrl(name)
      });
    }
    
    closeModal();
  }
  

  
  // Calculate statistics
  const totalUsers = status.users.length;
  const activeUsers = status.users.filter(u => u.status === 'active').length;

  const userManagementTableTbody = tmpl.demo.UserManagementTableTbody({
    showEditUserModal: showEditUserModal,
    status: status,
    mainComponent: component,
  });

  ##
  
  <div class="demo-user-management max-w-6xl mx-auto p-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg relative">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white">##=i18n.title##</h2>
      <button 
        class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        data-co-event="##:{click: showAddUserModal}##"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
        </svg>
        ##=i18n.addUser##
      </button>
    </div>
    
    <!-- Statistics -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div class="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
        <div class="text-2xl font-bold text-gray-900 dark:text-white">##=totalUsers##</div>
        <div class="text-sm text-gray-600 dark:text-gray-400">##=i18n.totalUsers##</div>
      </div>
      <div class="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
        <div class="text-2xl font-bold text-green-600">##=activeUsers##</div>
        <div class="text-sm text-gray-600 dark:text-gray-400">##=i18n.activeUsers##</div>
      </div>
      <div class="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
        <div class="text-2xl font-bold text-blue-600" data-co-element-ref="##:filteredUsersCount##">##=userManagementTableTbody.filteredUsers.length##</div>
        <div class="text-sm text-gray-600 dark:text-gray-400">Filtered Results</div>
      </div>
    </div>
    
    <!-- Search -->
    <div class="mb-6">
      <div class="relative">
        <input 
          type="text" 
          placeholder="##=i18n.searchPlaceholder##"
          class="w-full px-4 py-2 pl-10 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          data-co-element-ref="##:searchInput##"
          data-co-event="##:{input: searchUsers}##"
        >
        <svg class="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
      </div>
    </div>
    
    <!-- Users Table -->
    <div class="overflow-x-auto">
      <table class="w-full border-collapse bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
        <thead class="bg-gray-50 dark:bg-gray-700">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">##=i18n.name##</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">##=i18n.email##</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">##=i18n.role##</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">##=i18n.status##</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">##=i18n.actions##</th>
          </tr>
        </thead>
        ##%userManagementTableTbody##
      </table>
    </div>
    
    <!-- Modal -->
    ##if (status.showModal) {##
      <div class="absolute inset-0 z-50 flex items-center justify-center modal-overlay bg-black bg-opacity-50">
        <div class="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md slide-in">
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
              ##=status.editingUser ? i18n.editUserTitle : i18n.newUserTitle##
            </h3>
            <button 
              class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              data-co-event="##:{click: closeModal}##"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          
          <form class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">##=i18n.name##</label>
              <input 
                type="text" 
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                data-co-element-ref="##:modalNameInput##"
                value="##=status.editingUser ? status.editingUser.name : ''##"
              >
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">##=i18n.email##</label>
              <input 
                type="email" 
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                data-co-element-ref="##:modalEmailInput##"
                value="##=status.editingUser ? status.editingUser.email : ''##"
              >
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">##=i18n.role##</label>
              <select 
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                data-co-element-ref="##:modalRoleSelect##"
              >
                <option value="user" ##=(!status.editingUser || status.editingUser.role === 'user') ? 'selected' : ''##>##=i18n.user##</option>
                <option value="moderator" ##=(status.editingUser && status.editingUser.role === 'moderator') ? 'selected' : ''##>##=i18n.moderator##</option>
                <option value="admin" ##=(status.editingUser && status.editingUser.role === 'admin') ? 'selected' : ''##>##=i18n.admin##</option>
              </select>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">##=i18n.status##</label>
              <select 
                class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                data-co-element-ref="##:modalStatusSelect##"
              >
                <option value="active" ##=(!status.editingUser || status.editingUser.status === 'active') ? 'selected' : ''##>##=i18n.active##</option>
                <option value="inactive" ##=(status.editingUser && status.editingUser.status === 'inactive') ? 'selected' : ''##>##=i18n.inactive##</option>
                <option value="pending" ##=(status.editingUser && status.editingUser.status === 'pending') ? 'selected' : ''##>##=i18n.pending##</option>
              </select>
            </div>
            
            <div class="flex justify-end space-x-2 pt-4">
              <button 
                type="button"
                class="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-600 hover:bg-gray-200 dark:hover:bg-gray-500 rounded-md transition-colors"
                data-co-event="##:{click: closeModal}##"
              >
                ##=i18n.cancel##
              </button>
              <button 
                type="button"
                class="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
                data-co-event="##:{click: saveUser}##"
              >
                ##=i18n.save##
              </button>
            </div>
          </form>
        </div>
      </div>
    ##}##
  </div>
</template>

<template id="demo-UserManagementTableTbody">
  ##!
  compomint.addI18ns({
    'demo-UserManagementTableTbody': {

      'active': { 'ko': '활성', 'en': 'Active', 'ja': 'アクティブ', 'zh': '活跃' },
      'inactive': { 'ko': '비활성', 'en': 'Inactive', 'ja': '非アクティブ', 'zh': '未活跃' },
      'pending': { 'ko': '대기중', 'en': 'Pending', 'ja': '保留中', 'zh': '待定' },

      'admin': { 'ko': '관리자', 'en': 'Admin', 'ja': '管理者', 'zh': '管理员' },
      'user': { 'ko': '사용자', 'en': 'User', 'ja': 'ユーザー', 'zh': '用户' },
      'moderator': { 'ko': '중재자', 'en': 'Moderator', 'ja': 'モデレータ', 'zh': '版主' },
      'edit': { 'ko': '편집', 'en': 'Edit', 'ja': '編集', 'zh': '编辑' },
      'delete': { 'ko': '삭제', 'en': 'Delete', 'ja': '削除', 'zh': '删除' },
      'noUsersFound': { 'ko': '사용자를 찾을 수 없습니다', 'en': 'No users found', 'ja': 'ユーザーが見つかりません', 'zh': '未找到用户' }
    }
  });
  ##

  ##
  const mainComponent = data.mainComponent;
  status = data.status;

  // Generate avatar URL
  function generateAvatarUrl(name) {
    return \`https://ui-avatars.com/api/?name=\${encodeURIComponent(name)}&background=random&color=fff&size=48\`;
  }

  // Filter users based on search term
  function getFilteredUsers() {
    return status.users.filter(user => 
      user.name.toLowerCase().includes(status.searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(status.searchTerm.toLowerCase())
    );
  }

  // Get role text
  function getRoleColor(role) {
    switch(role) {
      case 'admin': return 'red';
      case 'moderator': return 'blue';
      case 'user': return '';
      default: return '';
    }
  }

  // Get role text
  function getRoleText(role) {
    switch(role) {
      case 'admin': return i18n.admin;
      case 'moderator': return i18n.moderator;
      case 'user': return i18n.user;
      default: return i18n.user;
    }
  }

  // Delete user
  function deleteUser(userIndex) {
    if (confirm(i18n.deleteConfirm)) {
      status.users.splice(userIndex, 1);
      mainComponent.refresh();
    }
  }
  
  // Get status badge class
  function getStatusBadgeClass(userStatus) {
    switch(userStatus) {
      case 'active': return 'status-active';
      case 'inactive': return 'status-inactive';
      case 'pending': return 'status-pending';
      default: return 'status-pending';
    }
  }
  
  // Get status text
  function getStatusText(userStatus) {
    switch(userStatus) {
      case 'active': return i18n.active;
      case 'inactive': return i18n.inactive;
      case 'pending': return i18n.pending;
      default: return i18n.pending;
    }
  }
  const filteredUsers = component.filteredUsers = getFilteredUsers();
  ##
  <tbody class="demo-UserManagementTableTbody divide-y divide-gray-200 dark:divide-gray-700">
    ##if (filteredUsers.length === 0) {##
      <tr>
        <td colspan="5" class="px-6 py-4 text-center text-gray-500 dark:text-gray-400">##=i18n.noUsersFound##</td>
      </tr>
    ##} else {##
      ##filteredUsers.forEach((user, index) => {##
        <tr class="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="flex items-center">
              <img class="user-avatar rounded-full mr-3" src="##=user.avatar || generateAvatarUrl(user.name)##" alt="##=user.name##">
              <div class="text-sm font-medium text-gray-900 dark:text-white">##=user.name##</div>
            </div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="text-sm text-gray-500 dark:text-gray-400">##=user.email##</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 dark:bg-gray-600 text-gray-800 dark:text-gray-200" style="background-color: ##=getRoleColor(user.role)##">
              ##=getRoleText(user.role)##
            </span>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full text-white ##=getStatusBadgeClass(user.status)##">
              ##=getStatusText(user.status)##
            </span>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
            <button 
              class="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 mr-3"
              data-co-event="##:{click: function() { data.showEditUserModal(status.users.indexOf(user)); }}##"
            >
              ##=i18n.edit##
            </button>
            <button 
              class="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
              data-co-event="##:{click: function() { deleteUser(status.users.indexOf(user)); }}##"
            >
              ##=i18n.delete##
            </button>
          </td>
        </tr>
      ##})##
    ##}##
  </tbody>
</template>`,eu=[Ic,zc,Dc,jc,Pc,Nc,Oc,Hc,Rc,Uc,Bc,Wc,Fc,Gc,Vc,Kc,Qc,Yc,_c];let Xs=!1;function tu(y){Xs||(y.addTmpls(eu.join(`
`)),Xs=!0)}const Qr={counter:Jc,todo:Zc,fetcher:Xc,userManagement:qc,userManagementTable:$c};window.CodeMirror=Sc;document.addEventListener("DOMContentLoaded",function(){iu(),nu(au)});function nu(y){tu(ne),y(ne,dr)}function ru(){document.addEventListener("click",function(u){if(u.defaultPrevented||u.button!==0||u.metaKey||u.ctrlKey||u.shiftKey||u.altKey)return;const h=u.target.closest("a[href]");if(!h||h.target&&h.target!=="_self"||h.hasAttribute("download"))return;const f=h.getAttribute("href");if(!(!f||f.startsWith("mailto:")||f.startsWith("tel:")||f.startsWith("javascript:"))){if(f.startsWith("#")){const p=f.slice(1),b=Ba[p];b&&(u.preventDefault(),Pi(b,document.documentElement.lang||"en"));return}try{const p=new URL(f,window.location.origin);if(p.origin!==window.location.origin||/\.(md|xml|json|txt|png|jpg|webp|svg|pdf|zip)$/i.test(p.pathname))return;const b=jn(p),C=Yr(b.routeKey,b.lang);((p.pathname.endsWith("/")?p.pathname:`${p.pathname}/`)===C||b.hadLegacyQueryOrHash)&&(u.preventDefault(),Pi(b.routeKey,b.lang))}catch{}}}),window.addEventListener("popstate",function(){const{lang:u,routeKey:h}=jn(),f=document.documentElement.lang||"en";window.currentRouteKey=h,document.documentElement.lang=u,ur(h,u),h==="tutorial"?window.showPage("tutorial",{skipHistory:!0}):(window.currentPage!=="home"&&window.showPage("home",{skipHistory:!0}),f!==u&&window.appLayout&&typeof window.appLayout.changeI18n=="function"&&window.appLayout.changeI18n(),setTimeout(()=>ji(h,"smooth"),60)),window.dispatchEvent(new CustomEvent("compomint:routechange",{detail:{routeKey:h,lang:u,path:window.location.pathname}}))});const y=jn();if(window.currentRouteKey=y.routeKey,y.hadLegacyQueryOrHash){const u=Yr(y.routeKey,y.lang);window.history.replaceState({routeKey:y.routeKey,lang:y.lang},"",u)}ur(y.routeKey,y.lang),y.routeKey==="tutorial"?window.showPage("tutorial",{skipHistory:!0}):y.routeKey!=="home"&&setTimeout(()=>ji(y.routeKey,"auto"),120)}function iu(){let y;try{y=localStorage.getItem("compomint-theme")}catch(f){console.warn("Couldn't access localStorage:",f)}const u=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches;y==="dark"||y===null&&u?(document.documentElement.classList.add("dark"),document.body.classList.add("dark-mode")):(document.documentElement.classList.remove("dark"),document.body.classList.remove("dark-mode"))}async function au(y,u){y.addI18ns({examples:{basicComponent:{title:{en:"Basic Component",ko:"기본 컴포넌트",ja:"基本的なコンポーネント",zh:"基础组件"},description:{en:"Simple template definition and usage",ko:"간단한 템플릿 정의와 사용 방법",ja:"シンプルなテンプレート定義と使用方法",zh:"简单的模板定义和使用方法"}},stateManagement:{title:{en:"State Management",ko:"상태 관리",ja:"状態管理",zh:"状态管理"},description:{en:"How to manage internal component state and respond to events",ko:"컴포넌트 내부 상태를 관리하고 이벤트에 반응하는 방법",ja:"コンポーネントの内部状態を管理しイベントに応答する方法",zh:"如何管理组件内部状态并响应事件"}},complexComponent:{title:{en:"Complex Component",ko:"복잡한 컴포넌트",ja:"複雑なコンポーネント",zh:"复杂组件"},description:{en:"A more complex component example: Todo List",ko:"더 복잡한 컴포넌트 예제: Todo 리스트",ja:"より複雑なコンポーネントの例：Todoリスト",zh:"更复杂的组件示例：待办事项列表"}},fetchDataLoading:{title:{en:"Fetch Data Loading",ko:"데이터 가져오기 로딩",ja:"データ取得ローディング",zh:"数据获取加载"},description:{en:"Real-time data fetching with pagination and loading states.",ko:"페이지네이션과 로딩 상태를 포함한 실시간 데이터 가져오기",ja:"ページネーションとローディング状態を含むリアルタイムデータ取得",zh:"具有分页和加载状态的实时数据获取"}},userManagementTable:{title:{en:"Data Table Component",ko:"데이터 테이블 컴포넌트",ja:"データテーブルコンポーネント",zh:"数据表格组件"},description:{en:"Interactive table with sorting, filtering and pagination",ko:"정렬, 필터링, 페이지네이션이 포함된 인터랙티브 테이블",ja:"ソート、フィルタリング、ページネーションを備えたインタラクティブテーブル",zh:"具有排序、过滤和分页功能的交互式表格"}},multiTemplate:{title:{en:"Multi-Template Application",ko:"다중 템플릿 애플리케이션",ja:"マルチテンプレートアプリケーション",zh:"多模板应用程序"},description:{en:"Complete application example combining multiple templates",ko:"여러 템플릿을 결합한 완전한 애플리케이션 예제",ja:"複数のテンプレートを組み合わせた完全なアプリケーション例",zh:"结合多个模板的完整应用程序示例"}},reactIntegration:{title:{en:"React + Compomint Integration",ko:"React + Compomint 통합",ja:"React + Compomint統合",zh:"React + Compomint 集成"},description:{en:"Using Compomint templates inside React components for flexible UI templating",ko:"유연한 UI 템플릿을 위해 React 컴포넌트 내에서 Compomint 템플릿 사용",ja:"柔軟なUIテンプレートのためにReactコンポーネント内でCompomintテンプレートを使用",zh:"在React组件中使用Compomint模板以获得灵活的UI模板"}},vueIntegration:{title:{en:"Vue + Compomint Integration",ko:"Vue + Compomint 통합",ja:"Vue + Compomint統合",zh:"Vue + Compomint 集成"},description:{en:"Using Compomint templates within Vue.js components for enhanced templating",ko:"Vue.js 컴포넌트 내에서 Compomint 템플릿을 사용하여 향상된 템플릿 기능 제공",ja:"Vue.jsコンポーネント内でCompomintテンプレートを使用した拡張テンプレート機能",zh:"在Vue.js组件中使用Compomint模板以增强模板功能"}}}});const h=u.layout.Header({}),f=u.section.Hero({}),p=u.section.KurukonaShowcase({}),b=u.section.AiTrainingData({}),C=u.section.Features({}),M=u.section.VSCodeExtension({}),w=Qr.counter,I=Qr.todo,T=Qr.fetcher,j=Qr.userManagement,P=Qr.userManagementTable,K=u.section.Architecture({}),G=u.section.Syntax({}),X=u.section.Installation({}),oe=u.section.Examples({examples:()=>[{class:"h-[500px]",interactive:!0,title:y.i18n.examples?.basicComponent?.title("Basic Component"),description:y.i18n.examples?.basicComponent?.description("Simple template definition and usage"),code:`// Template definition
compomint.addTmpl('demo-Button', \`
  <button class="ui-Button p-2 ##=data.color ? 'bg-' + data.color + '-50' : ''##"
    data-co-event="##:data.onClick##">
    ##=data.label##
  </button>
\`);

// Create and use component
const button = tmpl.demo.Button({
  label: 'Click here',
  color: 'indigo',
  onClick: function() {
    alert('The button has been clicked!');
  }
});
document.body.appendChild(button.element);`},{class:"h-[700px]",interactive:!0,title:y.i18n.examples?.stateManagement?.title("State Management"),description:y.i18n.examples?.stateManagement?.description("How to manage internal component state and respond to events"),type:"codeIsTemplateFile",template:w,code:`// Create a counter component for an example
const counter = tmpl.demo.Counter({
  initialCount: 1
});
document.body.appendChild(counter.element);`},{class:"h-[1000px]",interactive:!0,title:y.i18n.examples?.complexComponent?.title("Complex Component"),description:y.i18n.examples?.complexComponent?.description("A more complex component example: Todo List"),type:"codeIsTemplateFile",template:I,code:`// Create a todo list component for an example
const todoList = tmpl.demo.TodoList({
  initialTodos: [
    { text: "Read Compomint documentation", completed: true },
    { text: "Create your first component", completed: false },
    { text: "Apply to website", completed: false }
  ]
});
document.body.appendChild(todoList.element);`},{class:"h-[1000px]",interactive:!0,title:y.i18n.examples?.fetchDataLoading?.title("Fetch Data Loading"),description:y.i18n.examples?.fetchDataLoading?.description("Real-time data fetching with pagination and loading states."),type:"codeIsTemplateFile",template:T,code:`// Create and render the data fetcher component
console.log('[App] Initializing Data Fetcher Demo');
const dataFetcher = tmpl.demo.DataFetcher({
  dataFiles: [
    '/templates/fetch-data/data1.json',
    '/templates/fetch-data/data2.json', 
    '/templates/fetch-data/data3.json',
    '/templates/fetch-data/data4.json',
    '/templates/fetch-data/data5.json'
  ]
});
document.body.appendChild(dataFetcher.element);`,showConsole:!0},{class:"h-[1400px]",interactive:!0,title:y.i18n.examples?.userManagementTable?.title("Data Table Component"),description:y.i18n.examples?.userManagementTable?.description("Interactive table with sorting, filtering and pagination"),type:"codeIsTemplateFile",template:P,imports:[],code:`// Create a user management system for an example
const userManagementTable = tmpl.demo.UserManagementTable({
  users: [
    { id: 1, name: 'Kim Chul-su', email: 'kim@example.com', role: 'admin', status: 'active', joinDate: '2024-01-15' },
    { id: 2, name: 'Lee Young-hee', email: 'lee@example.com', role: 'moderator', status: 'active', joinDate: '2024-02-10' },
    { id: 3, name: 'Park Min-su', email: 'park@example.com', role: 'user', status: 'inactive', joinDate: '2024-03-05' },
    { id: 4, name: 'Choi Ji-eun', email: 'choi@example.com', role: 'user', status: 'pending', joinDate: '2024-06-20' }
  ]
});
document.body.appendChild(userManagementTable.element);`},{class:"h-[1400px]",interactive:!0,title:y.i18n.examples?.multiTemplate?.title("Multi-Template Application"),description:y.i18n.examples?.multiTemplate?.description("Complete application example combining multiple templates"),type:"codeIsTemplateFile",template:j,imports:[],code:`// Create a user management system for an example
const userManagement = tmpl.demo.UserManagement({
  users: [
    { id: 1, name: 'Kim Chul-su', email: 'kim@example.com', role: 'admin', active: true, joinDate: '2024-01-15' },
    { id: 2, name: 'Lee Young-hee', email: 'lee@example.com', role: 'moderator', active: true, joinDate: '2024-02-10' },
    { id: 3, name: 'Park Min-su', email: 'park@example.com', role: 'user', active: false, joinDate: '2024-03-05' },
    { id: 4, name: 'Choi Ji-eun', email: 'choi@example.com', role: 'user', active: true, joinDate: '2024-06-20' }
  ]
});
document.body.appendChild(userManagement.element);`}]}),le=u.section.Integrations({integrationExamples:()=>[{title:y.i18n.examples?.reactIntegration?.title("React Integration"),description:y.i18n.examples?.reactIntegration?.description("Using Compomint templates inside React components for flexible UI templating"),icon:"⚛️",gradient:"from-blue-500 to-cyan-500",class:"h-[600px]",interactive:!0,code:`// Load React if not already loaded - Please Click Run Button!
if (!window.React) {
  const script = document.createElement('script');
  script.src = 'https://unpkg.com/react@18/umd/react.production.min.js';
  script.onload = () => {
    const reactDomScript = document.createElement('script');
    reactDomScript.src = 'https://unpkg.com/react-dom@18/umd/react-dom.production.min.js';
    reactDomScript.onload = initializeApp;
    document.head.appendChild(reactDomScript);
  };
  document.head.appendChild(script);
} else {
  initializeApp();
}

function initializeApp() {
  // 1. Create simple Compomint template
  compomint.addTmpl('status-card', \`
    ##
      // text-green-800 text-yellow-800 text-blue-800
      const statusColor = data.status === 'success' ? 'green' : 
                         data.status === 'warning' ? 'yellow' : 'blue';
    ##
    <div class="p-4 bg-##=statusColor##-50 border border-##=statusColor##-200 rounded-lg">
      <div class="flex items-center">
        <span class="text-2xl mr-3">##=data.icon##</span>
        <div>
          <h3 class="font-bold text-##=statusColor##-800">##=data.title##</h3>
          <p class="text-##=statusColor##-600">##=data.message##</p>
        </div>
      </div>
    </div>
  \`);

  // 2. Simple React Hook for Compomint
  function useCompomint(templateId, data) {
    const [element, setElement] = React.useState(null);
    const containerRef = React.useRef(null);
    
    React.useEffect(() => {
      if (containerRef.current) {
        const comp = compomint.tmpl(templateId)(data);
        containerRef.current.innerHTML = '';
        containerRef.current.appendChild(comp.element);
      }
    }, [templateId, JSON.stringify(data)]);
    
    return containerRef;
  }

  // 3. React Component using Compomint template
  function StatusCard({ title, message, icon, status }) {
    const containerRef = useCompomint('status-card', {
      title, message, icon, status
    });
    
    return React.createElement('div', { ref: containerRef });
  }

  // 4. Main React App
  function App() {
    const [count, setCount] = React.useState(0);
    
    return React.createElement('div', { className: 'p-6 space-y-4' },
      React.createElement('h1', { className: 'text-2xl font-bold mb-4' }, 
        'React + Compomint Demo'),
      
      React.createElement('div', { className: 'space-y-3' },
        React.createElement(StatusCard, {
          title: 'Counter Status',
          message: \`Current count: \${count}\`,
          icon: '📊',
          status: count > 5 ? 'success' : count > 2 ? 'warning' : 'blue'
        }),
        
        React.createElement(StatusCard, {
          title: 'System Status', 
          message: 'All systems operational',
          icon: '✅',
          status: 'success'
        })
      ),
      
      React.createElement('div', { className: 'pt-4' },
        React.createElement('button', {
          className: 'px-4 py-2 bg-blue-500 text-white rounded mr-2',
          onClick: () => setCount(count + 1)
        }, 'Increment: ' + count),
        
        React.createElement('button', {
          className: 'px-4 py-2 bg-gray-500 text-white rounded',
          onClick: () => setCount(0)
        }, 'Reset')
      )
    );
  }

  // 5. Render the app
  const container = document.createElement('div');
  document.body.appendChild(container);
  ReactDOM.render(React.createElement(App), container);
}`},{title:y.i18n.examples?.vueIntegration?.title("Vue Integration"),description:y.i18n.examples?.vueIntegration?.description("Using Compomint templates within Vue.js components for enhanced templating"),icon:"🔧",gradient:"from-green-500 to-emerald-500",class:"h-[600px]",interactive:!0,code:`// Load Vue.js if not already loaded - Please Click Run Button!
if (!window.Vue) {
  const script = document.createElement('script');
  script.src = 'https://unpkg.com/vue@3/dist/vue.global.js';
  script.onload = initializeVueApp;
  document.head.appendChild(script);
} else {
  initializeVueApp();
}

function initializeVueApp() {
  const { createApp, ref, onMounted, onUnmounted, watchEffect } = Vue;

  // 1. Create Compomint templates for Vue components
  compomint.addTmpl('product-card', \`
    ##
      const priceColor = data.onSale ? 'text-red-600' : 'text-gray-800';
      const badgeClass = data.onSale ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800';
    ##
    <div class="bg-white border border-gray-200 rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
      <img src="##=data.image##" alt="##=data.name##" class="w-full h-32 object-cover rounded mb-3">
      <h3 class="font-semibold text-gray-900 mb-2">##=data.name##</h3>
      <p class="text-sm text-gray-600 mb-3">##=data.description##</p>
      <div class="flex justify-between flex-row-reverse items-center">
        <span class="##=priceColor## font-bold">##=data.price##</span>
        ##if (data.onSale) {##
          <span class="px-2 text-xs font-semibold ##=badgeClass## rounded-full mb-2">
            SALE
          </span>
        ##}##
      </div>
      <button class="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600" data-co-event="##:data.onAddToCart##">
        Add to Cart
      </button>
    </div>
  \`);

  compomint.addTmpl('shopping-cart', \`
    ##
      const totalPrice = data.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    ##
    <div class="bg-gray-50 border border-gray-200 rounded-lg p-4">
      <h3 class="font-semibold text-gray-900 mb-3">Shopping Cart (##=data.items.length##)</h3>
      ##if (data.items.length === 0) {##
        <p class="text-gray-500">Your cart is empty</p>
      ##} else {##
        <div class="space-y-2 mb-3">
          ##data.items.forEach(item => {##
            <div class="flex justify-between items-center py-1">
              <span class="text-sm">##=item.name## x##=item.quantity##</span>
              <span class="text-sm font-medium">$##=(item.price * item.quantity).toFixed(2)##</span>
            </div>
          ##})##
        </div>
        <div class="border-t pt-2">
          <div class="flex justify-between items-center font-semibold">
            <span>Total:</span>
            <span>$##=totalPrice.toFixed(2)##</span>
          </div>
        </div>
      ##}##
    </div>
  \`);

  // 2. Vue composable for Compomint integration
  function useCompomint(templateId, data) {
    const containerRef = ref(null);
    let compomintInstance = null;

    const updateCompomint = () => {
      if (containerRef.value) {
        // Remove previous instance
        if (compomintInstance) {
          compomintInstance.remove();
        }
        
        // Create new instance
        compomintInstance = compomint.tmpl(templateId)(data.value);
        containerRef.value.innerHTML = '';
        containerRef.value.appendChild(compomintInstance.element);
      }
    };

    onMounted(() => {
      updateCompomint();
    });

    watchEffect(() => {
      updateCompomint();
    });

    onUnmounted(() => {
      if (compomintInstance) {
        compomintInstance.remove();
      }
    });

    return containerRef;
  }

  // 3. Vue app with Compomint components
  const app = createApp({
    setup() {
      // State
      const cartItems = ref([]);
      
      const products = ref([
        {
          id: 1,
          name: 'Wireless Headphones',
          description: 'High-quality sound with noise cancellation',
          price: 99.99,
          onSale: true,
          image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNmMGYwZjAiLz48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSIyMCIgZmlsbD0iIzMzMzMzMyIvPjwvc3ZnPg=='
        },
        {
          id: 2,
          name: 'Smart Watch',
          description: 'Track your fitness and stay connected',
          price: 199.99,
          onSale: false,
          image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNmMGYwZjAiLz48cmVjdCB4PSIzMCIgeT0iMzAiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgZmlsbD0iIzMzMzMzMyIvPjwvc3ZnPg=='
        }
      ]);

      // Methods
      const addToCart = (product) => {
        const existingItem = cartItems.value.find(item => item.id === product.id);
        if (existingItem) {
          existingItem.quantity++;
        } else {
          cartItems.value.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
          });
        }
      };

      // Compomint refs
      const cartRef = useCompomint('shopping-cart', ref({
        items: cartItems
      }));

      return {
        products,
        cartItems,
        addToCart,
        cartRef
      };
    },

    template: \`
      <div class="p-6">
        <h1 class="text-2xl font-bold mb-6">Vue + Compomint Shop</h1>
        
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Products (Vue components using Compomint templates) -->
          <div class="lg:col-span-2">
            <h2 class="text-lg font-semibold mb-4">Products</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CompomintProductCard 
                v-for="product in products" 
                :key="product.id"
                :product="product"
                @add-to-cart="addToCart"
              />
            </div>
          </div>
          
          <!-- Cart (Compomint template) -->
          <div>
            <h2 class="text-lg font-semibold mb-4">Cart</h2>
            <div ref="cartRef"></div>
          </div>
        </div>
      </div>
    \`
  });

  // 4. Register Vue component that uses Compomint
  app.component('CompomintProductCard', {
    props: ['product'],
    emits: ['add-to-cart'],
    setup(props, { emit }) {
      const productData = ref({
        ...props.product,
        onAddToCart: () => emit('add-to-cart', props.product)
      });

      const containerRef = useCompomint('product-card', productData);

      return { containerRef };
    },
    template: '<div ref="containerRef"></div>'
  });

  // 5. Mount the app
  const container = document.createElement('div');
  document.body.appendChild(container);
  app.mount(container);
}`}]}),_=u.section.Documentation({}),de=u.layout.Footer({}),ee=u.app.Layout({header:h,hero:f,kurukonaShowcase:p,aiTrainingData:b,features:C,vscodeExtension:M,architecture:K,syntax:G,installation:X,examples:oe,integrations:le,documentation:_,footer:de});document.getElementById("app-container").replaceChildren(ee.element),window.appLayout=ee,window.originalLayout=ee,window.currentPage="home",ru()}window.showPage=function(y,u={}){const h=document.getElementById("app-container"),f=document.documentElement.lang||"en";if(!u.skipHistory&&(y==="tutorial"||y==="home")){Pi(y,f);return}if(y==="tutorial"){window.currentPage="tutorial";const p=[{id:"getting-started",title:"Getting Started",description:"Learn the basics of Compomint and create your first component.",code:`// Create a simple greeting component
compomint.addTmpl('demo-greeting', '<div class="p-4 bg-blue-100 dark:bg-blue-800 rounded-lg">Hello, ##=data.name##!</div>');

// Use the component
const greeting = tmpl.demo.greeting({name: 'World'});
document.body.appendChild(greeting.element);`,interactive:!0,showConsole:!1},{id:"basic-usage",title:"Basic Usage",description:"Understand data binding and component rendering.",code:`// Template with data binding
compomint.addTmpl('user-card', \`
  <div class="p-4 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm bg-white dark:bg-gray-800">
    <h3 class="text-lg font-bold text-gray-900 dark:text-gray-100">##=data.name##</h3>
    <p class="text-gray-600 dark:text-gray-300">##=data.email##</p>
    <p class="text-sm text-gray-500 dark:text-gray-400">Age: ##=data.age##</p>
  </div>\`);

// Create and render component
const userCard = tmpl.user.card({
  name: 'John Doe',
  email: 'john@example.com',
  age: 30
});

document.body.appendChild(userCard.element);`,interactive:!0,showConsole:!1},{id:"template-syntax",title:"Template Syntax",description:"Explore different template expression types.",code:`// Template with various syntax types
compomint.addTmpl('syntax-demo', \`
    ##
      // JavaScript code block
      const currentTime = new Date().toLocaleTimeString();
      const items = ['Apple', 'Banana', 'Orange'];
    ##
    <div class="p-4 space-y-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
      <h3 class="font-bold text-gray-900 dark:text-gray-100">Template Syntax Demo</h3>
      <p class="text-gray-700 dark:text-gray-300">Name: ##=data.name##</p>
      <p class="text-gray-700 dark:text-gray-300">HTML: ##-data.html##</p>
      <p class="text-gray-700 dark:text-gray-300">Time: ##=currentTime##</p>
      ##if (data.showList) {##
        <ul class="list-disc pl-6 text-gray-700 dark:text-gray-300">
          ##items.forEach(item => {##
            <li>##=item##</li>
          ##})##
        </ul>
      ##}##
    </div>\`);

// Use the component
const syntaxDemo = tmpl.syntax.demo({
  name: 'Alice',
  html: '<strong>Bold Text</strong>',
  showList: true
});

document.body.appendChild(syntaxDemo.element);`,interactive:!0,showConsole:!1},{id:"component-creation",title:"Component Creation",description:"Learn how to create reusable components with state management.",code:`// Counter component with state
compomint.addTmpl('demo-counter', \`
    ##
      // Initialize state
      status.count = status.count || data.initialCount || 0;

      function increment() {
        status.count++;
        component.refresh();
      }

      function decrement() {
        status.count--;
        component.refresh();
      }

      function reset() {
        status.count = 0;
        component.refresh();
      }
    ##
    <div class="p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
      <h3 class="text-lg font-bold mb-4 text-gray-900 dark:text-gray-100">Counter: ##=status.count##</h3>
      <div class="space-x-2">
        <button class="px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                data-co-event="##:{click: increment}##">+</button>
        <button class="px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                data-co-event="##:{click: decrement}##">-</button>
        <button class="px-3 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors"
                data-co-event="##:{click: reset}##">Reset</button>
      </div>
    </div>
\`);

// Create counter component
const counter = tmpl.demo.counter({initialCount: 5});
document.body.appendChild(counter.element);`,interactive:!0,showConsole:!1},{id:"advanced-features",title:"Advanced Features",description:"Explore component composition and lifecycle management.",code:`// Simple list component
compomint.addTmpl('item-list', \`
    ##
      status.items = status.items || data.items || [];

      function addItem() {
        const input = component.element.querySelector('input');
        if (input.value.trim()) {
          status.items.push(input.value.trim());
          input.value = \\'\\';
          component.refresh();
        }
      }

      function removeItem(index) {
        status.items.splice(index, 1);
        component.refresh();
      }
    ##
    <div class="p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 max-w-md">
      <h3 class="text-lg font-bold mb-4 text-gray-900 dark:text-gray-100">My List</h3>
      <div class="mb-4 flex gap-2">
        <input type="text" class="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-gray-100"
               placeholder="Add an item...">
        <button class="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                data-co-event="##:{click: addItem}##">Add</button>
      </div>
      <ul class="space-y-2">
        ##status.items.forEach((item, index) => {##
          <li class="flex items-center gap-2 p-2 border border-gray-200 dark:border-gray-600 rounded">
            <span class="flex-1 text-gray-700 dark:text-gray-300">##=item##</span>
            <button class="px-2 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-sm"
                    data-co-event="##:{click: () => removeItem(index)}##">✕</button>
          </li>
        ##})##
      </ul>
    </div>
\`);

// Create list component
const itemList = tmpl.item.list({
  items: ['Learn Compomint', 'Build awesome apps']
});

document.body.appendChild(itemList.element);`,interactive:!0,showConsole:!1}],b=dr.page.Tutorial({examples:p});h.innerHTML="",h.appendChild(b.element),window.scrollTo({top:0,behavior:"smooth"})}else y==="home"&&(window.currentPage="home",h.innerHTML="",h.appendChild(window.originalLayout.element),window.scrollTo({top:0,behavior:"smooth"}))};
