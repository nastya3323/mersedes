const form = document.querySelector('.form');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  /*
  const formData = new FormData(form);
  const data = {};

  for (const [name, value] of formData) {
    data1[name] = value;
  }
  */

  let data = {};

  for (const { name, value } of form.elements) {
    if (name && !value.trim()) {
      return;
    }

    if (name) {
      data[name] = value;
    }
  }

  fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    body: JSON.stringify(data),
  })
    .then((response) => {
      if (response.status === 200 || response.status === 201) {
        return response.json();
      } else {
        throw new Error(response.status);
      }
    })
    .then(() => {
      console.log('Данные успешно сохранены');
      form.reset();
    })
    .catch((error) => {
      console.error('Произошла ошибка: ', error);
    });
});
