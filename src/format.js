// Render a limited Markdown subset with DOM text nodes, never raw HTML.
function inline(parent,text) {
  const bits=text.split(/(\*\*[^*]+\*\*)/g);
  for(const bit of bits){if(bit.startsWith('**')&&bit.endsWith('**')&&bit.length>4){const b=document.createElement('strong');b.textContent=bit.slice(2,-2);parent.append(b);}else parent.append(document.createTextNode(bit));}
}
export function formatPlan(root, text) {
  root.replaceChildren(); let list=null, kind=null;
  for(const raw of text.split(/\r?\n/)){
    const line=raw.trim(); if(!line){list=null;kind=null;continue;}
    const heading=line.match(/^(#{1,6})\s+(.+)$/);
    const bullet=line.match(/^[-*•]\s+(.+)$/); const number=line.match(/^\d+[.)]\s+(.+)$/);
    if(bullet||number){const k=bullet?'ul':'ol';if(!list||kind!==k){list=document.createElement(k);root.append(list);kind=k;}const li=document.createElement('li');inline(li,(bullet||number)[1]);list.append(li);continue;}
    list=null;kind=null;
    if(/^[-*_]{3,}$/.test(line))continue;
    const node=document.createElement(heading?(heading[1].length<=2?'h2':'h3'):'p');inline(node,heading?heading[2]:line);root.append(node);
  }
}
