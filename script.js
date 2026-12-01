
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
   세로 스크롤 허용 + 짧은 좌우 스와이프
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

    if (!galleryViewport || !galleryGrid || galleryPhotos.length === 0) return;

    const totalPhotos = galleryPhotos.length;

    let slidePosition = 1;
    let currentIndex = 0;

    let isMoving = false;
    let isDragging = false;

    let startX = 0;
    let startY = 0;
    let dragDistance = 0;

    let slideWidth = 0;
    let pointerId = null;
    let transitionTimer = null;

    let gestureAxis = null;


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
        img.loading = "eager";
        img.decoding = "async";
        img.draggable = false;

        img.onerror = function () {
            console.error("사진 파일을 찾을 수 없습니다:", src);
        };

        button.appendChild(img);

        return button;
    }


    // 기존 사진 초기화
    galleryGrid.innerHTML = "";

    // 마지막 사진 복제본
    galleryGrid.appendChild(
        createPhoto(galleryPhotos[totalPhotos - 1], totalPhotos - 1, true)
    );

    // 실제 사진
    galleryPhotos.forEach(function (src, index) {
        galleryGrid.appendChild(createPhoto(src, index));
    });

    // 첫 번째 사진 복제본
    galleryGrid.appendChild(
        createPhoto(galleryPhotos[0], 0, true)
    );


    // 다음 사진 미리 불러오기
    function preloadPhoto(index) {

        const img = new Image();

        img.decoding = "async";
        img.src = galleryPhotos[
            (index + totalPhotos) % totalPhotos
        ];
    }


    function preloadAround() {

        preloadPhoto(currentIndex + 1);
        preloadPhoto(currentIndex - 1);

    }


    // 사진 번호 표시
    function updateCount() {

        if (!galleryCount) return;

        const number = String(currentIndex + 1).padStart(2, "0");
        const total = String(totalPhotos).padStart(2, "0");

        galleryCount.textContent = number + " / " + total;
    }


    // 슬라이드 위치 계산
    function getTranslateX() {

        return -slideWidth * slidePosition;
    }


    // 슬라이드 위치 적용
    function setPosition(animate = true, extraOffset = 0) {

        slideWidth = galleryViewport.clientWidth;

        if (!animate) {
            galleryGrid.style.transition = "none";
        }

        const position = getTranslateX() + extraOffset;

        galleryGrid.style.transform =
            "translate3d(" + position + "px, 0, 0)";

        if (!animate) {

            galleryGrid.offsetWidth;

            galleryGrid.style.transition = "";
        }
    }


    // 초기 위치
    slideWidth = galleryViewport.clientWidth;

    setPosition(false);
    updateCount();
    preloadAround();


    // 슬라이드 이동 완료 처리
    function finishSlide() {

        if (!isMoving) return;

        if (slidePosition === totalPhotos + 1) {

            slidePosition = 1;

            setPosition(false);

        } else if (slidePosition === 0) {

            slidePosition = totalPhotos;

            setPosition(false);
        }

        isMoving = false;

        galleryGrid.classList.remove("is-dragging");

        if (transitionTimer) {
            clearTimeout(transitionTimer);
            transitionTimer = null;
        }

        preloadAround();
    }


    // 다음 / 이전 사진 이동
    function moveSlide(direction) {

        if (isMoving || isDragging) return;

        isMoving = true;

        slidePosition += direction;

        currentIndex =
            (currentIndex + direction + totalPhotos) % totalPhotos;

        updateCount();
        preloadAround();

        setPosition(true);

        // CSS 전환 시간보다 조금 여유 있게 대기
        transitionTimer = setTimeout(function () {
            finishSlide();
        }, 500);
    }


    function nextSlide() {
        moveSlide(1);
    }


    function prevSlide() {
        moveSlide(-1);
    }


    // 애니메이션 종료 감지
    galleryGrid.addEventListener("transitionend", function (e) {

        if (e.target !== galleryGrid) return;
        if (e.propertyName !== "transform") return;

        finishSlide();

    });


    // 좌우 버튼
    if (galleryNext) {
        galleryNext.addEventListener("click", nextSlide);
    }

    if (galleryPrev) {
        galleryPrev.addEventListener("click", prevSlide);
    }


    // =====================================
    // 드래그 시작
    // =====================================

    galleryViewport.addEventListener("pointerdown", function (e) {

        if (isMoving || isDragging) return;

        if (e.pointerType === "mouse" && e.button !== 0) return;

        if (e.target.closest(".gallery-prev, .gallery-next")) return;

        isDragging = true;

        pointerId = e.pointerId;

        startX = e.clientX;
        startY = e.clientY;

        dragDistance = 0;
        gestureAxis = null;

        slideWidth = galleryViewport.clientWidth;

        /*
           모바일에서는 setPointerCapture를 직접 호출하지 않음.
           세로 스크롤은 브라우저가 자연스럽게 처리하도록 둠.
        */

        if (e.pointerType === "mouse") {
            try {
                galleryViewport.setPointerCapture(e.pointerId);
            } catch (error) {}
        }

    });


    // =====================================
    // 손가락 움직임
    // 가로 방향일 때만 갤러리 이동
    // =====================================

    galleryViewport.addEventListener("pointermove", function (e) {

        if (!isDragging || e.pointerId !== pointerId) return;

        const moveX = e.clientX - startX;
        const moveY = e.clientY - startY;

        const absX = Math.abs(moveX);
        const absY = Math.abs(moveY);


        // 움직임 방향 판별
        if (!gestureAxis) {

            if (absX < 5 && absY < 5) return;

            if (absX > absY) {

                gestureAxis = "horizontal";

                galleryGrid.classList.add("is-dragging");

            } else {

                // 세로 스크롤은 브라우저 기본 동작에 맡김
                gestureAxis = "vertical";

                isDragging = false;
                pointerId = null;

                return;
            }
        }


        // 세로 방향이면 추가 동작 없음
        if (gestureAxis === "vertical") return;


        // 가로 방향일 때만 기본 동작 차단
        if (gestureAxis === "horizontal") {

            if (e.cancelable) {
                e.preventDefault();
            }

            dragDistance = moveX;

            // 좌우 끝부분 저항감
            let resistance = 1;

            if (
                (slidePosition === 1 && moveX > 0) ||
                (slidePosition === totalPhotos && moveX < 0)
            ) {
                resistance = 0.55;
            }

            setPosition(false, moveX * resistance);
        }

    }, {
        passive: false
    });


    // =====================================
    // 드래그 종료
    // =====================================

    function endDrag(e) {

        if (!isDragging) return;

        if (e && pointerId !== null && e.pointerId !== pointerId) return;

        const distance = dragDistance;
        const axis = gestureAxis;

        isDragging = false;
        pointerId = null;

        galleryGrid.classList.remove("is-dragging");

        // 가로 드래그가 아니면 위치 유지
        if (axis !== "horizontal") {

            dragDistance = 0;
            gestureAxis = null;

            return;
        }


        // 짧은 움직임에도 사진이 넘어가도록 기준 완화
        const threshold = 18;

        if (distance < -threshold) {

            nextSlide();

        } else if (distance > threshold) {

            prevSlide();

        } else {

            // 움직임이 부족하면 원래 사진으로 부드럽게 복귀
            setPosition(true);
        }

        dragDistance = 0;
        gestureAxis = null;
    }


    // 터치 취소 시에는 사진을 넘기지 않고 원위치
    function cancelDrag() {

        if (!isDragging) return;

        isDragging = false;
        pointerId = null;

        dragDistance = 0;
        gestureAxis = null;

        galleryGrid.classList.remove("is-dragging");

        setPosition(true);
    }


    galleryViewport.addEventListener("pointerup", endDrag);

    galleryViewport.addEventListener("pointercancel", cancelDrag);

    galleryViewport.addEventListener("lostpointercapture", function () {

        if (isDragging) {
            cancelDrag();
        }

    });


    // =====================================
    // 화면 크기 변경 시 위치 재설정
    // =====================================

    let resizeTimer = null;

    window.addEventListener("resize", function () {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(function () {

            if (isDragging) return;

            if (slidePosition === 0) {
                slidePosition = totalPhotos;
            } else if (slidePosition === totalPhotos + 1) {
                slidePosition = 1;
            }

            isMoving = false;

            if (transitionTimer) {
                clearTimeout(transitionTimer);
                transitionTimer = null;
            }

            setPosition(false);

        }, 100);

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
