const total_pages = $(".carousel-item").length;
const indicators_range = 1;

// Read from url which page should be active
let url = new URL(window.location.href);
let current_page = url.searchParams.get("page") || 1;

if (current_page == "last") { current_page = total_pages }
else if (current_page == "first") { current_page = 1; }
current_page = Number(current_page);

// If the selected page doesn't exist, default to the first page
if ($(`.page-${current_page}`).length == 0) {
  current_page = Number($(".carousel-item").first().attr("class").split("-")[2]);
}
$(`.page-${current_page}`).addClass('active');

$("#main-carousel").on('slid.bs.carousel', function () {
  let new_page = $(".carousel-item").index($(".carousel-item.active")) + 1;
  if (new_page != current_page) {
    current_page = new_page;
    updateIndicators(current_page, total_pages, indicators_range);
  }
});

// TODO: I should probably fix this
// Since some pages don't have indicators, these functions aren't defined nor used so it crashes the script
// Rn I'll just put on some try catch and leave it as is because whatever
// May that not come back to haunt me in the future
// 
//⠀⠀⠀⠀⠀⠀⢀⣠⡶⠖⠛⠉⠉⠉⠉⠉⠛⠲⣦⣄⠀⠀⠀
// ⠀⠀⠀⠀⣤⠖⠋⠁⠀⠀⠀⠀⢀⣴⣿⠛⠙⠛⢷⣤⣈⢿⠀⠀
// ⠀⠀⣴⠋⠀⠀⠀⠀⣀⣤⣶⠶⠚⠛⠁⠀⠀⠀⠀⠀⠀⠀⣿⠀
// ⢀⡟⣠⣶⠖⠛⠉⢁⣠⣴⣶⢶⡄⠀⠺⣯⣭⣭⣭⣿⠿⠗⢸⡆
// ⣾⠀⠀⠀⣴⣞⣉⣈⣿⡿⠛⠁⠀⠀⠀⠀⣻⣦⠶⠛⠉⠙⢿⡇
// ⣿⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣠⣤⠶⠛⠉⠀⠀⠀⠀⠀⡶⢻⠁
// ⣿⠀⠀⠀⠀⠀⠛⠛⠛⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢰⡇⣿⠀
// ⠘⣆⠀⠀⠀⠀⠀⠀⠀⢀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢠⡟⣼⠃⠀
// ⠀⠹⣄⠀⠀⠀⠀⠀⠀⠀⠛⣦⣀⠀⠀⠀⠀⣠⡶⠋⣼⠃⠀⠀
// ⠀⠀⠈⠛⣦⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⡾⠋⠀⠀⠀⠀
// ⠀⠀⠀⠀⠀⠈⠉⠛⠛⠶⣤⣿⣿⣴⣶⠛⠉⠀⠀⠀⠀⠀⠀⠀
// ⠀⠀⠀⠀⠀⠀⠀⠀⠀⣰⠋⢸⠀⠙⢷⡀⠀⠀⠀⠀⠀⠀⠀⠀
// ⠀⠀⠀⠀⠀⠀⠀⠀⣾⠁⠀⢸⠀⠀⠀⠈⢷⡀⠀⠀⠀⠀⠀⠀
// ⠀⠀⠀⠀⠀⠀⢠⡟⠀⠀⠀⢸⡆⠀⠀⠀⠀⠘⢶⡀⠀⠀⠀⠀
// ⠀⠀⠀⠀⠀⣾⠃⠀⠀⠀⠀⠀⣇⠀⠀⠀⠀⠀⠀⠻⡄⠀⠀⠀
// ⠀⠀⠀⢀⡿⠀⠀⠀⠀⠀⠀⣀⣿⣀⣀⣀⣀⣀⣀⡀⢹⣦⣤⠄
// ⢀⣤⣶⣿⣿⣷⣶⠟⠛⠉⠀⠀⢸⡄⠀⠀⠉⠙⠛⠿⣿⣿⣦⢻
// ⠀⣸⠃⢿⠀⠀⠀⠀⠀⠀⠀⠀⠀⡇⠀⠀⠀⠀⠀⠀⠘⣿⠀⠀
try {
  buildIndicators(total_pages);
  updateIndicators(current_page, total_pages, indicators_range);
} catch {}

// Scroll to top on slide change
const carousel = document.getElementById('main-carousel');
carousel.addEventListener('slide.bs.carousel', (event) => { 
  // Adding some delay to it because I guess
  setTimeout(() => { window.scrollTo(0, 0) }, 20);
});


// Import SVGs
Array.from(document.getElementsByClassName("svg")).forEach(el => {
  fetch(el.getAttribute("src"))
    .then(response => response.text())
    .then(data => { 
      el.innerHTML = data;
      if (el.getAttribute("href")) {
        el.addEventListener("click",() => {window.open(el.getAttribute('href'))});
        el.classList.add("hover-shadow")
      }
    })
  });
