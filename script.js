
window.addEventListener('DOMContentLoaded', () => {

    // 1. 최초 접속 인트로 제어
    const gifImg = document.getElementById('envelopeGif');

    if (gifImg) {
        gifImg.src = "images/intro/envelope_motion.gif?v=" + Date.now();
    }


    // 2. 디데이 연산 함수
    function calculateDDay() {

        const ddayTarget = document.getElementById('ddayCount');

        if (!ddayTarget) return;

        const weddingDate = new Date(2027, 1, 21);
        const today = new Date();

        const todayPure = new Date(
            today.getFullYear(),
            today.getMonth(),
            today.getDate()
        );

        const diffTime = weddingDate.getTime() - todayPure.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays > 0) {
            ddayTarget.textContent = `D-${diffDays}`;
        } else if (diffDays === 0) {
            ddayTarget.textContent = "Today";
        } else {
            ddayTarget.textContent = `+${Math.abs(diffDays)}`;
        }
    }

    calculateDDay();


    // 3. Baby 섹션 애니메이션 관리
    const babySection = document.getElementById('baby');

    if (babySection) {

        const coupleContainer = babySection.querySelector('.couple-container');
        const jonghwaTxt = babySection.querySelector('.jonghwa-txt');
        const jinheeTxt = babySection.querySelector('.jinhee-txt');

        const jonghwaSrc = jonghwaTxt ? jonghwaTxt.src : '';
        const jinheeSrc = jinheeTxt ? jinheeTxt.src : '';

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    if (coupleContainer) {
                        coupleContainer.classList.add('animate');
                    }

                    setTimeout(() => {

                        if (jonghwaTxt) {
                            jonghwaTxt.style.opacity = '1';
                            jonghwaTxt.src = jonghwaSrc + '?v=' + Date.now();
                        }

                    }, 1500);


                    setTimeout(() => {

                        if (jinheeTxt) {
                            jinheeTxt.style.opacity = '1';
                            jinheeTxt.src = jinheeSrc + '?v=' + Date.now();
                        }

                    }, 3300);

                    observer.unobserve(babySection);
                }

            });

        }, {
            threshold: 0.5
        });

        observer.observe(babySection);
    }


    // 4. 스크롤 제어 로직
    let isScrolling = false;

    window.addEventListener('wheel', (e) => {

        if (isScrolling) return;

        const intro = document.getElementById('intro');
        const baby = document.getElementById('baby');

        if (!intro || !baby) return;

        const scrollY = window.scrollY;
        const introHeight = intro.offsetHeight;

        if (e.deltaY > 0 && scrollY < introHeight) {

            e.preventDefault();

            isScrolling = true;

            window.scrollTo({
                top: baby.offsetTop,
                behavior: 'smooth'
            });

            setTimeout(() => {
                isScrolling = false;
            }, 800);

        } else if (e.deltaY < 0 && scrollY > 0 && scrollY < introHeight) {

            e.preventDefault();

            isScrolling = true;

            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });

            setTimeout(() => {
                isScrolling = false;
            }, 800);
        }

    }, {
        passive: false
    });

});


// 5. 공통 기능 함수

function toggleAccordion(headerElement) {

    const card = headerElement.parentElement;
    const content = headerElement.nextElementSibling;

    if (card.classList.contains('is-active')) {

        card.classList.remove('is-active');
        content.style.maxHeight = null;

    } else {

        card.classList.add('is-active');
        content.style.maxHeight = content.scrollHeight + "px";
    }
}


function copyAccount(text, message = "복사되었습니다.") {

    navigator.clipboard.writeText(text).then(() => {

        const toast = document.getElementById('toastMessage');

        if (toast) {

            toast.textContent = message;
            toast.classList.add('show');

            setTimeout(() => {
                toast.classList.remove('show');
            }, 2000);
        }

    });
}



// 6. Married Motion 애니메이션

document.addEventListener("DOMContentLoaded", function () {

    const motionSection = document.querySelector("#marriedMotion");

    if (!motionSection) return;

    motionSection.classList.remove("is-visible");

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                motionSection.classList.add("is-visible");

                observer.unobserve(motionSection);
            }

        });

    }, {
        threshold: 0,
        rootMargin: "0px 0px -20% 0px"
    });

    observer.observe(motionSection);

});




/* =========================================
   7. WEDDING GALLERY
   Slick Slider + 모바일 스와이프 개선
========================================= */

const galleryPhotos = [
    "image/gallery/01.png",
    "image/gallery/02.png",
    "image/gallery/05.png",
    "image/gallery/08.png",
    "image/gallery/09.png",
    "image/gallery/10.png",
    "image/gallery/24.png",
    "image/gallery/11.png",
    "image/gallery/12.png",
    "image/gallery/25.png",
    "image/gallery/13.png",
    "image/gallery/14.png",    
    "image/gallery/22.png",
    //"image/gallery/15.png",
    "image/gallery/17.png",
    "image/gallery/16.png",
    "image/gallery/18.png",
    "image/gallery/23.png",
    "image/gallery/19.png",
    "image/gallery/20.png",
    "image/gallery/21.png"
];

document.addEventListener("DOMContentLoaded", function () {

    const galleryGrid = document.getElementById("galleryGrid");
    const galleryViewport = document.getElementById("galleryViewport");
    const galleryCount = document.getElementById("galleryCount");
    const galleryPrev = document.getElementById("galleryPrev");
    const galleryNext = document.getElementById("galleryNext");

    if (
        !galleryGrid ||
        !galleryViewport ||
        typeof jQuery === "undefined" ||
        !jQuery.fn.slick
    ) {
        console.error("갤러리 또는 Slick Slider를 불러오지 못했습니다.");
        return;
    }

    const $gallery = jQuery(galleryGrid);
    const totalPhotos = galleryPhotos.length;

    // 사진 번호 표시
    function updateGalleryCount(index) {

        if (!galleryCount) return;

        const current = String(index + 1).padStart(2, "0");
        const total = String(totalPhotos).padStart(2, "0");

        galleryCount.textContent = current + " / " + total;
    }

    // 사진 생성
    galleryPhotos.forEach(function (src, index) {

        const slide = document.createElement("div");
        slide.className = "gallery-slide";

        const button = document.createElement("button");
        button.type = "button";
        button.className = "gallery-item";

        const img = document.createElement("img");
        img.src = src;
        img.alt = "웨딩 사진 " + (index + 1);
        img.draggable = false;
        img.decoding = "async";
        img.loading = index < 3 ? "eager" : "lazy";

        img.onerror = function () {
            console.error("사진 파일을 찾을 수 없습니다:", src);
        };

        button.appendChild(img);
        slide.appendChild(button);
        galleryGrid.appendChild(slide);
    });

    // Slick 초기화
    $gallery.slick({

        slidesToShow: 1,
        slidesToScroll: 1,

        infinite: true,

        // 기본 터치 이벤트는 사용하지 않고 별도 제스처로 처리
        swipe: false,
        touchMove: false,
        draggable: false,

        arrows: false,
        dots: false,

        // 슬라이드 움직임
        speed: 400,
        cssEase: "cubic-bezier(0.22, 0.61, 0.36, 1)",

        // 사진 높이 변화로 인한 화면 흔들림 방지
        adaptiveHeight: false,

        waitForAnimate: true,
        pauseOnFocus: false,
        pauseOnHover: false,
        rows: 0,
        initialSlide: 0
    });

    // 슬라이드 변경 시 번호 업데이트
    $gallery.on("afterChange", function (event, slick, currentSlide) {
        updateGalleryCount(currentSlide);
    });

    // 좌우 버튼
    if (galleryPrev) {
        galleryPrev.addEventListener("click", function () {
            $gallery.slick("slickPrev");
        });
    }

    if (galleryNext) {
        galleryNext.addEventListener("click", function () {
            $gallery.slick("slickNext");
        });
    }

    // 모바일 터치 방향 판정
    const swipeArea = galleryViewport.querySelector(".slick-list");

    if (swipeArea) {

        let startX = 0;
        let startY = 0;

        let moveX = 0;
        let moveY = 0;

        let touchAxis = null;
        let isTouching = false;

        const directionThreshold = 8;
        const swipeThreshold = 40;

        // 터치 시작
        swipeArea.addEventListener("touchstart", function (e) {

            if (e.touches.length !== 1) {
                isTouching = false;
                return;
            }

            const touch = e.touches[0];

            startX = touch.clientX;
            startY = touch.clientY;

            moveX = 0;
            moveY = 0;

            touchAxis = null;
            isTouching = true;

        }, {
            passive: true
        });

        // 터치 이동
        swipeArea.addEventListener("touchmove", function (e) {

            if (!isTouching || e.touches.length !== 1) return;

            const touch = e.touches[0];

            moveX = touch.clientX - startX;
            moveY = touch.clientY - startY;

            const absX = Math.abs(moveX);
            const absY = Math.abs(moveY);

            // 처음 움직이는 방향 판정
            if (touchAxis === null) {

                if (
                    absX < directionThreshold &&
                    absY < directionThreshold
                ) {
                    return;
                }

                if (absX > absY * 1.15) {
                    touchAxis = "horizontal";
                } else if (absY > absX * 1.15) {
                    touchAxis = "vertical";
                } else {
                    return;
                }
            }

            // 좌우 제스처일 때만 브라우저 기본 동작 방지
            if (touchAxis === "horizontal") {
                if (e.cancelable) {
                    e.preventDefault();
                }
            }

        }, {
            passive: false
        });

        // 터치 종료
        swipeArea.addEventListener("touchend", function () {

            if (!isTouching) return;

            isTouching = false;

            // 좌우로 움직인 경우에만 슬라이드 이동
            if (touchAxis === "horizontal") {

                if (Math.abs(moveX) >= swipeThreshold) {

                    if (moveX < 0) {
                        $gallery.slick("slickNext");
                    } else {
                        $gallery.slick("slickPrev");
                    }
                }
            }

            touchAxis = null;

        }, {
            passive: true
        });

        // 터치 취소
        swipeArea.addEventListener("touchcancel", function () {

            isTouching = false;
            touchAxis = null;

        }, {
            passive: true
        });
    }

    // 최초 번호 표시
    updateGalleryCount(0);

    // 이미지 로딩 후 Slick 위치 재계산
    $gallery.find("img").on("load", function () {

        if ($gallery.hasClass("slick-initialized")) {
            $gallery.slick("setPosition");
        }

    });

});




/* =========================================
   8. FOOTER ENDING MESSAGE
   스크롤 도달 시 마지막 감사 인사 등장
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const endingMessage = document.querySelector(".footer-ending-message");

    if (!endingMessage) return;

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                endingMessage.classList.add("is-visible");

                observer.unobserve(endingMessage);
            }

        });

    }, {
        threshold: 1
    });

    observer.observe(endingMessage);

});



/* =========================================
   9. INTRO BACKGROUND ZOOM
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const intro = document.getElementById("intro");

    if (!intro) return;


    function updateIntroBackground() {

        const rect = intro.getBoundingClientRect();

        const progress = Math.min(
            Math.max(-rect.top / intro.offsetHeight, 0),
            1
        );

        const scale = 1 + progress * 0.06;

        intro.style.setProperty("--intro-bg-scale", scale);

    }


    window.addEventListener("scroll", updateIntroBackground, {
        passive: true
    });

    window.addEventListener("resize", updateIntroBackground);

    updateIntroBackground();

});
