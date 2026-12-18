(()=>{
  const root=document.querySelector('#rule-quiz'); if(!root)return;
  const cards=[...root.querySelectorAll('.quiz-card')], progress=root.querySelector('#quiz-progress'), bar=root.querySelector('progress'), result=root.querySelector('#quiz-result'), tally=root.querySelector('#quiz-tally'), retry=root.querySelector('#quiz-retry');
  let index=0,score=0;
  function show(i,focus=true){
    cards.forEach((card,j)=>card.hidden=j!==i);
    result.hidden=true;index=i;
    progress.textContent='第 '+(i+1)+' 問 / 全 '+cards.length+' 問';
    bar.value=i; tally.textContent='正解 '+score+' 問';
    if(focus)cards[i].querySelector('h2').focus();
  }
  function finish(){
    cards.forEach(card=>card.hidden=true);
    progress.textContent='全 '+cards.length+' 問 完了';bar.value=cards.length;
    result.querySelector('.quiz-score').textContent=score+' / '+cards.length;
    result.querySelector('.quiz-result-message').textContent=score===cards.length?'全問正解！ 次の観戦で、ぜひ実際のプレーにも注目してみてください。':score>=Math.ceil(cards.length*0.7)?'よくできました。迷ったルールは観戦ガイドで確認しましょう。':'観戦ガイドを読みながら、もう一度チャレンジしてみましょう。';
    result.hidden=false;result.querySelector('h2').focus();
  }
  cards.forEach((card,i)=>{
    const choices=[...card.querySelectorAll('.quiz-choice')], feedback=card.querySelector('.quiz-feedback'), verdict=card.querySelector('.quiz-verdict'), next=card.querySelector('.quiz-next'), details=card.querySelector('details');
    details.hidden=true;
    choices.forEach((btn,n)=>{
      btn.disabled=false;
      btn.addEventListener('click',()=>{
        if(card.dataset.answered==='true')return;
        card.dataset.answered='true';
        const answer=Number(card.dataset.answer), correct=n===answer;
        if(correct)score++;
        choices.forEach((b,j)=>{b.disabled=true;if(j===answer)b.classList.add('correct');if(j===n&&!correct)b.classList.add('incorrect');});
        verdict.textContent=correct?'正解！':'不正解';
        feedback.hidden=false;next.hidden=false;tally.textContent='正解 '+score+' 問';bar.value=i+1;
        verdict.focus();
      });
    });
    next.addEventListener('click',()=>{if(card.dataset.answered!=='true')return;if(i+1<cards.length)show(i+1);else finish();});
  });
  retry.addEventListener('click',()=>{
    score=0;cards.forEach(card=>{
      delete card.dataset.answered;
      card.querySelectorAll('.quiz-choice').forEach(b=>{b.disabled=false;b.classList.remove('correct','incorrect');});
      card.querySelector('.quiz-feedback').hidden=true;card.querySelector('.quiz-next').hidden=true;
    });show(0);
  });
  root.querySelector('.quiz-status').hidden=false;show(0,false);
})();
