const accordionHeader = document.querySelectorAll('.accordion-header');


accordionHeader.forEach((accordion) => {
  accordion.addEventListener('click', () => {
    const content = accordion.nextElementSibling;
    content.classList.toggle('open');
  });
})