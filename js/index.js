function openPopup() {
  document.getElementById("popup").style.display = "flex";
}
function closePopup() {
  document.getElementById("popup").style.display = "none";
}

  window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    // Wait a little for animation to finish
    setTimeout(() => {
      preloader.style.opacity = '0';
      preloader.style.transition = 'opacity 0.5s ease';
      setTimeout(() => preloader.style.display = 'none', 500);
    }, 2500); // match CSS animation duration
  });