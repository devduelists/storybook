import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./cn-BlO0tjwU.js";import{n as i,t as a}from"./Button-oybqwG4v.js";import{r as o,t as s}from"./Seats-CnQIKawG.js";function c({title:e,number:t,state:n=`todo`,doneLabel:i=`Done`,currentLabel:a=`You are here`,action:o,as:c=`li`,children:f,className:p}){let m=n===`done`?i:n===`current`?a:null,h=[t==null?null:`Step ${t}`,m].filter(Boolean).join(` · `);return(0,l.jsxs)(c,{className:r(`ds:m-0 ds:flex ds:list-none ds:gap-16 ds:px-0 ds:py-24`,`ds:border-0 ds:border-b ds:border-rule-soft ds:font-sans ds:text-text`,p),"aria-current":n===`current`?`step`:void 0,children:[(0,l.jsx)(s,{size:`lg`,filled:n===`done`,className:u[n]}),(0,l.jsxs)(`div`,{className:`ds:flex ds:min-w-0 ds:flex-col ds:gap-8`,children:[h?(0,l.jsx)(`p`,{className:d[n],children:h}):null,(0,l.jsx)(`h3`,{className:r(`ds:m-0 ds:text-heading`,u[n]),children:e}),f?(0,l.jsx)(`div`,{className:`ds:max-w-[66ch] ds:text-small ds:leading-[1.5] ds:*:first:mt-0 ds:*:last:mb-0`,children:f}):null,o?(0,l.jsx)(`div`,{className:`ds:mt-8`,children:o}):null]})]})}var l,u,d;function f(){return(f=e((()=>{n(),o(),l=t(),u={todo:`ds:text-text-muted`,current:``,done:``},d={todo:`ds:m-0 ds:font-mono ds:text-mono ds:text-text-muted`,current:`ds:m-0 ds:font-mono ds:text-mono ds:text-text ds:animate-rise`,done:`ds:m-0 ds:font-mono ds:text-mono ds:text-text-muted`}})))()}var p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{i(),f(),p=t(),m={title:`Learning/LessonStep`,component:c,args:{number:2,title:`Take a seat`,children:(0,p.jsx)(`p`,{children:`Pick a room with a free seat. The empty seat is the invitation.`})},argTypes:{state:{control:`inline-radio`,options:[`todo`,`current`,`done`]}},decorators:[e=>(0,p.jsx)(`ol`,{className:`ds:m-0 ds:w-[480px] ds:p-0`,children:(0,p.jsx)(e,{})})]},h={},g={args:{state:`current`,action:(0,p.jsx)(a,{variant:`secondary`,children:`Start step`})}},_={args:{state:`done`}},v={args:{number:void 0,state:`current`}},y={render:()=>(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(c,{number:1,state:`done`,title:`Read the room list`,children:(0,p.jsx)(`p`,{children:`Every room shows its two seats, its host and one action.`})}),(0,p.jsx)(c,{number:2,state:`current`,title:`Take a seat`,action:(0,p.jsx)(a,{variant:`secondary`,children:`Start step`}),children:(0,p.jsx)(`p`,{children:`Pick a room with a free seat. The empty seat is the invitation.`})}),(0,p.jsx)(c,{number:3,title:`Play your first duel`,children:(0,p.jsx)(`p`,{children:`Bring a deck you know. Nobody keeps score on the first night.`})})]})},b=[`Todo`,`Current`,`Done`,`WithoutNumber`,`APath`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { state: "current", action: <Button variant="secondary">Start step</Button> },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ args: { state: "done" } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ args: { number: undefined, state: "current" } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <>
      <LessonStep number={1} state="done" title="Read the room list">
        <p>Every room shows its two seats, its host and one action.</p>
      </LessonStep>
      <LessonStep
        number={2}
        state="current"
        title="Take a seat"
        action={<Button variant="secondary">Start step</Button>}
      >
        <p>Pick a room with a free seat. The empty seat is the invitation.</p>
      </LessonStep>
      <LessonStep number={3} title="Play your first duel">
        <p>Bring a deck you know. Nobody keeps score on the first night.</p>
      </LessonStep>
    </>
  ),
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as APath,g as Current,_ as Done,h as Todo,v as WithoutNumber,b as __namedExportsOrder,m as default};