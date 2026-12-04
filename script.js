// Initialize configuration
const config = window.VALENTINE_CONFIG;
const apologyFlow = window.ApologyFlow;
const musicRouting = window.MusicRouting;

// Validate configuration
function validateConfig() {
    const warnings = [];

    // Check required fields
    if (!config.valentineName) {
        warnings.push("Valentine's name is not set! Using default.");
        config.valentineName = "My Love";
    }

    // Validate colors
    const isValidHex = (hex) => /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(hex);
    Object.entries(config.colors).forEach(([key, value]) => {
        if (!isValidHex(value)) {
            warnings.push(`Invalid color for ${key}! Using default.`);
            config.colors[key] = getDefaultColor(key);
        }
    });

    // Validate animation values
    if (parseFloat(config.animations.floatDuration) < 5) {
        warnings.push("Float duration too short! Setting to 5s minimum.");
        config.animations.floatDuration = "5s";
    }

    if (config.animations.heartExplosionSize < 1 || config.animations.heartExplosionSize > 3) {
        warnings.push("Heart explosion size should be between 1 and 3! Using default.");
        config.animations.heartExplosionSize = 1.5;
    }

    // Log warnings if any
    if (warnings.length > 0) {
        console.warn("⚠️ Configuration Warnings:");
        warnings.forEach(warning => console.warn("- " + warning));
    }
}

// Default color values
function getDefaultColor(key) {
    const defaults = {
        backgroundStart: "#ffafbd",
        backgroundEnd: "#ffc3a0",
        buttonBackground: "#ff6b6b",
        buttonHover: "#ff8787",
        textColor: "#ff4757"
    };
    return defaults[key];
}

// Set page title
document.title = config.pageTitle;

// ===== PAGE NAVIGATION =====
const ALL_PAGES = ['landingPage', 'valentineFlow', 'timelinePage', 'dateSpinnerPage', 'quizPage', 'messageBoxPage', 'bucketListPage', 'loveStatsPage', 'randomMemoryPage', 'loveReasonsPage', 'loveDnaPage', 'promisePage', 'redThreadPage', 'mirrorPage', 'apologyPage'];
let pageHistory = ['landingPage'];

// Internal: only toggles visibility, does NOT touch history
function switchToPage(pageId) {
    ALL_PAGES.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle('hidden', id !== pageId);
    });
    window.scrollTo(0, 0);
}

// Navigate forward — pushes to history
function showPage(pageId) {
    if (pageHistory[pageHistory.length - 1] !== pageId) {
        pageHistory.push(pageId);
    }
    switchToPage(pageId);
}

// Navigate backward — pops from history (never pushes)
function goBack() {
    if (pageHistory.length > 1) pageHistory.pop();
    switchToPage(pageHistory[pageHistory.length - 1] || 'landingPage');
}

// ===== APOLOGY EXPERIENCE =====
let apologyState = apologyFlow ? apologyFlow.createApologyState() : null;
let apologyUiStage = 'check-in';
let apologyInitialized = false;
const APOLOGY_REPLY_STORAGE_KEY = 'valentine-apology-reply-v1';

function setApologyText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = value || '';
}

function createApologyOption(option, kind, onSelect) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `apology-option apology-option--${kind}`;
    button.dataset.optionId = option.id;

    const emoji = document.createElement('span');
    emoji.className = 'apology-option__emoji';
    emoji.textContent = option.emoji || '💗';

    const content = document.createElement('span');
    content.className = 'apology-option__content';

    const title = document.createElement('strong');
    title.className = 'apology-option__title';
    title.textContent = option.title || '';

    const desc = document.createElement('span');
    desc.className = 'apology-option__desc';
    desc.textContent = option.desc || '';

    const arrow = document.createElement('span');
    arrow.className = 'apology-option__arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '›';

    content.append(title, desc);
    button.append(emoji, content, arrow);
    button.addEventListener('click', () => onSelect(option.id));
    return button;
}

function buildApologyOptions(containerId, options, kind, onSelect) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.replaceChildren();
    (options || []).forEach(option => {
        container.appendChild(createApologyOption(option, kind, onSelect));
    });
}

function getApologyConfig() {
    return config.apologyExperience;
}

function setApologyOptionSelected(containerId, selectedId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.querySelectorAll('[data-option-id]').forEach(button => {
        button.classList.toggle('is-selected', button.dataset.optionId === selectedId);
    });
}

function renderApologyLetter(apology) {
    const letter = apology.letter || {};
    setApologyText('apologyLetterLabel', letter.label);
    setApologyText('apologyLetterTitle', letter.title);
    setApologyText('apologyLetterClosing', letter.closing);

    const body = document.getElementById('apologyLetterBody');
    if (body) {
        body.replaceChildren();
        (letter.paragraphs || []).forEach(paragraph => {
            const p = document.createElement('p');
            p.textContent = paragraph;
            body.appendChild(p);
        });
    }

    const audioWrap = document.getElementById('apologyAudioWrap');
    const audio = document.getElementById('apologyAudio');
    const audioButton = document.getElementById('apologyAudioBtn');
    if (audioWrap && audio && audioButton && apology.audioSrc) {
        audio.src = apology.audioSrc;
        audioButton.textContent = apology.audioLabel || '🔊 Nghe anh nói';
        audioWrap.classList.remove('hidden');
    } else if (audioWrap) {
        audioWrap.classList.add('hidden');
    }
}

function readSavedApologyReply() {
    try {
        return window.localStorage.getItem(APOLOGY_REPLY_STORAGE_KEY) || '';
    } catch (error) {
        return '';
    }
}

function updateApologyReplyCount() {
    const input = document.getElementById('apologyReplyText');
    const count = document.getElementById('apologyReplyCount');
    if (input && count) count.textContent = `${input.value.length}/800`;
}

function saveApologyReply() {
    const input = document.getElementById('apologyReplyText');
    const status = document.getElementById('apologyReplyStatus');
    if (!input || !status) return;

    const value = input.value.trim();
    if (!value) {
        status.textContent = 'Em có thể viết khi em sẵn sàng nhé.';
        return;
    }

    try {
        window.localStorage.setItem(APOLOGY_REPLY_STORAGE_KEY, value);
        status.textContent = getApologyConfig().reply.savedMessage;
    } catch (error) {
        status.textContent = 'Trình duyệt này không cho lưu lại, nhưng anh vẫn có thể đọc ngay trên màn hình.';
    }
}

function showApologyStage(stage) {
    const stages = {
        'check-in': 'apologyStageCheckIn',
        letters: 'apologyStageLetters',
        care: 'apologyStageCare',
        response: 'apologyStageResponse',
        outcome: 'apologyStageOutcome'
    };
    const stepByStage = {
        'check-in': [1, '1/5 · Chọn cảm xúc'],
        letters: [2, '2/5 · Mở phong thư'],
        care: [3, '3/5 · Chọn cách được quan tâm'],
        response: [4, '4/5 · Quyền lựa chọn ở em'],
        outcome: [5, '5/5 · Anh đã nghe em']
    };

    apologyUiStage = stages[stage] ? stage : 'check-in';
    Object.values(stages).forEach(id => {
        const section = document.getElementById(id);
        if (section) section.classList.toggle('hidden', id !== stages[apologyUiStage]);
    });

    const progress = document.getElementById('apologyProgress');
    const fill = document.getElementById('apologyProgressFill');
    const progressText = document.getElementById('apologyProgressText');
    const [step, label] = stepByStage[apologyUiStage];
    if (progress) progress.setAttribute('aria-valuenow', String(step));
    if (fill) fill.style.width = `${step * 20}%`;
    if (progressText) progressText.textContent = label;

    const page = document.getElementById('apologyPage');
    if (page) page.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderApologyState() {
    if (!apologyState) return;
    const apology = getApologyConfig();
    const allNotesOpened = apologyState.openedNotes.length === apologyFlow.NOTE_IDS.length;

    setApologyOptionSelected('apologyFeelingOptions', apologyState.feeling);
    setApologyOptionSelected('apologyCareOptions', apologyState.careChoice);
    setApologyOptionSelected('apologyResponseOptions', apologyState.response);

    const notes = document.getElementById('apologyNotes');
    if (notes) {
        notes.querySelectorAll('[data-note-id]').forEach(note => {
            const opened = apologyState.openedNotes.includes(note.dataset.noteId);
            note.classList.toggle('is-opened', opened);
            note.setAttribute('aria-expanded', String(opened));
        });
    }

    const letter = document.getElementById('apologyLetter');
    if (letter) letter.classList.toggle('hidden', !allNotesOpened);

    const next = document.getElementById('apologyLettersNext');
    if (next) {
        next.disabled = !allNotesOpened;
        next.textContent = allNotesOpened ? 'Mình đi tiếp nhé 💗' : 'Mở đủ ba phong thư trước nhé';
    }

    const replyInput = document.getElementById('apologyReplyText');
    if (replyInput && !replyInput.value) replyInput.value = readSavedApologyReply();
    updateApologyReplyCount();
}

function renderApologyOutcome() {
    if (!apologyState || !apologyState.response) return;
    const apology = getApologyConfig();
    const response = (apology.responses.options || []).find(item => item.id === apologyState.response) || {};
    const care = (apology.care.options || []).find(item => item.id === apologyState.careChoice) || {};
    const outcomeCopy = {
        'give-chance': 'Cảm ơn em vì đã cho anh một cơ hội. Anh sẽ trân trọng nó bằng hành động.',
        'need-time': 'Được, anh sẽ tôn trọng khoảng thời gian của em và không ép em phải ổn ngay.',
        'want-to-say': 'Anh sẵn sàng nghe điều em muốn nói, kể cả khi điều đó không dễ nghe.'
    };

    setApologyText('apologyOutcomeIcon', response.emoji || '🌷');
    setApologyText('apologyOutcomeTitle', response.title || 'Anh đã nghe em');
    setApologyText('apologyOutcomeSubtitle', outcomeCopy[apologyState.response] || response.desc);
    setApologyText('apologyRepairLabel', apology.repairCard.title);
    setApologyText('apologyRepairTitle', care.title || 'Điều anh sẽ làm tiếp theo');
    setApologyText('apologyRepairAction', care.desc || 'Anh sẽ chứng minh bằng hành động cụ thể.');
    setApologyText('apologyRepairFollowUp', apology.repairCard.followUp);

    const repairCard = document.getElementById('apologyRepairCard');
    if (repairCard) repairCard.classList.toggle('hidden', !care.title);

    const replyPanel = document.getElementById('apologyReplyPanel');
    if (replyPanel) replyPanel.classList.toggle('hidden', apologyState.response !== 'want-to-say');
}

function resetApologyFlow() {
    apologyState = apologyFlow.createApologyState();
    showApologyStage('check-in');
    renderApologyState();
    renderApologyOutcome();
    const status = document.getElementById('apologyReplyStatus');
    if (status) status.textContent = '';
}

function initApologyFlow() {
    const apology = getApologyConfig();
    const tile = document.getElementById('goApologyBtn');
    if (!apology || apology.enabled === false) {
        if (tile) tile.classList.add('hidden');
        return;
    }

    if (!apologyInitialized) {
        setApologyText('apologyHeroEmoji', apology.landing.emoji);
        setApologyText('apologyHeroEyebrow', apology.hero.eyebrow);
        setApologyText('apologyTitle', apology.hero.title);
        setApologyText('apologySubtitle', apology.hero.subtitle);
        setApologyText('apologyCheckInTitle', apology.checkIn.title);
        setApologyText('apologyCheckInSubtitle', apology.checkIn.subtitle);
        setApologyText('apologyCareTitle', apology.care.title);
        setApologyText('apologyCareSubtitle', apology.care.subtitle);
        setApologyText('apologyResponseTitle', apology.responses.title);
        setApologyText('apologyResponseSubtitle', apology.responses.subtitle);
        setApologyText('apologyRestartBtn', apology.restartText);
        setApologyText('apologySaveReplyBtn', apology.reply.saveButton);

        buildApologyOptions('apologyFeelingOptions', apology.checkIn.options, 'feeling', feeling => {
            apologyState = apologyFlow.selectFeeling(apologyState, feeling);
            showApologyStage('letters');
            renderApologyState();
        });
        buildApologyOptions('apologyCareOptions', apology.care.options, 'care', careChoice => {
            apologyState = apologyFlow.selectCareChoice(apologyState, careChoice);
            showApologyStage('response');
            renderApologyState();
        });
        buildApologyOptions('apologyResponseOptions', apology.responses.options, 'response', response => {
            apologyState = apologyFlow.selectResponse(apologyState, response);
            renderApologyOutcome();
            showApologyStage('outcome');
            renderApologyState();
        });

        const notes = document.getElementById('apologyNotes');
        if (notes) {
            notes.replaceChildren();
            apology.notes.forEach(note => {
                const button = document.createElement('button');
                button.type = 'button';
                button.className = 'apology-note';
                button.dataset.noteId = note.id;
                button.setAttribute('aria-expanded', 'false');

                const icon = document.createElement('span');
                icon.className = 'apology-note__emoji';
                icon.textContent = note.emoji || '💌';
                const title = document.createElement('strong');
                title.className = 'apology-note__title';
                title.textContent = note.title || '';
                const teaser = document.createElement('span');
                teaser.className = 'apology-note__teaser';
                teaser.textContent = note.teaser || 'Mở phong thư';
                const body = document.createElement('span');
                body.className = 'apology-note__body';
                body.textContent = note.body || '';
                const mark = document.createElement('span');
                mark.className = 'apology-note__mark';
                mark.textContent = '✓';

                button.append(icon, title, teaser, body, mark);
                button.addEventListener('click', () => {
                    apologyState = apologyFlow.openApologyNote(apologyState, note.id);
                    renderApologyState();
                });
                notes.appendChild(button);
            });
        }

        renderApologyLetter(apology);
        document.getElementById('apologyLettersNext').addEventListener('click', () => {
            if (apologyState.openedNotes.length === apologyFlow.NOTE_IDS.length) showApologyStage('care');
        });
        document.getElementById('apologyRestartBtn').addEventListener('click', resetApologyFlow);
        document.getElementById('apologyReplyText').addEventListener('input', updateApologyReplyCount);
        document.getElementById('apologySaveReplyBtn').addEventListener('click', saveApologyReply);

        const audio = document.getElementById('apologyAudio');
        const audioButton = document.getElementById('apologyAudioBtn');
        if (audio && audioButton) {
            audioButton.addEventListener('click', () => {
                if (audio.paused) audio.play().catch(() => {
                    setApologyText('apologyReplyStatus', 'Trình duyệt chặn phát tự động. Em bấm lại để nghe nhé.');
                });
                else audio.pause();
            });
            audio.addEventListener('play', () => { audioButton.textContent = '⏸ Tạm dừng lời anh'; });
            audio.addEventListener('pause', () => { audioButton.textContent = apology.audioLabel || '🔊 Nghe anh nói'; });
        }

        apologyInitialized = true;
    }

    renderApologyState();
    renderApologyOutcome();
    showApologyStage(apologyUiStage);
}

// ===== LOVE COUNTER =====
let counterInterval;
function startLoveCounter() {
    const startDate = new Date(config.landing.startDate);
    function update() {
        const now = new Date();
        let diff = Math.max(0, now - startDate);
        const days = Math.floor(diff / 86400000); diff %= 86400000;
        const hours = Math.floor(diff / 3600000); diff %= 3600000;
        const mins = Math.floor(diff / 60000); diff %= 60000;
        const secs = Math.floor(diff / 1000);
        document.getElementById('counterDays').textContent = days;
        document.getElementById('counterHours').textContent = String(hours).padStart(2, '0');
        document.getElementById('counterMins').textContent = String(mins).padStart(2, '0');
        document.getElementById('counterSecs').textContent = String(secs).padStart(2, '0');
    }
    update();
    counterInterval = setInterval(update, 1000);
}

// ===== HELPER: get media for a milestone =====
function getMediaForMilestone(m) {
    return (m.media && m.media.length > 0) ? m.media : [];
}

// ===== TIMELINE =====
function buildTimeline() {
    const inner = document.getElementById('timelineInner');
    if (!inner || inner.children.length > 0) return;
    const tl = config.timeline;
    document.getElementById('timelineTitle').textContent = tl.title;

    tl.milestones.forEach((m, i) => {
        const item = document.createElement('div');
        item.className = 'tl-item' + (i % 2 === 0 ? ' tl-left' : ' tl-right');
        item.style.animationDelay = (i * 0.15) + 's';

        const media = getMediaForMilestone(m);
        const hasMedia = media.length > 0;
        const photoHint = hasMedia
            ? `<span class="tl-photo-hint">📷 Zợ iuu ơi bấm nút này</span>`
            : '';

        item.innerHTML = `
            <div class="tl-dot">${m.emoji}</div>
            <div class="tl-card${hasMedia ? ' tl-card--clickable' : ''}" data-milestone-index="${i}">
                <span class="tl-date">${m.date}</span>
                <h3 class="tl-card-title">${m.title}</h3>
                <p class="tl-desc">${m.desc}</p>
                ${photoHint}
            </div>
        `;

        if (hasMedia) {
            item.querySelector('.tl-card').addEventListener('click', () => openMilestoneGallery(i));
        }

        inner.appendChild(item);
    });
}

// ===== MILESTONE GALLERY MODAL =====
function openMilestoneGallery(index) {
    const m = config.timeline.milestones[index];
    if (!m) return;
    const media = getMediaForMilestone(m);
    if (media.length === 0) return;

    const modal = document.getElementById('milestoneModal');
    const grid = document.getElementById('milestoneModalGrid');
    document.getElementById('milestoneModalEmoji').textContent = m.emoji;
    document.getElementById('milestoneModalTitle').textContent = m.title;
    document.getElementById('milestoneModalDate').textContent = m.date;

    grid.innerHTML = '';
    media.forEach((item, i) => {
        const card = document.createElement('div');
        card.className = 'ms-gallery-item';
        card.style.animationDelay = (i * 0.06) + 's';

        if (item.type === 'video') {
            card.innerHTML = `<video src="${item.src}" controls playsinline preload="metadata"></video>`;
        } else {
            card.innerHTML = `<img src="${item.src}" alt="${m.title}" loading="lazy">`;
        }
        grid.appendChild(card);
    });

    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeMilestoneGallery() {
    const modal = document.getElementById('milestoneModal');
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

// Initialize the page content when DOM is loaded
window.addEventListener('DOMContentLoaded', () => {
    // Validate configuration first
    validateConfig();

    // ===== PIN LOCK =====
    initPinLock();

    // ===== LANDING PAGE SETUP =====
    document.getElementById('coupleNames').textContent = config.landing.coupleNames;
    document.getElementById('landingSubtitle').textContent = config.landing.subtitle;
    document.getElementById('counterLabel').textContent = config.landing.counterLabel;
    // Update button labels (inner span)
    const valentineLabel = document.querySelector('#goValentineBtn .landing-featured__label');
    if (valentineLabel) valentineLabel.textContent = config.landing.valentineBtn.replace(/^[^\w]*/, '');
    const timelineLabel = document.querySelector('#goTimelineBtn .landing-featured__label');
    if (timelineLabel) timelineLabel.textContent = config.landing.timelineBtn.replace(/^[^\w]*/, '');
    startLoveCounter();

    // ===== DAILY LOVE QUOTE =====
    initDailyQuote();

    // ===== NEXT EVENT COUNTDOWN =====
    initNextEventCountdown();

    // ===== TIMED LETTER =====
    initTimedLetter();

    // ===== APOLOGY EXPERIENCE =====
    initApologyFlow();

    // ===== SEASONAL EFFECTS =====
    initSeasonalEffects();

    // ===== DAY/NIGHT MODE =====
    initDarkMode();

    // Navigation buttons
    document.getElementById('goValentineBtn').addEventListener('click', () => {
        playMusicContext('valentine');
        showPage('valentineFlow');
    });
    document.getElementById('goTimelineBtn').addEventListener('click', () => {
        buildTimeline();
        showPage('timelinePage');
    });
    document.getElementById('goApologyBtn').addEventListener('click', () => {
        playMusicContext('apology');
        initApologyFlow();
        showPage('apologyPage');
    });
    document.getElementById('goDateSpinnerBtn').addEventListener('click', () => {
        initDateSpinner();
        showPage('dateSpinnerPage');
    });
    document.getElementById('goQuizBtn').addEventListener('click', () => {
        initQuiz();
        showPage('quizPage');
    });
    document.getElementById('goMessageBtn').addEventListener('click', () => {
        initMessageBox();
        showPage('messageBoxPage');
    });
    document.getElementById('goBucketBtn').addEventListener('click', () => {
        initBucketList();
        showPage('bucketListPage');
    });
    document.getElementById('goStatsBtn').addEventListener('click', () => {
        initLoveStats();
        showPage('loveStatsPage');
    });
    document.getElementById('goMemoryBtn').addEventListener('click', () => {
        initRandomMemory();
        showPage('randomMemoryPage');
    });
    document.getElementById('goLoveReasonsBtn').addEventListener('click', () => {
        initLoveReasons();
        showPage('loveReasonsPage');
    });
    document.getElementById('goLoveDnaBtn').addEventListener('click', () => {
        initLoveDna();
        showPage('loveDnaPage');
    });
    document.getElementById('goPromiseBtn').addEventListener('click', () => {
        initPromiseSystem();
        showPage('promisePage');
    });
    document.getElementById('goRedThreadBtn').addEventListener('click', () => {
        initRedThread();
        showPage('redThreadPage');
    });
    document.getElementById('goMirrorBtn').addEventListener('click', () => {
        initMirrorReflection();
        showPage('mirrorPage');
    });
    document.getElementById('backFromValentine').addEventListener('click', goBack);
    document.getElementById('backFromTimeline').addEventListener('click', goBack);
    document.getElementById('backFromSpinner').addEventListener('click', goBack);
    document.getElementById('backFromQuiz').addEventListener('click', goBack);
    document.getElementById('backFromMessage').addEventListener('click', goBack);
    document.getElementById('backFromBucket').addEventListener('click', goBack);
    document.getElementById('backFromStats').addEventListener('click', goBack);
    document.getElementById('backFromMemory').addEventListener('click', goBack);
    document.getElementById('backFromLoveReasons').addEventListener('click', goBack);
    document.getElementById('backFromDna').addEventListener('click', goBack);
    document.getElementById('backFromPromise').addEventListener('click', goBack);
    document.getElementById('backFromRedThread').addEventListener('click', goBack);
    document.getElementById('backFromMirror').addEventListener('click', goBack);
    document.getElementById('backFromApology').addEventListener('click', goBack);

    // Milestone gallery modal events
    document.getElementById('closeMilestoneModal').addEventListener('click', closeMilestoneGallery);
    document.getElementById('milestoneModalOverlay').addEventListener('click', closeMilestoneGallery);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !document.getElementById('milestoneModal').classList.contains('hidden')) {
            closeMilestoneGallery();
        }
    });

    // Set texts from config
    document.getElementById('valentineTitle').textContent = `${config.valentineName}, my love...`;
    
    // Set first question texts
    document.getElementById('question1Text').textContent = config.questions.first.text;
    document.getElementById('yesBtn1').textContent = config.questions.first.yesBtn;
    document.getElementById('noBtn1').textContent = config.questions.first.noBtn;
    document.getElementById('secretAnswerBtn').textContent = config.questions.first.secretAnswer;
    
    // Set second question texts
    document.getElementById('question2Text').textContent = config.questions.second.text;
    document.getElementById('startText').textContent = config.questions.second.startText;
    document.getElementById('nextBtn').textContent = config.questions.second.nextBtn;
    
    // Set third question texts
    document.getElementById('question3Text').textContent = config.questions.third.text;
    document.getElementById('yesBtn3').textContent = config.questions.third.yesBtn;
    document.getElementById('noBtn3').textContent = config.questions.third.noBtn;

    // Create initial floating elements
    createFloatingElements();

    // Setup music player
    setupMusicPlayer();

    // Setup celebration media button (hidden if no media configured)
    const showMediaBtn = document.getElementById('showMediaBtn');
    const mediaGallery = document.getElementById('mediaGallery');
    if (showMediaBtn) {
        if (config.media && config.media.length) {
            showMediaBtn.textContent = config.celebration.mediaButtonText || 'Show photos & videos';
            showMediaBtn.addEventListener('click', showMediaGallery);
            showMediaBtn.style.display = 'inline-block';
        } else {
            showMediaBtn.style.display = 'none';
        }
    }

    // Setup love letter button
    const showLetterBtn = document.getElementById('showLetterBtn');
    if (showLetterBtn && config.loveLetter) {
        showLetterBtn.textContent = config.loveLetter.buttonText || '💌 Đọc thư';
        showLetterBtn.addEventListener('click', showLoveLetter);
        showLetterBtn.style.display = 'inline-block';
    } else if (showLetterBtn) {
        showLetterBtn.style.display = 'none';
    }

    // Setup anniversary letter button
    const showAnnivBtn = document.getElementById('showAnnivLetterBtn');
    if (showAnnivBtn && config.anniversaryLetter) {
        showAnnivBtn.textContent = config.anniversaryLetter.buttonText || '💌 Thư kỷ niệm';
        showAnnivBtn.addEventListener('click', showAnniversaryLetter);
        showAnnivBtn.style.display = 'inline-block';
    } else if (showAnnivBtn) {
        showAnnivBtn.style.display = 'none';
    }
});

// Create floating hearts and bears
function createFloatingElements() {
    const container = document.querySelector('.floating-elements');
    
    // Create hearts
    config.floatingEmojis.hearts.forEach(heart => {
        const div = document.createElement('div');
        div.className = 'heart';
        div.innerHTML = heart;
        setRandomPosition(div);
        container.appendChild(div);
    });

    // Create bears
    config.floatingEmojis.bears.forEach(bear => {
        const div = document.createElement('div');
        div.className = 'bear';
        div.innerHTML = bear;
        setRandomPosition(div);
        container.appendChild(div);
    });
}

// Set random position for floating elements
function setRandomPosition(element) {
    element.style.left = Math.random() * 100 + 'vw';
    element.style.animationDelay = Math.random() * 5 + 's';
    element.style.animationDuration = 10 + Math.random() * 20 + 's';
}

// Function to show next question
function showNextQuestion(questionNumber) {
    document.querySelectorAll('.question-section').forEach(q => q.classList.add('hidden'));
    document.getElementById(`question${questionNumber}`).classList.remove('hidden');
}

// Function to move the "No" button when clicked
function moveButton(button) {
    const x = Math.random() * (window.innerWidth - button.offsetWidth);
    const y = Math.random() * (window.innerHeight - button.offsetHeight);
    button.style.position = 'fixed';
    button.style.left = x + 'px';
    button.style.top = y + 'px';
}

// Love meter functionality
const loveMeter = document.getElementById('loveMeter');
const loveValue = document.getElementById('loveValue');
const extraLove = document.getElementById('extraLove');

function setInitialPosition() {
    loveMeter.value = 100;
    loveValue.textContent = 100;
    loveMeter.style.width = '100%';
}

loveMeter.addEventListener('input', () => {
    const value = parseInt(loveMeter.value);
    loveValue.textContent = value;
    
    if (value > 100) {
        extraLove.classList.remove('hidden');
        const overflowPercentage = (value - 100) / 9900;
        const extraWidth = overflowPercentage * window.innerWidth * 0.8;
        loveMeter.style.width = `calc(100% + ${extraWidth}px)`;
        loveMeter.style.transition = 'width 0.3s';
        
        // Show different messages based on the value
        if (value >= 5000) {
            extraLove.classList.add('super-love');
            extraLove.textContent = config.loveMessages.extreme;
        } else if (value > 1000) {
            extraLove.classList.remove('super-love');
            extraLove.textContent = config.loveMessages.high;
        } else {
            extraLove.classList.remove('super-love');
            extraLove.textContent = config.loveMessages.normal;
        }
    } else {
        extraLove.classList.add('hidden');
        extraLove.classList.remove('super-love');
        loveMeter.style.width = '100%';
    }
});

// Initialize love meter
window.addEventListener('DOMContentLoaded', setInitialPosition);
window.addEventListener('load', setInitialPosition);

// Celebration function
function celebrate() {
    document.querySelectorAll('.question-section').forEach(q => q.classList.add('hidden'));
    const celebration = document.getElementById('celebration');
    celebration.classList.remove('hidden');
    
    // Set celebration messages
    document.getElementById('celebrationTitle').textContent = config.celebration.title;
    document.getElementById('celebrationMessage').textContent = config.celebration.message;
    document.getElementById('celebrationEmojis').textContent = config.celebration.emojis;
    
    // Create heart explosion effect
    createHeartExplosion();
}

// Create heart explosion animation
function createHeartExplosion() {
    for (let i = 0; i < 50; i++) {
        const heart = document.createElement('div');
        const randomHeart = config.floatingEmojis.hearts[Math.floor(Math.random() * config.floatingEmojis.hearts.length)];
        heart.innerHTML = randomHeart;
        heart.className = 'heart';
        document.querySelector('.floating-elements').appendChild(heart);
        setRandomPosition(heart);
    }
}

// Show media gallery inside a modal popup (images/videos) from config
function showMediaGallery() {
    const modal = document.getElementById('mediaModal');
    const modalInner = document.getElementById('mediaModalInner');
    const overlay = document.getElementById('mediaModalOverlay');
    const closeBtn = document.getElementById('closeMediaModal');
    if (!modal || !modalInner) return;

    // If already open -> close
    if (!modal.classList.contains('hidden')) {
        closeMediaModal();
        return;
    }

    // Populate once
    if (!modalInner.hasChildNodes()) {
        (config.media || []).forEach(item => {
            const wrapper = document.createElement('div');
            wrapper.className = 'media-item';

            if (item.type === 'image') {
                const img = document.createElement('img');
                img.src = item.src;
                img.alt = item.caption || '';
                wrapper.appendChild(img);
            } else if (item.type === 'video') {
                const vid = document.createElement('video');
                vid.src = item.src;
                vid.controls = true;
                wrapper.appendChild(vid);
            }

            if (item.caption) {
                const cap = document.createElement('p');
                cap.className = 'media-caption';
                cap.textContent = item.caption;
                wrapper.appendChild(cap);
            }

            modalInner.appendChild(wrapper);
        });
    }

    // Show modal
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    // Close handlers
    const onOverlayClick = (e) => { if (e.target === overlay) closeMediaModal(); };
    const onKey = (e) => { if (e.key === 'Escape') closeMediaModal(); };

    overlay.addEventListener('click', onOverlayClick, { once: true });
    closeBtn.addEventListener('click', closeMediaModal, { once: true });
    window.addEventListener('keydown', onKey, { once: true });

    // Helper to remove listeners and hide
    function closeMediaModal() {
        modal.classList.add('hidden');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
        // remove any playing videos
        modal.querySelectorAll('video').forEach(v => { v.pause(); v.currentTime = 0; });
    }
}

// Show love letter popup
function showLoveLetter() {
    const modal = document.getElementById('letterModal');
    const overlay = document.getElementById('letterModalOverlay');
    const closeBtn = document.getElementById('closeLetterModal');
    if (!modal || !config.loveLetter) return;

    // Toggle
    if (!modal.classList.contains('hidden')) {
        closeLetter();
        return;
    }

    // Populate content once
    const titleEl = document.getElementById('letterTitle');
    const bodyEl = document.getElementById('letterBody');
    const closingEl = document.getElementById('letterClosing');
    if (titleEl && !titleEl.textContent) {
        titleEl.textContent = config.loveLetter.title || '';
        bodyEl.textContent = config.loveLetter.body || '';
        closingEl.textContent = config.loveLetter.closing || '';
    }

    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeLetter(); }, { once: true });
    closeBtn.addEventListener('click', closeLetter, { once: true });
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLetter(); }, { once: true });

    function closeLetter() {
        modal.classList.add('hidden');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
    }
}

// Show anniversary letter popup
function showAnniversaryLetter() {
    const modal = document.getElementById('annivLetterModal');
    const overlay = document.getElementById('annivLetterOverlay');
    const closeBtn = document.getElementById('closeAnnivLetter');
    if (!modal || !config.anniversaryLetter) return;

    if (!modal.classList.contains('hidden')) {
        closeAnniv();
        return;
    }

    // Populate once
    const al = config.anniversaryLetter;
    const bodyEl = document.getElementById('annivBody');
    if (bodyEl && !bodyEl.textContent) {
        document.getElementById('annivZodiacFrom').textContent = al.zodiacFrom || '';
        document.getElementById('annivFrom').textContent = al.from || '';
        document.getElementById('annivHeart').textContent = al.heart || '❤️';
        document.getElementById('annivZodiacTo').textContent = al.zodiacTo || '';
        document.getElementById('annivTo').textContent = al.to || '';
        document.getElementById('annivDate').textContent = al.dateSent || '';
        document.getElementById('annivTagline').textContent = al.tagline || '';
        bodyEl.textContent = al.body || '';
        document.getElementById('annivClosing').textContent = al.closing || '';
    }

    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeAnniv(); }, { once: true });
    closeBtn.addEventListener('click', closeAnniv, { once: true });
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAnniv(); }, { once: true });

    function closeAnniv() {
        modal.classList.add('hidden');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
    }
}

// Music Player Setup
let musicPlayer = null;

function updateMusicButton(isPlaying) {
    if (!musicPlayer) return;
    musicPlayer.toggle.textContent = isPlaying ? config.music.stopText : config.music.startText;
}

function getMusicTrack(context) {
    if (musicRouting && typeof musicRouting.getTrackForContext === 'function') {
        return musicRouting.getTrackForContext(context, config.music);
    }

    return config.music.musicUrl;
}

function playCurrentMusic() {
    if (!musicPlayer) return;

    const playPromise = musicPlayer.audio.play();
    updateMusicButton(true);

    if (playPromise !== undefined && playPromise !== null && typeof playPromise.catch === 'function') {
        playPromise.catch(error => {
            console.log("Autoplay prevented by browser");
            updateMusicButton(false);
        });
    }
}

function playMusicContext(context) {
    if (!musicPlayer) return;

    const track = getMusicTrack(context);
    if (!track) return;

    musicPlayer.audio.pause();
    musicPlayer.source.src = track;
    musicPlayer.context = context;
    musicPlayer.audio.load();
    musicPlayer.audio.currentTime = 0;
    playCurrentMusic();
}

function setupMusicPlayer() {
    const musicControls = document.getElementById('musicControls');
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    const musicSource = document.getElementById('musicSource');

    // Only show controls if music is enabled in config
    if (!config.music.enabled) {
        musicControls.style.display = 'none';
        return;
    }

    musicPlayer = {
        audio: bgMusic,
        source: musicSource,
        toggle: musicToggle,
        context: 'default'
    };

    // Set the default track and volume
    musicSource.src = getMusicTrack('default');
    bgMusic.volume = config.music.volume || 0.5;
    bgMusic.load();

    // Try autoplay if enabled
    if (config.music.autoplay) {
        playCurrentMusic();
    } else {
        updateMusicButton(false);
    }

    // The global button always controls the default track. If a special page
    // selected another track, the first click returns to Ordinary.mp3.
    musicToggle.addEventListener('click', () => {
        if (musicPlayer.context !== 'default') {
            playMusicContext('default');
            return;
        }

        if (bgMusic.paused) {
            playCurrentMusic();
        } else {
            bgMusic.pause();
            updateMusicButton(false);
        }
    });
}

// ===== DAILY LOVE QUOTE =====
function initDailyQuote() {
    const quotes = config.dailyQuotes;
    if (!quotes || quotes.length === 0) return;
    const today = new Date();
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
    const quoteIndex = dayOfYear % quotes.length;
    const quoteEl = document.getElementById('dailyQuoteText');
    if (quoteEl) quoteEl.textContent = quotes[quoteIndex];
}

// ===== NEXT EVENT COUNTDOWN =====
let nextEventInterval;
function initNextEventCountdown() {
    const events = config.upcomingEvents;
    if (!events || events.length === 0) {
        const el = document.getElementById('nextEvent');
        if (el) el.style.display = 'none';
        return;
    }

    function updateNextEvent() {
        const now = new Date();
        let closest = null;
        let minDiff = Infinity;

        events.forEach(ev => {
            const evDate = new Date(ev.date + 'T00:00:00');
            const diff = evDate - now;
            if (diff > 0 && diff < minDiff) {
                minDiff = diff;
                closest = ev;
            }
        });

        if (!closest) {
            // All events passed
            const el = document.getElementById('nextEvent');
            if (el) el.style.display = 'none';
            return;
        }

        const daysLeft = Math.ceil(minDiff / 86400000);
        document.getElementById('nextEventEmoji').textContent = closest.emoji || '🎉';
        document.getElementById('nextEventTitle').textContent = closest.title;
        document.getElementById('nextEventDays').textContent = daysLeft;
    }

    updateNextEvent();
    nextEventInterval = setInterval(updateNextEvent, 60000); // update every minute
}

// ===== DATE SPINNER =====
let spinnerInitialized = false;
let isSpinning = false;

function initDateSpinner() {
    if (spinnerInitialized) return;
    spinnerInitialized = true;

    const ds = config.dateSpinner;
    if (!ds) return;

    document.getElementById('spinnerTitle').textContent = ds.title || 'Hôm nay đi đâu? 🎲';

    const wheel = document.getElementById('spinnerWheel');
    const ideas = ds.ideas || [];
    wheel.innerHTML = '';

    // Place emojis in a circle
    const count = ideas.length;
    ideas.forEach((idea, i) => {
        const item = document.createElement('div');
        item.className = 'spinner-item';
        item.textContent = idea.emoji;
        const angle = (360 / count) * i;
        const radius = 100; // px from center
        const rad = (angle - 90) * Math.PI / 180;
        const x = Math.cos(rad) * radius;
        const y = Math.sin(rad) * radius;
        item.style.transform = `translate(${x - 12}px, ${y - 12}px)`;
        wheel.appendChild(item);
    });

    // Center dot
    const center = document.createElement('div');
    center.className = 'spinner-wheel__center';
    center.textContent = '💕';
    wheel.appendChild(center);

    // Spin button
    document.getElementById('spinBtn').addEventListener('click', spinWheel);
}

function spinWheel() {
    if (isSpinning) return;
    isSpinning = true;

    const ideas = config.dateSpinner.ideas;
    const wheel = document.getElementById('spinnerWheel');
    const result = document.getElementById('spinnerResult');
    result.classList.add('hidden');

    // Random spins (5-10 full rotations + random angle)
    const randomIdx = Math.floor(Math.random() * ideas.length);
    const segmentAngle = 360 / ideas.length;
    const extraRotations = (5 + Math.floor(Math.random() * 5)) * 360;
    const targetAngle = extraRotations - (segmentAngle * randomIdx);

    // Reset & spin
    wheel.style.transition = 'none';
    wheel.style.transform = 'rotate(0deg)';

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            wheel.style.transition = 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)';
            wheel.style.transform = `rotate(${targetAngle}deg)`;
        });
    });

    setTimeout(() => {
        const chosen = ideas[randomIdx];
        document.getElementById('spinnerResultEmoji').textContent = chosen.emoji;
        document.getElementById('spinnerResultText').textContent = chosen.text;
        result.classList.remove('hidden');
        isSpinning = false;
    }, 4200);
}

// ===== LOVE QUIZ =====
let quizState = { current: 0, score: 0, initialized: false };

function initQuiz() {
    const qz = config.loveQuiz;
    if (!qz) return;

    document.getElementById('quizTitle').textContent = qz.title || 'Quiz tình yêu 🧩';
    document.getElementById('quizTotal').textContent = '/' + qz.questions.length;

    if (!quizState.initialized) {
        document.getElementById('quizRetryBtn').addEventListener('click', resetQuiz);
        quizState.initialized = true;
    }

    // Reset if already played
    if (quizState.current >= qz.questions.length) {
        // Keep result showing
        return;
    }

    showQuizQuestion(0);
}

function showQuizQuestion(index) {
    const qz = config.loveQuiz;
    const questions = qz.questions;

    if (index >= questions.length) {
        showQuizResult();
        return;
    }

    quizState.current = index;
    const q = questions[index];

    document.getElementById('quizCounter').textContent = `Câu ${index + 1} / ${questions.length}`;
    document.getElementById('quizProgressBar').style.width = `${((index) / questions.length) * 100}%`;
    document.getElementById('quizQuestion').textContent = q.question;

    const optionsEl = document.getElementById('quizOptions');
    optionsEl.innerHTML = '';

    const quizCard = document.getElementById('quizCard');
    const quizResult = document.getElementById('quizResult');
    quizCard.classList.remove('hidden');
    quizResult.classList.add('hidden');

    q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.textContent = opt;
        btn.addEventListener('click', () => handleQuizAnswer(index, i, btn));
        optionsEl.appendChild(btn);
    });
}

function handleQuizAnswer(qIndex, optionIndex, btn) {
    const q = config.loveQuiz.questions[qIndex];
    const options = document.querySelectorAll('.quiz-option');

    // Disable all options
    options.forEach(o => o.classList.add('quiz-option--disabled'));

    if (optionIndex === q.correct) {
        btn.classList.add('quiz-option--correct');
        quizState.score++;
    } else {
        btn.classList.add('quiz-option--wrong');
        // Highlight correct answer
        options[q.correct].classList.add('quiz-option--correct');
    }

    // Auto advance after 1.2s
    setTimeout(() => {
        showQuizQuestion(qIndex + 1);
    }, 1200);
}

function showQuizResult() {
    const qz = config.loveQuiz;
    const total = qz.questions.length;
    const score = quizState.score;
    const pct = score / total;

    document.getElementById('quizCard').classList.add('hidden');
    document.getElementById('quizResult').classList.remove('hidden');
    document.getElementById('quizProgressBar').style.width = '100%';
    document.getElementById('quizCounter').textContent = 'Hoàn thành! 🎉';

    document.getElementById('quizScore').textContent = score;
    document.getElementById('quizTotal').textContent = '/' + total;

    let msg;
    if (pct === 1) msg = qz.resultMessages.perfect;
    else if (pct >= 0.7) msg = qz.resultMessages.great;
    else if (pct >= 0.4) msg = qz.resultMessages.good;
    else msg = qz.resultMessages.needMore;

    document.getElementById('quizResultMsg').textContent = msg;
}

function resetQuiz() {
    quizState.current = 0;
    quizState.score = 0;
    showQuizQuestion(0);
}

// ===== MESSAGE BOX =====
let msgboxInitialized = false;
const MSG_STORAGE_KEY = 'valentine_messages';

function initMessageBox() {
    const mb = config.messageBox;
    if (!mb) return;

    document.getElementById('msgboxTitle').textContent = mb.title || 'Hộp thư bí mật 💌';
    document.getElementById('msgboxSubtitle').textContent = mb.subtitle || '';
    document.getElementById('msgboxInput').placeholder = mb.placeholder || 'Viết lời nhắn...';
    document.getElementById('msgboxSendBtn').textContent = mb.sendButtonText || '💌 Gửi';
    document.getElementById('msgboxEmpty').textContent = mb.emptyText || '';

    if (!msgboxInitialized) {
        document.getElementById('msgboxSendBtn').addEventListener('click', sendMessage);
        msgboxInitialized = true;
    }

    renderMessages();
}

function getMessages() {
    try {
        return JSON.parse(localStorage.getItem(MSG_STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

function saveMessages(msgs) {
    localStorage.setItem(MSG_STORAGE_KEY, JSON.stringify(msgs));
}

function sendMessage() {
    const input = document.getElementById('msgboxInput');
    const text = input.value.trim();
    if (!text) return;

    const msgs = getMessages();
    msgs.unshift({
        id: Date.now(),
        text: text,
        date: new Date().toLocaleString('vi-VN')
    });
    saveMessages(msgs);
    input.value = '';
    renderMessages();
}

function deleteMessage(id) {
    const msgs = getMessages().filter(m => m.id !== id);
    saveMessages(msgs);
    renderMessages();
}

function renderMessages() {
    const list = document.getElementById('msgboxList');
    const emptyEl = document.getElementById('msgboxEmpty');
    const msgs = getMessages();

    list.innerHTML = '';

    if (msgs.length === 0) {
        emptyEl.style.display = 'block';
        return;
    }

    emptyEl.style.display = 'none';

    msgs.forEach(msg => {
        const item = document.createElement('div');
        item.className = 'msgbox-item';
        item.innerHTML = `
            <p class="msgbox-item__text">${escapeHtml(msg.text)}</p>
            <div class="msgbox-item__meta">
                <span class="msgbox-item__date">${msg.date}</span>
                <button class="msgbox-item__delete" title="Xoá">🗑️ Xoá</button>
            </div>
        `;
        item.querySelector('.msgbox-item__delete').addEventListener('click', () => deleteMessage(msg.id));
        list.appendChild(item);
    });
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// ===== DAY/NIGHT MODE =====
function initDarkMode() {
    if (!config.darkMode || !config.darkMode.enabled) {
        const toggle = document.getElementById('themeToggle');
        if (toggle) toggle.style.display = 'none';
        return;
    }

    const toggle = document.getElementById('themeToggle');
    const icon = document.getElementById('themeIcon');
    const saved = localStorage.getItem('valentine_dark_mode');

    if (saved === 'true') {
        enableDarkMode();
    }

    toggle.addEventListener('click', () => {
        if (document.body.classList.contains('dark-mode')) {
            disableDarkMode();
        } else {
            enableDarkMode();
        }
    });

    function enableDarkMode() {
        document.body.classList.add('dark-mode');
        icon.textContent = '☀️';
        localStorage.setItem('valentine_dark_mode', 'true');

        // Apply dark colors to CSS vars
        const dc = config.darkMode.darkColors;
        if (dc) {
            document.documentElement.style.setProperty('--dark-bg-1', dc.backgroundStart);
            document.documentElement.style.setProperty('--dark-bg-2', dc.backgroundEnd);
        }

        // Add stars effect
        addStars();
    }

    function disableDarkMode() {
        document.body.classList.remove('dark-mode');
        icon.textContent = '🌙';
        localStorage.setItem('valentine_dark_mode', 'false');

        // Remove stars
        removeStars();
    }
}

function addStars() {
    const container = document.querySelector('.floating-elements');
    if (!container) return;
    // Remove existing stars first
    container.querySelectorAll('.star').forEach(s => s.remove());

    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + 'vw';
        star.style.top = Math.random() * 100 + 'vh';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (1 + Math.random() * 2) + 's';
        star.style.width = (2 + Math.random() * 3) + 'px';
        star.style.height = star.style.width;
        container.appendChild(star);
    }
}

function removeStars() {
    const container = document.querySelector('.floating-elements');
    if (!container) return;
    container.querySelectorAll('.star').forEach(s => s.remove());
}

// ===== PIN LOCK =====
function initPinLock() {
    const pl = config.pinLock;
    if (!pl || !pl.enabled) {
        // No pin lock — hide the screen, show landing
        const lockScreen = document.getElementById('pinLockScreen');
        if (lockScreen) lockScreen.classList.add('hidden');
        document.getElementById('landingPage').classList.remove('hidden');
        return;
    }

    // Check if already unlocked this session
    if (sessionStorage.getItem('valentine_unlocked') === 'true') {
        document.getElementById('pinLockScreen').classList.add('hidden');
        document.getElementById('landingPage').classList.remove('hidden');
        return;
    }

    // Show lock screen, hide landing
    const lockScreen = document.getElementById('pinLockScreen');
    lockScreen.classList.remove('hidden');
    document.getElementById('landingPage').classList.add('hidden');

    document.getElementById('pinLockTitle').textContent = pl.title || '🔒';
    document.getElementById('pinLockSubtitle').textContent = pl.subtitle || '';
    document.getElementById('pinHint').textContent = pl.hint || '';

    const pinInput = document.getElementById('pinInput');
    const pinSubmit = document.getElementById('pinSubmitBtn');
    const pinError = document.getElementById('pinError');

    function tryUnlock() {
        const val = pinInput.value.trim();
        if (val === pl.pin) {
            sessionStorage.setItem('valentine_unlocked', 'true');
            lockScreen.style.animation = 'modalFadeIn 0.4s ease reverse forwards';
            setTimeout(() => {
                lockScreen.classList.add('hidden');
                lockScreen.style.animation = '';
                document.getElementById('landingPage').classList.remove('hidden');
            }, 400);
        } else {
            pinError.textContent = pl.wrongPinMsg || 'Sai mật khẩu!';
            pinError.classList.remove('hidden');
            pinInput.value = '';
            pinInput.focus();
            // Shake effect
            pinError.style.animation = 'none';
            requestAnimationFrame(() => { pinError.style.animation = 'shake 0.5s ease'; });
        }
    }

    pinSubmit.addEventListener('click', tryUnlock);
    pinInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') tryUnlock(); });
    pinInput.focus();
}

// ===== BUCKET LIST =====
let bucketInitialized = false;
const BUCKET_STORAGE_KEY = 'valentine_bucket_list';

function initBucketList() {
    const bl = config.bucketList;
    if (!bl) return;

    document.getElementById('bucketTitle').textContent = bl.title || 'Bucket List 🪣';
    document.getElementById('bucketSubtitle').textContent = bl.subtitle || '';
    document.getElementById('bucketAddInput').placeholder = bl.addPlaceholder || 'Thêm...';
    document.getElementById('bucketAddBtn').textContent = bl.addButtonText || '➕ Thêm';

    if (!bucketInitialized) {
        document.getElementById('bucketAddBtn').addEventListener('click', addBucketItem);
        document.getElementById('bucketAddInput').addEventListener('keydown', (e) => {
            if (e.key === 'Enter') addBucketItem();
        });
        bucketInitialized = true;

        // Init default items if no saved data
        if (!localStorage.getItem(BUCKET_STORAGE_KEY)) {
            const defaultItems = (bl.items || []).map((text, i) => ({
                id: Date.now() + i,
                text: text,
                done: false
            }));
            saveBucketItems(defaultItems);
        }
    }

    renderBucketList();
}

function getBucketItems() {
    try { return JSON.parse(localStorage.getItem(BUCKET_STORAGE_KEY)) || []; }
    catch { return []; }
}
function saveBucketItems(items) {
    localStorage.setItem(BUCKET_STORAGE_KEY, JSON.stringify(items));
}

function addBucketItem() {
    const input = document.getElementById('bucketAddInput');
    const text = input.value.trim();
    if (!text) return;
    const items = getBucketItems();
    items.push({ id: Date.now(), text: text, done: false });
    saveBucketItems(items);
    input.value = '';
    renderBucketList();
}

function toggleBucketItem(id) {
    const items = getBucketItems();
    const item = items.find(i => i.id === id);
    if (item) item.done = !item.done;
    saveBucketItems(items);
    renderBucketList();
}

function deleteBucketItem(id) {
    const items = getBucketItems().filter(i => i.id !== id);
    saveBucketItems(items);
    renderBucketList();
}

function renderBucketList() {
    const list = document.getElementById('bucketListItems');
    const items = getBucketItems();
    list.innerHTML = '';

    items.forEach(item => {
        const el = document.createElement('div');
        el.className = 'bucket-item' + (item.done ? ' bucket-item--done' : '');
        el.innerHTML = `
            <div class="bucket-item__checkbox ${item.done ? 'bucket-item__checkbox--checked' : ''}">${item.done ? '✓' : ''}</div>
            <span class="bucket-item__text">${escapeHtml(item.text)}</span>
            <button class="bucket-item__delete" title="Xoá">🗑️</button>
        `;
        el.querySelector('.bucket-item__checkbox').addEventListener('click', () => toggleBucketItem(item.id));
        el.querySelector('.bucket-item__delete').addEventListener('click', () => deleteBucketItem(item.id));
        list.appendChild(el);
    });

    // Update progress
    const total = items.length;
    const done = items.filter(i => i.done).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    document.getElementById('bucketProgressBar').style.width = pct + '%';
    document.getElementById('bucketProgressText').textContent = total > 0
        ? `${done}/${total} hoàn thành (${pct}%) ${pct === 100 ? '🎉' : ''}`
        : '';
}

// ===== LOVE STATS =====
let statsInitialized = false;

function initLoveStats() {
    if (statsInitialized) return;
    statsInitialized = true;

    const ls = config.loveStats;
    if (!ls) return;

    document.getElementById('statsTitle').textContent = ls.title || 'Thống kê 🧮';
    document.getElementById('statsSubtitle').textContent = ls.subtitle || '';

    const grid = document.getElementById('statsGrid');
    grid.innerHTML = '';

    const startDate = new Date(config.landing.startDate);
    const now = new Date();
    const diffMs = now - startDate;
    const totalDays = Math.floor(diffMs / 86400000);
    const totalHours = Math.floor(diffMs / 3600000);
    const totalMinutes = Math.floor(diffMs / 60000);

    const stats = [
        { emoji: '📅', value: totalDays.toLocaleString(), label: 'Ngày yêu nhau' },
        { emoji: '⏰', value: totalHours.toLocaleString(), label: 'Giờ hạnh phúc' },
        { emoji: '⏱️', value: totalMinutes.toLocaleString(), label: 'Phút bên nhau' },
        { emoji: '💋', value: '∞', label: 'Lần hôn (ước tính)' },
        { emoji: '🤗', value: 99999, label: 'Lần ôm (ước tính)' },
        { emoji: '🍽️', value: Math.floor(totalDays * (ls.estimatedMeals || 1.5)).toLocaleString(), label: 'Bữa ăn cùng nhau' },
        { emoji: '📸', value: 99999, label: 'Ảnh chụp cùng nhau' },
        { emoji: '💕', value: '∞', label: 'Lượng tình yêu' },
        { emoji: '💕', value: '∞', label: 'Tình cảm dành cho zợ iu' }
    ];

    // Add custom stats
    if (ls.customStats) {
        ls.customStats.forEach(cs => {
            stats.push({ emoji: cs.label.match(/[\p{Emoji}]/u)?.[0] || '💝', value: cs.value.toString(), label: cs.label });
        });
    }

    stats.forEach((s, i) => {
        const card = document.createElement('div');
        card.className = 'stats-card';
        card.style.animationDelay = (i * 0.08) + 's';
        card.innerHTML = `
            <span class="stats-card__emoji">${s.emoji}</span>
            <span class="stats-card__value">${s.value}</span>
            <span class="stats-card__label">${s.label}</span>
        `;
        grid.appendChild(card);
    });
}

// ===== LOVE DNA =====
let dnaInitialized = false;

function initLoveDna() {
    const dc = config.loveDna;
    if (!dc) return;

    document.getElementById('dnaTitle').textContent = dc.title || 'DNA Tình Yêu 🧬';
    document.getElementById('dnaSubtitle').textContent = dc.subtitle || '';

    buildDnaHelix();
    animateDnaScore(dc.overallScore || 95);
    buildDnaTraits(dc.traits || []);
    drawRadarChart(dc.traits || []);

    if (!dnaInitialized) {
        document.getElementById('dnaRegenerateBtn').addEventListener('click', () => {
            // Randomize slightly for fun
            const traits = (dc.traits || []).map(t => ({
                ...t,
                score: Math.min(100, Math.max(60, t.score + Math.floor(Math.random() * 15) - 7))
            }));
            buildDnaTraits(traits);
            drawRadarChart(traits);
            const avg = Math.round(traits.reduce((s, t) => s + t.score, 0) / traits.length);
            animateDnaScore(avg);
        });
        dnaInitialized = true;
    }
}

function buildDnaHelix() {
    const helix = document.getElementById('dnaHelix');
    helix.innerHTML = '';
    const colors = ['#ff6b81', '#a29bfe', '#55efc4', '#fdcb6e', '#fd79a8', '#74b9ff'];
    for (let i = 0; i < 20; i++) {
        const strand = document.createElement('div');
        strand.className = 'dna-helix__strand';
        strand.style.background = colors[i % colors.length];
        strand.style.height = '60px';
        strand.style.animationDelay = (i * 0.1) + 's';
        helix.appendChild(strand);
    }
}

function animateDnaScore(target) {
    const el = document.getElementById('dnaScoreValue');
    let current = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = current;
    }, 30);
}

function buildDnaTraits(traits) {
    const container = document.getElementById('dnaTraits');
    container.innerHTML = '';
    const gradients = [
        'linear-gradient(90deg, #ff6b81, #ee5a6f)',
        'linear-gradient(90deg, #a29bfe, #6c5ce7)',
        'linear-gradient(90deg, #55efc4, #00b894)',
        'linear-gradient(90deg, #fdcb6e, #f39c12)',
        'linear-gradient(90deg, #fd79a8, #e84393)',
        'linear-gradient(90deg, #74b9ff, #0984e3)'
    ];
    traits.forEach((t, i) => {
        const card = document.createElement('div');
        card.className = 'dna-trait';
        card.style.animationDelay = (i * 0.1) + 's';
        card.innerHTML = `
            <span class="dna-trait__emoji">${t.emoji}</span>
            <span class="dna-trait__name">${t.name}</span>
            <div class="dna-trait__bar"><div class="dna-trait__bar-fill" style="background:${gradients[i % gradients.length]}"></div></div>
            <span class="dna-trait__value">${t.score}%</span>
            <span class="dna-trait__desc">${t.desc || ''}</span>
        `;
        container.appendChild(card);
        // Animate bar fill
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                card.querySelector('.dna-trait__bar-fill').style.width = t.score + '%';
            });
        });
    });
}

function drawRadarChart(traits) {
    const canvas = document.getElementById('dnaRadarCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2;
    const R = Math.min(cx, cy) - 40;
    const n = traits.length;
    if (n < 3) return;

    ctx.clearRect(0, 0, W, H);

    // Draw grid rings
    const isDark = document.body.classList.contains('dark-mode');
    for (let ring = 1; ring <= 4; ring++) {
        const r = (R * ring) / 4;
        ctx.beginPath();
        for (let i = 0; i <= n; i++) {
            const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
            const x = cx + r * Math.cos(angle);
            const y = cy + r * Math.sin(angle);
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)';
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    // Draw axes + labels
    traits.forEach((t, i) => {
        const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
        const x = cx + R * Math.cos(angle);
        const y = cy + R * Math.sin(angle);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)';
        ctx.stroke();
        // Label
        const lx = cx + (R + 22) * Math.cos(angle);
        const ly = cy + (R + 22) * Math.sin(angle);
        ctx.font = '11px Poppins, sans-serif';
        ctx.fillStyle = isDark ? '#a0a0c0' : '#888';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(t.emoji + ' ' + t.name, lx, ly);
    });

    // Draw filled polygon
    ctx.beginPath();
    traits.forEach((t, i) => {
        const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
        const r = (R * t.score) / 100;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, 'rgba(255,107,129,0.35)');
    grad.addColorStop(1, 'rgba(162,155,254,0.35)');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,107,129,0.7)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw dots
    traits.forEach((t, i) => {
        const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
        const r = (R * t.score) / 100;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#ff6b81';
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
    });
}

// ===== PROMISE SYSTEM =====
let promiseInitialized = false;
const PROMISE_STORAGE_KEY = 'valentine_promises';

function getStoredPromises() {
    try {
        return JSON.parse(localStorage.getItem(PROMISE_STORAGE_KEY)) || null;
    } catch { return null; }
}

function savePromises(promises) {
    localStorage.setItem(PROMISE_STORAGE_KEY, JSON.stringify(promises));
}

function initPromiseSystem() {
    const pc = config.promiseSystem;
    if (!pc) return;

    document.getElementById('promiseTitle').textContent = pc.title || 'Lời hứa 🤝';
    document.getElementById('promiseSubtitle').textContent = pc.subtitle || '';

    // Load stored or init from config
    let promises = getStoredPromises();
    if (!promises) {
        promises = (pc.promises || []).map((text, i) => ({
            id: i + 1,
            text,
            done: false,
            date: null
        }));
        savePromises(promises);
    }

    renderPromises(promises);

    if (!promiseInitialized) {
        document.getElementById('promiseAddBtn').addEventListener('click', addNewPromise);
        document.getElementById('promiseInput').addEventListener('keydown', (e) => {
            if (e.key === 'Enter') addNewPromise();
        });
        promiseInitialized = true;
    }
}

function renderPromises(promises) {
    const list = document.getElementById('promiseList');
    list.innerHTML = '';

    const total = promises.length;
    const done = promises.filter(p => p.done).length;

    // Progress
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    document.getElementById('promiseProgressFill').style.width = pct + '%';
    document.getElementById('promiseProgressText').textContent = `${done}/${total} lời hứa đã thực hiện (${pct}%)`;

    promises.forEach((p) => {
        const card = document.createElement('div');
        card.className = 'promise-card' + (p.done ? ' promise-card--done' : '');
        card.style.position = 'relative';
        card.innerHTML = `
            <div class="promise-card__check">${p.done ? '✓' : ''}</div>
            <div class="promise-card__content">
                <p class="promise-card__text">${escapeHTML(p.text)}</p>
                ${p.date ? `<p class="promise-card__date">✅ ${p.date}</p>` : ''}
            </div>
            <button class="promise-card__delete" title="Xoá">✕</button>
        `;

        // Toggle done
        card.querySelector('.promise-card__check').addEventListener('click', (e) => {
            e.stopPropagation();
            togglePromise(p.id, card);
        });

        // Delete
        card.querySelector('.promise-card__delete').addEventListener('click', (e) => {
            e.stopPropagation();
            deletePromise(p.id);
        });

        list.appendChild(card);
    });
}

function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function togglePromise(id, cardEl) {
    const promises = getStoredPromises() || [];
    const p = promises.find(x => x.id === id);
    if (!p) return;
    p.done = !p.done;
    p.date = p.done ? new Date().toLocaleDateString('vi-VN') : null;
    savePromises(promises);

    // Confetti burst if marking done
    if (p.done && cardEl) {
        spawnPromiseConfetti(cardEl);
    }

    renderPromises(promises);
}

function deletePromise(id) {
    let promises = getStoredPromises() || [];
    promises = promises.filter(x => x.id !== id);
    savePromises(promises);
    renderPromises(promises);
}

function addNewPromise() {
    const input = document.getElementById('promiseInput');
    const text = input.value.trim();
    if (!text) return;

    const promises = getStoredPromises() || [];
    const maxId = promises.reduce((max, p) => Math.max(max, p.id), 0);
    promises.push({ id: maxId + 1, text, done: false, date: null });
    savePromises(promises);
    renderPromises(promises);
    input.value = '';
}

function spawnPromiseConfetti(cardEl) {
    const emojis = ['🎉', '✨', '💖', '🌟', '💕', '🎊'];
    for (let i = 0; i < 6; i++) {
        const span = document.createElement('span');
        span.className = 'promise-confetti';
        span.textContent = emojis[i % emojis.length];
        span.style.setProperty('--cx', (Math.random() * 80 - 40) + 'px');
        span.style.setProperty('--cy', (Math.random() * -60 - 20) + 'px');
        span.style.left = '50%';
        span.style.top = '50%';
        cardEl.appendChild(span);
        setTimeout(() => span.remove(), 900);
    }
}

// ===== RED THREAD OF FATE (Sợi chỉ đỏ định mệnh) — full redesign =====
let rtCleanup = null; // store cleanup function for scroll/mouse listeners

function initRedThread() {
    const rt = config.redThread;
    if (!rt) return;

    // Cleanup previous listeners if re-opening
    if (rtCleanup) { rtCleanup(); rtCleanup = null; }

    // -- Title & subtitle --
    document.getElementById('redThreadTitle').textContent = rt.title || 'Sợi Chỉ Đỏ 🔴';
    document.getElementById('redThreadSubtitle').textContent = rt.subtitle || '';

    // -- Stars background --
    const starsEl = document.getElementById('rtStars');
    starsEl.innerHTML = '';
    for (let i = 0; i < 80; i++) {
        const star = document.createElement('div');
        star.className = 'rt-star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.setProperty('--dur', (3 + Math.random() * 5) + 's');
        star.style.setProperty('--peak', (0.4 + Math.random() * 0.6).toFixed(2));
        star.style.animationDelay = (Math.random() * 5) + 's';
        const size = 1 + Math.random() * 2;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        starsEl.appendChild(star);
    }

    // -- Avatars --
    const avatarA = document.getElementById('rtAvatarA');
    const avatarB = document.getElementById('rtAvatarB');
    avatarA.querySelector('.rt-avatar__emoji').textContent = rt.personA.emoji || '🐻';
    avatarA.querySelector('.rt-avatar__name').textContent = rt.personA.name || 'A';
    avatarB.querySelector('.rt-avatar__emoji').textContent = rt.personB.emoji || '👸';
    avatarB.querySelector('.rt-avatar__name').textContent = rt.personB.name || 'B';

    // -- Hero SVG string path (wavy line between avatars) --
    const heroPath = document.getElementById('rtHeroPath');
    const ghostPath = document.getElementById('rtHeroPathGhost');
    const baseD = 'M 50,100 C 150,40 200,160 300,100 C 400,40 450,160 550,100';
    heroPath.setAttribute('d', baseD);
    ghostPath.setAttribute('d', baseD);
    // Re-trigger draw animation
    [heroPath, ghostPath].forEach(p => {
        p.style.animation = 'none';
        void p.offsetHeight;
        p.style.animation = 'rtStringDraw 2.5s cubic-bezier(.22,.68,0,.98) forwards 1.5s';
    });

    // -- Mouse interaction: subtle wave distortion on the hero string --
    const heroSvg = document.getElementById('rtHeroSvg');
    let mouseWaveAF = null;
    function onMouseMoveHero(e) {
        if (mouseWaveAF) return;
        mouseWaveAF = requestAnimationFrame(() => {
            const rect = heroSvg.getBoundingClientRect();
            const relY = (e.clientY - rect.top) / rect.height;  // 0-1
            const relX = (e.clientX - rect.left) / rect.width;
            const wave = Math.sin(relX * Math.PI) * (relY - 0.5) * 60;
            const d = `M 50,100 C 150,${40 + wave} 200,${160 - wave} 300,${100 + wave * 0.5} C 400,${40 - wave * 0.5} 450,${160 + wave} 550,100`;
            heroPath.setAttribute('d', d);
            ghostPath.setAttribute('d', d);
            mouseWaveAF = null;
        });
    }
    function onMouseLeaveHero() {
        heroPath.setAttribute('d', baseD);
        ghostPath.setAttribute('d', baseD);
    }
    heroSvg.addEventListener('mousemove', onMouseMoveHero);
    heroSvg.addEventListener('mouseleave', onMouseLeaveHero);

    // -- Glowing particles that travel along the hero string --
    const particlesEl = document.getElementById('rtParticles');
    particlesEl.innerHTML = '';
    const particleCount = 8;
    const particles = [];
    for (let i = 0; i < particleCount; i++) {
        const p = document.createElement('div');
        p.className = 'rt-particle';
        particlesEl.appendChild(p);
        particles.push({ el: p, progress: i / particleCount, speed: 0.001 + Math.random() * 0.001 });
    }

    let particleRAF;
    function animateParticles() {
        const pathEl = heroPath;
        try {
            const totalLen = pathEl.getTotalLength();
            particles.forEach(p => {
                p.progress += p.speed;
                if (p.progress > 1) p.progress -= 1;
                const pt = pathEl.getPointAtLength(p.progress * totalLen);
                // Convert SVG coords to screen coords
                const svgRect = heroSvg.getBoundingClientRect();
                const viewBox = heroSvg.viewBox.baseVal;
                const scaleX = svgRect.width / viewBox.width;
                const scaleY = svgRect.height / viewBox.height;
                const screenX = svgRect.left + pt.x * scaleX - particlesEl.getBoundingClientRect().left;
                const screenY = svgRect.top + pt.y * scaleY - particlesEl.getBoundingClientRect().top;
                p.el.style.left = screenX + 'px';
                p.el.style.top = screenY + 'px';
                p.el.style.opacity = (0.4 + Math.sin(p.progress * Math.PI) * 0.6).toFixed(2);
            });
        } catch(e) { /* path not ready */ }
        particleRAF = requestAnimationFrame(animateParticles);
    }
    // Start particles after string draws
    setTimeout(() => animateParticles(), 4000);

    // -- Build timeline knots --
    const knotsContainer = document.getElementById('rtTimelineKnots');
    knotsContainer.innerHTML = '';

    (rt.knots || []).forEach((knot, i) => {
        const knotEl = document.createElement('div');
        knotEl.className = 'rt-knot' + (knot.conflict ? ' rt-knot--conflict' : '');

        knotEl.innerHTML = `
            <div class="rt-knot__dot">${knot.emoji || '✨'}</div>
            <div class="rt-knot__content">
                <p class="rt-knot__title">${knot.title || ''}</p>
                <p class="rt-knot__desc">${knot.desc || ''}</p>
                ${knot.date ? `<p class="rt-knot__date">${knot.date}</p>` : ''}
            </div>
        `;
        knotsContainer.appendChild(knotEl);
    });

    // -- Scroll-driven animations --
    const scrollWrapper = document.getElementById('rtScrollWrapper');
    const verticalString = document.querySelector('.rt-string--vertical');
    const heartPath = document.getElementById('rtHeartPath');
    const endMsg = document.getElementById('rtEndMsg');
    endMsg.textContent = rt.endMessage || '';
    endMsg.classList.remove('visible');

    // Reset vertical string & heart
    verticalString.classList.remove('drawn');
    heartPath.classList.remove('drawn');

    function onScroll() {
        const scrollTop = scrollWrapper.scrollTop;
        const wrapperH = scrollWrapper.scrollHeight - scrollWrapper.clientHeight;
        const progress = wrapperH > 0 ? scrollTop / wrapperH : 0;

        // Fade out scroll hint
        const hint = document.getElementById('rtScrollHint');
        if (hint) hint.style.opacity = Math.max(0, 1 - scrollTop / 100);

        // Trigger vertical string draw when hero is scrolled past
        if (scrollTop > scrollWrapper.clientHeight * 0.5) {
            verticalString.classList.add('drawn');
        }

        // Reveal knots on scroll (intersection-like)
        const knots = knotsContainer.querySelectorAll('.rt-knot');
        knots.forEach((knot) => {
            const knotRect = knot.getBoundingClientRect();
            const wrapperRect = scrollWrapper.getBoundingClientRect();
            if (knotRect.top < wrapperRect.bottom - 60) {
                knot.classList.add('visible');
            }
        });

        // Heart drawing at bottom
        if (progress > 0.75) {
            heartPath.classList.add('drawn');
        }
        if (progress > 0.85) {
            endMsg.classList.add('visible');
        }
    }

    scrollWrapper.addEventListener('scroll', onScroll, { passive: true });

    // Reset scroll position
    scrollWrapper.scrollTop = 0;

    // Cleanup function
    rtCleanup = () => {
        scrollWrapper.removeEventListener('scroll', onScroll);
        heroSvg.removeEventListener('mousemove', onMouseMoveHero);
        heroSvg.removeEventListener('mouseleave', onMouseLeaveHero);
        if (particleRAF) cancelAnimationFrame(particleRAF);
        rtCleanup = null;
    };
}

// ===== MIRROR REFLECTION (Gương phản chiếu) =====
function initMirrorReflection() {
    const mr = config.mirrorReflection;
    if (!mr) return;

    document.getElementById('mirrorTitle').textContent = mr.title || 'Gương Phản Chiếu 🪞';
    document.getElementById('mirrorSubtitle').textContent = mr.subtitle || '';

    // Set person names
    document.getElementById('mirrorEmojiA').textContent = mr.personA.emoji || '🐻';
    document.getElementById('mirrorNameA').textContent = mr.personA.name || 'A';
    document.getElementById('mirrorEmojiB').textContent = mr.personB.emoji || '👸';
    document.getElementById('mirrorNameB').textContent = mr.personB.name || 'B';

    // Build trait cards
    const traitsContainer = document.getElementById('mirrorTraits');
    traitsContainer.innerHTML = '';

    (mr.traits || []).forEach((trait, i) => {
        const card = document.createElement('div');
        card.className = 'mirror-trait';

        card.innerHTML = `
            <p class="mirror-trait__category">${trait.emoji || ''} ${trait.category || ''}</p>
            <div class="mirror-trait__sides">
                <div class="mirror-trait__side mirror-trait__side--a">${trait.a || ''}</div>
                <div class="mirror-trait__divider">
                    <div class="mirror-trait__divider-line"></div>
                    <span class="mirror-trait__divider-icon">🪞</span>
                    <div class="mirror-trait__divider-line"></div>
                </div>
                <div class="mirror-trait__side mirror-trait__side--b">${trait.b || ''}</div>
            </div>
            <div class="mirror-trait__spark">${trait.spark || ''}</div>
        `;

        traitsContainer.appendChild(card);
    });

    // Animate compatibility bar after a delay
    const fill = document.getElementById('mirrorCompatFill');
    const score = document.getElementById('mirrorCompatScore');
    fill.style.width = '0%';
    score.classList.remove('visible');
    score.textContent = '0%';

    setTimeout(() => {
        const target = mr.compatibilityScore || 98;
        fill.style.width = target + '%';

        // Animate number count up
        let current = 0;
        const step = Math.ceil(target / 40);
        const interval = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(interval);
            }
            score.textContent = current + '%';
        }, 50);

        score.classList.add('visible');
    }, 800);

    // End message
    document.getElementById('mirrorEndMsg').textContent = mr.endMessage || '';
}

// ===== RANDOM MEMORY =====
let memoryInitialized = false;

// ===== LOVE REASONS (Điều yêu ở em) =====
let loveReasonsIdx = 0;
let loveReasonsInitialized = false;

function initLoveReasons() {
    const lr = config.loveReasons;
    if (!lr) return;

    document.getElementById('loveReasonsTitle').textContent = lr.title || 'Điều yêu ở em 💖';
    document.getElementById('loveReasonsSubtitle').textContent = lr.subtitle || '';

    if (!loveReasonsInitialized) {
        document.getElementById('loveReasonsPrev').addEventListener('click', () => navigateLoveReason(-1));
        document.getElementById('loveReasonsNext').addEventListener('click', () => navigateLoveReason(1));
        document.getElementById('loveReasonsShuffle').addEventListener('click', shuffleLoveReason);

        // Swipe support
        let touchStartX = 0;
        const card = document.getElementById('loveReasonsCard');
        card.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
        card.addEventListener('touchend', e => {
            const diff = e.changedTouches[0].screenX - touchStartX;
            if (Math.abs(diff) > 50) navigateLoveReason(diff < 0 ? 1 : -1);
        }, { passive: true });

        loveReasonsInitialized = true;
    }

    loveReasonsIdx = 0;
    renderLoveReason();
}

function renderLoveReason() {
    const lr = config.loveReasons;
    if (!lr || !lr.reasons || lr.reasons.length === 0) return;

    const reasons = lr.reasons;
    const item = reasons[loveReasonsIdx];
    const inner = document.getElementById('loveReasonsCardInner');

    // Animate card swap
    inner.style.animation = 'none';
    // Force reflow
    void inner.offsetHeight;
    inner.style.animation = 'loveCardAppear 0.5s cubic-bezier(.22,.68,0,.98)';

    document.getElementById('loveReasonsNumber').textContent = `#${loveReasonsIdx + 1}`;
    document.getElementById('loveReasonsText').textContent = item;
    document.getElementById('loveReasonsProgress').textContent = `${loveReasonsIdx + 1} / ${reasons.length}`;
}

function navigateLoveReason(dir) {
    const reasons = config.loveReasons.reasons;
    loveReasonsIdx = (loveReasonsIdx + dir + reasons.length) % reasons.length;
    renderLoveReason();
}

function shuffleLoveReason() {
    const reasons = config.loveReasons.reasons;
    let newIdx;
    do { newIdx = Math.floor(Math.random() * reasons.length); } while (newIdx === loveReasonsIdx && reasons.length > 1);
    loveReasonsIdx = newIdx;
    renderLoveReason();
}

// ===== RANDOM MEMORY =====
function initRandomMemory() {
    const rm = config.randomMemory;
    if (!rm) return;

    document.getElementById('memoryTitle').textContent = rm.title || 'Ký ức 📸';
    document.getElementById('memoryDrawBtn').textContent = rm.drawButtonText || '🎴 Rút thẻ';

    if (!memoryInitialized) {
        document.getElementById('memoryDrawBtn').addEventListener('click', drawRandomMemory);
        memoryInitialized = true;
    }
}

function drawRandomMemory() {
    // Collect all media from timeline milestones
    const allMedia = [];
    (config.timeline.milestones || []).forEach(m => {
        (m.media || []).forEach(media => {
            if (media.type === 'image') {
                allMedia.push({ src: media.src, date: m.date, title: m.title, emoji: m.emoji });
            }
        });
    });

    // Also collect from main media
    (config.media || []).forEach(item => {
        if (item.type === 'image') {
            allMedia.push({ src: item.src, date: '', title: item.caption || '', emoji: '💕' });
        }
    });

    if (allMedia.length === 0) {
        document.getElementById('memoryCardCaption').textContent = config.randomMemory.emptyText || 'Chưa có ký ức nào!';
        return;
    }

    const chosen = allMedia[Math.floor(Math.random() * allMedia.length)];
    const card = document.getElementById('memoryCard');
    const mediaEl = document.getElementById('memoryCardMedia');
    const captionEl = document.getElementById('memoryCardCaption');
    const dateEl = document.getElementById('memoryCardDate');

    // Animate: hide then show
    card.classList.add('hidden');
    setTimeout(() => {
        mediaEl.innerHTML = `<img src="${chosen.src}" alt="${chosen.title}" loading="lazy">`;
        captionEl.textContent = `${chosen.emoji} ${chosen.title}`;
        dateEl.textContent = chosen.date || '';
        card.classList.remove('hidden');
    }, 200);
}

// ===== TIMED LETTER =====
function initTimedLetter() {
    const tl = config.timedLetter;
    if (!tl || !tl.enabled) {
        const preview = document.getElementById('timedLetterPreview');
        if (preview) preview.classList.add('hidden');
        return;
    }

    const unlockDate = new Date(tl.unlockDate);
    const now = new Date();
    const preview = document.getElementById('timedLetterPreview');
    preview.classList.remove('hidden');

    if (now >= unlockDate) {
        // Letter unlocked!
        document.getElementById('timedLetterPreviewTitle').textContent = tl.title || 'Thư đã mở! 💌';
        document.getElementById('timedLetterPreviewCountdown').textContent = 'Đã đến giờ mở thư! 🎉';
        const openBtn = document.getElementById('timedLetterOpenBtn');
        openBtn.classList.remove('hidden');
        openBtn.addEventListener('click', showTimedLetter);
    } else {
        // Countdown
        document.getElementById('timedLetterPreviewTitle').textContent = tl.previewTitle || 'Có thư chờ bạn...';
        const daysLeft = Math.ceil((unlockDate - now) / 86400000);
        document.getElementById('timedLetterPreviewCountdown').textContent =
            (tl.previewSubtitle || 'Mở được sau') + ` (còn ${daysLeft} ngày)`;
    }
}

function showTimedLetter() {
    const tl = config.timedLetter;
    const modal = document.getElementById('timedLetterModal');
    const overlay = document.getElementById('timedLetterOverlay');
    const closeBtn = document.getElementById('closeTimedLetter');
    if (!modal || !tl) return;

    if (!modal.classList.contains('hidden')) {
        closeTimedLetterModal();
        return;
    }

    // Populate once
    const titleEl = document.getElementById('timedLetterTitle');
    if (titleEl && !titleEl.textContent) {
        titleEl.textContent = tl.title || '';
        document.getElementById('timedLetterBody').textContent = tl.body || '';
        document.getElementById('timedLetterClosing').textContent = tl.closing || '';
    }

    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeTimedLetterModal(); }, { once: true });
    closeBtn.addEventListener('click', closeTimedLetterModal, { once: true });
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeTimedLetterModal(); }, { once: true });

    function closeTimedLetterModal() {
        modal.classList.add('hidden');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
    }
}

// ===== SEASONAL EFFECTS =====
let seasonalInterval;

function initSeasonalEffects() {
    const se = config.seasonalEffects;
    if (!se || !se.enabled) return;

    const month = new Date().getMonth() + 1; // 1-12
    let particles, emoji;

    if (month >= 2 && month <= 4) {
        // Spring — cherry blossoms
        emoji = ['🌸', '🌷', '🌺', '✿'];
    } else if (month >= 5 && month <= 7) {
        // Summer — sun, stars
        emoji = ['☀️', '⭐', '🌻', '✨'];
    } else if (month >= 8 && month <= 10) {
        // Autumn — falling leaves
        emoji = ['🍂', '🍁', '🍃', '🌾'];
    } else {
        // Winter — snow
        emoji = ['❄️', '⛄', '🌨️', '✨'];
    }

    function spawnParticle() {
        const particle = document.createElement('div');
        particle.className = 'seasonal-particle';
        particle.textContent = emoji[Math.floor(Math.random() * emoji.length)];
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.fontSize = (0.8 + Math.random() * 1) + 'rem';
        const duration = 6 + Math.random() * 8;
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = '0s';
        document.body.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, duration * 1000);
    }

    // Spawn particles periodically
    for (let i = 0; i < 5; i++) {
        setTimeout(spawnParticle, i * 600);
    }
    seasonalInterval = setInterval(spawnParticle, 2500);
}
