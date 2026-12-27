const query=document.getElementById('query');
const groups=Array.from(document.querySelectorAll('#contents ul'));
function filterContents(){
 const term=query.value.trim().toLowerCase();
 let found=false;
 for(const group of groups){
  const first=group.firstElementChild;
  const showGroup=first.textContent.toLowerCase().includes(term);
  let matches=false;
  for(const entry of group.children){
   entry.hidden=!(showGroup||entry.textContent.toLowerCase().includes(term));
   if(!entry.hidden)matches=true;
  }
  group.hidden=!matches;
  if(matches){
   first.hidden=false;
   found=true;
  }
 }
 document.getElementById('empty').hidden=found;
}
query.addEventListener('input',filterContents);
filterContents();
