import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";var n,r,i,a;function o(){return(o=e((()=>{n=[`dd-charcoal`,`dd-ivory`,`dd-silver`,`dd-lime`,`dd-yellow`,`dd-ink`,`dd-graphite`],r=[`ground`,`text`,`text-muted`,`rule-soft`,`focus`,`danger`,`warning`,`on-warning`,`scrim`,`surface-alt`,`on-surface-alt`,`surface-inset`,`on-surface-inset`,`accent`,`accent-alt`,`on-accent`],i=[4,6,8,12,16,20,24,28,40,48,70],a=[`display`,`headline`,`lead`,`title`,`heading`,`body`,`small`,`mono`,`dense`,`caption`,`stat`]})))()}function s({name:e}){return(0,c.jsxs)(`li`,{className:`ds:flex ds:items-center ds:gap-12 ds:font-mono ds:text-mono`,children:[(0,c.jsx)(`span`,{className:`ds:block ds:size-control-md ds:border ds:border-rule-soft`,style:{background:`var(--${e})`}}),e]})}var c,l,u,d,f,p,m;function h(){return(h=e((()=>{o(),c=t(),l={title:`Foundations/Tokens`,parameters:{layout:`padded`}},u={display:`ds:font-sans ds:text-display`,headline:`ds:font-sans ds:text-headline`,lead:`ds:font-sans ds:text-lead`,title:`ds:font-sans ds:text-title`,heading:`ds:font-sans ds:text-heading`,body:`ds:font-sans ds:text-body`,small:`ds:font-sans ds:text-small`,mono:`ds:font-mono ds:text-mono`,dense:`ds:font-dense ds:text-dense`,caption:`ds:font-dense ds:text-caption`,stat:`ds:font-mono ds:text-stat`},d={render:()=>(0,c.jsxs)(`div`,{className:`ds:flex ds:flex-col ds:gap-24 ds:font-sans ds:text-text`,children:[(0,c.jsx)(`h2`,{className:`ds:m-0 ds:text-title`,children:`Roles.`}),(0,c.jsx)(`ul`,{className:`ds:m-0 ds:grid ds:list-none ds:grid-cols-2 ds:gap-12 ds:p-0`,children:r.map(e=>(0,c.jsx)(s,{name:e},e))}),(0,c.jsx)(`h2`,{className:`ds:m-0 ds:text-title`,children:`Brand.`}),(0,c.jsx)(`ul`,{className:`ds:m-0 ds:grid ds:list-none ds:grid-cols-2 ds:gap-12 ds:p-0`,children:n.map(e=>(0,c.jsx)(s,{name:e},e))})]})},f={render:()=>(0,c.jsx)(`ul`,{className:`ds:m-0 ds:flex ds:list-none ds:flex-col ds:gap-24 ds:p-0 ds:text-text`,children:a.map(e=>(0,c.jsxs)(`li`,{className:`ds:flex ds:flex-col ds:gap-6`,children:[(0,c.jsx)(`span`,{className:`ds:font-mono ds:text-mono ds:text-text-muted`,children:e}),(0,c.jsx)(`span`,{className:u[e],children:`Play cards, learn to code.`})]},e))})},p={render:()=>(0,c.jsx)(`ul`,{className:`ds:m-0 ds:flex ds:list-none ds:flex-col ds:gap-8 ds:p-0 ds:font-mono ds:text-mono ds:text-text`,children:i.map(e=>(0,c.jsxs)(`li`,{className:`ds:flex ds:items-center ds:gap-12`,children:[(0,c.jsxs)(`span`,{className:`ds:w-[80px]`,children:[`space-`,e]}),(0,c.jsx)(`span`,{className:`ds:block ds:h-12 ds:bg-text`,style:{width:`var(--space-${e})`}})]},e))})},m=[`Colors`,`Typography`,`Spacing`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="ds:flex ds:flex-col ds:gap-24 ds:font-sans ds:text-text">
      <h2 className="ds:m-0 ds:text-title">Roles.</h2>
      <ul className="ds:m-0 ds:grid ds:list-none ds:grid-cols-2 ds:gap-12 ds:p-0">
        {roleColors.map((name) => (
          <Swatch key={name} name={name} />
        ))}
      </ul>
      <h2 className="ds:m-0 ds:text-title">Brand.</h2>
      <ul className="ds:m-0 ds:grid ds:list-none ds:grid-cols-2 ds:gap-12 ds:p-0">
        {brandColors.map((name) => (
          <Swatch key={name} name={name} />
        ))}
      </ul>
    </div>
  ),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ul className="ds:m-0 ds:flex ds:list-none ds:flex-col ds:gap-24 ds:p-0 ds:text-text">
      {typeStyles.map((style) => (
        <li key={style} className="ds:flex ds:flex-col ds:gap-6">
          <span className="ds:font-mono ds:text-mono ds:text-text-muted">{style}</span>
          <span className={TYPE_CLASS[style]}>Play cards, learn to code.</span>
        </li>
      ))}
    </ul>
  ),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ul className="ds:m-0 ds:flex ds:list-none ds:flex-col ds:gap-8 ds:p-0 ds:font-mono ds:text-mono ds:text-text">
      {spacing.map((step) => (
        <li key={step} className="ds:flex ds:items-center ds:gap-12">
          <span className="ds:w-[80px]">space-{step}</span>
          <span className="ds:block ds:h-12 ds:bg-text" style={{ width: \`var(--space-\${step})\` }} />
        </li>
      ))}
    </ul>
  ),
}`,...p.parameters?.docs?.source}}}})))()}h();export{d as Colors,p as Spacing,f as Typography,m as __namedExportsOrder,l as default};