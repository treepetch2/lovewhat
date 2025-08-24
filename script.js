let step = 0;

        function changeText() {
            let notLoveBtn = document.getElementById("notLove");
            let loveBtn = document.getElementById("love");
            let title = document.getElementById("title");
            step++;

            switch (step) {
                case 1:
                    title.textContent = "จะรักมั้ย 🤨";
                    loveBtn.textContent = "รักอยู่แล้ววว";
                    notLoveBtn.textContent = "รักดีมั้ยน้าาา";
                    loveBtn.classList.add("bigger");
                    break;
                case 2:
                    title.textContent = "จะรักมั้ยยยย 😠";
                    loveBtn.textContent = "รักค้าบบบ";
                    notLoveBtn.textContent = "ไม่รักอยู่ดี";
                    loveBtn.classList.remove("bigger");
                    loveBtn.classList.add("evenBigger");
                    break;
                case 3:
                    title.textContent = "จะเอาแบบนี้ใช่มั้ย 😤";
                    loveBtn.textContent = "รักแล้วววว";
                    notLoveBtn.textContent = "รักรึป่าวน้าาา";
                    loveBtn.classList.remove("evenBigger");
                    loveBtn.classList.add("huge");
                    break;
                case 4:
                    title.textContent = "จะงอลแล้วนะ 🙄";
                    loveBtn.textContent = "รักนะ ดีกันๆ";
                    notLoveBtn.textContent = "รักมั้ยไม่รู้";
                    loveBtn.classList.remove("huge");
                    loveBtn.classList.add("giant");
                    break;
                case 5:
                    loveBtn.textContent = "ไม่รักก็ต้องรัก 😝แบร่";
                    notLoveBtn.style.display = "none";
                    loveBtn.classList.remove("giant");
                    loveBtn.classList.add("fullscreen");
                    title.classList.add("hidden");
                    document.body.style.overflow = "hidden";

                    // แสดงหน้า love ใน iframe
                    loveBtn.onclick = showLovePage;
                    break;
            }
        }

        function nextPage() {
            // กดปุ่ม "รัก" ตอนใดก็ได้ จะโชว์หน้า love ตาม step ปัจจุบัน
            showLovePage();
        }

        function showLovePage() {
            const lovePages = [
                "love1.html",
                "love2.html",
                "love3.html",
                "love4.html",
                "love5.html",
                "love6.html"
            ];

            if (step >= 0 && step < lovePages.length) {
                const iframe = document.getElementById("contentFrame");
                iframe.src = lovePages[step];
                iframe.classList.remove("hidden");
                document.body.style.overflow = "hidden";
            }
        }

        window.onload = function () {
            step = 0;
        };