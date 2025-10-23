'use strict';
{
    document.addEventListener("DOMContentLoaded", function () {
        const slides = document.querySelector(".slides");
        const dots = document.querySelectorAll(".dot");
        const slideItems = document.querySelectorAll(".slides div");
        let currentIndex = 0;
        let isTransitioning = false;
        const slideCount = slideItems.length;

        // クローン作成（無限ループ用）
        const firstClone = slideItems[0].cloneNode(true);
        const lastClone = slideItems[slideCount - 1].cloneNode(true);
        slides.appendChild(firstClone);
        slides.insertBefore(lastClone, slides.firstChild);

        const allSlides = document.querySelectorAll(".slides div");
        let index = 1; // 実スライド1番目からスタート
        slides.style.transform = `translateX(-${index * 100}%)`;

        function showSlide(i) {
            if (isTransitioning) return;
            isTransitioning = true;

            slides.style.transition = "transform 0.5s ease";
            slides.style.transform = `translateX(-${i * 100}%)`;

            setTimeout(() => {
                if (i === allSlides.length - 1) {
                    slides.style.transition = "none";
                    index = 1;
                    slides.style.transform = `translateX(-${index * 100}%)`;
                } else if (i === 0) {
                    slides.style.transition = "none";
                    index = slideCount;
                    slides.style.transform = `translateX(-${index * 100}%)`;
                }
                isTransitioning = false;
            }, 500);

            // ドット更新
            dots.forEach(dot => dot.classList.remove("active"));
            dots[(i - 1 + slideCount) % slideCount].classList.add("active");
        }

        function nextSlide() {
            index++;
            showSlide(index);
        }

        setInterval(nextSlide, 3000);

        // ドットクリック
        dots.forEach((dot, dotIndex) => {
            dot.addEventListener("click", () => {
                index = dotIndex + 1;
                showSlide(index);
            });
        });
    });

}

{
    document.addEventListener("DOMContentLoaded", function () {
        const openBtn = document.getElementById("open");
        const closeBtn = document.getElementById("close");
        const menu = document.querySelector(".second-header");

        openBtn.addEventListener("click", () => {
            menu.classList.add("active");
        });

        closeBtn.addEventListener("click", () => {
            menu.classList.remove("active");
        });
    });

}











