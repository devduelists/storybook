import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./CodeSample-BqXkdIxT.js";var r,i,a,o,s,c,l;function u(){return(u=e((()=>{t(),r={title:`Learning/CodeSample`,component:n,args:{code:`// an object groups values under names
const card = {
  name: "Ember Wyrm",
  type: "Dragon",
  attack: 1800,
  defense: 1200,
};`,language:`JavaScript`,card:{name:`Ember Wyrm`,type:`Dragon / Effect`,text:`When this card is summoned, draw one card.`,stats:`ATK 1800 / DEF 1200`},children:`The card's name, type and numbers become the object's keys and values.`,className:`ds:max-w-[720px]`}},i={},a={args:{card:{name:`Ember Wyrm`}}},o={args:{card:void 0}},s={args:{card:void 0,children:void 0}},c={args:{card:void 0,codeLabel:`A deck as an array of cards`,code:Array.from({length:30},(e,t)=>`deck.push({ name: "Card ${t+1}", copies: 1 });`).join(`
`),children:`An array keeps cards in order. The block scrolls; focus it and use the arrow keys.`}},l=[`WithCard`,`CardNameOnly`,`Plain`,`WithoutCaption`,`LongCode`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{ args: { card: { name: "Ember Wyrm" } } }`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: { card: undefined } }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ args: { card: undefined, children: undefined } }`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    card: undefined,
    codeLabel: "A deck as an array of cards",
    code: Array.from(
      { length: 30 },
      (_, i) => \`deck.push({ name: "Card \${i + 1}", copies: 1 });\`,
    ).join("\\n"),
    children: "An array keeps cards in order. The block scrolls; focus it and use the arrow keys.",
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{a as CardNameOnly,c as LongCode,o as Plain,i as WithCard,s as WithoutCaption,l as __namedExportsOrder,r as default};