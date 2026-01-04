const $ = id => document.getElementById(id);

const textA = $('textA');
const textB = $('textB');
const fileA = $('fileA');
const fileB = $('fileB');
const checkBtn = $('check');
const scoreVal = $('scoreVal');
const cat = $('cat');
const highA = $('highA');
const highB = $('highB');
const resultArea = $('resultArea');

function tokenize(t){
  return t.toLowerCase().replace(/[^\w\s]/g,' ').split(/\s+/).filter(Boolean);
}

function jaccard(a,b){
  const A=new Set(a), B=new Set(b);
  const inter=[...A].filter(x=>B.has(x)).length;
  const uni=new Set([...A,...B]).size||1;
  return inter/uni;
}

function similarity(a,b){
  const ta=tokenize(a);
  const tb=tokenize(b);
  return jaccard(ta,tb);
}

checkBtn.addEventListener('click', ()=>{
  const a=textA.value;
  const b=textB.value;
  if(!a || !b){ alert('Masukkan kedua teks'); return; }

  const sim=similarity(a,b);
  const percent=Math.round(sim*100);

  scoreVal.textContent=percent+'%';
  resultArea.style.display='block';

  if(percent>=60){
    cat.textContent='Mencurigakan';
    cat.style.color='var(--danger)';
  }else if(percent>=30){
    cat.textContent='Mirip';
    cat.style.color='var(--warn)';
  }else{
    cat.textContent='Aman';
    cat.style.color='var(--safe)';
  }

  highA.innerHTML='<div>'+a.substring(0,300)+'...</div>';
  highB.innerHTML='<div>'+b.substring(0,300)+'...</div>';
});
