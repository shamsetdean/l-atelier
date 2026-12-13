/* Mode Scène : applique le thème choisi sur la page d'accueil (mémorisé sur l'appareil) */
(function(){
  try{
    if(localStorage.getItem('atelier-theme')==='scene'){
      document.documentElement.setAttribute('data-theme','scene');
      var m=document.querySelector('meta[name="theme-color"]');
      if(m) m.setAttribute('content','#0B0916');
      else document.addEventListener('DOMContentLoaded',function(){var mm=document.querySelector('meta[name="theme-color"]');if(mm)mm.setAttribute('content','#0B0916');});
    }
  }catch(e){}
})();
