(() => {
  const q = [
    {question: 'What is the capital of France?', choices:['Berlin','Madrid','Paris','Rome'], answer:2},
    {question: 'Which planet is known as the Red Planet?', choices:['Venus','Mars','Jupiter','Saturn'], answer:1},
    {question: 'What is 9 × 6?', choices:['54','42','64','48'], answer:0},
    {question: "Who wrote 'Hamlet'?", choices:['Charles Dickens','William Shakespeare','Leo Tolstoy','Mark Twain'], answer:1},
    {question: 'Which language runs in a web browser?', choices:['Python','C#','JavaScript','Swift'], answer:2}
  ];
  const $ = id => document.getElementById(id);
  const total = $("total"), current = $("current"), question = $("question"), choices = $("choices"), next = $("nextBtn"), result = $("result"), quiz = $("quiz"), scoreText = $("scoreText"), retry = $("retryBtn");
  let i=0, s=0, sel=null;
  total.textContent = q.length;
  const render = () => {
    const item = q[i]; current.textContent = i+1; question.textContent = item.question; choices.innerHTML = ''; sel=null; next.disabled=true;
    item.choices.forEach((c,idx)=>{ const b = document.createElement('button'); b.className='choice-btn'; b.textContent=c; b.onclick=()=>{Array.from(choices.children).forEach(x=>x.classList.remove('selected')); b.classList.add('selected'); sel=idx; next.disabled=false}; choices.appendChild(b)});
  };
  next.onclick = () => { if (sel===null) return; if (sel===q[i].answer) s++; if (i<q.length-1) { i++; render() } else { quiz.style.display='none'; result.style.display='block'; scoreText.textContent = `You scored ${s} / ${q.length}` } };
  retry.onclick = () => { i=0; s=0; quiz.style.display='block'; result.style.display='none'; render() };
  document.addEventListener('DOMContentLoaded', render);
})();
