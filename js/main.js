// ==============================================================
// ハンバーガーメニュー
// ==============================================================
$(function () {
  $(".ham-btn,.sp-menu a").on("click", function () {
    $(".ham-btn,.sp-menu").toggleClass("is-active");
  });
});

// ==============================================================
// ふわっと表示
// ==============================================================

//Intersection Observer
const target = document.querySelectorAll(".target");
const targetArray = Array.prototype.slice.call(target);
const options = {
  root: null,
  rootMargin: "0px 0px -20% 0px",
  threshold: 0,
};

const observer = new IntersectionObserver(callback, options);
targetArray.forEach((tgt) => {
  observer.observe(tgt);
});

function callback(entries) {
  entries.forEach(function (entry, i) {
    const target = entry.target;
    if (entry.isIntersecting) {
      const delay = i * 100;
      setTimeout(function () {
        target.classList.add("is-active");
      }, delay);
      observer.unobserve(target);
    }
    // else {
    //   target.classList.remove('is-active');
    // }
  });
}

const MIN_LOADING_TIME = 3000; // 3秒
const startTime = Date.now();

window.addEventListener("load", () => {
  const loading = document.getElementById("loading");
  const elapsed = Date.now() - startTime;
  const remaining = MIN_LOADING_TIME - elapsed;

  setTimeout(() => {
    loading.style.opacity = "0";
    loading.style.pointerEvents = "none";

    setTimeout(async () => { // async関数に変更
      loading.style.display = "none";

      // アニメーション対象を順番に取得
      // 1. maintext内のbg-wrap
      // 2. maintext2内のbg-wrap (複数)
      const bgWraps = document.querySelectorAll('.maintext .bg-wrap, .maintext2 .bg-wrap');
      const title = document.querySelector(".title");
      const trailerTitle = document.querySelector(".trailer-title");

      // 順番に再生
      for (const wrap of bgWraps) {
        wrap.classList.add("is-animated");
        // 次のアニメーションまでの待機時間（ミリ秒）
        // 完全に終わるのを待つなら1000msだが、少しテンポよくするために調整
        await new Promise(resolve => setTimeout(resolve, 600));
      }

      // 最後にタイトル
      if (title) {
        title.classList.add("is-animated");
      }
      if (trailerTitle) {
        trailerTitle.classList.add("is-animated");
      }
    }, 400);
  }, Math.max(0, remaining));
});
