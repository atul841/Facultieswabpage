// For each card: create slide elements from data-slides (array), cycle every 3s
    const cards = document.querySelectorAll('.card');
    const allTimers = new Map();

    function setupCard(card, index){
      const slides = JSON.parse(card.getAttribute('data-slides') || '[]');
      const container = card.querySelector('.bg-slides');
      container.innerHTML = '';
      slides.forEach((src,i)=>{
        const el = document.createElement('div');
        el.className = 'bg-slide';
        el.style.backgroundImage = `url(${src})`;
        if(i===0) el.classList.add('show');
        container.appendChild(el);
      });

      let idx = 0;
      const slideEls = container.querySelectorAll('.bg-slide');
      function nextSlide(){
        slideEls[idx].classList.remove('show');
        idx = (idx + 1) % slideEls.length;
        slideEls[idx].classList.add('show');
      }
      // start timer
      const t = setInterval(nextSlide, 3000);
      allTimers.set(card, t);

      // reveal animation (stagger)
      setTimeout(()=>card.classList.add('visible'), 120 * index);
    }

    cards.forEach((c,i)=> setupCard(c,i));

    // global controls
    document.getElementById('pauseAll').addEventListener('click', ()=>{
      allTimers.forEach((t,card)=> clearInterval(t));
      allTimers.clear();
    });
    document.getElementById('playAll').addEventListener('click', ()=>{
      // restart any card that doesn't have a timer
      cards.forEach(card=>{
        if(allTimers.has(card)) return;
        const slideEls = card.querySelectorAll('.bg-slide');
        if(slideEls.length===0) return;
        let idx = Array.from(slideEls).findIndex(s=>s.classList.contains('show'));
        if(idx<0) idx = 0;
        function nextSlide(){
          slideEls[idx].classList.remove('show');
          idx = (idx + 1) % slideEls.length;
          slideEls[idx].classList.add('show');
        }
        const t = setInterval(nextSlide, 3000);
        allTimers.set(card, t);
      });
    });
    // pause animations when tab is hidden for perf
    document.addEventListener('visibilitychange', ()=>{
      if(document.hidden){
        allTimers.forEach((t)=> clearInterval(t)); allTimers.clear();
      } else {
        document.getElementById('playAll').click();
      }
    }); 



    // google trasletesion here that the write here 





  
