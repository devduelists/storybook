import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t}from"./iframe-uql2iKB0.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./Button-oybqwG4v.js";import{n as a,r as o,t as s}from"./Input-CgblQwJ5.js";function c({shut:e=!1}){return(0,d.jsxs)(`svg`,{viewBox:`0 0 20 20`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,"aria-hidden":`true`,children:[(0,d.jsx)(`path`,{d:`M1.5 10S4.5 4.5 10 4.5 18.5 10 18.5 10 15.5 15.5 10 15.5 1.5 10 1.5 10Z`}),(0,d.jsx)(`circle`,{cx:`10`,cy:`10`,r:`2.5`}),e?(0,d.jsx)(`path`,{d:`M3 17 17 3`}):null]})}function l(){let[e,t]=(0,u.useState)(!1);return(0,d.jsx)(s,{label:`Room password`,className:`ds:w-[320px]`,type:e?`text`:`password`,defaultValue:`friday-night`,action:(0,d.jsx)(a,{label:e?`Hide password`:`Show password`,onClick:()=>t(!e),children:(0,d.jsx)(c,{shut:e})})})}var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{u=t(),r(),o(),d=n(),f={title:`Forms/Input`,component:s,args:{label:`Nickname`,placeholder:`friday_dev`,className:`ds:w-[320px]`}},p={},m={args:{hint:`Other players see this name in rooms.`}},h={args:{maxLength:20,defaultValue:`friday`}},g={args:{required:!0}},_={args:{defaultValue:`a`,error:`A nickname needs at least two characters. Type one more, then Save.`}},v={args:{label:`Port`,type:`number`,placeholder:`7911`,min:1,max:65535}},y={args:{label:`Server`,mono:!0,defaultValue:`duel.devduelists.gg:7911`}},b={render:()=>(0,d.jsx)(l,{})},x={render:()=>(0,d.jsxs)(`div`,{className:`ds:flex ds:flex-col ds:gap-24`,children:[(0,d.jsx)(s,{label:`Room code`,mono:!0,readOnly:!0,defaultValue:`FRI-7911`,className:`ds:w-[320px]`,action:(0,d.jsx)(a,{label:`Copy room code`,children:`Copy`})}),(0,d.jsx)(s,{label:`Search cards`,placeholder:`Ash Blossom`,className:`ds:w-[320px]`,action:(0,d.jsx)(i,{size:`xs`,variant:`secondary`,children:`Search`})})]})},S={args:{maxLength:20,defaultValue:`friday`,action:(0,d.jsx)(a,{label:`Clear nickname`,children:`Clear`})}},C={args:{disabled:!0,defaultValue:`FRI-7911`,mono:!0,action:(0,d.jsx)(a,{label:`Copy room code`,children:`Copy`})}},w={args:{disabled:!0,defaultValue:`friday_dev`}},T=[`Default`,`WithHint`,`WithCounter`,`Required`,`WithError`,`NumberType`,`Mono`,`WithIconButton`,`WithWordAndButton`,`WithActionAndCounter`,`DisabledWithAction`,`Disabled`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ args: { hint: "Other players see this name in rooms." } }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ args: { maxLength: 20, defaultValue: "friday" } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { required: true } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: "a",
    error: "A nickname needs at least two characters. Type one more, then Save.",
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { label: "Port", type: "number", placeholder: "7911", min: 1, max: 65535 },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { label: "Server", mono: true, defaultValue: "duel.devduelists.gg:7911" },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ render: () => <PasswordField /> }`,...b.parameters?.docs?.source},description:{story:"`action` with an icon `InputButton`: it toggles what the field shows.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="ds:flex ds:flex-col ds:gap-24">
      <Input
        label="Room code"
        mono
        readOnly
        defaultValue="FRI-7911"
        className="ds:w-[320px]"
        action={<InputButton label="Copy room code">Copy</InputButton>}
      />
      <Input
        label="Search cards"
        placeholder="Ash Blossom"
        className="ds:w-[320px]"
        action={
          <Button size="xs" variant="secondary">
            Search
          </Button>
        }
      />
    </div>
  ),
}`,...x.parameters?.docs?.source},description:{story:"`action` with a short word, and with a small Button.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    maxLength: 20,
    defaultValue: "friday",
    action: <InputButton label="Clear nickname">Clear</InputButton>,
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: "FRI-7911",
    mono: true,
    action: <InputButton label="Copy room code">Copy</InputButton>,
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ args: { disabled: true, defaultValue: "friday_dev" } }`,...w.parameters?.docs?.source}}}})))()}E();export{p as Default,w as Disabled,C as DisabledWithAction,y as Mono,v as NumberType,g as Required,S as WithActionAndCounter,h as WithCounter,_ as WithError,m as WithHint,b as WithIconButton,x as WithWordAndButton,T as __namedExportsOrder,f as default};