"use strict";
var MemePop;
(function (MemePop) {
    MemePop.STATE_KEY = "memePopState";
    MemePop.CLICK_COIN_COOLDOWN_MS = 15000;
    MemePop.AUTO_HIDE_MIN_MS = 6000;
    MemePop.AUTO_HIDE_MAX_MS = 10000;
    MemePop.MIN_SETTING_MINUTES = 1;
    MemePop.MAX_SETTING_MINUTES = 300;
    MemePop.ACCESSORY_PRICING_VERSION = 3;
    MemePop.MAX_TARGET_SITES = 10;
    MemePop.COMPLETION_COIN_REWARD = 15;
    MemePop.THEMES = [
        "random",
        "focus",
        "break",
        "motivation",
        "procrastination",
        "lateNight",
        "social",
        "deadline",
        "movement",
        "studying",
        "gaming",
        "office",
        "coding",
        "hydration"
    ];
    MemePop.ROTATION_THEMES = [
        "focus",
        "break",
        "motivation",
        "procrastination",
        "lateNight",
        "social",
        "deadline",
        "movement",
        "hydration",
        "studying",
        "gaming",
        "office",
        "coding"
    ];
    MemePop.THEME_LABELS = {
        random: "Random",
        focus: "Focus Mode",
        break: "Break Time",
        motivation: "Motivation Mode",
        procrastination: "Procrastination Mode",
        lateNight: "Late-Night Mode",
        social: "Social Media Mode",
        deadline: "Assignment / Project Deadline Mode",
        movement: "Exercise / Movement Break Mode",
        studying: "Studying",
        gaming: "Gaming",
        office: "Office",
        coding: "Coding",
        hydration: "Hydration Break"
    };
    MemePop.REMINDER_MINUTES = {
        week: 7 * 24 * 60,
        threeDays: 3 * 24 * 60,
        oneDay: 24 * 60,
        threeHours: 3 * 60,
        oneHour: 60
    };
    MemePop.DEFAULT_CHARACTER_THEME = "studying";
    MemePop.THEME_CHARACTER_ASSETS = {
        focus: "assets/character/memepop-focus.webp",
        break: "assets/character/memepop-break.webp",
        motivation: "assets/character/memepop-motivation.webp",
        procrastination: "assets/character/memepop-procrastination.webp",
        lateNight: "assets/character/memepop-late-night.webp",
        social: "assets/character/memepop-social.webp",
        deadline: "assets/character/memepop-deadline.webp",
        movement: "assets/character/memepop-movement.webp",
        studying: "assets/character/memepop-study.webp",
        gaming: "assets/character/memepop-gaming.webp",
        office: "assets/character/memepop-office.webp",
        coding: "assets/character/memepop-coding.webp",
        hydration: "assets/character/memepop-hydration.webp"
    };
    MemePop.ACCESSORIES = [
        { id: "none", name: "No accessory", price: 0, description: "Classic MemePop energy." },
        { id: "sunglasses", name: "Chill mode", price: 20, description: "Beach background, sunshine, and relaxed vibes." },
        { id: "crown", name: "Believe mode", price: 40, description: "Warm motivation, stars, and self-belief." },
        { id: "partyHat", name: "Party mode", price: 0, description: "Confetti, poppers, and balloons." }
    ];
    MemePop.DEFAULT_STATE = {
        settings: {
            enabled: true,
            theme: "random",
            frequency: "normal",
            appearanceMinutes: 15,
            breakMinutes: 1,
            modeRotation: [],
            soundEnabled: false,
            doNotDisturb: false,
            mutedUntil: 0,
            accessory: "none",
            targetSites: []
        },
        wallet: {
            coins: 0,
            lastClickCoinAt: 0,
            lastDailyVisitDate: ""
        },
        streak: {
            current: 0,
            longest: 0,
            lastActiveDate: ""
        },
        focus: {
            active: false,
            durationMinutes: 25,
            startedAt: 0,
            endsAt: 0
        },
        position: {
            x: null,
            y: null
        },
        unlockedAccessories: ["none"],
        accessoryPricingVersion: MemePop.ACCESSORY_PRICING_VERSION,
        startScreenLastSeenDate: "",
        deadlines: []
    };
    MemePop.MESSAGES = [
        { id: "general-1", category: "general", text: "MemePop has entered the tab." },
        { id: "general-2", category: "general", text: "Scrolling with purpose. Allegedly." },
        { id: "general-3", category: "general", text: "This page looks important. I will hover respectfully." },
        { id: "general-4", category: "general", text: "Tiny browser buddy reporting for duty." },
        { id: "general-5", category: "general", text: "I brought good vibes and no useful paperwork." },
        { id: "general-6", category: "general", text: "Tab count status: emotionally complex." },
        { id: "general-7", category: "general", text: "MemePop is silently judging the refresh button." },
        { id: "general-8", category: "general", text: "This is your scheduled micro-silliness." },
        { id: "general-9", category: "general", text: "The browser is calm. Suspiciously calm." },
        { id: "general-10", category: "general", text: "A wild productivity thought appeared." },
        { id: "general-11", category: "general", text: "You look like someone who deserves a snack break." },
        { id: "general-12", category: "general", text: "MemePop approves this click. Probably." },
        { id: "general-13", category: "general", text: "Keep going. The tabs believe in you." },
        { id: "focus-mode-1", category: "focusMode", text: "Focus mode activated." },
        { id: "focus-mode-2", category: "focusMode", text: "The distractions can wait." },
        { id: "focus-mode-3", category: "focusMode", text: "You have this." },
        { id: "focus-mode-4", category: "focusMode", text: "Stay with the task." },
        { id: "focus-mode-5", category: "focusMode", text: "Five more focused minutes." },
        { id: "focus-mode-6", category: "focusMode", text: "Focus session complete. Tiny victory achieved." },
        { id: "break-time-1", category: "breakTime", text: "Your eyes need a screen break." },
        { id: "break-time-2", category: "breakTime", text: "Stand up before becoming furniture." },
        { id: "break-time-3", category: "breakTime", text: "Stretch those shoulders." },
        { id: "break-time-4", category: "breakTime", text: "Look at something far away." },
        { id: "break-time-5", category: "breakTime", text: "Walk around for two minutes." },
        { id: "break-time-6", category: "breakTime", text: "Rest is part of productivity." },
        { id: "motivation-mode-1", category: "motivationMode", text: "You are doing better than you think." },
        { id: "motivation-mode-2", category: "motivationMode", text: "Start small. Keep going." },
        { id: "motivation-mode-3", category: "motivationMode", text: "Progress does not need to be perfect." },
        { id: "motivation-mode-4", category: "motivationMode", text: "One task at a time." },
        { id: "motivation-mode-5", category: "motivationMode", text: "Today still has potential." },
        { id: "motivation-mode-6", category: "motivationMode", text: "MemePop believes in you." },
        { id: "procrastination-mode-1", category: "procrastinationMode", text: "Interesting. This is not the task." },
        { id: "procrastination-mode-2", category: "procrastinationMode", text: "You came here for five minutes." },
        { id: "procrastination-mode-3", category: "procrastinationMode", text: "The assignment is still waiting." },
        { id: "procrastination-mode-4", category: "procrastinationMode", text: "Productivity has left the browser." },
        { id: "procrastination-mode-5", category: "procrastinationMode", text: "Should we return to work?" },
        { id: "procrastination-mode-6", category: "procrastinationMode", text: "MemePop caught you procrastinating." },
        { id: "late-night-mode-1", category: "lateNightMode", text: "Why are we still awake?" },
        { id: "late-night-mode-2", category: "lateNightMode", text: "Tomorrow-you will remember this." },
        { id: "late-night-mode-3", category: "lateNightMode", text: "Sleep is a free productivity upgrade." },
        { id: "late-night-mode-4", category: "lateNightMode", text: "One more scroll is never one more scroll." },
        { id: "late-night-mode-5", category: "lateNightMode", text: "Your pillow misses you." },
        { id: "late-night-mode-6", category: "lateNightMode", text: "MemePop recommends bedtime." },
        { id: "social-mode-1", category: "socialMode", text: "The scroll has no ending." },
        { id: "social-mode-2", category: "socialMode", text: "You have seen enough posts." },
        { id: "social-mode-3", category: "socialMode", text: "Time disappeared again." },
        { id: "social-mode-4", category: "socialMode", text: "MemePop suggests touching grass." },
        { id: "social-mode-5", category: "socialMode", text: "That comment section looks dangerous." },
        { id: "social-mode-6", category: "socialMode", text: "Close the tab while you still can." },
        { id: "deadline-mode-1", category: "deadlineMode", text: "That deadline is getting closer." },
        { id: "deadline-mode-2", category: "deadlineMode", text: "Future-you will appreciate starting now." },
        { id: "deadline-mode-3", category: "deadlineMode", text: "The project will not complete itself." },
        { id: "deadline-mode-4", category: "deadlineMode", text: "Submission day is approaching." },
        { id: "deadline-mode-5", category: "deadlineMode", text: "One small task before the panic begins." },
        { id: "deadline-mode-6", category: "deadlineMode", text: "Deadline detected. Focus mode recommended." },
        { id: "deadline-mode-7", category: "deadlineMode", text: "You still have time. Use it wisely." },
        { id: "deadline-mode-8", category: "deadlineMode", text: "Last-minute mode is not a strategy." },
        { id: "deadline-mode-9", category: "deadlineMode", text: "Complete one section now." },
        { id: "deadline-mode-10", category: "deadlineMode", text: "MemePop believes this can be finished." },
        { id: "movement-mode-1", category: "movementMode", text: "Time to move those pixels and muscles." },
        { id: "movement-mode-2", category: "movementMode", text: "Stand up before you become part of the chair." },
        { id: "movement-mode-3", category: "movementMode", text: "Quick stretch break." },
        { id: "movement-mode-4", category: "movementMode", text: "Ten squats. MemePop is counting." },
        { id: "movement-mode-5", category: "movementMode", text: "Your shoulders need a reset." },
        { id: "movement-mode-6", category: "movementMode", text: "Walk for two minutes." },
        { id: "movement-mode-7", category: "movementMode", text: "Tiny workout, big energy." },
        { id: "movement-mode-8", category: "movementMode", text: "Screen break activated." },
        { id: "movement-mode-9", category: "movementMode", text: "Move now, scroll later." },
        { id: "movement-mode-10", category: "movementMode", text: "MemePop requests five jumping jacks." },
        { id: "office-1", category: "office", text: "That meeting could have been a snack." },
        { id: "office-2", category: "office", text: "Spreadsheet opened. Confidence pending." },
        { id: "office-3", category: "office", text: "Pretending to look busy: advanced mode." },
        { id: "office-4", category: "office", text: "Inbox says hello. MemePop says later." },
        { id: "office-5", category: "office", text: "Professional tiny chaos has arrived." },
        { id: "office-6", category: "office", text: "This tab needs a coffee and a boundary." },
        { id: "office-7", category: "office", text: "Calendar invite detected. Emotional support deployed." },
        { id: "study-1", category: "studying", text: "Academic comeback loading." },
        { id: "study-2", category: "studying", text: "One more chapter. Maybe two if the font is big." },
        { id: "study-3", category: "studying", text: "Your notes are trying their best." },
        { id: "study-4", category: "studying", text: "Highlighting counts as emotional support." },
        { id: "study-5", category: "studying", text: "Tiny progress is still progress." },
        { id: "study-6", category: "studying", text: "The syllabus cannot hurt you from here." },
        { id: "study-7", category: "studying", text: "Focus mode is warming up." },
        { id: "study-8", category: "studying", text: "Remembering things would be convenient." },
        { id: "study-9", category: "studying", text: "This paragraph has main character energy." },
        { id: "study-10", category: "studying", text: "Study break scheduled by vibes only." },
        { id: "study-11", category: "studying", text: "Your future self is nodding politely." },
        { id: "study-12", category: "studying", text: "Brain loading. Please keep snacks nearby." },
        { id: "study-13", category: "studying", text: "The assignment fears your tiny momentum." },
        { id: "coding-1", category: "coding", text: "That bug lives here now." },
        { id: "coding-2", category: "coding", text: "It worked yesterday. A classic." },
        { id: "coding-3", category: "coding", text: "One tiny fix. Famous last words." },
        { id: "coding-4", category: "coding", text: "The semicolon is watching." },
        { id: "coding-5", category: "coding", text: "Console logs are emotional breadcrumbs." },
        { id: "coding-6", category: "coding", text: "The build passed. Everyone stay calm." },
        { id: "coding-7", category: "coding", text: "This function has seen things." },
        { id: "coding-8", category: "coding", text: "Naming variables: the final boss." },
        { id: "coding-9", category: "coding", text: "Refactor gently. The code is shy." },
        { id: "coding-10", category: "coding", text: "Cache said no." },
        { id: "coding-11", category: "coding", text: "Have you tried asking the rubber duck nicely?" },
        { id: "coding-12", category: "coding", text: "Debugging is just detective work with snacks." },
        { id: "coding-13", category: "coding", text: "The bug vanished when you opened DevTools." },
        { id: "gaming-1", category: "gaming", text: "Just one more round. Very scientific." },
        { id: "gaming-2", category: "gaming", text: "That was totally lag." },
        { id: "gaming-3", category: "gaming", text: "Victory is loading." },
        { id: "gaming-4", category: "gaming", text: "Inventory full. Brain also full." },
        { id: "gaming-5", category: "gaming", text: "Boss fight energy detected." },
        { id: "gaming-6", category: "gaming", text: "MemePop believes in the comeback." },
        { id: "gaming-7", category: "gaming", text: "Respawn with snacks." },
        { id: "hydration-1", category: "hydration", text: "Hydration break! MemePop brought water." },
        { id: "hydration-2", category: "hydration", text: "Tiny sip. Dramatic delivery." },
        { id: "hydration-3", category: "hydration", text: "Open mouth? Browser cup incoming." },
        { id: "hydration-4", category: "hydration", text: "Sip check: please accept this pixels-water." },
        { id: "hydration-5", category: "hydration", text: "MemePop is feeding you water responsibly." },
        { id: "hydration-6", category: "hydration", text: "Stay hydrated. Your tabs are cheering." },
        { id: "hydration-7", category: "hydration", text: "Water has entered the chat." },
        { id: "video-1", category: "videos", text: "One more video? Very believable." },
        { id: "video-2", category: "videos", text: "The autoplay button is feeling powerful." },
        { id: "video-3", category: "videos", text: "Your watch history has plot development." },
        { id: "video-4", category: "videos", text: "This counts as research if you squint." },
        { id: "video-5", category: "videos", text: "Episode energy detected." },
        { id: "video-6", category: "videos", text: "The thumbnail made a convincing argument." },
        { id: "video-7", category: "videos", text: "Snack synchronization recommended." },
        { id: "video-8", category: "videos", text: "The progress bar is moving faster than time." },
        { id: "video-9", category: "videos", text: "MemePop respects the pause button." },
        { id: "video-10", category: "videos", text: "Your attention span is buffering." },
        { id: "video-11", category: "videos", text: "Educational content, emotionally speaking." },
        { id: "video-12", category: "videos", text: "Plot twist: you still have responsibilities." },
        { id: "video-13", category: "videos", text: "The next video looks suspiciously next." },
        { id: "shopping-1", category: "shopping", text: "Do we really need that in the cart?" },
        { id: "shopping-2", category: "shopping", text: "Cart confidence level: decorative." },
        { id: "shopping-3", category: "shopping", text: "The sale tag is using persuasion magic." },
        { id: "shopping-4", category: "shopping", text: "Wishlist now, think later." },
        { id: "shopping-5", category: "shopping", text: "MemePop recommends a dramatic pause." },
        { id: "shopping-6", category: "shopping", text: "Free shipping is not a personality trait." },
        { id: "shopping-7", category: "shopping", text: "The cart is getting emotionally attached." },
        { id: "shopping-8", category: "shopping", text: "Reviews are just tiny shopping gossip." },
        { id: "shopping-9", category: "shopping", text: "That color does look very you." },
        { id: "shopping-10", category: "shopping", text: "Budget spreadsheet has entered the chat." },
        { id: "shopping-11", category: "shopping", text: "Maybe sleep on it. The cart can wait." },
        { id: "shopping-12", category: "shopping", text: "Add to cart? More like add to thoughts." },
        { id: "shopping-13", category: "shopping", text: "MemePop is not a financial advisor." },
        { id: "night-1", category: "lateNight", text: "Late-night browsing has mysterious lighting." },
        { id: "night-2", category: "lateNight", text: "Your pillow filed a missing person report." },
        { id: "night-3", category: "lateNight", text: "The clock is being dramatic again." },
        { id: "night-4", category: "lateNight", text: "This tab has midnight energy." },
        { id: "night-5", category: "lateNight", text: "Sleep mode is waving from far away." },
        { id: "night-6", category: "lateNight", text: "The moon said close three tabs." },
        { id: "night-7", category: "lateNight", text: "Tomorrow-you is taking notes." },
        { id: "night-8", category: "lateNight", text: "MemePop whispers: hydration." },
        { id: "night-9", category: "lateNight", text: "Browsing after midnight unlocks side quests." },
        { id: "night-10", category: "lateNight", text: "Tiny bedtime reminder, softly delivered." },
        { id: "night-11", category: "lateNight", text: "The tabs are sleepy too." },
        { id: "night-12", category: "lateNight", text: "Night mode cannot hide the time." },
        { id: "night-13", category: "lateNight", text: "One more search, then peace. Probably." },
        { id: "motivation-1", category: "motivation", text: "Tiny progress is still progress." },
        { id: "motivation-2", category: "motivation", text: "You are doing better than the loading spinner." },
        { id: "motivation-3", category: "motivation", text: "Small steps. Big sparkle." },
        { id: "motivation-4", category: "motivation", text: "MemePop believes in your next click." },
        { id: "motivation-5", category: "motivation", text: "The task is scared of your momentum." },
        { id: "motivation-6", category: "motivation", text: "Ten focused minutes can still win the day." },
        { id: "motivation-7", category: "motivation", text: "You showed up. That counts." },
        { id: "motivation-8", category: "motivation", text: "A calm tab is a powerful tab." },
        { id: "motivation-9", category: "motivation", text: "Deep breath. Click with confidence." },
        { id: "motivation-10", category: "motivation", text: "You can do one small thing now." },
        { id: "motivation-11", category: "motivation", text: "Momentum has tiny shoes." },
        { id: "motivation-12", category: "motivation", text: "Future-you sent a thumbs up." },
        { id: "motivation-13", category: "motivation", text: "That was progress. MemePop saw it." },
        { id: "procrastination-1", category: "procrastination", text: "Productivity has left the chat." },
        { id: "procrastination-2", category: "procrastination", text: "This delay has excellent branding." },
        { id: "procrastination-3", category: "procrastination", text: "The task is still there. Very loyal." },
        { id: "procrastination-4", category: "procrastination", text: "Five-minute break speedrun begins." },
        { id: "procrastination-5", category: "procrastination", text: "MemePop sees the side quest." },
        { id: "procrastination-6", category: "procrastination", text: "Avoidance level: cozy." },
        { id: "procrastination-7", category: "procrastination", text: "The deadline is stretching politely." },
        { id: "procrastination-8", category: "procrastination", text: "Maybe start with the tiniest piece." },
        { id: "procrastination-9", category: "procrastination", text: "A tab detour has occurred." },
        { id: "procrastination-10", category: "procrastination", text: "The plan is planning itself." },
        { id: "procrastination-11", category: "procrastination", text: "Your todo list is pretending not to stare." },
        { id: "procrastination-12", category: "procrastination", text: "Opening the doc counts as chapter one." },
        { id: "procrastination-13", category: "procrastination", text: "MemePop suggests a heroic return." },
        { id: "social-1", category: "social", text: "The feed is feeding." },
        { id: "social-2", category: "social", text: "Scroll responsibly, tiny legend." },
        { id: "social-3", category: "social", text: "That notification looked important. Rude." },
        { id: "social-4", category: "social", text: "MemePop brought a gentle reality check." },
        { id: "social-5", category: "social", text: "The timeline has opinions today." },
        { id: "social-6", category: "social", text: "Your thumb is on a journey." },
        { id: "social-7", category: "social", text: "A wholesome exit is still available." },
        { id: "social-8", category: "social", text: "The algorithm is wearing fancy shoes." },
        { id: "social-9", category: "social", text: "Comment section weather: cloudy." },
        { id: "social-10", category: "social", text: "A tiny break from the feed might sparkle." },
        { id: "social-11", category: "social", text: "MemePop is here for balance." },
        { id: "social-12", category: "social", text: "Scroll pause checkpoint reached." },
        { id: "social-13", category: "social", text: "Your attention deserves snacks and boundaries." }
    ];
    MemePop.FOCUS_START_MESSAGES = [
        "Focus mode activated.",
        "The distractions can wait.",
        "You have this.",
        "Stay with the task.",
        "Five more focused minutes."
    ];
    MemePop.FOCUS_DONE_MESSAGES = [
        "Focus session complete. Tiny victory achieved."
    ];
    function normalizeState(raw) {
        const settings = (raw?.settings ?? {});
        const wallet = (raw?.wallet ?? {});
        const streak = (raw?.streak ?? {});
        const focus = (raw?.focus ?? {});
        const position = (raw?.position ?? {});
        const deadlines = Array.isArray(raw?.deadlines) ? raw.deadlines.map(normalizeDeadline).filter(Boolean) : [];
        const unlockedAccessories = Array.isArray(raw?.unlockedAccessories)
            ? raw.unlockedAccessories.filter((item) => MemePop.ACCESSORIES.some((accessoryItem) => accessoryItem.id === item))
            : MemePop.DEFAULT_STATE.unlockedAccessories;
        const accessoryPricingVersion = typeof raw?.accessoryPricingVersion === "number" ? raw.accessoryPricingVersion : 1;
        const migratedUnlockedAccessories = accessoryPricingVersion < MemePop.ACCESSORY_PRICING_VERSION
            ? unlockedAccessories.filter((item) => item !== "partyHat")
            : unlockedAccessories;
        const freeAccessories = MemePop.ACCESSORIES.filter((accessoryItem) => accessoryItem.price === 0).map((accessoryItem) => accessoryItem.id);
        const normalizedUnlocked = Array.from(new Set([...freeAccessories, ...migratedUnlockedAccessories]));
        const requestedAccessory = settings.accessory && MemePop.ACCESSORIES.some((item) => item.id === settings.accessory) ? settings.accessory : "none";
        const accessory = normalizedUnlocked.includes(requestedAccessory) ? requestedAccessory : "none";
        const frequency = ["off", "rare", "normal", "frequent"].includes(settings.frequency)
            ? settings.frequency
            : MemePop.DEFAULT_STATE.settings.frequency;
        const theme = MemePop.THEMES.includes(settings.theme)
            ? settings.theme
            : MemePop.DEFAULT_STATE.settings.theme;
        return {
            settings: {
                enabled: typeof settings.enabled === "boolean" ? settings.enabled : MemePop.DEFAULT_STATE.settings.enabled,
                theme,
                frequency,
                appearanceMinutes: clampSettingMinutes(settings.appearanceMinutes, MemePop.DEFAULT_STATE.settings.appearanceMinutes),
                breakMinutes: clampSettingMinutes(settings.breakMinutes, MemePop.DEFAULT_STATE.settings.breakMinutes),
                modeRotation: normalizeModeRotation(settings.modeRotation),
                soundEnabled: typeof settings.soundEnabled === "boolean" ? settings.soundEnabled : MemePop.DEFAULT_STATE.settings.soundEnabled,
                doNotDisturb: typeof settings.doNotDisturb === "boolean" ? settings.doNotDisturb : MemePop.DEFAULT_STATE.settings.doNotDisturb,
                mutedUntil: typeof settings.mutedUntil === "number" ? Math.max(0, settings.mutedUntil) : MemePop.DEFAULT_STATE.settings.mutedUntil,
                accessory,
                targetSites: normalizeTargetSites(settings.targetSites)
            },
            wallet: {
                coins: typeof wallet.coins === "number" ? Math.max(0, Math.floor(wallet.coins)) : MemePop.DEFAULT_STATE.wallet.coins,
                lastClickCoinAt: typeof wallet.lastClickCoinAt === "number" ? Math.max(0, wallet.lastClickCoinAt) : 0,
                lastDailyVisitDate: typeof wallet.lastDailyVisitDate === "string" ? wallet.lastDailyVisitDate : ""
            },
            streak: {
                current: typeof streak.current === "number" ? Math.max(0, Math.floor(streak.current)) : 0,
                longest: typeof streak.longest === "number" ? Math.max(0, Math.floor(streak.longest)) : 0,
                lastActiveDate: typeof streak.lastActiveDate === "string" ? streak.lastActiveDate : ""
            },
            focus: {
                active: typeof focus.active === "boolean" ? focus.active : false,
                durationMinutes: typeof focus.durationMinutes === "number" ? Math.max(15, Math.floor(focus.durationMinutes)) : 25,
                startedAt: typeof focus.startedAt === "number" ? Math.max(0, focus.startedAt) : 0,
                endsAt: typeof focus.endsAt === "number" ? Math.max(0, focus.endsAt) : 0
            },
            position: {
                x: typeof position.x === "number" ? position.x : null,
                y: typeof position.y === "number" ? position.y : null
            },
            unlockedAccessories: normalizedUnlocked,
            accessoryPricingVersion: MemePop.ACCESSORY_PRICING_VERSION,
            startScreenLastSeenDate: typeof raw?.startScreenLastSeenDate === "string" ? raw.startScreenLastSeenDate : "",
            deadlines
        };
    }
    MemePop.normalizeState = normalizeState;
    function readState() {
        return new Promise((resolve) => {
            try {
                chrome.storage.local.get(MemePop.STATE_KEY, (result) => {
                    if (chrome.runtime.lastError) {
                        resolve(normalizeState(undefined));
                        return;
                    }
                    resolve(normalizeState(result[MemePop.STATE_KEY]));
                });
            }
            catch {
                resolve(normalizeState(undefined));
            }
        });
    }
    MemePop.readState = readState;
    function writeState(state) {
        const normalized = normalizeState(state);
        return new Promise((resolve) => {
            try {
                chrome.storage.local.set({ [MemePop.STATE_KEY]: normalized }, () => {
                    resolve(normalized);
                });
            }
            catch {
                resolve(normalized);
            }
        });
    }
    MemePop.writeState = writeState;
    async function updateState(mutator) {
        const state = await readState();
        const nextState = mutator(state) ?? state;
        return writeState(nextState);
    }
    MemePop.updateState = updateState;
    function todayKey(date = new Date()) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    }
    MemePop.todayKey = todayKey;
    function daysBetween(previous, current) {
        if (!previous || !current) {
            return 0;
        }
        const previousDate = new Date(`${previous}T00:00:00`);
        const currentDate = new Date(`${current}T00:00:00`);
        return Math.round((currentDate.getTime() - previousDate.getTime()) / 86400000);
    }
    MemePop.daysBetween = daysBetween;
    function getRandomDelayMs(frequency) {
        const minute = 60000;
        if (frequency === "rare") {
            return randomBetween(15 * minute, 20 * minute);
        }
        if (frequency === "normal") {
            return randomBetween(7 * minute, 12 * minute);
        }
        if (frequency === "frequent") {
            return randomBetween(3 * minute, 6 * minute);
        }
        return 0;
    }
    MemePop.getRandomDelayMs = getRandomDelayMs;
    function clampSettingMinutes(value, fallback) {
        const numericValue = typeof value === "number" ? value : Number(value);
        const minutes = Number.isFinite(numericValue) ? Math.floor(numericValue) : fallback;
        return Math.min(Math.max(minutes, MemePop.MIN_SETTING_MINUTES), MemePop.MAX_SETTING_MINUTES);
    }
    MemePop.clampSettingMinutes = clampSettingMinutes;
    function normalizeModeRotation(value) {
        if (!Array.isArray(value)) {
            return [];
        }
        const seen = new Set();
        const normalized = [];
        for (const rawItem of value) {
            const item = (rawItem ?? {});
            const theme = item.theme;
            if (!MemePop.ROTATION_THEMES.includes(theme) || seen.has(theme)) {
                continue;
            }
            normalized.push({
                theme,
                durationMinutes: clampSettingMinutes(item.durationMinutes, MemePop.DEFAULT_STATE.settings.appearanceMinutes),
                enabled: typeof item.enabled === "boolean" ? item.enabled : true
            });
            seen.add(theme);
        }
        return normalized;
    }
    MemePop.normalizeModeRotation = normalizeModeRotation;
    function enabledModeRotation(settings) {
        return normalizeModeRotation(settings.modeRotation).filter((item) => item.enabled);
    }
    MemePop.enabledModeRotation = enabledModeRotation;
    function getActiveModeRotationEntry(settings, now = Date.now()) {
        const enabledModes = enabledModeRotation(settings);
        if (enabledModes.length === 0) {
            return null;
        }
        const totalMinutes = enabledModes.reduce((total, item) => total + item.durationMinutes, 0);
        if (totalMinutes <= 0) {
            return null;
        }
        const minutePointer = Math.floor(now / 60000) % totalMinutes;
        let elapsedMinutes = 0;
        for (const item of enabledModes) {
            elapsedMinutes += item.durationMinutes;
            if (minutePointer < elapsedMinutes) {
                return item;
            }
        }
        return enabledModes[0];
    }
    MemePop.getActiveModeRotationEntry = getActiveModeRotationEntry;
    function getRotatingTheme(settings, now = Date.now()) {
        return getActiveModeRotationEntry(settings, now)?.theme ?? null;
    }
    MemePop.getRotatingTheme = getRotatingTheme;
    function getAppearanceMinutesForSettings(settings, now = Date.now()) {
        return getActiveModeRotationEntry(settings, now)?.durationMinutes ?? settings.appearanceMinutes;
    }
    MemePop.getAppearanceMinutesForSettings = getAppearanceMinutesForSettings;
    function minutesToMs(minutes) {
        return clampSettingMinutes(minutes, MemePop.DEFAULT_STATE.settings.appearanceMinutes) * 60000;
    }
    MemePop.minutesToMs = minutesToMs;
    function createId(prefix) {
        return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    }
    MemePop.createId = createId;
    function normalizeDeadline(raw) {
        const item = (raw ?? {});
        const title = typeof item.title === "string" ? item.title.trim() : "";
        const dueAt = typeof item.dueAt === "number" ? item.dueAt : Number(item.dueAt);
        if (!title || !Number.isFinite(dueAt)) {
            return null;
        }
        const priority = item.priority === "low" || item.priority === "high" ? item.priority : "medium";
        const reminder = item.reminder === "week" ||
            item.reminder === "threeDays" ||
            item.reminder === "oneDay" ||
            item.reminder === "threeHours" ||
            item.reminder === "oneHour" ||
            item.reminder === "custom" ||
            item.reminder === "none"
            ? item.reminder
            : "oneDay";
        const tasks = Array.isArray(item.tasks)
            ? item.tasks
                .map((task) => {
                const text = typeof task?.text === "string" ? task.text.trim() : "";
                if (!text) {
                    return null;
                }
                return {
                    id: typeof task.id === "string" && task.id ? task.id : createId("task"),
                    text,
                    done: Boolean(task.done)
                };
            })
                .filter((task) => Boolean(task))
            : [];
        return {
            id: typeof item.id === "string" && item.id ? item.id : createId("deadline"),
            title,
            subject: typeof item.subject === "string" ? item.subject.trim() : "",
            dueAt,
            priority,
            tasks,
            reminder,
            customReminderMinutes: clampSettingMinutes(item.customReminderMinutes, 60),
            completed: Boolean(item.completed),
            completedAt: typeof item.completedAt === "number" ? Math.max(0, item.completedAt) : 0,
            createdAt: typeof item.createdAt === "number" ? Math.max(0, item.createdAt) : Date.now()
        };
    }
    MemePop.normalizeDeadline = normalizeDeadline;
    function getDeadlineReminderMinutes(deadline) {
        if (deadline.reminder === "none") {
            return 0;
        }
        if (deadline.reminder === "custom") {
            return clampSettingMinutes(deadline.customReminderMinutes, 60);
        }
        return MemePop.REMINDER_MINUTES[deadline.reminder];
    }
    MemePop.getDeadlineReminderMinutes = getDeadlineReminderMinutes;
    function randomBetween(min, max) {
        return Math.floor(min + Math.random() * (max - min + 1));
    }
    MemePop.randomBetween = randomBetween;
    function isQuiet(state) {
        const now = Date.now();
        const focusActive = state.focus.active && state.focus.endsAt > now;
        return (!state.settings.enabled ||
            state.settings.doNotDisturb ||
            state.settings.mutedUntil > now ||
            focusActive);
    }
    MemePop.isQuiet = isQuiet;
    function normalizeTargetSite(value) {
        const cleanedValue = value.trim().toLowerCase();
        if (!cleanedValue) {
            return "";
        }
        const withoutWildcard = cleanedValue.replace(/^\*\./, "");
        const candidate = withoutWildcard.includes("://") ? withoutWildcard : `https://${withoutWildcard}`;
        try {
            return new URL(candidate).hostname.replace(/^www\./, "");
        }
        catch {
            return withoutWildcard
                .replace(/^www\./, "")
                .split(/[/?#\s]/)[0]
                .replace(/[^a-z0-9.-]/g, "");
        }
    }
    MemePop.normalizeTargetSite = normalizeTargetSite;
    function normalizeTargetSites(value) {
        const rawItems = Array.isArray(value)
            ? value
            : typeof value === "string"
                ? value.split(/[\n,]+/)
                : [];
        const sites = rawItems
            .map((item) => normalizeTargetSite(String(item)))
            .filter((item) => item.length > 0 && item.includes("."));
        return Array.from(new Set(sites)).slice(0, MemePop.MAX_TARGET_SITES);
    }
    MemePop.normalizeTargetSites = normalizeTargetSites;
    function targetSitesToText(sites) {
        return normalizeTargetSites(sites).join("\n");
    }
    MemePop.targetSitesToText = targetSitesToText;
    function isAllowedTargetUrl(url, targetSites) {
        const sites = normalizeTargetSites(targetSites);
        if (sites.length === 0) {
            return true;
        }
        try {
            const host = new URL(url).hostname.toLowerCase().replace(/^www\./, "");
            return sites.some((site) => host === site || host.endsWith(`.${site}`));
        }
        catch {
            return false;
        }
    }
    MemePop.isAllowedTargetUrl = isAllowedTargetUrl;
    function categoryForUrl(url) {
        let parsed;
        try {
            parsed = new URL(url);
        }
        catch {
            return "general";
        }
        const host = parsed.hostname.toLowerCase();
        const path = parsed.pathname.toLowerCase();
        const hour = new Date().getHours();
        if (hour >= 23 || hour < 5) {
            return "lateNight";
        }
        if (host.includes("youtube") || host.includes("vimeo") || host.includes("netflix") || host.includes("twitch")) {
            return "videos";
        }
        if (host.includes("github") ||
            host.includes("stackoverflow") ||
            host.includes("gitlab") ||
            host.includes("developer") ||
            host.includes("npmjs")) {
            return "coding";
        }
        if (host.includes("steam") ||
            host.includes("epicgames") ||
            host.includes("itch.io") ||
            host.includes("roblox") ||
            host.includes("xbox") ||
            host.includes("playstation")) {
            return "gaming";
        }
        if (host.includes("docs.google") ||
            host.includes("sheets.google") ||
            host.includes("office") ||
            host.includes("notion") ||
            host.includes("slack") ||
            host.includes("teams")) {
            return "office";
        }
        if (host.includes("coursera") ||
            host.includes("khanacademy") ||
            host.includes("edx") ||
            host.includes("quizlet") ||
            host.includes("duolingo") ||
            host.includes("wikipedia") ||
            path.includes("learn")) {
            return "studying";
        }
        if (host.includes("amazon") || host.includes("shop") || host.includes("store") || host.includes("etsy") || host.includes("ebay")) {
            return "shopping";
        }
        if (host.includes("twitter") ||
            host.includes("x.com") ||
            host.includes("facebook") ||
            host.includes("instagram") ||
            host.includes("reddit") ||
            host.includes("tiktok") ||
            host.includes("linkedin")) {
            return "social";
        }
        return Math.random() > 0.78 ? "motivation" : "general";
    }
    MemePop.categoryForUrl = categoryForUrl;
    function characterThemeForCategory(category) {
        if (category === "focusMode") {
            return "focus";
        }
        if (category === "breakTime") {
            return "break";
        }
        if (category === "motivationMode" || category === "motivation") {
            return "motivation";
        }
        if (category === "procrastinationMode" || category === "procrastination" || category === "shopping") {
            return "procrastination";
        }
        if (category === "lateNightMode" || category === "lateNight") {
            return "lateNight";
        }
        if (category === "socialMode" || category === "social") {
            return "social";
        }
        if (category === "deadlineMode") {
            return "deadline";
        }
        if (category === "movementMode") {
            return "movement";
        }
        if (category === "videos") {
            return "gaming";
        }
        if (category === "office" ||
            category === "studying" ||
            category === "coding" ||
            category === "gaming" ||
            category === "hydration" ||
            category === "deadline" ||
            category === "movement") {
            return category;
        }
        return MemePop.DEFAULT_CHARACTER_THEME;
    }
    MemePop.characterThemeForCategory = characterThemeForCategory;
    function characterThemeForSettings(theme, category = "general") {
        return theme === "random" ? characterThemeForCategory(category) : theme;
    }
    MemePop.characterThemeForSettings = characterThemeForSettings;
    function characterAssetForTheme(theme, category = "general") {
        return MemePop.THEME_CHARACTER_ASSETS[characterThemeForSettings(theme, category)];
    }
    MemePop.characterAssetForTheme = characterAssetForTheme;
    function messagesForCategory(category) {
        const categoryMessages = MemePop.MESSAGES.filter((message) => message.category === category);
        return categoryMessages.length > 0 ? categoryMessages : MemePop.MESSAGES.filter((message) => message.category === "general");
    }
    MemePop.messagesForCategory = messagesForCategory;
    function pickMessage(category, previous = "") {
        const pool = messagesForCategory(category);
        let choice = pool[Math.floor(Math.random() * pool.length)];
        if (pool.length > 1 && choice.text === previous) {
            const alternatives = pool.filter((message) => message.text !== previous);
            choice = alternatives[Math.floor(Math.random() * alternatives.length)];
        }
        return choice;
    }
    MemePop.pickMessage = pickMessage;
    function getAccessory(id) {
        return MemePop.ACCESSORIES.find((item) => item.id === id) ?? MemePop.ACCESSORIES[0];
    }
    MemePop.getAccessory = getAccessory;
})(MemePop || (MemePop = {}));
