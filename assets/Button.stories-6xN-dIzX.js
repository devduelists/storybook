import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./Button-oybqwG4v.js";import{n as i,t as a}from"./Panel-D09btlN_.js";var o,s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{i(),n(),o=t(),s={title:`Actions/Button`,component:r,args:{children:`Save deck`},argTypes:{variant:{control:`inline-radio`,options:[`primary`,`secondary`,`accent`,`danger`,`success`,`info`,`warning`,`fail`]},size:{control:`inline-radio`,options:[`xs`,`sm`,`md`,`lg`]}}},c={},l={args:{variant:`secondary`,children:`Cancel`}},u={args:{variant:`accent`,children:`Take a seat`}},d={args:{variant:`danger`,children:`Delete deck`}},f={render:()=>(0,o.jsxs)(`div`,{className:`ds:flex ds:flex-wrap ds:gap-12`,children:[(0,o.jsx)(r,{variant:`info`,children:`Read the rules`}),(0,o.jsx)(r,{variant:`success`,children:`Done`}),(0,o.jsx)(r,{variant:`warning`,children:`Play anyway`}),(0,o.jsx)(r,{variant:`fail`,children:`Try again`}),(0,o.jsx)(r,{variant:`danger`,children:`Delete deck`})]})},p={render:e=>(0,o.jsxs)(`div`,{className:`ds:flex ds:items-center ds:gap-12`,children:[(0,o.jsx)(r,{...e,size:`xs`}),(0,o.jsx)(r,{...e,size:`sm`}),(0,o.jsx)(r,{...e,size:`md`}),(0,o.jsx)(r,{...e,size:`lg`})]})},m={args:{loading:!0,loadingLabel:`Saving…`}},h={render:e=>(0,o.jsxs)(`div`,{className:`ds:flex ds:gap-12`,children:[(0,o.jsx)(r,{...e,disabled:!0}),(0,o.jsx)(r,{...e,variant:`secondary`,disabled:!0}),(0,o.jsx)(r,{...e,variant:`accent`,disabled:!0,children:`Take a seat`})]})},g={args:{href:`#rooms`,variant:`secondary`,children:`See rooms`}},_={render:()=>(0,o.jsx)(`div`,{className:`ds:flex ds:gap-24`,children:[`outline`,`solid`,`silver`].map(e=>(0,o.jsx)(a,{variant:e,title:e,footer:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{children:`Save deck`}),(0,o.jsx)(r,{variant:`secondary`,children:`Cancel`})]})},e))})},v=[`Primary`,`Secondary`,`Accent`,`Danger`,`Tones`,`Sizes`,`Loading`,`Disabled`,`AsLink`,`OnPanels`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ args: { variant: "secondary", children: "Cancel" } }`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{ args: { variant: "accent", children: "Take a seat" } }`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{ args: { variant: "danger", children: "Delete deck" } }`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="ds:flex ds:flex-wrap ds:gap-12">
      <Button variant="info">Read the rules</Button>
      <Button variant="success">Done</Button>
      <Button variant="warning">Play anyway</Button>
      <Button variant="fail">Try again</Button>
      <Button variant="danger">Delete deck</Button>
    </div>
  ),
}`,...f.parameters?.docs?.source},description:{story:"Every tone. `danger` is for an action that cannot be undone; `fail` for the way out of something that went wrong.",...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div className="ds:flex ds:items-center ds:gap-12">
      <Button {...args} size="xs" />
      <Button {...args} size="sm" />
      <Button {...args} size="md" />
      <Button {...args} size="lg" />
    </div>
  ),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ args: { loading: true, loadingLabel: "Saving…" } }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div className="ds:flex ds:gap-12">
      <Button {...args} disabled />
      <Button {...args} variant="secondary" disabled />
      <Button {...args} variant="accent" disabled>
        Take a seat
      </Button>
    </div>
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { href: "#rooms", variant: "secondary", children: "See rooms" },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="ds:flex ds:gap-24">
      {(["outline", "solid", "silver"] as const).map((variant) => (
        <Panel
          key={variant}
          variant={variant}
          title={variant}
          footer={
            <>
              <Button>Save deck</Button>
              <Button variant="secondary">Cancel</Button>
            </>
          }
        />
      ))}
    </div>
  ),
}`,..._.parameters?.docs?.source}}}})))()}y();export{u as Accent,g as AsLink,d as Danger,h as Disabled,m as Loading,_ as OnPanels,c as Primary,l as Secondary,p as Sizes,f as Tones,v as __namedExportsOrder,s as default};