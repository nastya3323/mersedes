const tabsHandlerElems = document.querySelectorAll('[data-tabs-handler]');
const tabsContentElems = document.querySelectorAll('[data-tabs-field]');

console.log(tabsContentElems);

for (const btn of tabsHandlerElems) {
  btn.addEventListener('click', () => {
    tabsHandlerElems.forEach((item) => {
      item.classList.remove('design-list__item_active');
    });

    btn.classList.add('design-list__item_active');

    const tabHandler = btn.dataset.tabsHandler;

    tabsContentElems.forEach((content) => {
      if (content.dataset.tabsField === tabHandler) {
        content.classList.remove('hidden');
      } else {
        content.classList.add('hidden');
      }
    });
  });
}
