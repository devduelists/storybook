import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./Button-oybqwG4v.js";import{n as i,t as a}from"./Banner-DPrV0NkO.js";import{o,t as s}from"./storyAssets-1wDByMIe.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),i(),s(),c=t(),l={title:`Feedback/Banner`,component:a,args:{children:`Your opponent left the room. The duel is saved until they come back.`},argTypes:{tone:{control:`inline-radio`,options:[`info`,`success`,`warning`,`fail`,`danger`]},layout:{control:`inline-radio`,options:[`inline`,`page`]},size:{control:`inline-radio`,options:[void 0,`sm`]}}},u={},d={args:{tone:`warning`,children:`Your deck uses a card banned next month. It still plays until then.`}},f={args:{tone:`danger`,children:`Leaving now forfeits the duel and counts as a loss.`}},p={args:{onDismiss:()=>{}}},m={args:{tone:`fail`,children:`The server refused the deck: it has 61 cards. Remove one, then Save deck.`}},h={args:{tone:`success`,children:`Deck saved.`,onDismiss:()=>{}}},g={args:{tone:`success`,children:`Deck imported.`,actions:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{size:`sm`,children:`Open deck`}),(0,c.jsx)(r,{size:`sm`,variant:`secondary`,children:`Import another`})]})}},_={args:{tone:`fail`,title:`Connection lost.`,children:`The server stopped answering. Check that it is running, then Reconnect.`,actions:(0,c.jsx)(r,{children:`Reconnect`})}},v={args:{size:`sm`,tone:`fail`,children:`A room needs a name. Type one, then Create room.`}},y={parameters:{layout:`fullscreen`},args:{layout:`page`,tone:`fail`,title:`Connection lost.`,children:`The server stopped answering. Check that it is running, then Reconnect.`,actions:(0,c.jsx)(r,{children:`Reconnect`})}},b={parameters:{layout:`fullscreen`},args:{layout:`page`,title:`No saved deck yet.`,children:`Build one in the Deck Builder, or import a list you already have.`,media:(0,c.jsx)(`img`,{src:o,alt:``,width:60,height:90}),actions:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{children:`Build a deck`}),(0,c.jsx)(r,{variant:`secondary`,children:`Import deck`})]})}},x={args:{...b.args,stacked:!0},decorators:[e=>(0,c.jsx)(`div`,{className:`ds:w-[360px]`,children:(0,c.jsx)(e,{})})]},S={parameters:{docs:{story:{inline:!1,iframeHeight:240}}},args:{floating:!0,tone:`success`,children:`Link copied.`,onDismiss:()=>{}}},C=[`Info`,`Warning`,`Danger`,`InfoDismissible`,`ErrorMessage`,`Success`,`SuccessWithActions`,`WithActions`,`Small`,`PageError`,`PageInfoWithMedia`,`PageStacked`,`Floating`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    tone: "warning",
    children: "Your deck uses a card banned next month. It still plays until then.",
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    tone: "danger",
    children: "Leaving now forfeits the duel and counts as a loss.",
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ args: { onDismiss: () => {} } }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    tone: "fail",
    children: "The server refused the deck: it has 61 cards. Remove one, then Save deck.",
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { tone: "success", children: "Deck saved.", onDismiss: () => {} },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    tone: "success",
    children: "Deck imported.",
    actions: (
      <>
        <Button size="sm">Open deck</Button>
        <Button size="sm" variant="secondary">
          Import another
        </Button>
      </>
    ),
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    tone: "fail",
    title: "Connection lost.",
    children: "The server stopped answering. Check that it is running, then Reconnect.",
    actions: <Button>Reconnect</Button>,
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    size: "sm",
    tone: "fail",
    children: "A room needs a name. Type one, then Create room.",
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: { layout: "fullscreen" },
  args: {
    layout: "page",
    tone: "fail",
    title: "Connection lost.",
    children: "The server stopped answering. Check that it is running, then Reconnect.",
    actions: <Button>Reconnect</Button>,
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: { layout: "fullscreen" },
  args: {
    layout: "page",
    title: "No saved deck yet.",
    children: "Build one in the Deck Builder, or import a list you already have.",
    media: <img src={CHARACTER} alt="" width={60} height={90} />,
    actions: (
      <>
        <Button>Build a deck</Button>
        <Button variant="secondary">Import deck</Button>
      </>
    ),
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...PageInfoWithMedia.args,
    stacked: true,
  },
  decorators: [
    (Story) => (
      <div className="ds:w-[360px]">
        <Story />
      </div>
    ),
  ],
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: { docs: { story: { inline: false, iframeHeight: 240 } } },
  args: { floating: true, tone: "success", children: "Link copied.", onDismiss: () => {} },
}`,...S.parameters?.docs?.source}}}})))()}w();export{f as Danger,m as ErrorMessage,S as Floating,u as Info,p as InfoDismissible,y as PageError,b as PageInfoWithMedia,x as PageStacked,v as Small,h as Success,g as SuccessWithActions,d as Warning,_ as WithActions,C as __namedExportsOrder,l as default};