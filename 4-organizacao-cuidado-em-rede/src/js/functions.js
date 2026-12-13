function verifyCheck(questionId, answers, feedbackId) {
  let x = $(`.${questionId}`);
  let ok = true;
  x.each((i, box) => {
    if (box.checked != answers[i]) {
      ok = false;
    }
  })

  let feedback = $(`#${feedbackId}`);
  if (ok) {
    feedback.text("Parabéns!");
    feedback.removeClass("text-terciary-900");
    feedback.removeClass("bg-terciary-400");
    feedback.addClass("text-secondary-900");
    feedback.addClass("bg-secondary-shadow-200");
  } else {
    feedback.text("Não foi dessa vez. Releia o texto e tente novamente.");
    feedback.removeClass("text-secondary-900");
    feedback.removeClass("bg-secondary-shadow-200");
    feedback.addClass("text-terciary-900");
    feedback.addClass("bg-terciary-400");
  }
}

function buildIndicators(total_pages) {
  let indicators = $(".carousel-indicators");
  indicators.children().remove();

  indicators.append(`
    <button type="button" data-bs-target="#main-carousel" data-bs-slide="prev"><img src="../../../assets/icons/prev.svg" alt=""></button>
    <button class="${(1 == current_page) ? 'active' : ''} d-none" type="button" data-bs-target="#main-carousel" data-bs-slide-to="0" aria-label="Slide 1">1</button>
    <button type="button" data-bs-target="#main-carousel" class="disabled d-none">...</button>
  `);

  for (let i = 1; i < total_pages-1; i++) {
    indicators.append(`
      <button class="${(i + 1 == current_page) ? 'active' : ''} d-none" type="button" data-bs-target="#main-carousel" data-bs-slide-to="${i}" aria-label="Slide ${i + 1}">${i + 1}</button>
    `);
  }

  // Go to next page
  indicators.append(`
    <button type="button" data-bs-target="#main-carousel" class="disabled d-none">...</button>
    <button class="${(total_pages == current_page) ? 'active' : ''} d-none" type="button" data-bs-target="#main-carousel" data-bs-slide-to="${total_pages-1}" aria-label="Slide ${total_pages}">${total_pages}</button>
    <button type="button" data-bs-target="#main-carousel" data-bs-slide="next"><img src="../../../assets/icons/next.svg" alt=""></button>
  `);
}

function updateIndicators(current_page, total_pages, range) {
  let indicators = $(".carousel-indicators").children();
  indicators.each((i, btn) => { btn.classList.add("d-none"); });
  indicators[0].classList.remove("d-none");
  indicators[indicators.length - 1].classList.remove("d-none");

  if (current_page <= 2*range+2) {
    // At the beginning, show only first 5 buttons
    // first
    indicators[1].classList.remove("d-none");
    // Next 4 buttons
    for (let i = 0; i <= 2*range+1; i++) { indicators[3+i].classList.remove("d-none"); }
    // elipsis, end
    indicators[indicators.length - 3].classList.remove("d-none");
    indicators[indicators.length - 2].classList.remove("d-none");
  } else if (current_page > total_pages - 2*range-2) {
    // At the end, show only last 5 buttons
    // last
    indicators[indicators.length - 2].classList.remove("d-none");
    // Previous 4 buttons
    for (let i = 0; i <= 2*range+1; i++) { indicators[indicators.length - 4 - i].classList.remove("d-none"); }
    // first, elipsis
    indicators[1].classList.remove("d-none");
    indicators[2].classList.remove("d-none");
  } else {
    // In the middle, show start, elipsis, range, ellipsis, end
    indicators[1].classList.remove("d-none");
    indicators[2].classList.remove("d-none");
    indicators[indicators.length - 3].classList.remove("d-none");
    indicators[indicators.length - 2].classList.remove("d-none");
    for (let i = -range; i <= range; i++) {
      indicators[current_page + i + 1].classList.remove("d-none");
    }
  }
  if (current_page == 1) { indicators[0].classList.add("d-none"); indicators[5+2*range].classList.remove("d-none"); }
  else if (current_page == total_pages) { indicators[indicators.length - 1].classList.add("d-none"); indicators[indicators.length - 6 - 2*range].classList.remove("d-none"); }
}

function buildUp(id, n) {
  let parent = document.getElementById(`build-up-${id}`).children[n-1];
  parent.querySelector("img.click").classList.add('d-none');
  parent.classList.remove('hover-shadow');
  document.getElementById(`build-up-${id}`).children[n].classList.remove('d-none')
}
