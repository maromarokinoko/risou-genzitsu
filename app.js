const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // 画面に入った時：クラスをつける
      entry.target.classList.add('is-visible');
    } else {
      // 画面から消えた時：クラスを外す
      entry.target.classList.remove('is-visible');
    }
  });
}, {
  threshold: 0.2
});

document.querySelectorAll('.fade-in').forEach(el => {
  observer.observe(el);
});