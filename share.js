(()=> {
  document.querySelectorAll('.share-panel').forEach(panel=>{
    const url=panel.dataset.url, title=panel.dataset.title, status=panel.querySelector('.share-status');
    const copy=panel.querySelector('[data-copy]'), native=panel.querySelector('[data-native]');
    copy.hidden=false;
    copy.addEventListener('click',async()=>{
      try {
        if(navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(url);
        else {
          const input=document.createElement('textarea'); input.value=url;
          input.setAttribute('readonly',''); input.style.position='fixed'; input.style.left='-9999px';
          document.body.append(input);input.select();const ok=document.execCommand('copy');input.remove();
          if(!ok)throw Error('copy');
        }
        status.textContent='URLをコピーしました。';
      } catch {
        status.textContent='コピーできない場合は、こちらのURLを選択してコピーしてください。';
        const input=panel.querySelector('.share-url'); input.hidden=false;input.focus();input.select();
      }
    });
    if(typeof navigator.share==='function'){
      native.hidden=false;
      native.addEventListener('click',async()=>{
        try{await navigator.share({title,url});}catch(e){if(e.name!=='AbortError')status.textContent='共有できませんでした。URLコピーもご利用いただけます。';}
      });
    }
  });
})();
