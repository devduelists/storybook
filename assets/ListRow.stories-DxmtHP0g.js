import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./cn-BlO0tjwU.js";import{n as i,t as a}from"./dist-CaXNyfKZ.js";import{n as o,t as s}from"./Button-oybqwG4v.js";import{n as c,r as l}from"./Seats-CnQIKawG.js";function u({as:e=`li`,lead:t,title:n,meta:i,note:a,action:o,muted:s=!1,fixedAction:c=!1,className:l,children:u,...m}){return(0,d.jsxs)(e,{...m,className:r(f({muted:s}),l),children:[t?(0,d.jsx)(`div`,{className:`ds:flex ds:flex-none ds:items-center`,children:t}):null,(0,d.jsxs)(`div`,{className:`ds:flex ds:min-w-0 ds:flex-auto ds:flex-col ds:gap-4`,children:[(0,d.jsx)(`span`,{className:`ds:line-clamp-3 ds:text-body ds:leading-[1.3] ds:wrap-anywhere`,children:n}),i?(0,d.jsx)(`span`,{className:`ds:flex ds:items-center ds:gap-8 ds:font-mono ds:text-mono ds:text-text-muted`,children:i}):null,a?(0,d.jsx)(`span`,{className:`ds:text-mono ds:leading-[1.4] ds:text-text`,role:`status`,children:a}):null,u]}),o?(0,d.jsx)(`div`,{className:p[c?`fixed`:`auto`],children:o}):null]})}var d,f,p;function m(){return(m=e((()=>{i(),n(),d=t(),f=a([`ds:m-0 ds:box-border ds:flex ds:items-center ds:gap-12 ds:list-none`,`ds:min-h-[calc(var(--touch-min)+var(--space-16))] ds:px-0 ds:py-8`,`ds:border-0 ds:border-b ds:border-rule-soft ds:font-sans`],{variants:{muted:{true:`ds:text-text-muted`,false:`ds:text-text`}},defaultVariants:{muted:!1}}),p={auto:`ds:flex-none`,fixed:`ds:shrink-0 ds:grow-0 ds:basis-row-action-w ds:*:data-[slot=button]:flex ds:*:data-[slot=button]:w-full ds:*:data-[slot=button]:min-h-touch-min ds:*:data-[slot=button]:px-8`}})))()}var h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{o(),l(),m(),h=t(),g={title:`Lists/ListRow`,component:u,args:{title:`Friday night locals`,meta:`Hosted by friday_dev`,action:(0,h.jsx)(s,{variant:`secondary`,children:`Join`})},decorators:[e=>(0,h.jsx)(`ul`,{className:`ds:m-0 ds:w-[360px] ds:p-0`,children:(0,h.jsx)(e,{})})]},_={},v={args:{meta:(0,h.jsxs)(h.Fragment,{children:[`friday_dev `,(0,h.jsx)(c,{taken:1})]})}},y={args:{lead:(0,h.jsx)(c,{size:`lg`,taken:1,hideCount:!0}),fixedAction:!0}},b={args:{fixedAction:!0,action:(0,h.jsx)(s,{variant:`secondary`,size:`sm`,children:`Join`})}},x={args:{fixedAction:!0,action:(0,h.jsx)(s,{variant:`secondary`,size:`sm`,loading:!0,loadingLabel:`Joining…`,children:`Join`})}},S={args:{muted:!0,meta:`Full`,action:void 0}},C={args:{note:`That room filled up. Try another room.`,action:void 0,muted:!0}},w={args:{title:`Branded Despia mirror matches, best of three, side deck allowed, judges on call`}},T={render:()=>(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(u,{title:`Friday night locals`,meta:`friday_dev`,lead:(0,h.jsx)(c,{size:`lg`,taken:1,hideCount:!0}),fixedAction:!0,action:(0,h.jsx)(s,{variant:`secondary`,size:`sm`,children:`Join`})}),(0,h.jsx)(u,{title:`Snake-Eye testing`,meta:`loop · In a duel`,lead:(0,h.jsx)(c,{size:`lg`,taken:2,hideCount:!0}),muted:!0}),(0,h.jsx)(u,{title:`Tenpai ladder`,meta:`patch`,lead:(0,h.jsx)(c,{size:`lg`,taken:0,hideCount:!0}),fixedAction:!0,action:(0,h.jsx)(s,{variant:`secondary`,size:`sm`,children:`Join`})})]})},E=[`Default`,`WithSeatsInMeta`,`WithLead`,`FixedAction`,`Joining`,`Muted`,`WithNote`,`LongTitle`,`AList`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    meta: (
      <>
        friday_dev <Seats taken={1} />
      </>
    ),
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { lead: <Seats size="lg" taken={1} hideCount />, fixedAction: true },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    fixedAction: true,
    action: (
      <Button variant="secondary" size="sm">
        Join
      </Button>
    ),
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    fixedAction: true,
    action: (
      <Button variant="secondary" size="sm" loading loadingLabel="Joining…">
        Join
      </Button>
    ),
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ args: { muted: true, meta: "Full", action: undefined } }`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { note: "That room filled up. Try another room.", action: undefined, muted: true },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Branded Despia mirror matches, best of three, side deck allowed, judges on call",
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => (
    <>
      <ListRow
        title="Friday night locals"
        meta="friday_dev"
        lead={<Seats size="lg" taken={1} hideCount />}
        fixedAction
        action={
          <Button variant="secondary" size="sm">
            Join
          </Button>
        }
      />
      <ListRow
        title="Snake-Eye testing"
        meta="loop · In a duel"
        lead={<Seats size="lg" taken={2} hideCount />}
        muted
      />
      <ListRow
        title="Tenpai ladder"
        meta="patch"
        lead={<Seats size="lg" taken={0} hideCount />}
        fixedAction
        action={
          <Button variant="secondary" size="sm">
            Join
          </Button>
        }
      />
    </>
  ),
}`,...T.parameters?.docs?.source}}}})))()}D();export{T as AList,_ as Default,b as FixedAction,x as Joining,w as LongTitle,S as Muted,y as WithLead,C as WithNote,v as WithSeatsInMeta,E as __namedExportsOrder,g as default};