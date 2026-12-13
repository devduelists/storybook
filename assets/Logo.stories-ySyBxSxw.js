import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-DclU3Yl9.js";import{n,t as r}from"./Logo-mb2tLdMF.js";var i,a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i=t(),a={title:`Brand/Logo`,component:r,args:{variant:`wordmark`,ground:`dark`},argTypes:{variant:{control:`inline-radio`,options:[`wordmark`,`mark`,`notch-corner`,`notch-seat`]},ground:{control:`inline-radio`,options:[`dark`,`light`]}}},o=[e=>(0,i.jsx)(`div`,{"data-theme":`light`,className:`ds:bg-ground ds:p-24`,children:(0,i.jsx)(e,{})})],s={},c={args:{ground:`light`},decorators:o},l={args:{variant:`mark`}},u={args:{variant:`mark`,ground:`light`},decorators:o},d=[{variant:`wordmark`,label:`Wordmark`},{variant:`mark`,label:`DD mark, app icon and favicon`}],f={parameters:{layout:`fullscreen`},render:()=>(0,i.jsxs)(`div`,{className:`ds:grid ds:grid-cols-2`,children:[[`dark`,`light`].map(e=>(0,i.jsxs)(`section`,{"data-theme":e,className:`ds:flex ds:flex-col ds:gap-32 ds:bg-ground ds:p-32 ds:text-text`,children:[(0,i.jsx)(`p`,{className:`ds:text-heading`,children:e===`dark`?`Dark ground, Ivory ink`:`Light ground, Charcoal ink`}),d.map(({variant:t,label:n})=>(0,i.jsxs)(`figure`,{className:`ds:m-0 ds:flex ds:flex-col ds:gap-12`,children:[(0,i.jsx)(r,{variant:t,ground:e}),(0,i.jsx)(`figcaption`,{className:`ds:text-small ds:text-text-muted`,children:n})]},t)),(0,i.jsxs)(`figure`,{className:`ds:m-0 ds:flex ds:flex-col ds:gap-12`,children:[(0,i.jsx)(`div`,{className:`ds:flex ds:items-end ds:gap-24`,children:[19,38,56,128].map(t=>(0,i.jsx)(r,{variant:`mark`,ground:e,style:{width:t},alt:``},t))}),(0,i.jsx)(`figcaption`,{className:`ds:text-small ds:text-text-muted`,children:`DD mark at 16, 32, 48 and 108px tall`})]})]},e)),(0,i.jsxs)(`section`,{className:`ds:col-span-2 ds:flex ds:items-end ds:gap-32 ds:border-t ds:border-rule-soft ds:bg-ground ds:p-32`,children:[(0,i.jsxs)(`figure`,{className:`ds:m-0 ds:flex ds:flex-col ds:gap-12`,children:[(0,i.jsx)(r,{variant:`notch-corner`}),(0,i.jsx)(`figcaption`,{className:`ds:text-small ds:text-text-muted`,children:`Notch corner`})]}),(0,i.jsxs)(`figure`,{className:`ds:m-0 ds:flex ds:flex-col ds:gap-12`,children:[(0,i.jsx)(r,{variant:`notch-seat`}),(0,i.jsx)(`figcaption`,{className:`ds:text-small ds:text-text-muted`,children:`Notch seat`})]})]})]})},p=[`Wordmark`,`WordmarkOnLight`,`Mark`,`MarkOnLight`,`AllLogos`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source},description:{story:`Ivory ink on a charcoal ground.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ args: { ground: "light" }, decorators: onLight }`,...c.parameters?.docs?.source},description:{story:`Charcoal ink on an ivory ground.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ args: { variant: "mark" } }`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: { variant: "mark", ground: "light" },
  decorators: onLight,
}`,...u.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="ds:grid ds:grid-cols-2">
      {(["dark", "light"] as const).map((ground) => (
        <section
          key={ground}
          data-theme={ground}
          className="ds:flex ds:flex-col ds:gap-32 ds:bg-ground ds:p-32 ds:text-text"
        >
          <p className="ds:text-heading">
            {ground === "dark" ? "Dark ground, Ivory ink" : "Light ground, Charcoal ink"}
          </p>
          {INKS.map(({ variant, label }) => (
            <figure key={variant} className="ds:m-0 ds:flex ds:flex-col ds:gap-12">
              <Logo variant={variant} ground={ground} />
              <figcaption className="ds:text-small ds:text-text-muted">{label}</figcaption>
            </figure>
          ))}
          <figure className="ds:m-0 ds:flex ds:flex-col ds:gap-12">
            <div className="ds:flex ds:items-end ds:gap-24">
              {[19, 38, 56, 128].map((w) => (
                <Logo key={w} variant="mark" ground={ground} style={{ width: w }} alt="" />
              ))}
            </div>
            <figcaption className="ds:text-small ds:text-text-muted">
              DD mark at 16, 32, 48 and 108px tall
            </figcaption>
          </figure>
        </section>
      ))}
      <section className="ds:col-span-2 ds:flex ds:items-end ds:gap-32 ds:border-t ds:border-rule-soft ds:bg-ground ds:p-32">
        <figure className="ds:m-0 ds:flex ds:flex-col ds:gap-12">
          <Logo variant="notch-corner" />
          <figcaption className="ds:text-small ds:text-text-muted">Notch corner</figcaption>
        </figure>
        <figure className="ds:m-0 ds:flex ds:flex-col ds:gap-12">
          <Logo variant="notch-seat" />
          <figcaption className="ds:text-small ds:text-text-muted">Notch seat</figcaption>
        </figure>
      </section>
    </div>
  ),
}`,...f.parameters?.docs?.source},description:{story:`Every brand file on both grounds, the DD mark at its icon sizes, and the notch marks.`,...f.parameters?.docs?.description}}}})))()}m();export{f as AllLogos,l as Mark,u as MarkOnLight,s as Wordmark,c as WordmarkOnLight,p as __namedExportsOrder,a as default};