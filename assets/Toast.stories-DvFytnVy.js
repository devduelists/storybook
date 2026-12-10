import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t}from"./iframe-uql2iKB0.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./cn-BlO0tjwU.js";import{n as a,t as o}from"./dist-CaXNyfKZ.js";import{i as s,n as c,r as l,t as u}from"./Button-oybqwG4v.js";import{i as d,n as f,r as p,t as m}from"./tone-LURxCTSY.js";function h(e){return(0,x.jsx)(g,{...e,live:!0})}function g({status:e=`info`,children:t,title:n,action:r,onDismiss:a,className:o,live:s}){let c=p(e),u=n?null:m[c];return(0,x.jsx)(`div`,{role:c===`fail`?`alert`:s?d(c):void 0,"data-status":c,className:i(S({status:c}),o),children:(0,x.jsxs)(l,{value:C[c],children:[(0,x.jsxs)(`div`,{className:`ds:flex ds:min-w-0 ds:flex-1 ds:flex-col ds:gap-4`,children:[n?(0,x.jsx)(`p`,{className:`ds:m-0 ds:text-small ds:leading-[1.3] ds:font-semibold ds:wrap-anywhere`,children:n}):null,(0,x.jsxs)(`p`,{className:`ds:m-0 ds:text-mono ds:leading-[1.4] ds:wrap-anywhere`,children:[u?(0,x.jsx)(`strong`,{className:`ds:font-semibold`,children:u}):null,t]}),r?(0,x.jsx)(`div`,{className:`ds:mt-8 ds:flex ds:flex-wrap ds:gap-8`,children:r}):null]}),a?(0,x.jsx)(`button`,{type:`button`,className:i(`ds:m-0 ds:shrink-0 ds:py-0 ds:px-4 ds:border-0 ds:bg-transparent ds:text-current ds:cursor-pointer`,`ds:min-h-control-xs ds:font-mono ds:text-mono ds:font-normal ds:leading-none`,`ds:underline ds:decoration-1 ds:underline-offset-4 ds:hover:decoration-2`,`ds:focus-visible:focus-outline`,`ds:active:translate-y-px ds:motion-reduce:active:translate-y-0`,`ds:transition-[translate,text-decoration-thickness] ds:duration-(--duration-instant)`,C[c]===`solid`&&`ds:focus-visible:outline-ground`),onClick:a,children:`Dismiss`}):null]})})}function _(){let e=(0,b.use)(E);if(!e)throw Error(`useToast must be used inside a <ToastProvider>.`);return e}function v({entry:e,duration:t,onDismiss:n}){let[r,i]=(0,b.useState)(!1),[a,o]=(0,b.useState)(!1),s=r||a,{id:c,shown:l}=e;return(0,b.useEffect)(()=>{if(t===null||s)return;let e=setTimeout(()=>n(c),t);return()=>clearTimeout(e)},[t,s,c,l,n]),(0,x.jsx)(`div`,{onPointerEnter:()=>i(!0),onPointerLeave:()=>i(!1),onFocus:()=>o(!0),onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||o(!1)},children:(0,x.jsx)(g,{live:!1,status:e.status,title:e.title,action:e.action,onDismiss:()=>n(c),className:`ds:pointer-events-auto ds:animate-rise`,children:e.message})})}function y({children:e,duration:t=5e3,max:n=4,label:r=`Notifications`,className:a}){let[o,s]=(0,b.useState)([]),c=(0,b.useCallback)(e=>{s(t=>e===void 0?[]:t.filter(t=>t.id!==e))},[]),l=(0,b.useMemo)(()=>{let e=(e,t={})=>{let r=t.id??`dd-toast-${++w}`;return s(i=>[...i.filter(e=>e.id!==r),{...t,id:r,message:e,shown:++T}].slice(-n)),r},t=t=>(n,r)=>e(n,{...r,status:t});return Object.assign(e,{info:t(`info`),success:t(`success`),warning:t(`warning`),fail:t(`fail`),danger:t(`danger`),error:t(`fail`),dismiss:c})},[c,n]);return(0,x.jsxs)(E,{value:l,children:[e,(0,x.jsx)(`div`,{role:`region`,"aria-label":r,"aria-live":`polite`,className:i(`ds:pointer-events-none ds:fixed ds:right-24 ds:bottom-24 ds:z-30 ds:box-border`,`ds:flex ds:w-(--dialog-w) ds:max-w-[calc(100vw-var(--space-24)*2)] ds:flex-col ds:gap-8`,`ds:max-tablet:left-20 ds:max-tablet:right-20 ds:max-tablet:w-auto ds:max-tablet:max-w-none`,`ds:max-tablet:bottom-[calc(var(--actionbar-h)+var(--space-16))]`,a),children:o.map(e=>(0,x.jsx)(v,{entry:e,duration:e.duration===void 0?e.status===`fail`||e.status===`error`?null:t:e.duration,onDismiss:c},e.id))})]})}var b,x,S,C,w,T,E;function D(){return(D=e((()=>{b=t(),a(),r(),s(),f(),x=n(),S=o([`ds:m-0 ds:box-border ds:flex ds:w-full ds:items-start ds:gap-16`,`ds:py-12 ds:px-16 ds:border ds:font-sans`],{variants:{status:{info:`ds:border-text ds:bg-ground ds:text-text`,success:`ds:border-text ds:bg-text ds:text-ground`,warning:`ds:border-warning ds:bg-ground ds:text-warning`,fail:`ds:border-danger ds:bg-ground ds:text-danger`,danger:`ds:border-danger ds:bg-danger ds:text-ground`}},defaultVariants:{status:`info`}}),C={info:`ground`,success:`solid`,warning:`ground`,fail:`ground`,danger:`solid`},w=0,T=0,E=(0,b.createContext)(null)})))()}function O(){let e=_();return(0,k.jsxs)(`div`,{className:`ds:flex ds:flex-wrap ds:gap-12`,children:[(0,k.jsx)(u,{variant:`secondary`,onClick:()=>e(`Friday night locals opens in 5 minutes.`),children:`Info`}),(0,k.jsx)(u,{variant:`secondary`,onClick:()=>e.success(`Deck saved.`),children:`Success`}),(0,k.jsx)(u,{variant:`secondary`,onClick:()=>e.warning(`The connection is slow. Moves may take a few seconds.`),children:`Warning`}),(0,k.jsx)(u,{variant:`secondary`,onClick:()=>e.fail(`The server refused the deck: it has 61 cards. Remove one, then Save deck.`),children:`Fail`}),(0,k.jsx)(u,{variant:`secondary`,onClick:()=>e.danger(`Leaving now forfeits the duel.`),children:`Danger`}),(0,k.jsx)(u,{variant:`secondary`,onClick:()=>e.dismiss(),children:`Dismiss all`})]})}var k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{c(),D(),k=n(),A={title:`Feedback/Toast`,component:h,args:{children:`Friday night locals opens in 5 minutes.`,className:`ds:w-dialog-w`},argTypes:{status:{control:`inline-radio`,options:[`info`,`success`,`warning`,`fail`,`danger`]}}},j={},M={args:{status:`success`,children:`Deck saved.`,onDismiss:()=>{}}},N={args:{status:`warning`,children:`The connection is slow. Moves may take a few seconds to show.`,onDismiss:()=>{}}},P={args:{status:`fail`,children:`The server refused the deck: it has 61 cards. Remove one, then Save deck.`,onDismiss:()=>{}}},F={args:{status:`danger`,children:`Leaving now forfeits the duel.`,onDismiss:()=>{}}},I={args:{status:`info`,title:`Card removed.`,children:`Ash Blossom left the side deck.`,action:(0,k.jsx)(u,{size:`sm`,variant:`secondary`,children:`Undo`}),onDismiss:()=>{}}},L={render:()=>(0,k.jsxs)(`div`,{className:`ds:flex ds:w-dialog-w ds:flex-col ds:gap-8`,children:[(0,k.jsx)(h,{status:`info`,children:`Friday night locals opens in 5 minutes.`}),(0,k.jsx)(h,{status:`success`,children:`Deck saved.`}),(0,k.jsx)(h,{status:`warning`,children:`The connection is slow.`}),(0,k.jsx)(h,{status:`fail`,children:`The server refused the deck. Remove one card, then Save deck.`}),(0,k.jsx)(h,{status:`danger`,children:`Leaving now forfeits the duel.`})]})},R={parameters:{layout:`fullscreen`},render:()=>(0,k.jsx)(y,{children:(0,k.jsx)(`div`,{className:`ds:min-h-[420px] ds:p-24`,children:(0,k.jsx)(O,{})})})},z=[`Info`,`Success`,`Warning`,`ErrorMessage`,`Danger`,`WithTitleAndAction`,`AllStatuses`,`WithProvider`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: { status: "success", children: "Deck saved.", onDismiss: () => {} },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    status: "warning",
    children: "The connection is slow. Moves may take a few seconds to show.",
    onDismiss: () => {},
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    status: "fail",
    children: "The server refused the deck: it has 61 cards. Remove one, then Save deck.",
    onDismiss: () => {},
  },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    status: "danger",
    children: "Leaving now forfeits the duel.",
    onDismiss: () => {},
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    status: "info",
    title: "Card removed.",
    children: "Ash Blossom left the side deck.",
    action: (
      <Button size="sm" variant="secondary">
        Undo
      </Button>
    ),
    onDismiss: () => {},
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="ds:flex ds:w-dialog-w ds:flex-col ds:gap-8">
      <Toast status="info">Friday night locals opens in 5 minutes.</Toast>
      <Toast status="success">Deck saved.</Toast>
      <Toast status="warning">The connection is slow.</Toast>
      <Toast status="fail">The server refused the deck. Remove one card, then Save deck.</Toast>
      <Toast status="danger">Leaving now forfeits the duel.</Toast>
    </div>
  ),
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  parameters: { layout: "fullscreen" },
  render: () => (
    <ToastProvider>
      <div className="ds:min-h-[420px] ds:p-24">
        <Triggers />
      </div>
    </ToastProvider>
  ),
}`,...R.parameters?.docs?.source},description:{story:"`useToast()` stacks toasts bottom-right. They leave after 5 seconds; a `fail` stays until dismissed.",...R.parameters?.docs?.description}}}})))()}B();export{L as AllStatuses,F as Danger,P as ErrorMessage,j as Info,M as Success,N as Warning,R as WithProvider,I as WithTitleAndAction,z as __namedExportsOrder,A as default};