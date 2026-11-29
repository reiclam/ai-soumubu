// Hero film control, verbatim from v16 script 2 (tail).
var heroVideo = byId('hero-video');
var motionButton = byId('hero-motion');
var reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
function updateVideoControl(){ motionButton.textContent = heroVideo.paused ? '動画を再生' : '動画を一時停止'; }
function applyMotionPreference(){
  if (reduceMotion.matches) { heroVideo.autoplay = false; heroVideo.pause(); }
  else { heroVideo.autoplay = true; var p = heroVideo.play(); if (p && p.catch) p.catch(updateVideoControl); }
  updateVideoControl();
}
heroVideo.addEventListener('canplay', function(){ motionButton.hidden = false; updateVideoControl(); });
heroVideo.addEventListener('play', updateVideoControl);
heroVideo.addEventListener('pause', updateVideoControl);
heroVideo.addEventListener('error', function(){ heroVideo.hidden = true; motionButton.hidden = true; });
motionButton.addEventListener('click', function(){
  if (heroVideo.paused) { var p = heroVideo.play(); if (p && p.catch) p.catch(updateVideoControl); }
  else heroVideo.pause();
});
if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', applyMotionPreference);
applyMotionPreference();
