import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./cn-BlO0tjwU.js";import{n as i,t as a}from"./dist-CaXNyfKZ.js";import{n as o,t as s}from"./Button-oybqwG4v.js";import{a as c,n as l,t as u}from"./storyAssets-1wDByMIe.js";import{n as d,r as f}from"./Seats-CnQIKawG.js";function p({name:e,host:t,taken:n=0,total:i=2,status:a=`open`,avatars:o,note:c,joining:l=!1,disabled:u,onJoin:f,layout:p=`card`,skeleton:m=!1,actionLabel:y=`Take a seat`,loadingLabel:x=`Joining…`,fullLabel:T=`Full`,duelLabel:E=`In a duel`,as:D=`li`,className:O}){let k=p===`row`;if(m)return(0,h.jsxs)(D,{className:r(g({layout:p,state:`skeleton`}),O),"aria-hidden":`true`,children:[(0,h.jsx)(`div`,{className:_[p],children:(0,h.jsx)(d,{size:`lg`,taken:i,total:i,hideCount:!0,className:`ds:text-rule-soft ds:animate-breathe`})}),(0,h.jsxs)(`div`,{className:v[p],children:[(0,h.jsx)(`span`,{className:r(w,`ds:w-[80%]`)}),(0,h.jsx)(`span`,{className:r(w,`ds:w-[35%]`)})]}),(0,h.jsx)(`div`,{className:S[p]})]});let A=!!c,j=a===`open`&&n<i&&!A,M=c||(a===`duel`?E:a===`full`||n>=i?T:null),N=typeof e==`string`||typeof e==`number`?`${y} in ${e}`:void 0;return(0,h.jsxs)(D,{className:r(g({layout:p,state:j?`open`:`closed`,noted:A}),O),children:[(0,h.jsx)(`div`,{className:_[p],children:(0,h.jsx)(d,{size:`lg`,taken:n,total:i,avatars:o,hideCount:k})}),(0,h.jsxs)(`div`,{className:v[p],children:[(0,h.jsx)(`h3`,{className:`ds:m-0 ds:text-body ds:leading-[1.3] ds:font-semibold ds:text-balance ds:wrap-anywhere`,children:e}),(0,h.jsxs)(`p`,{className:b[p],children:[k?(0,h.jsx)(`span`,{className:`ds:sr-only`,children:`Hosted by `}):`Hosted by `,(0,h.jsx)(`b`,{className:r(`ds:font-mono ds:font-normal`,j?`ds:text-text`:`ds:text-current`),children:t}),k?(0,h.jsx)(`span`,{className:`ds:font-mono`,"aria-hidden":`true`,children:`${n}/${i}`}):null]})]}),(0,h.jsx)(`div`,{className:S[k&&A?`rowNoted`:p],children:j?(0,h.jsx)(s,{variant:`secondary`,size:k?`sm`:`md`,fullWidth:!0,loading:l,loadingLabel:x,disabled:u,onClick:f,"aria-label":N,children:y}):(0,h.jsx)(`p`,{className:r(C[p],A&&`ds:text-text`),role:A?`status`:void 0,children:M})})]})}function m({variant:e,className:t,children:n,...i}){return(0,h.jsx)(`ul`,{...i,className:r(T({variant:e}),t),children:n})}var h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{i(),n(),o(),f(),h=t(),g=a([`ds:m-0 ds:box-border ds:flex ds:min-w-0 ds:list-none`,`ds:rounded-0 ds:border ds:bg-ground ds:font-sans`],{variants:{layout:{card:`ds:flex-col ds:gap-16 ds:p-20`,row:`ds:flex-row ds:items-center ds:gap-12 ds:p-12`},state:{open:`ds:border-text ds:text-text`,closed:`ds:border-text-muted ds:text-text-muted`,skeleton:`ds:border-rule-soft ds:text-text`},noted:{true:``,false:``}},compoundVariants:[{layout:`row`,noted:!0,className:`ds:flex-wrap`}],defaultVariants:{layout:`card`,state:`open`,noted:!1}}),_={card:`ds:flex ds:items-start ds:justify-between ds:gap-12`,row:`ds:flex ds:flex-none ds:items-start ds:justify-between ds:gap-12`},v={card:`ds:flex ds:min-w-0 ds:flex-col ds:gap-4`,row:`ds:flex ds:min-w-0 ds:flex-auto ds:flex-col ds:gap-4`},y=`ds:m-0 ds:text-mono ds:leading-[1.45] ds:text-text-muted ds:wrap-anywhere`,b={card:y,row:`${y} ds:flex ds:flex-wrap ds:gap-x-8`},x=`ds:flex ds:items-center`,S={card:`${x} ds:mt-auto ds:min-h-touch-min`,row:[x,`ds:mt-0 ds:min-h-touch-min ds:shrink-0 ds:grow-0 ds:basis-row-action-w`,`ds:*:data-[slot=button]:min-h-touch-min ds:*:data-[slot=button]:px-4`].join(` `),rowNoted:`${x} ds:mt-0 ds:min-h-0 ds:grow ds:shrink ds:basis-full`},C={card:`ds:m-0 ds:text-small ds:leading-[1.4]`,row:`ds:m-0 ds:text-mono ds:leading-[1.4]`},w=`ds:block ds:h-12 ds:bg-rule-soft ds:animate-breathe`,T=a(`ds:m-0 ds:grid ds:list-none ds:p-0`,{variants:{variant:{cards:`ds:grid-cols-[repeat(auto-fill,minmax(calc(var(--space-70)*4),1fr))] ds:gap-16`,rows:`ds:grid-cols-[minmax(0,1fr)] ds:gap-8`}},defaultVariants:{variant:`cards`}})})))()}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{E(),u(),D=t(),O={title:`Rooms/RoomCard`,component:p,args:{name:`Friday night locals`,host:`friday_dev`,taken:1,avatars:[l]},argTypes:{status:{control:`inline-radio`,options:[`open`,`full`,`duel`]},layout:{control:`inline-radio`,options:[`card`,`row`]}},decorators:[(e,{args:t,parameters:n})=>n.ownList?(0,D.jsx)(e,{}):(0,D.jsx)(m,{variant:t.layout===`row`?`rows`:`cards`,className:t.layout===`row`?`ds:w-[360px]`:`ds:w-[300px]`,children:(0,D.jsx)(e,{})})]},k={},A={args:{joining:!0}},j={args:{disabled:!0}},M={args:{taken:2,status:`full`,avatars:[l,c]}},N={args:{taken:2,status:`duel`,avatars:[l,c]}},P={args:{note:`Someone took that seat first. Try another room.`}},F={args:{skeleton:!0}},I={args:{name:`Branded Despia mirror, best of three`,host:`a_very_long_handle_from_the_ladder`}},L={args:{layout:`row`}},R={args:{layout:`row`,note:`Someone took that seat first. Try another room.`}},z={parameters:{ownList:!0},render:()=>(0,D.jsxs)(m,{className:`ds:w-[640px]`,children:[(0,D.jsx)(p,{name:`Friday night locals`,host:`friday_dev`,taken:1,avatars:[l]}),(0,D.jsx)(p,{name:`Snake-Eye testing`,host:`loop`,taken:2,status:`duel`,avatars:[l,c]}),(0,D.jsx)(p,{name:`Tenpai ladder`,host:`patch`,taken:2,status:`full`,avatars:[c]}),(0,D.jsx)(p,{name:`Branded Despia`,host:`mika`,taken:0}),(0,D.jsx)(p,{name:`Loading`,host:``,taken:0,skeleton:!0}),(0,D.jsx)(p,{name:`Loading`,host:``,taken:0,skeleton:!0})]})},B={parameters:{ownList:!0},render:()=>(0,D.jsxs)(m,{variant:`rows`,className:`ds:w-[343px]`,children:[(0,D.jsx)(p,{layout:`row`,name:`Friday night locals`,host:`friday_dev`,taken:1,avatars:[l]}),(0,D.jsx)(p,{layout:`row`,name:`Snake-Eye testing`,host:`loop`,taken:2,status:`duel`}),(0,D.jsx)(p,{layout:`row`,name:`Tenpai ladder`,host:`patch`,taken:1,note:`That room filled up.`}),(0,D.jsx)(p,{layout:`row`,name:`Loading`,host:``,taken:0,skeleton:!0})]})},V=[`Open`,`Joining`,`Disabled`,`Full`,`InADuel`,`Refused`,`Skeleton`,`LongName`,`Row`,`RowRefused`,`Grid`,`RowsOnAPhone`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{ args: { joining: true } }`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ args: { disabled: true } }`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{ args: { taken: 2, status: "full", avatars: [LOOP, PATCH] } }`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{ args: { taken: 2, status: "duel", avatars: [LOOP, PATCH] } }`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{ args: { note: "Someone took that seat first. Try another room." } }`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{ args: { skeleton: true } }`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    name: "Branded Despia mirror, best of three",
    host: "a_very_long_handle_from_the_ladder",
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{ args: { layout: "row" } }`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: { layout: "row", note: "Someone took that seat first. Try another room." },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  parameters: { ownList: true },
  render: () => (
    <RoomGrid className="ds:w-[640px]">
      <RoomCard name="Friday night locals" host="friday_dev" taken={1} avatars={[LOOP]} />
      <RoomCard
        name="Snake-Eye testing"
        host="loop"
        taken={2}
        status="duel"
        avatars={[LOOP, PATCH]}
      />
      <RoomCard name="Tenpai ladder" host="patch" taken={2} status="full" avatars={[PATCH]} />
      <RoomCard name="Branded Despia" host="mika" taken={0} />
      <RoomCard name="Loading" host="" taken={0} skeleton />
      <RoomCard name="Loading" host="" taken={0} skeleton />
    </RoomGrid>
  ),
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  parameters: { ownList: true },
  render: () => (
    <RoomGrid variant="rows" className="ds:w-[343px]">
      <RoomCard
        layout="row"
        name="Friday night locals"
        host="friday_dev"
        taken={1}
        avatars={[LOOP]}
      />
      <RoomCard layout="row" name="Snake-Eye testing" host="loop" taken={2} status="duel" />
      <RoomCard
        layout="row"
        name="Tenpai ladder"
        host="patch"
        taken={1}
        note="That room filled up."
      />
      <RoomCard layout="row" name="Loading" host="" taken={0} skeleton />
    </RoomGrid>
  ),
}`,...B.parameters?.docs?.source}}}})))()}H();export{j as Disabled,M as Full,z as Grid,N as InADuel,A as Joining,I as LongName,k as Open,P as Refused,L as Row,R as RowRefused,B as RowsOnAPhone,F as Skeleton,V as __namedExportsOrder,O as default};