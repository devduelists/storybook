import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t}from"./iframe-uql2iKB0.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{n as r,t as i}from"./Button-oybqwG4v.js";import{r as a,t as o}from"./ConfirmDialog-BZ79IjmS.js";function s({trigger:e,open:t,onCancel:n,onConfirm:r,...a}){let[s,u]=(0,c.useState)(t);return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(i,{variant:a.tone??(a.danger?`danger`:`primary`),onClick:()=>u(!0),children:e}),(0,l.jsx)(o,{...a,open:s,onCancel:()=>{n(),u(!1)},onConfirm:()=>{r(),a.loading||u(!1)}})]})}var c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{c=t(),r(),a(),l=n(),u={title:`Overlays/ConfirmDialog`,component:o,parameters:{docs:{story:{inline:!1,iframeHeight:420}}},args:{open:!0,title:`Delete Branded Despia?`,children:`This deletes the deck from this browser. You can't undo it.`,confirmLabel:`Delete deck`,tone:`danger`,onConfirm:()=>{},onCancel:()=>{}},render:e=>(0,l.jsx)(s,{...e,trigger:`Delete deck`})},d={},f={args:{tone:void 0,title:`Leave the duel?`,children:`Your opponent wins this duel. The room stays open for a rematch.`,confirmLabel:`Leave duel`},render:e=>(0,l.jsx)(s,{...e,trigger:`Leave duel`})},p={args:{tone:`warning`,title:`Play with a banned card?`,children:`This deck has a card banned next month. Ranked games will refuse it then.`,confirmLabel:`Play anyway`},render:e=>(0,l.jsx)(s,{...e,trigger:`Play anyway`})},m={args:{loading:!0,loadingLabel:`Deleting…`}},h={args:{children:void 0}},g={args:{open:!1}},_=[`Danger`,`NotDestructive`,`Warning`,`Loading`,`TitleOnly`,`Closed`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    tone: undefined,
    title: "Leave the duel?",
    children: "Your opponent wins this duel. The room stays open for a rematch.",
    confirmLabel: "Leave duel",
  },
  render: (args) => <ConfirmDialogDemo {...args} trigger="Leave duel" />,
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    tone: "warning",
    title: "Play with a banned card?",
    children: "This deck has a card banned next month. Ranked games will refuse it then.",
    confirmLabel: "Play anyway",
  },
  render: (args) => <ConfirmDialogDemo {...args} trigger="Play anyway" />,
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ args: { loading: true, loadingLabel: "Deleting…" } }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ args: { children: undefined } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { open: false } }`,...g.parameters?.docs?.source}}}})))()}v();export{g as Closed,d as Danger,m as Loading,f as NotDestructive,h as TitleOnly,p as Warning,_ as __namedExportsOrder,u as default};