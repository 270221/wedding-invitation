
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
   7. Wedding Gallery
========================================= */

/* =========================================
   7. Wedding Gallery
   무한 반복 슬라이드
========================================= */

const galleryPhotos = [
    "image/gallery/01.png",
    "image/gallery/02.png",
    "image/gallery/03.png",
    //"image/gallery/04.png",
    "image/gallery/05.png",
    //"image/gallery/06.png",
    "image/gallery/07.png",
    "image/gallery/08.png",
    "image/gallery/09.png",
    "image/gallery/10.png",
    "image/gallery/11.png",
    "image/gallery/12.png",
    "image/gallery/13.png",
    "image/gallery/14.png",
    "image/gallery/15.png",
    "image/gallery/16.png",
    "image/gallery/17.png",
    "image/gallery/18.png",
    "image/gallery/19.png",
    "image/gallery/20.png",
    "image/gallery/21.png"
];

document.addEventListener("DOMContentLoaded", function () {

    const galleryViewport = document.getElementById("galleryViewport");
    const galleryGrid = document.getElementById("galleryGrid");
    const galleryCount = document.getElementById("galleryCount");
    const galleryPrev = document.getElementById("galleryPrev");
    const galleryNext = document.getElementById("galleryNext");

    if (!galleryViewport || !galleryGrid) return;

    const totalPhotos = galleryPhotos.length;

    let slidePosition = 1;
    let currentIndex = 0;
    let isMoving = false;
    let touchStartX = 0;

    // 사진 요소 생성
    function createPhoto(src, index, isClone = false) {

        const button = document.createElement("button");
        button.type = "button";
        button.className = "gallery-item";

        if (isClone) {
            button.setAttribute("aria-hidden", "true");
            button.tabIndex = -1;
        }

        const img = document.createElement("img");

        img.src = src;
        img.alt = isClone ? "" : "웨딩 사진 " + (index + 1);
        img.loading = isClone ? "eager" : (index < 3 ? "eager" : "lazy");
        img.draggable = false;

        img.onerror = function () {
            console.error("사진 파일을 찾을 수 없습니다:", src);
        };

        button.appendChild(img);

        return button;
    }

    // 기존 사진 초기화
    galleryGrid.innerHTML = "";

    // 마지막 사진 복제본을 맨 앞에 추가
    galleryGrid.appendChild(
        createPhoto(galleryPhotos[totalPhotos - 1], totalPhotos - 1, true)
    );

    // 실제 사진 추가
    galleryPhotos.forEach(function (src, index) {
        galleryGrid.appendChild(createPhoto(src, index));
    });

    // 첫 번째 사진 복제본을 맨 뒤에 추가
    galleryGrid.appendChild(
        createPhoto(galleryPhotos[0], 0, true)
    );

    // 사진 번호 표시
    function updateCount() {

        if (!galleryCount) return;

        const number = String(currentIndex + 1).padStart(2, "0");
        const total = String(totalPhotos).padStart(2, "0");

        galleryCount.textContent = number + " / " + total;
    }

    // 슬라이드 위치 설정
    function setPosition(animate = true) {

        if (!animate) {
            galleryGrid.style.transition = "none";
        }

        const slideWidth = galleryViewport.clientWidth;

        galleryGrid.style.transform =
            "translate3d(" + (-slideWidth * slidePosition) + "px, 0, 0)";

        if (!animate) {
            void galleryGrid.offsetWidth;
            galleryGrid.style.transition = "";
        }
    }

    // 초기 위치
    setPosition(false);
    updateCount();

    // 다음 / 이전 사진 이동
    function moveSlide(direction) {

        if (isMoving) return;

        isMoving = true;

        slidePosition += direction;

        currentIndex =
            (currentIndex + direction + totalPhotos) % totalPhotos;

        updateCount();
        setPosition(true);
    }

    // 다음 사진
    function nextSlide() {
        moveSlide(1);
    }

    // 이전 사진
    function prevSlide() {
        moveSlide(-1);
    }

    // 슬라이드 애니메이션 종료
    galleryGrid.addEventListener("transitionend", function (e) {

        if (e.propertyName !== "transform") return;

        // 마지막 복제 사진에서 첫 번째 실제 사진으로 이동
        if (slidePosition === totalPhotos + 1) {

            slidePosition = 1;
            setPosition(false);

        }

        // 첫 번째 복제 사진에서 마지막 실제 사진으로 이동
        else if (slidePosition === 0) {

            slidePosition = totalPhotos;
            setPosition(false);

        }

        isMoving = false;
    });

    // 좌우 버튼
    if (galleryNext) {
        galleryNext.addEventListener("click", nextSlide);
    }

    if (galleryPrev) {
        galleryPrev.addEventListener("click", prevSlide);
    }

    // 모바일 좌우 스와이프
    galleryViewport.addEventListener("touchstart", function (e) {

        touchStartX = e.changedTouches[0].screenX;

    }, { passive: true });

    galleryViewport.addEventListener("touchend", function (e) {

        const touchEndX = e.changedTouches[0].screenX;
        const distance = touchEndX - touchStartX;

        if (Math.abs(distance) < 50) return;

        if (distance < 0) {
            nextSlide();
        } else {
            prevSlide();
        }

    }, { passive: true });

    // 화면 크기 변경 시 위치 재설정
    window.addEventListener("resize", function () {

        if (slidePosition === 0) {
            slidePosition = totalPhotos;
        } else if (slidePosition === totalPhotos + 1) {
            slidePosition = 1;
        }

        isMoving = false;
        setPosition(false);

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
