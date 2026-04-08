const lists = document.querySelectorAll('.feature-sub');
const featureBtns = document.querySelectorAll('.feature__link');

featureBtns.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    featureBtns.forEach((btnItem, i) => {
      if (btnItem !== btn) {
        btnItem.classList.remove('feature__link_active');
        lists[i].classList.add('hidden');
      }
    });

    btn.classList.toggle('feature__link_active');
    lists[index].classList.toggle('hidden');
  });
});
