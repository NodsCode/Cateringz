let counter1 = 0;
let counter2 = 0;
const promotionSlider = document.getElementById('promotion-slider');
const recommendedSlider = document.getElementById('recommended-slider');
const promotionSlides = promotionSlider.querySelector('.slides');
const recommendedSlides = recommendedSlider.querySelector('.slides');
const promotionImages = promotionSlides.querySelectorAll('img');
const recommendedImages = recommendedSlides.querySelectorAll('img');

setInterval(() => {
    counter1 = (counter1 + 1) % promotionImages.length;
    promotionSlides.style.transform = `translateX(-${counter1 * 100}%)`;
    counter2 = (counter2 + 1) % recommendedImages.length;
    recommendedSlides.style.transform = `translateX(-${counter2 * 100}%)`;
}, 3000);

const manualBtns = document.querySelectorAll('.manual-btn');

manualBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        if (btn.closest('#promotion-slider')) {
            counter1 = index;
            promotionSlides.style.transform = `translateX(-${counter1 * 100}%)`;
        } else if (btn.closest('#recommended-slider')) {
            counter2 = index;
            recommendedSlides.style.transform = `translateX(-${counter2 * 100}%)`;
        }
    });
});