// ============================================
// 💝 CUSTOMIZE YOUR VALENTINE'S WEBSITE HERE 💝
// ============================================

const CONFIG = {
    // Your Valentine's name that will appear in the title
    // Example: "Jade", "Sarah", "Mike"
    valentineName: "Em be cua Sún",

    // The title that appears in the browser tab
    // You can use emojis! 💝 💖 💗 💓 💞 💕
    pageTitle: "Sún & Em Bé 💝",

    // ===== LANDING PAGE (new) =====
    landing: {
        coupleNames: "Sún & Em Bé",
        subtitle: "Câu chuyện tình yêu của tụi mình nè 💕",
        startDate: "2025-04-06",          // Ngày bắt đầu yêu (YYYY-MM-DD) — dùng để đếm ngày
        counterLabel: "hạnh phúc bên nhau",
        valentineBtn: "💝 Valentine 2026",     // Nút vào giao diện Valentine cũ
        timelineBtn: "📅 Cột mốc của chúng mình"  // Nút vào timeline
    },

    // ===== APOLOGY EXPERIENCE =====
    // Customize the incident-specific wording below before sharing the page.
    apologyExperience: {
        enabled: true,
        landing: {
            emoji: "🧸💌",
            label: "Trạm làm hoà",
            hint: "Cho anh vài phút nhé?"
        },
        hero: {
            eyebrow: "Một góc nhỏ để nói điều thật lòng",
            title: "Trạm làm hoà với zợ iu của Sún",
            subtitle: "Anh không mong em hết giận ngay. Anh chỉ muốn nói đúng điều đáng lẽ anh phải nói."
        },
        checkIn: {
            title: "Lúc này em đang cảm thấy thế nào?",
            subtitle: "Em chọn điều đúng với mình nhất nhé. Anh sẽ tôn trọng lựa chọn của em.",
            options: [
                { id: "still-angry", emoji: "😤", title: "Em còn giận nhiều", desc: "Anh hiểu. Anh sẽ không né tránh." },
                { id: "sad", emoji: "🥺", title: "Em buồn hơn là giận", desc: "Anh muốn hiểu điều đã làm em đau." },
                { id: "ready-to-listen", emoji: "💬", title: "Em muốn nghe anh nói", desc: "Anh sẽ nói ngắn gọn và thật lòng." },
                { id: "need-space", emoji: "🌙", title: "Em cần yên tĩnh một chút", desc: "Anh sẽ không ép em phải ổn ngay." }
            ]
        },
        notes: [
            {
                id: "what-happened",
                emoji: "🧾",
                title: "Anh đã làm gì sai?",
                teaser: "Mở để nghe anh nhận lỗi",
                body: "Anh biết lần này anh đã làm em buồn. Anh không muốn né tránh, đổ lỗi hay nói rằng em nghĩ quá nhiều. Phần sai của anh là anh đã chưa đủ tinh tế và chưa đặt cảm xúc của em lên trước."
            },
            {
                id: "impact",
                emoji: "💭",
                title: "Anh hiểu em đã buồn thế nào",
                teaser: "Mở để nghe anh nhìn từ phía em",
                body: "Anh hiểu điều làm em tổn thương không chỉ là chuyện đã xảy ra, mà còn là cảm giác em không được lắng nghe và không được yên tâm khi ở bên anh. Cảm giác đó là thật, và anh xin lỗi vì đã khiến em phải chịu nó."
            },
            {
                id: "repair",
                emoji: "🧵",
                title: "Anh sẽ sửa bằng cách nào?",
                teaser: "Mở để xem lời hứa có hành động",
                body: "Anh sẽ nói rõ hơn, lắng nghe đến cùng và chủ động sửa bằng hành động thay vì chỉ nói 'anh xin lỗi'. Anh biết một lần nói hay không thể xoá ngay cảm giác buồn, nên anh sẽ chứng minh bằng mọi cách ạ."
            }
        ],
        letter: {
            label: "Lời xin lỗi anh muốn nói",
            title: "Anh xin lỗi em bé của Sún 💌",
            paragraphs: [
                "Em à, anh xin lỗi vì đã làm em buồn.",
                "Anh không viết những dòng này để em phải tha thứ ngay. Anh chỉ muốn em biết anh đã nhìn lại, hiểu phần sai của mình và hiểu rằng cảm xúc của em xứng đáng được lắng nghe.",
                "Cảm ơn em vì đã yêu anh, ngay cả khi anh vẫn còn vụng về trong cách thể hiện cảm xúc. Anh sẽ cố gắng tốt hơn bằng những việc cụ thể, từng ngày một."
            ],
            closing: "Anh thương em nhiều. Anh vẫn luôn ở đây để nghe em. 🧸"
        },
        audioSrc: "",
        audioLabel: "🔊 Nghe anh nói bằng giọng của anh",
        care: {
            title: "Lúc này em muốn được yêu theo cách nào?",
            subtitle: "Em chọn một điều để anh biết cách ở bên em tốt hơn.",
            options: [
                { id: "talk-now", emoji: "💬", title: "Nói chuyện với em ngay", desc: "Anh sẽ nghe trước, không tranh phần đúng." },
                { id: "give-space", emoji: "🌙", title: "Cho em thêm thời gian", desc: "Anh sẽ không nhắn dồn hay làm em áp lực." },
                { id: "meet-and-hug", emoji: "🫂", title: "Gặp em và ôm em", desc: "Một cái ôm thật lâu, khi em thấy sẵn sàng." },
                { id: "show-with-action", emoji: "🛠️", title: "Cho em thấy bằng hành động", desc: "Anh sẽ sửa điều này bằng việc làm cụ thể." },
                { id: "listen-first", emoji: "👂", title: "Để em nói hết trước", desc: "Anh sẽ lắng nghe mà không ngắt lời hay biện minh." }
            ]
        },
        responses: {
            title: "Em muốn để lại điều gì cho anh?",
            subtitle: "Không có lựa chọn nào sai. Em được quyền cần thời gian.",
            options: [
                { id: "give-chance", emoji: "🫂", title: "Em cho anh một cơ hội", desc: "Mình cùng sửa từ hôm nay nhé." },
                { id: "need-time", emoji: "🌷", title: "Em cần thêm thời gian", desc: "Anh hiểu và sẽ tôn trọng khoảng lặng này." },
                { id: "want-to-say", emoji: "✍️", title: "Em muốn nói điều này", desc: "Viết điều em muốn anh thật sự nghe." }
            ]
        },
        repairCard: {
            title: "Phiếu sửa sai của anh",
            followUp: "Anh sẽ nhắc mình bằng hành động, không bắt em phải nhắc mãi."
        },
        reply: {
            placeholder: "Điều em muốn anh nghe là...",
            saveButton: "💌 Lưu lời muốn nói",
            savedMessage: "Anh đã giữ lại lời em muốn nói trong trình duyệt này."
        },
        restartText: "🔄 Bắt đầu lại từ đầu"
    },

    // ===== RELATIONSHIP TIMELINE =====
    timeline: {
        title: "Hành trình yêu thương 💞",
        backBtn: "← Quay lại",
        milestones: [
            {
                date: "06/04/2025", emoji: "💕",
                title: "Ngày bắt đầu",
                desc: "Ngày chúng mình chính thức bên nhau",
                folder: "20250406",
                media: [
                    { type: "image", src: "20250406/AESU7699.JPG" },
                    { type: "image", src: "20250406/IMG_0445.HEIC" },
                    { type: "image", src: "20250406/IMG_0449.HEIC" },
                    { type: "image", src: "20250406/IMG_0455.HEIC" },
                    { type: "image", src: "20250406/IMG_4069.JPG" },
                    { type: "image", src: "20250406/KPPL0545.JPG" },
                    { type: "image", src: "20250406/NXLB8237.JPG" },
                    { type: "image", src: "20250406/QHNJ7167.JPG" },
                ]
            },
            {
                date: "16/04/2025", emoji: "🌸",
                title: "Sinh nhật sún",
                desc: "Năm đầu tiên đón sinh nhật cùng nhau",
                folder: "20250416",
                media: [
                    { type: "image", src: "20250416/CPIN4210.JPG" },
                    { type: "image", src: "20250416/IMG_4149.JPG" },
                    { type: "image", src: "20250416/IMG_4155.JPG" },
                    { type: "image", src: "20250416/IMG_4161.HEIC" },
                    { type: "image", src: "20250416/IMG_4162.HEIC" },
                    { type: "image", src: "20250416/IMG_4167.JPG" },
                    { type: "image", src: "20250416/IMG_4176.JPG" },
                ]
            },
            {
                date: "12/06/2025", emoji: "☀️",
                title: "Cùng đi ăn cưới với nhau nè",
                desc: "Kỷ niệm lần đầu đi ăn cưới cùng nhau",
                folder: "20250612",
                media: [
                    { type: "image", src: "20250612/DDFJ9005.JPG" },
                    { type: "image", src: "20250612/IMG_4621.JPG" },
                    { type: "image", src: "20250612/IMG_4698.HEIC" },
                    { type: "image", src: "20250612/IMG_4702.HEIC" },
                    { type: "image", src: "20250612/IMG_5667.HEIC" },
                    { type: "image", src: "20250612/IMG_5674.HEIC" },
                    { type: "image", src: "20250612/NGTY3309.JPG" },
                ]
            },
            {
                date: "30/07/2025", emoji: "🏖️",
                title: "Zợ iuu đi công tác",
                desc: "Zợ đi công tác nên gửi ảnh cho sún đỡ nhớ",
                folder: "20250730",
                media: [
                    { type: "image", src: "20250730/QYCW4328.JPG" },
                    { type: "image", src: "20250730/RZOB2009.JPG" },
                    { type: "video", src: "20250730/QVUN9150.MP4" },
                    { type: "video", src: "20250730/SBEY2944.MP4" },
                ]
            },
            {
                date: "01/09/2025", emoji: "🍂",
                title: "Cùng nhau rồi nè",
                desc: "Cùng nhau nấu ăn xem phim ạ, được ôm zợ thoải mái oi",
                folder: "20250901",
                media: [
                    { type: "image", src: "20250901/IMG_5118.HEIC" },
                    { type: "image", src: "20250901/IMG_5120.HEIC" },
                    { type: "image", src: "20250901/IMG_5148.HEIC" },
                    { type: "image", src: "20250901/IMG_5152.HEIC" },
                    { type: "image", src: "20250901/IMG_5247.HEIC" },
                    { type: "image", src: "20250901/IMG_5248.HEIC" },
                    { type: "image", src: "20250901/IMG_5256.HEIC" },
                    { type: "image", src: "20250901/IMG_5265.HEIC" },
                    { type: "image", src: "20250901/IMG_5662.HEIC" },
                    { type: "image", src: "20250901/IMG_5686.HEIC" },
                    { type: "image", src: "20250901/IMG_E5689.HEIC" },
                    { type: "video", src: "20250901/STXA4475.MP4" },
                ]
            },
            {
                date: "11/01/2026", emoji: "❄️",
                title: "Kỷ niệm Đà Lạt",
                desc: "Sún với zợ đi Đà Lạt chơi nè",
                folder: "20260110",
                media: [
                    { type: "image", src: "20260110/IMG_7034.HEIC" },
                    { type: "image", src: "20260110/IMG_7036.HEIC" },
                    { type: "image", src: "20260110/IMG_7039.HEIC" },
                    { type: "image", src: "20260110/IMG_7040.HEIC" },
                    { type: "image", src: "20260110/IMG_7041.HEIC" },
                    { type: "video", src: "20260110/XLZR8974.MP4" },
                    { type: "video", src: "20260110/BQMB6395.MOV" },
                    { type: "video", src: "20260110/XZED4623.MOV" },
                ]
            },
            {
                date: "14/02/2026", emoji: "💝",
                title: "Valentine đầu tiên",
                desc: "Valentine đầu tiên cùng nhau — anh đã tạo trang web này cho em!",
                folder: "20260214",
                media: [
                    { type: "video", src: "20260214/EATL3459.MP4" },
                    { type: "image", src: "20260214/IMG_7200.HEIC" },
                    { type: "image", src: "20260214/IMG_7428.HEIC" },
                    { type: "image", src: "20260214/IMG_7440.HEIC" },
                    { type: "image", src: "20260214/IMG_7443.HEIC" },
                    { type: "image", src: "20260214/IMG_7499.HEIC" },
                    { type: "image", src: "20260214/IMG_7502.HEIC" },
                    { type: "image", src: "20260214/IMG_7507.HEIC" },
                    { type: "image", src: "20260214/IMG_7512.HEIC" },
                    { type: "image", src: "20260214/IMG_E7200.HEIC" },
                    { type: "image", src: "20260214/IMG_E7220.HEIC" },
                    { type: "image", src: "20260214/IMG_E7221.HEIC" },
                    { type: "image", src: "20260214/IMG_E7256.HEIC" },
                    { type: "image", src: "20260214/IMG_E7461.HEIC" },
                ]
            },
             {
                date: "27/02/2026", emoji: "🧸",
                title: "Giờ đếm ngược ngày ôm zợ iu",
                desc: "Giờ đếm ngược ngày ôm zợ iu",
                folder: "",
                media: []
            },
            // Thêm cột mốc mới:
            // { date: "DD/MM/YYYY", emoji: "🎉", title: "...", desc: "...", folder: "YYYYMMDD", media: [...] },
        ]
    },

    // ===== DAILY LOVE QUOTES =====
    // Mỗi ngày sẽ hiển thị 1 câu khác nhau trên landing page
    dailyQuotes: [
        "Hôm nay Sún nhớ zợ quá! 💕",
        "Zợ là người tuyệt vời nhất trên đời! 🌟",
        "Sún muốn ôm zợ thật chặt luôn! 🤗",
        "Mỗi ngày bên zợ đều là ngày tuyệt vời 💖",
        "Zợ ơi, Sún yêu zợ nhiều lắm! 💝",
        "Cảm ơn zợ vì đã luôn ở bên Sún 🥰",
        "Zợ là tia nắng ấm áp nhất của Sún ☀️",
        "Sún hứa sẽ yêu zợ mãi mãi! 💗",
        "Zợ cười là Sún vui cả ngày! 😊",
        "Không ai thay thế được zợ trong lòng Sún 💞",
        "Hôm nay zợ đẹp lắm nha! 🌹",
        "Sún nhớ lần đầu gặp zợ, tim đập thình thịch 💓",
        "Zợ là món quà quý giá nhất đời Sún 🎁",
        "Sún sẽ luôn chăm sóc zợ thật tốt! 🧸",
        "Ngày nào cũng muốn nấu ăn cho zợ! 🍳",
        "Zợ ngủ ngon nha, Sún yêu zợ! 🌙",
        "Với Sún, zợ là cả thế giới! 🌍",
        "Sún muốn đi mọi nơi cùng zợ! ✈️",
        "Zợ là lý do Sún cười mỗi ngày 😍",
        "Sún yêu zợ hơn cả hôm qua, nhưng ít hơn ngày mai 🌸",
        "Bên zợ, mọi thứ đều có ý nghĩa 💐",
        "Sún hạnh phúc vì có zợ iu! 🥹",
        "Zợ là nhà, là bình yên của Sún 🏡",
        "Cùng zợ đi hết cuộc đời này nha! 💍",
        "Hôm nay trời đẹp, nhưng không đẹp bằng zợ! 🌈",
        "Sún muốn được ôm zợ ngay bây giờ! 💏",
        "Zợ là điều Sún biết ơn nhất! 🙏",
        "Mỗi khoảnh khắc bên zợ đều đáng nhớ 📸",
        "Sún sẽ là chỗ dựa vững chắc cho zợ! 💪",
        "Yêu zợ là quyết định đúng đắn nhất! ❤️"
    ],

    // ===== NEXT EVENT COUNTDOWN =====
    // Các sự kiện sắp tới để hiển thị đếm ngược
    upcomingEvents: [
        { date: "2026-04-06", title: "Kỷ niệm 1 năm yêu nhau", emoji: "🎉" },
        { date: "2026-04-16", title: "Sinh nhật Sún", emoji: "🎂" },
        { date: "2026-06-12", title: "Kỷ niệm cùng đi ăn cưới", emoji: "💒" },
        { date: "2027-02-14", title: "Valentine 2027", emoji: "💝" }
    ],

    // ===== DATE SPINNER (Bốc thăm hẹn hò) =====
    dateSpinner: {
        title: "Hôm nay đi đâu nè? 🎲",
        spinButtonText: "🎰 Quay ngay!",
        ideas: [
            { text: "Đi ăn lẩu nè!", emoji: "🍲" },
            { text: "Xem phim cùng nhau!", emoji: "🎬" },
            { text: "Đi cafe tâm sự!", emoji: "☕" },
            { text: "Nấu ăn ở nhà!", emoji: "🍳" },
            { text: "Đi dạo công viên!", emoji: "🌳" },
            { text: "Đi karaoke hát hò!", emoji: "🎤" },
            { text: "Picnic cuối tuần!", emoji: "🧺" },
            { text: "Đi shopping!", emoji: "🛍️" },
            { text: "Ở nhà ôm nhau xem Netflix!", emoji: "📺" },
            { text: "Đi ăn buffet!", emoji: "🍱" },
            { text: "Đi chụp ảnh couple!", emoji: "📸" },
            { text: "Đi uống trà sữa!", emoji: "🧋" },
            { text: "Đi biển nè!", emoji: "🏖️" },
            { text: "Đi leo núi cùng nhau!", emoji: "⛰️" },
            { text: "Ăn kem cùng nhau!", emoji: "🍦" },
            { text: "Đi thư viện đọc sách!", emoji: "📚" },
            { text: "Đi chơi game!", emoji: "🎮" },
            { text: "Đi spa thư giãn!", emoji: "💆" }
        ]
    },

    // ===== LOVE QUIZ =====
    loveQuiz: {
        title: "Tụi mình hiểu nhau bao nhiêu? 🧩",
        resultMessages: {
            perfect: "Wow! Tụi mình hiểu nhau 100%! 💯💕",
            great: "Tuyệt vời! Tụi mình rất hiểu nhau! 🥰",
            good: "Khá lắm! Còn nhiều điều để khám phá! 😊",
            needMore: "Cần tìm hiểu nhau thêm nha! 💪❤️"
        },
        questions: [
            {
                question: "Ngày kỷ niệm yêu nhau là ngày nào?",
                options: ["06/04/2025", "16/04/2025", "14/02/2025", "01/01/2025"],
                correct: 0
            },
            {
                question: "Lần đầu đi du lịch cùng nhau ở đâu?",
                options: ["Vũng Tàu", "Nha Trang", "Đà Lạt", "Phú Quốc"],
                correct: 2
            },
            {
                question: "Biệt danh hay gọi nhau là gì?",
                options: ["Bé & Anh", "Sún & Em bé", "Cưng & Boo", "Honey & Darling"],
                correct: 1
            },
            {
                question: "Con giáp của Sún là gì?",
                options: ["♈ Bạch Dương", "♉ Kim Ngưu", "♊ Song Tử", "♒ Bảo Bình"],
                correct: 0
            },
            {
                question: "Sún tạo website này nhân dịp gì?",
                options: ["Sinh nhật", "Kỷ niệm yêu nhau", "Valentine 2026", "Năm mới"],
                correct: 2
            },
            {
                question: "Bài hát nền trên website này là gì?",
                options: ["Perfect - Ed Sheeran", "Ordinary", "Can't Help Falling In Love", "A Thousand Years"],
                correct: 1
            }
        ]
    },

    // ===== SECRET MESSAGE BOX =====
    messageBox: {
        title: "Hộp thư bí mật 💌",
        subtitle: "Viết lời nhắn cho người yêu, lưu lại mãi mãi!",
        placeholder: "Viết lời nhắn yêu thương ở đây...",
        sendButtonText: "💌 Gửi lời nhắn",
        emptyText: "Chưa có lời nhắn nào, hãy viết lời nhắn đầu tiên! 💕"
    },

    // ===== DAY/NIGHT MODE =====
    darkMode: {
        enabled: true,
        darkColors: {
            backgroundStart: "#1a1a2e",
            backgroundEnd: "#16213e",
            buttonBackground: "#e84393",
            buttonHover: "#fd79a8",
            textColor: "#fd79a8"
        }
    },

    // ===== PIN LOCK =====
    pinLock: {
        enabled: true,
        pin: "0604",                         // Mật khẩu (ngày kỷ niệm!)
        title: "Website của Sún & Em Bé 💝",
        subtitle: "Nhập mật khẩu để vào nha!",
        placeholder: "Nhập PIN...",
        wrongPinMsg: "Sai rồi, thử lại nha! 😜",
        hint: "💡 Gợi ý: Ngày kỷ niệm yêu nhau (DDMM)"
    },

    // ===== BUCKET LIST =====
    bucketList: {
        title: "Tụi mình muốn làm cùng nhau 🪣💕",
        subtitle: "Đánh dấu khi hoàn thành nhé!",
        addPlaceholder: "Thêm điều muốn làm...",
        addButtonText: "➕ Thêm",
        items: [
            "Đi ninh Bình cùng nhau ✈️",
            "Nấu miến lươn cho nhau ăn 🍜",
            "Xem bình minh cùng nhau 🌅",
            "Cùng nhau trồng cây 🌱",
            "Đi chụp ảnh cưới 📸",
            "Cùng nấu 100 món ăn 👨‍🍳",
            "Đi concert cùng nhau 🎵",
            "Cùng học một kỹ năng mới 📚",
            "Đi cắm trại dưới trời sao ⛺",
            "Viết thư tay cho nhau ✉️"
        ]
    },

    // ===== LOVE REASONS (Điều yêu ở em) =====
    loveReasons: {
        title: "Điều Sún yêu ở Em Bé 💖",
        subtitle: "Vuốt sang hoặc bấm nút để xem tiếp nha!",
        reasons: [
            "Ôm em là Sún quên hết mọi mệt mỏi 😊",
            "Zợ iu hay làm nũng Sún iuu zợ lắm 🫠",
            "Em bé nấu ăn ngon, Sún thích nhất! 🍳",
            "Mắt zợ nhìn Sún là Sún đơ luôn, to tròn long lanh ạ 👀💕",
            "Em luôn biết cách làm Sún vui khi buồn 💗",
            "Cách em gọi 'chằm ơi' nghe thích lắm ấy 🥰",
            "Em kiên nhẫn với Sún dù Sún hay lơ là 😅",
            "Zợ iuu nhể dễ thương cực kỳ 😴",
            "Em hay lo lắng cho Sún, Sún thấy hạnh phúc lắm 💗",
            "Cách em ôm Sún thật chặt mỗi khi gặp nhau 🤗",
            "Em luôn tin tưởng và ủng hộ mọi quyết định của Sún 💪",
            "Em là người đầu tiên Sún muốn kể khi có chuyện vui 🎉",
            "Cách em cắn môi, cắn móng tay khi tập trung, dễ thương quá 😆",
            "Em chăm chỉ và cố gắng, Sún ngưỡng mộ em lắm ✨",
            "Mùi tóc, mùi cổ em thơm lắm, Sún muốn hít hoài 🌸",
            "Em dũng cảm hơn em nghĩ đó! 💖",
            "Bàn tay em nắm tay Sún vừa khít luôn 🤝",
            "Em hay nhắn tin ngọt ngào khiến Sún cười suốt ngày 💬",
            "Cách em quan tâm đến gia đình, Sún thấy em tuyệt vời 👨‍👩‍👧",
            "Em là lý do Sún muốn trở thành phiên bản tốt nhất 🌟"
        ]
    },

    // ===== RANDOM MEMORY =====
    randomMemory: {
        buttonText: "📸 Ký ức ngẫu nhiên",
        title: "Ký ức của tụi mình 📸",
        drawButtonText: "🎴 Rút thẻ ký ức",
        emptyText: "Chưa có ký ức nào trong timeline!"
    },

    // ===== LOVE DNA (DNA Tình yêu) =====
    loveDna: {
        title: "DNA Tình Yêu 🧬",
        subtitle: "Phân tích mức độ tương hợp của Sún & Em Bé",
        overallScore: 96,
        traits: [
            { name: "Lãng mạn", emoji: "🌹", score: 95, desc: "Tụi mình lãng mạn bất tận!" },
            { name: "Giao tiếp", emoji: "💬", score: 90, desc: "Luôn lắng nghe và chia sẻ" },
            { name: "Quan tâm", emoji: "💗", score: 98, desc: "Chăm sóc nhau từng chút" },
            { name: "Hài hước", emoji: "😂", score: 92, desc: "Cười suốt ngày bên nhau" },
            { name: "Tin tưởng", emoji: "🔒", score: 97, desc: "Niềm tin vững chắc" },
            { name: "Đồng điệu", emoji: "🎵", score: 94, desc: "Hiểu nhau không cần nói" }
        ]
    },

    // ===== PROMISE SYSTEM (Lời hứa tương lai) =====
    promiseSystem: {
        title: "Lời Hứa Của Tụi Mình 🤝💕",
        subtitle: "Những lời hứa chúng mình dành cho nhau",
        promises: [
            "Luôn trung thực và chân thành với nhau 💎",
            "Nấu cho nhau ăn ít nhất 1 lần/tuần 🍳",
            "Không đi ngủ khi đang giận nhau 🌙",
            "Đi du lịch ít nhất 2 lần/năm ✈️",
            "Luôn nói 'yêu em/anh' mỗi ngày 💕",
            "Cùng nhau tiết kiệm cho tương lai 🏡",
            "Luôn ủng hộ giấc mơ của nhau 🌟",
            "Dành thời gian chất lượng cho nhau mỗi tuần 🧸",
            "Luôn kiên nhẫn và thông cảm 🤗",
            "Cùng nhau xây dựng một gia đình hạnh phúc 👨‍👩‍👧"
        ]
    },

    // ===== RED THREAD OF FATE (Sợi chỉ đỏ định mệnh) =====
    redThread: {
        title: "Sợi Chỉ Đỏ Định Mệnh 🔴",
        subtitle: "Cuộc gặp gỡ của chúng mình đã được định sẵn...",
        personA: { name: "Sún", emoji: "🐻" },
        personB: { name: "Em Bé", emoji: "👸" },
        // Nút thắt định mệnh — key moments destiny tied together
        knots: [
            { title: "Lần đầu biết nhau", desc: "Anh Khim hả?", emoji: "✨", date: "" },
            { title: "Tin nhắn đầu tiên", desc: "Cho anh xin số zalooo", emoji: "💬", date: "" },
            { title: "Lần đầu gặp mặt", desc: "YEP", emoji: "💓", date: "" },
            { title: "Nói lời yêu", desc: "Ba chữ thiêng liêng thay đổi tất cả", emoji: "💕", date: "06/04/2025" },
            { title: "Kỷ niệm đầu tiên", desc: "Cùng nhau tạo nên những ký ức đẹp", emoji: "🎂", date: "" },
            { title: "Vượt qua thử thách", desc: "Khó khăn chỉ làm tụi mình gần nhau hơn", emoji: "💪", date: "", conflict: true },
            { title: "Tương lai phía trước", desc: "Sợi chỉ đỏ sẽ dẫn tụi mình đi mãi...", emoji: "🌟", date: "" }
        ],
        endMessage: "Sợi chỉ đỏ đã buộc chặt hai trái tim,\nkhông gì có thể cắt đứt được 💕"
    },

    // ===== MIRROR REFLECTION (Gương phản chiếu) =====
    mirrorReflection: {
        title: "Gương Phản Chiếu 🪞",
        subtitle: "Tụi mình giống nhau và bổ sung cho nhau thế nào?",
        personA: { name: "Sún", emoji: "🐻" },
        personB: { name: "Em Bé", emoji: "👸" },
        // Traits comparison — mỗi trait có 2 mặt mirror nhau
        traits: [
            { category: "Tính cách", emoji: "🎭", a: "Mạnh mẽ, quyết đoán", b: "Dịu dàng, tinh tế", spark: "Bổ sung hoàn hảo!" },
            { category: "Thể hiện tình cảm", emoji: "💝", a: "Hành động thiết thực", b: "Lời nói ngọt ngào", spark: "Yêu đủ mọi cách!" },
            { category: "Khi buồn", emoji: "🌧️", a: "Im lặng, suy nghĩ", b: "Cần được ôm ấp", spark: "Luôn hiểu nhau!" },
            { category: "Sở thích ăn uống", emoji: "🍜", a: "Thích nấu cho em", b: "Thích được chăm sóc", spark: "Đội nấu ăn hoàn hảo!" },
            { category: "Khi vui", emoji: "😄", a: "Cười to sảng khoái", b: "Cười híp mắt dễ thương", spark: "Tiếng cười nhân đôi!" },
            { category: "Giấc mơ", emoji: "🌈", a: "Xây tổ ấm cho em", b: "Một gia đình hạnh phúc", spark: "Cùng chung giấc mơ!" }
        ],
        compatibilityScore: 98,
        endMessage: "Tụi mình là hai mảnh ghép hoàn hảo 🧩💕"
    },

    // ===== LOVE STATS =====
    loveStats: {
        title: "Thống kê tình yêu 🧮💕",
        subtitle: "Những con số đáng yêu của tụi mình!",
        // Estimates cho các thống kê vui
        estimatedKisses: 3,       // Số lần hôn trung bình mỗi ngày
        estimatedMeals: 1.5,      // Số bữa ăn cùng nhau mỗi ngày (trung bình)
        estimatedHugs: 5,         // Số lần ôm mỗi ngày
        estimatedPhotos: 0.8,     // Số ảnh chụp cùng nhau mỗi ngày
        customStats: [
            { label: "Lần đi du lịch 🧳", value: 1 },
            { label: "Bộ phim xem cùng nhau 🎬", value: 15 },
            { label: "Lần đi ăn cưới cùng 💒", value: 2 },
            { label: "Lần cãi nhau (nhỏ thôi) 😤", value: 2 },
            { label: "Lần làm hoà ngay 🤗", value: 2 }
        ]
    },

    // ===== SEASONAL EFFECTS =====
    seasonalEffects: {
        enabled: true
        // Tự động theo tháng: 
        // 2-4: Xuân (hoa anh đào 🌸)
        // 5-7: Hè (nắng ☀️)
        // 8-10: Thu (lá rụng 🍂)
        // 11-1: Đông (tuyết ❄️)
    },

    // ===== TIMED LETTER =====
    timedLetter: {
        enabled: true,
        unlockDate: "2026-04-06T00:00:00",  // Ngày kỷ niệm 1 năm
        previewTitle: "Có thư bí mật chờ bạn... 💌",
        previewSubtitle: "Thư sẽ mở được vào ngày kỷ niệm 1 năm!",
        title: "Thư kỷ niệm 1 năm 💝",
        body: "Em bé yêu dấu của Sún,\n\nHôm nay là tròn 1 năm chúng mình bên nhau!\nSún không tin nổi thời gian trôi nhanh thế.\n\nMỗi ngày bên em đều là một ngày hạnh phúc.\nCảm ơn em vì đã kiên nhẫn, vì đã yêu thương Sún.\n\n365 ngày qua là phần mở đầu đẹp nhất,\nvà Sún muốn viết tiếp câu chuyện này với em mãi mãi.\n\nYêu em nhiều nhiều,\nSún của em 🐻💝",
        closing: "Happy 1st Anniversary! 06/04/2025 → 06/04/2026 💕"
    },

    // Floating emojis that appear in the background
    // Find more emojis at: https://emojipedia.org
    floatingEmojis: {
        hearts: ['❤️', '💖', '💝', '💗', '💓'],  // Heart emojis
        bears: ['🧸', '🐻']                       // Cute bear emojis
    },

    // Questions and answers
    // Customize each question and its possible responses
    questions: {
        first: {
            text: "Do you like me?",                                    // First interaction
            yesBtn: "Yes",                                             // Text for "Yes" button
            noBtn: "No",                                               // Text for "No" button
            secretAnswer: "I don't like you, I love you! ❤️"           // Secret hover message
        },
        second: {
            text: "How much do you love me?",                          // For the love meter
            startText: "This much!",                                   // Text before the percentage
            nextBtn: "Next ❤️"                                         // Text for the next button
        },
        third: {
            text: "Will you be my Valentine on February 14th, 2026? 🌹", // The big question!
            yesBtn: "Yes!",                                             // Text for "Yes" button
            noBtn: "No"                                                 // Text for "No" button
        }
    },

    // Love meter messages
    // They show up depending on how far they slide the meter
    loveMessages: {
        extreme: "WOOOOW You love me that much?? 🥰🚀💝",  // Shows when they go past 5000%
        high: "To infinity and beyond! 🚀💝",              // Shows when they go past 1000%
        normal: "And beyond! 🥰"                           // Shows when they go past 100%
    },

    // Messages that appear after they say "Yes!"
    celebration: {
        title: "Yay! I'm the luckiest person in the world! 🎉💝💖💝💓",
        message: "Now come get your gift, a big warm hug and a huge kiss!",
        emojis: "🎁💖🤗💝💋❤️💕",  // These will bounce around
        mediaButtonText: "Zợ ơi bấm nút này 🎁💖🤗💝💋❤️💕" // Text for the celebration media button
    },

    // Handwritten love letter popup
    // Use \n for line breaks in the letter body
    loveLetter: {
        buttonText: "💌 Đọc thư của Sún",
        title: "Gửi em bé của Sún 💌",
        body: "Em ơi,\n\nHôm nay là Valentine, ngày mà anh muốn nói với em rằng...\nAnh yêu em rất nhiều, nhiều hơn cả em tưởng tượng! 💕\n\nCảm ơn em đã luôn ở bên anh, cùng anh đi qua bao nhiêu chuyện vui buồn.\nEm là điều tuyệt vời nhất đã đến với cuộc đời anh. 🌹\n\nAnh hứa sẽ luôn yêu em, chăm sóc em, và làm em cười mỗi ngày.\n\nMãi yêu em,\nSún của em 🐻💝",
        closing: "Happy Valentine's Day 2026 🌹"
    },

    // Anniversary letter popup (from Em bé)
    // Use \n for line breaks
    anniversaryLetter: {
        buttonText: "💌 Thư kỷ niệm của Em bé",
        zodiacFrom: "♒",
        from: "Em bé",
        heart: "❤️",
        zodiacTo: "♈",
        to: "Trọng Khiêm",
        dateSent: "16/02/2026",
        tagline: "💘 Đồng hồ tình yêu vẫn đang chạy…💘",
        body: "Dear yêu dấu của em,\n\nNăm nay, năm đầu tiên được đón năm mới cùng anh, em thấy vui & hạnh phúc lắm 💕\n\nMỗi người trong chúng ta đều mong ước có một tình yêu thật hạnh phúc & gắn bó trong đời, thật may mắn, năm nay em đã gặp được anh. Mỗi một ngày được ở bên anh, em đều trân trọng & thấy quý giá vô cùm, đó là lý do sáng mai em thức dậy và khóc thút thít vì hạnh phúc ✨\n\nAnh à, cám ơn anh vì đã luôn chọn dành cho em những gì tuyệt vời nhất, luôn để tâm đến mong muốn, cảm xúc của em, luôn cho em được là một em bé sau giờ học, giờ làm, điều đó chữa lành em nhiều lắm ạ.\n\nEm biết em vẫn còn nhiều thiếu sót, và cần học hỏi nhiều để trở thành một em bé mạnh mẽ giữa cuộc đời. Nhưng có anh là chỗ dựa, em tin em sẽ có đủ cố gắng & sự động viên để trở thành một phiên bản tốt đẹp nhất.\n\nCám ơn anh iu vì đã mang cho em mọi bình yên trong cuộc sống, kê tay cho em mọi lúc, giành đi lấy đồ lúc còn chưa tỉnh ngủ, chuẩn bị mọi bất ngờ cho em để em biết mình đặc biệt và đáng trân trọng với anh đến như thế nào. Với em, những điều đó cho em niềm vui tooo bự ngay cả khi em đang không được ở cùng anh và cảm nhận niềm hạnh phúc đó, giúp em vượt qua mọi công việc khó thật khó trong quá trình học làm người lớn với cuộc đời hehe.\n\nVới em, anh đáng iu lắm đó! Giống em bé zị. Cần được yêu thương, chăm sóc, tin tưởng, vỗ về & anh thể hiện những điều đó ra một cách tự nhiên mà hong cần giấu đi những mong cầu về hạnh phúc. Em thấy như vậy ngầu 🫆🏻.\n\nEm muốn mãi là em bé nhỏ của anh, là tia nắng ấm áp nhất sưởi ấm anh trên hành trình mà anh sẽ đi qua. Sún của em là giỏi nhất, ngoan nhất, và cũng cần em nhất nữa ha 😝\n\nChúc Khiêm iuuu của em một năm mới thật là may mắn, lên như diều gặp gió, bình an, hạnh phúc, được nhiều người yêu thương quý mến & giúp đỡ.\n\n2026 tới, em muốn nói là, em bé yêu anh rất nhiều, chỉ mong chúng ta cùng nhau đi hết chặng đường còn lại, một cách thật hạnh phúc thui.\n\nChúc mừng năm mới anh yêu 💕\n\nChúc mừng anh đã có được em, và chúc anh giữ được em trong lòng mãi mãi 😝",
        closing: "Iu Khim thúi nhấtttt 💗\nFrom: Em bé w much loveee 🤍😚"
    },

    // Color scheme for the website
    // Use https://colorhunt.co or https://coolors.co to find beautiful color combinations
    colors: {
        backgroundStart: "#ffafbd",      // Gradient start (try pastel colors for a soft look)
        backgroundEnd: "#ffc3a0",        // Gradient end (should complement backgroundStart)
        buttonBackground: "#ff6b6b",     // Button color (should stand out against the background)
        buttonHover: "#ff8787",          // Button hover color (slightly lighter than buttonBackground)
        textColor: "#ff4757"             // Text color (make sure it's readable!)
    },

    // Animation settings
    // Adjust these if you want faster/slower animations
    animations: {
        floatDuration: "15s",           // How long it takes hearts to float up (10-20s recommended)
        floatDistance: "50px",          // How far hearts move sideways (30-70px recommended)
        bounceSpeed: "0.5s",            // Speed of bouncing animations (0.3-0.7s recommended)
        heartExplosionSize: 1.5         // Size of heart explosion effect (1.2-2.0 recommended)
    },

    // Background Music (Optional)
    // Add your own music URL after getting proper licenses
    music: {
        enabled: true,                     // Music feature is enabled
        autoplay: true,                    // Try to autoplay (note: some browsers may block this)
        musicUrl: "Ordinary.mp3", // Music streaming URL (use relative path)
        tracks: {
            default: "Ordinary.mp3",
            apology: "Ngồi Nghe Em Khóc Đạt G Chapter 1 Ác Album Ác Mộng Đẹp.mp3",
            valentine: "Gói Con Tim Làm Quà.mp3"
        },
        startText: "🎵 Zợ ơi nhạc",        // Button text to start music
        stopText: "🔇 Dừng nhạc",         // Button text to stop music
        volume: 0.5                        // Volume level (0.0 to 1.0)
    },

    // Media (images / videos) that can be shown on the final screen
    // Files are auto-imported from the `images/` folder
    // type: "image" | "video"
    media: [
        { type: "image", src: "images/Image (1).jpg", caption: "embene" },
        { type: "image", src: "images/Image (2).jpg", caption: "cuczangvasunne" },
        { type: "image", src: "images/Image (3).jpg", caption: "iuuembenhatne" },
        { type: "image", src: "images/Image (4).jpg", caption: "thanhhonlunne" },
        { type: "image", src: "images/Image (5).jpg", caption: "anvoizone" },
        { type: "image", src: "images/Image.jpg", caption: "zoiuucuasunne" },
        { type: "image", src: "images/Image.png", caption: "ngoannhatne" },
        { type: "video", src: "images/MicrosoftTeams-video (1).mp4", caption: "cucsicuasun" },
        { type: "video", src: "images/MicrosoftTeams-video.mp4", caption: "xinhnhatne" },
        { type: "video", src: "images/MicrosoftTeams-video (2).mp4", caption: "giadinhne" },
        { type: "image", src: "images/Image (6).jpg", caption: "iuuuzo" },
        { type: "image", src: "images/Image (7).jpg", caption: "dinhcaochua" },
        { type: "image", src: "images/Image (8).jpg", caption: "iuuuzo" },
        { type: "image", src: "images/Image (9).jpg", caption: "qualaamluon" },
        { type: "image", src: "images/Image (10).jpg", caption: "xinhnhat" },
        { type: "image", src: "images/Image (11).jpg", caption: "hoanghonne" },
        { type: "image", src: "images/Image (12).jpg", caption: "depchua" },
        { type: "image", src: "images/Image (13).jpg", caption: "anhdaone" },
        { type: "image", src: "images/Image (14).jpg", caption: "zoiune" },
        { type: "video", src: "images/MicrosoftTeams-video (3).mp4", caption: "dalatvoizoiune" },
        { type: "image", src: "images/Image (15).jpg", caption: "thomzoiune" },
    ]
};

// Don't modify anything below this line unless you know what you're doing
window.VALENTINE_CONFIG = CONFIG; 
