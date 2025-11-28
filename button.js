const sound = document.getElementById('popsound');
    const nyanCat = document.getElementById('nyan-cat');
    const meow = document.getElementById('meosound');
    const bg1 = document.getElementById('bg1');
    const thanhNguyetImg = document.querySelector(".Thanh_Nguyệt");

    // --- XỬ LÝ NHẠC NỀN ---
    let musicStarted = false;
    function startMusic() {
        if (!musicStarted) {
            bg1.volume = 0.5;
            bg1.play().catch((e) => console.log(e));
            musicStarted = true;
        }
    }
    document.body.addEventListener('click', startMusic);
    document.body.addEventListener('touchstart', startMusic);

    // --- MEOW SOUND ---
    nyanCat.addEventListener('click', () => { meow.currentTime=0; meow.play(); });
    nyanCat.addEventListener('touchstart', () => { meow.currentTime=0; meow.play(); });

    // --- EFFECT TIM ---
    thanhNguyetImg.addEventListener("click", heartExplosion);
    thanhNguyetImg.addEventListener("touchstart", heartExplosion);

    function heartExplosion(event) {
        for (let i = 0; i < 8; i++) { createHeart(event.clientX, event.clientY); }
    }
    function createHeart(x, y) {
        const heart = document.createElement("div");
        heart.className = "heart-burst";
        heart.textContent = "❤️";
        const angle = Math.random() * Math.PI * 2;
        const distance = 120;
        const dx = Math.cos(angle) * distance + "px";
        const dy = Math.sin(angle) * distance + "px";
        heart.style.left = x + "px";
        heart.style.top = y + "px";
        heart.style.setProperty("--dx", dx);
        heart.style.setProperty("--dy", dy);
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 800);
    }

    // --- DANH SÁCH TIN NHẮN GỐC ---
    const allMessages = [
        "Anh yêu Thanh Nguyệt 💕", 
        "Anh thương Thanh Nguyệt 🤗", 
        "I Love You Thanh Nguyệt 🥰", 
        "Em thật xinh đẹp",
        "Hạnh phúc nhé 💫", 
        "❤️ Xin yêu mình Thanh Nguyệt, nguyện yêu mãi Thanh Nguyệt", 
        "Luôn mỉm cười nhé 😊",
        "Love You 1502 💖", 
        "Yêu Thanh Nguyệt ngàn năm không phai 💕",
        "Thanh Nguyệt là một món quà 🎁", 
        "Trái tim bé nhỏ này là của Thanh Nguyệt 💘",
        "Thanh Nguyệt làm thế giới này đẹp hơn 💐", 
        "Love You In Every Universe",
        "Thanh Nguyệt là duy nhất 💞", 
        "Saranghaeyo❤️",
        "Anh nhớ em nhiều 🌈", 
        "You Are My Everything 🫶",
        "Yêu Thanh Nguyệt không cần lý do 🏡", 
        "Thanh Nguyệt là lý do anh luôn mỉm cười 😘",
        "Anh yêu Thanh Nguyệt vì Thanh Nguyệt là chính em ✨",
        "Anh không giỏi viết công thức nhưng anh biết viết được phương trình: Anh + Em = hạnh phúc",
    ];

    // Tạo một bản sao để theo dõi tin nhắn chưa hiện
    let availableMessages = [...allMessages];

    function showRandomMessage(event) {
        startMusic();
        sound.currentTime = 0;
        sound.play();

        // --- KIỂM TRA ĐÃ HẾT TIN NHẮN CHƯA ---
        if (availableMessages.length === 0) {
            // Nếu hết tin nhắn, không hiện thêm nữa mà chuyển trang ngay
            goToHeartPage();
            return;
        }

        // --- LẤY TIN NHẮN NGẪU NHIÊN VÀ XÓA KHỎI DANH SÁCH ---
        const randomIndex = Math.floor(Math.random() * availableMessages.length);
        const messageText = availableMessages[randomIndex];
        
        // Xóa tin nhắn vừa chọn khỏi danh sách
        availableMessages.splice(randomIndex, 1);

        // --- HIỂN THỊ TIN NHẮN ---
        const msg = document.createElement("div");
        msg.className = "message";
        msg.textContent = messageText;

        const directions = [0, Math.PI/4, Math.PI/2, 3*Math.PI/4, Math.PI, 5*Math.PI/4, 3*Math.PI/2, 7*Math.PI/4];
        const angle = directions[Math.floor(Math.random() * directions.length)];
        const distance = 200;
        const dx = Math.cos(angle) * distance + "px";
        const dy = Math.sin(angle) * distance + "px";
        
        msg.style.setProperty('--dx', dx);
        msg.style.setProperty('--dy', dy);

        const rect = event.currentTarget.getBoundingClientRect();
        msg.style.left = (rect.left + rect.width / 2) + "px";
        msg.style.top = (rect.top + rect.height / 2) + "px";

        document.body.appendChild(msg);
        setTimeout(() => msg.remove(), 3000);

        // --- NẾU VỪA HIỆN TIN NHẮN CUỐI CÙNG ---
        if (availableMessages.length === 0) {
            console.log("Đã hết tin nhắn. Chuẩn bị chuyển trang...");
            // Đợi 2.5 giây cho người dùng đọc tin cuối, rồi chuyển
            setTimeout(goToHeartPage, 2500);
        }
    }
    function goToHeartPage() {
        // Thêm hiệu ứng mờ dần cho trang web cho mượt
        document.body.classList.add("fade-out");
        
        // Đợi 1s cho hiệu ứng mờ xong rồi chuyển
        setTimeout(() => {
            // LƯU Ý: Đảm bảo File 2 của bạn tên là 'heart.html'
            window.location.href = "heart.html"; 
        }, 1000);
    }