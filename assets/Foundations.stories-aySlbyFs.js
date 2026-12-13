import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t}from"./iframe-jOu2KuHj.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";var r,i,a,o;function s(){return(s=e((()=>{r=[`dd-charcoal`,`dd-ivory`,`dd-silver`,`dd-lime`,`dd-yellow`,`dd-ink`,`dd-graphite`],i=[`ground`,`text`,`text-muted`,`rule-soft`,`focus`,`danger`,`warning`,`on-warning`,`scrim`,`surface-alt`,`on-surface-alt`,`surface-inset`,`on-surface-inset`,`accent`,`accent-alt`,`on-accent`],a=[4,6,8,12,16,20,24,28,40,48,70],o=[`display`,`headline`,`lead`,`title`,`heading`,`body`,`small`,`mono`,`dense`,`caption`,`stat`]})))()}function c({style:e}){let t=(0,u.useRef)(null),[n,r]=(0,u.useState)(``);return(0,u.useLayoutEffect)(()=>{if(!t.current)return;let e=getComputedStyle(t.current),n=parseFloat(e.fontSize),i=e.lineHeight===`normal`?`normal`:String(+(parseFloat(e.lineHeight)/n).toFixed(2));r(`${n} / ${e.fontWeight} / ${i}`)},[e]),(0,d.jsxs)(`li`,{className:`ds:flex ds:flex-col ds:gap-6`,children:[(0,d.jsxs)(`span`,{className:`ds:flex ds:gap-12 ds:font-mono ds:text-mono ds:text-text-muted`,children:[(0,d.jsx)(`span`,{className:`ds:text-text`,children:e}),(0,d.jsx)(`span`,{children:n})]}),(0,d.jsx)(`span`,{ref:t,className:p[e],children:g.has(e)?h:m})]})}function l({name:e}){let t=(0,u.useRef)(null),[n,r]=(0,u.useState)(``);return(0,u.useLayoutEffect)(()=>{t.current&&r(getComputedStyle(t.current).getPropertyValue(`--${e}`).trim())},[e]),(0,d.jsxs)(`li`,{className:`ds:flex ds:items-center ds:gap-12 ds:font-mono ds:text-mono`,children:[(0,d.jsx)(`span`,{ref:t,className:`ds:block ds:size-control-md ds:shrink-0 ds:border ds:border-rule-soft`,style:{background:`var(--${e})`}}),(0,d.jsxs)(`span`,{className:`ds:flex ds:flex-col`,children:[(0,d.jsx)(`span`,{children:e}),(0,d.jsx)(`span`,{className:`ds:text-text-muted`,children:n})]})]})}var u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{u=t(),s(),d=n(),f={title:`Foundations/Tokens`,parameters:{layout:`padded`}},p={display:`ds:font-sans ds:text-display`,headline:`ds:font-sans ds:text-headline`,lead:`ds:font-sans ds:text-lead`,title:`ds:font-sans ds:text-title`,heading:`ds:font-sans ds:text-heading`,body:`ds:font-sans ds:text-body`,small:`ds:font-sans ds:text-small`,mono:`ds:font-mono ds:text-mono`,dense:`ds:font-dense ds:text-dense`,caption:`ds:font-mono ds:text-caption`,stat:`ds:font-mono ds:text-stat`},m=`Play cards, learn to code.`,h=`8000 LP · 21:04 · room-7f3a`,g=new Set([`mono`,`caption`,`stat`]),_=[`Lime marks the one thing to act on. Two lime elements on one screen means one is wrong.`,`Yellow is a second kind of emphasis, never a warning. Warnings use the amber --warning.`,`There is no success green. Success is a block in the text colour.`],v={render:()=>(0,d.jsxs)(`div`,{className:`ds:flex ds:flex-col ds:gap-24 ds:font-sans ds:text-text`,children:[(0,d.jsx)(`ul`,{className:`ds:m-0 ds:flex ds:list-none ds:flex-col ds:gap-8 ds:p-0 ds:text-small`,children:_.map(e=>(0,d.jsx)(`li`,{children:e},e))}),(0,d.jsx)(`h2`,{className:`ds:m-0 ds:text-title`,children:`Roles.`}),(0,d.jsx)(`div`,{className:`ds:grid ds:grid-cols-2 ds:border ds:border-rule-soft`,children:[`dark`,`light`].map(e=>(0,d.jsxs)(`section`,{"data-theme":e,className:`ds:flex ds:flex-col ds:gap-16 ds:bg-ground ds:p-20 ds:text-text`,children:[(0,d.jsx)(`h3`,{className:`ds:m-0 ds:font-mono ds:text-mono ds:text-text-muted`,children:e}),(0,d.jsx)(`ul`,{className:`ds:m-0 ds:flex ds:list-none ds:flex-col ds:gap-12 ds:p-0`,children:i.map(e=>(0,d.jsx)(l,{name:e},e))})]},e))}),(0,d.jsx)(`h2`,{className:`ds:m-0 ds:text-title`,children:`Brand.`}),(0,d.jsx)(`ul`,{className:`ds:m-0 ds:grid ds:list-none ds:grid-cols-2 ds:gap-12 ds:p-0`,children:r.map(e=>(0,d.jsx)(l,{name:e},e))})]})},y={render:()=>(0,d.jsx)(`ul`,{className:`ds:m-0 ds:flex ds:list-none ds:flex-col ds:gap-24 ds:p-0 ds:text-text`,children:o.map(e=>(0,d.jsx)(c,{style:e},e))})},b={render:()=>(0,d.jsx)(`ul`,{className:`ds:m-0 ds:flex ds:list-none ds:flex-col ds:gap-8 ds:p-0 ds:font-mono ds:text-mono ds:text-text`,children:a.map(e=>(0,d.jsxs)(`li`,{className:`ds:flex ds:items-center ds:gap-12`,children:[(0,d.jsxs)(`span`,{className:`ds:w-[80px]`,children:[`space-`,e]}),(0,d.jsx)(`span`,{className:`ds:block ds:h-12 ds:bg-text`,style:{width:`var(--space-${e})`}})]},e))})},x=[`Colors`,`Typography`,`Spacing`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="ds:flex ds:flex-col ds:gap-24 ds:font-sans ds:text-text">
      <ul className="ds:m-0 ds:flex ds:list-none ds:flex-col ds:gap-8 ds:p-0 ds:text-small">
        {COLOUR_RULES.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ul>
      <h2 className="ds:m-0 ds:text-title">Roles.</h2>
      <div className="ds:grid ds:grid-cols-2 ds:border ds:border-rule-soft">
        {(["dark", "light"] as const).map((theme) => (
          <section
            key={theme}
            data-theme={theme}
            className="ds:flex ds:flex-col ds:gap-16 ds:bg-ground ds:p-20 ds:text-text"
          >
            <h3 className="ds:m-0 ds:font-mono ds:text-mono ds:text-text-muted">{theme}</h3>
            <ul className="ds:m-0 ds:flex ds:list-none ds:flex-col ds:gap-12 ds:p-0">
              {roleColors.map((name) => (
                <Swatch key={name} name={name} />
              ))}
            </ul>
          </section>
        ))}
      </div>
      <h2 className="ds:m-0 ds:text-title">Brand.</h2>
      <ul className="ds:m-0 ds:grid ds:list-none ds:grid-cols-2 ds:gap-12 ds:p-0">
        {brandColors.map((name) => (
          <Swatch key={name} name={name} />
        ))}
      </ul>
    </div>
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ul className="ds:m-0 ds:flex ds:list-none ds:flex-col ds:gap-24 ds:p-0 ds:text-text">
      {typeStyles.map((style) => (
        <Specimen key={style} style={style} />
      ))}
    </ul>
  ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}}})))()}S();export{v as Colors,b as Spacing,y as Typography,x as __namedExportsOrder,f as default};