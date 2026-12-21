/* ============================================================================
   MAGICAL BIRTHDAY ADVENTURE – ANKITA MISHRA EDITION
   Complete Vanilla JavaScript Engine (Zero frameworks, zero backend)
   ============================================================================ */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     Optional Hosted Assets (leave empty for local browser upload / Web Audio)
     Example:
     const HOSTED_GALLERY_PHOTOS = [
       { src: 'assets/images/memory-1.jpg', caption: 'Our favorite day' }
     ];
  -------------------------------------------------------------------------- */
  const HOSTED_GALLERY_PHOTOS = [];
  const HOSTED_DEFAULT_AUDIO = '';

  const STORAGE_KEY = 'ankita_birthday_adventure_v2';

  const DEFAULT_CONTENT = {
    senderName: 'With lots of love, Your Special Person',
    gift1Message:
      'Happy Birthday, Ankita! You have a rare way of turning ordinary moments into warm, unforgettable memories. May this new year bring you calm mornings, loud laughter, and everything your heart quietly wishes for.',
    gift3Note:
      'Hidden Note: Never forget how deeply appreciated you are. Keep chasing the dreams that make your eyes light up—you deserve all the goodness waiting ahead.',
    secretMessage:
      'You actually found all seven hidden hearts! Consider this your extra little birthday wish: may you always be surrounded by kindness, magic, and people who notice the tiny details the way you just did. Happy Birthday, Ankita!',
    finalLetter: `Dear Ankita,

This little world was created just for you.

Every level, every gift and every surprise was made to bring a smile to your face.

May your journey always be filled with happiness, success and beautiful memories.

Keep shining, keep smiling and enjoy your special day!

HAPPY BIRTHDAY ANKITA MISHRA ❤️`
  };

  const POSITIVE_GIFT_NOTES = [
    'You bring sunshine wherever you go!',
    'Your smile is pure magic!',
    'Here’s to endless laughter!',
    'Wishing you bold adventures!',
    'May every dream bloom brightly!',
    'Stay kind, stay wonderfully you!',
    'Sweet moments ahead!',
    'You deserve all the happiness!',
    'Keep shining so brightly!',
    'One final wish unlocked!'
  ];

  const GARDEN_HEART_NOTES = [
    'Warmth & kindness',
    'Brightest smile',
    'Gentle joy',
    'Sweet laughter',
    'Pure magic'
  ];

  const REDUCED_MOTION =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------------------------
     Persistent State Helpers
  -------------------------------------------------------------------------- */
  function loadSavedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  const saved = loadSavedState() || {};
  const state = {
    currentScreen: 'intro',
    envelopeOpened: false,
    muted: false,
    completedLevels: {
      1: Boolean(saved.completedLevels && saved.completedLevels[1]),
      2: Boolean(saved.completedLevels && saved.completedLevels[2]),
      3: Boolean(saved.completedLevels && saved.completedLevels[3])
    },
    openedGifts: {
      1: Boolean(saved.openedGifts && saved.openedGifts[1]),
      2: Boolean(saved.openedGifts && saved.openedGifts[2]),
      3: Boolean(saved.openedGifts && saved.openedGifts[3])
    },
    foundHearts: Array.isArray(saved.foundHearts) ? saved.foundHearts.slice() : [],
    content: Object.assign({}, DEFAULT_CONTENT, saved.content || {})
  };

  function persistState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          completedLevels: state.completedLevels,
          openedGifts: state.openedGifts,
          foundHearts: state.foundHearts,
          content: state.content
        })
      );
    } catch (e) {
      // Ignore storage quota / privacy mode issues gracefully.
    }
  }

  /* --------------------------------------------------------------------------
     DOM References
  -------------------------------------------------------------------------- */
  const $ = function (id) { return document.getElementById(id); };

  const el = {
    loadingScreen: $('loadingScreen'),
    ambientCanvas: $('ambientCanvas'),
    confettiCanvas: $('confettiCanvas'),
    cursorCanvas: $('cursorCanvas'),

    screens: {
      intro: $('screen-intro'),
      map: $('screen-map'),
      level1: $('screen-level1'),
      level2: $('screen-level2'),
      level3: $('screen-level3'),
      gifts: $('screen-gifts'),
      memories: $('screen-memories'),
      cake: $('screen-cake'),
      finale: $('screen-finale')
    },

    topNav: $('topNav'),
    navCakeBtn: $('navCakeBtn'),
    secretCounterBtn: $('secretCounterBtn'),
    secretCounterText: $('secretCounterText'),
    openMusicDrawerBtn: $('openMusicDrawerBtn'),
    globalMuteBtn: $('globalMuteBtn'),
    muteIconOn: $('muteIconOn'),
    muteIconOff: $('muteIconOff'),
    muteLabel: $('muteLabel'),
    openCustomizeBtn: $('openCustomizeBtn'),

    // Intro
    magicalEnvelope: $('magicalEnvelope'),
    envelopeHeartsBurst: $('envelopeHeartsBurst'),
    introHint: $('introHint'),
    invitationCard: $('invitationCard'),
    enterWorldBtn: $('enterWorldBtn'),

    // Map
    adventureProgressLabel: $('adventureProgressLabel'),
    adventureProgressBar: $('adventureProgressBar'),
    adventureProgressFill: $('adventureProgressFill'),
    secretBadgeInline: $('secretBadgeInline'),
    cardLevel1: $('cardLevel1'),
    cardLevel2: $('cardLevel2'),
    cardLevel3: $('cardLevel3'),
    statusLevel1: $('statusLevel1'),
    statusLevel2: $('statusLevel2'),
    statusLevel3: $('statusLevel3'),
    btnStartLevel1: $('btnStartLevel1'),
    btnStartLevel2: $('btnStartLevel2'),
    btnStartLevel3: $('btnStartLevel3'),
    hubGiftsSub: $('hubGiftsSub'),
    hubMemoriesSub: $('hubMemoriesSub'),
    hubCakeTile: $('hubCakeTile'),
    hubCakeSub: $('hubCakeSub'),
    hubFinaleTile: $('hubFinaleTile'),
    hubFinaleSub: $('hubFinaleSub'),
    replayAdventureBtn: $('replayAdventureBtn'),

    // Level 1
    l1Canvas: $('level1Canvas'),
    l1Score: $('l1Score'),
    l1ProgressBar: $('l1ProgressBar'),
    l1ProgressFill: $('l1ProgressFill'),
    l1Toast: $('l1Toast'),
    l1RestartBtn: $('l1RestartBtn'),
    l1WinOverlay: $('l1WinOverlay'),
    l1NextBtn: $('l1NextBtn'),

    // Level 2
    l2Canvas: $('level2Canvas'),
    l2Score: $('l2Score'),
    l2Timer: $('l2Timer'),
    l2ProgressBar: $('l2ProgressBar'),
    l2ProgressFill: $('l2ProgressFill'),
    l2Toast: $('l2Toast'),
    l2PauseBtn: $('l2PauseBtn'),
    l2RestartBtn: $('l2RestartBtn'),
    l2PauseOverlay: $('l2PauseOverlay'),
    l2ResumeBtn: $('l2ResumeBtn'),
    l2PauseRestartBtn: $('l2PauseRestartBtn'),
    l2OverOverlay: $('l2OverOverlay'),
    l2OverSummary: $('l2OverSummary'),
    l2TryAgainBtn: $('l2TryAgainBtn'),
    l2WinOverlay: $('l2WinOverlay'),
    l2WinSummary: $('l2WinSummary'),
    l2NextBtn: $('l2NextBtn'),
    l2LeftBtn: $('l2LeftBtn'),
    l2RightBtn: $('l2RightBtn'),

    // Level 3
    l3Canvas: $('level3Canvas'),
    l3Score: $('l3Score'),
    l3ProgressBar: $('l3ProgressBar'),
    l3ProgressFill: $('l3ProgressFill'),
    l3RestartBtn: $('l3RestartBtn'),
    l3WinOverlay: $('l3WinOverlay'),
    l3ToCakeBtn: $('l3ToCakeBtn'),

    // Mystery Gifts
    mysteryBoxBtn1: $('mysteryBoxBtn1'),
    mysteryBoxBtn2: $('mysteryBoxBtn2'),
    mysteryBoxBtn3: $('mysteryBoxBtn3'),
    mysterySub1: $('mysterySub1'),
    mysterySub2: $('mysterySub2'),
    mysterySub3: $('mysterySub3'),
    customizeFromGiftsBtn: $('customizeFromGiftsBtn'),
    giftModal: $('giftModal'),
    giftModalClose: $('giftModalClose'),
    giftModalOkBtn: $('giftModalOkBtn'),
    giftModalKicker: $('giftModalKicker'),
    giftModalTitle: $('giftModalTitle'),
    giftModalBody: $('giftModalBody'),

    // Secret Easter Egg
    secretModal: $('secretModal'),
    secretModalClose: $('secretModalClose'),
    secretModalDoneBtn: $('secretModalDoneBtn'),
    secretModalConfettiBtn: $('secretModalConfettiBtn'),
    secretMessageBody: $('secretMessageBody'),

    // Memory Universe
    memoryDropZone: $('memoryDropZone'),
    memoryUploadInput: $('memoryUploadInput'),
    memoryFeedback: $('memoryFeedback'),
    memoryToolbar: $('memoryToolbar'),
    memoryCount: $('memoryCount'),
    clearMemoriesBtn: $('clearMemoriesBtn'),
    polaroidUniverse: $('polaroidUniverse'),
    memoriesToCakeBtn: $('memoriesToCakeBtn'),

    // Lightbox
    lightboxModal: $('lightboxModal'),
    lightboxImage: $('lightboxImage'),
    lightboxCaptionInput: $('lightboxCaptionInput'),
    lightboxCounter: $('lightboxCounter'),
    lightboxClose: $('lightboxClose'),
    lightboxPrev: $('lightboxPrev'),
    lightboxNext: $('lightboxNext'),

    // Cake
    bigCakeSvg: $('bigCakeSvg'),
    wishHalo: $('wishHalo'),
    cakeFairyLights: $('cakeFairyLights'),
    wishStatusText: $('wishStatusText'),
    makeWishBtn: $('makeWishBtn'),
    wishHoldFill: $('wishHoldFill'),
    relightCandlesBtn: $('relightCandlesBtn'),
    micBlowBtn: $('micBlowBtn'),
    micStatusText: $('micStatusText'),
    launchFinaleBtn: $('launchFinaleBtn'),

    // Finale
    finaleCanvas: $('finaleCanvas'),
    finaleCakeReveal: $('finaleCakeReveal'),
    finaleLetterBox: $('finaleLetterBox'),
    finaleTypewriter: $('finaleTypewriter'),
    finaleCursor: $('finaleCursor'),
    finaleSenderDisplay: $('finaleSenderDisplay'),
    finaleSkipBtn: $('finaleSkipBtn'),
    finaleReplayBtn: $('finaleReplayBtn'),
    finaleReplayGameBtn: $('finaleReplayGameBtn'),

    // Music Modal
    musicModal: $('musicModal'),
    musicModalClose: $('musicModalClose'),
    visualizerCanvas: $('visualizerCanvas'),
    trackName: $('trackName'),
    trackStatus: $('trackStatus'),
    audioProgressWrap: $('audioProgressWrap'),
    audioSeekBar: $('audioSeekBar'),
    audioCurrentTime: $('audioCurrentTime'),
    audioDuration: $('audioDuration'),
    musicRestartBtn: $('musicRestartBtn'),
    musicPlayPauseBtn: $('musicPlayPauseBtn'),
    musicMuteBtn: $('musicMuteBtn'),
    volumeSlider: $('volumeSlider'),
    volumeValue: $('volumeValue'),
    audioUploadInput: $('audioUploadInput'),
    useDefaultMelodyBtn: $('useDefaultMelodyBtn'),
    audioErrorMsg: $('audioErrorMsg'),

    // Customize Modal
    customizeModal: $('customizeModal'),
    customizeClose: $('customizeClose'),
    customizeForm: $('customizeForm'),
    editSenderName: $('editSenderName'),
    editGift1: $('editGift1'),
    editGift3: $('editGift3'),
    editSecretMsg: $('editSecretMsg'),
    editFinalLetter: $('editFinalLetter'),
    resetCustomBtn: $('resetCustomBtn')
  };

  /* --------------------------------------------------------------------------
     Web Audio API Engine (Melody + Magical SFX + MP3 Upload + Visualizer)
  -------------------------------------------------------------------------- */
  const AudioEngine = (function () {
    let ctx = null;
    let masterGain = null;
    let musicGain = null;
    let analyser = null;
    let freqData = null;

    let isPlaying = false;
    let volume = 0.65;
    let melodyTimer = null;
    let melodyStep = 0;

    const customAudio = new Audio();
    customAudio.crossOrigin = 'anonymous';
    customAudio.preload = 'metadata';
    let customSourceNode = null;
    let customObjectUrl = null;
    let mode = 'synth';
    let trackLabel = 'Soft Romantic Birthday Melody (Music Box)';
    let isSeeking = false;

    const MELODY_TEMPO_MS = 390;
    const MELODY_NOTES = [
      { f: 261.63, d: 0.75, h: 174.61 }, { f: 261.63, d: 0.3, h: 0 },
      { f: 293.66, d: 1.0, h: 174.61 }, { f: 261.63, d: 1.0, h: 220.0 },
      { f: 349.23, d: 1.0, h: 174.61 }, { f: 329.63, d: 1.9, h: 196.0 },
      { f: 261.63, d: 0.75, h: 196.0 }, { f: 261.63, d: 0.3, h: 0 },
      { f: 293.66, d: 1.0, h: 196.0 }, { f: 261.63, d: 1.0, h: 233.08 },
      { f: 392.0, d: 1.0, h: 196.0 }, { f: 349.23, d: 1.9, h: 174.61 },
      { f: 261.63, d: 0.75, h: 174.61 }, { f: 261.63, d: 0.3, h: 0 },
      { f: 523.25, d: 1.0, h: 220.0 }, { f: 440.0, d: 1.0, h: 261.63 },
      { f: 349.23, d: 1.0, h: 233.08 }, { f: 329.63, d: 1.0, h: 196.0 },
      { f: 293.66, d: 1.6, h: 233.08 },
      { f: 466.16, d: 0.75, h: 233.08 }, { f: 466.16, d: 0.3, h: 0 },
      { f: 440.0, d: 1.0, h: 220.0 }, { f: 349.23, d: 1.0, h: 196.0 },
      { f: 392.0, d: 1.0, h: 233.08 }, { f: 349.23, d: 2.4, h: 174.61 }
    ];

    function ensureContext() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        ctx = new AC();
        masterGain = ctx.createGain();
        masterGain.gain.value = state.muted ? 0 : 1;
        masterGain.connect(ctx.destination);

        musicGain = ctx.createGain();
        musicGain.gain.value = volume * 0.52;

        analyser = ctx.createAnalyser();
        analyser.fftSize = 128;
        analyser.smoothingTimeConstant = 0.82;
        freqData = new Uint8Array(analyser.frequencyBinCount);

        musicGain.connect(analyser);
        analyser.connect(masterGain);
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(function () {});
      }
      return true;
    }

    function applyMute() {
      if (masterGain && ctx) {
        masterGain.gain.setTargetAtTime(state.muted ? 0 : 1, ctx.currentTime, 0.03);
      }
      customAudio.volume = state.muted ? 0 : Math.max(0, Math.min(1, volume));
      el.globalMuteBtn.setAttribute('aria-pressed', String(state.muted));
      el.muteIconOn.classList.toggle('hidden', state.muted);
      el.muteIconOff.classList.toggle('hidden', !state.muted);
      el.muteLabel.textContent = state.muted ? 'Muted' : 'Sound';
      el.musicMuteBtn.textContent = state.muted ? 'Unmute' : 'Mute';
      el.musicMuteBtn.setAttribute('aria-pressed', String(state.muted));
      syncUI();
    }

    function toggleMute() {
      state.muted = !state.muted;
      applyMute();
    }

    function playBell(freq, durSec, gainVal, harmony) {
      if (!ctx || !musicGain || freq <= 0) return;
      const now = ctx.currentTime;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const g = ctx.createGain();
      const sg = ctx.createGain();

      osc1.type = harmony ? 'sine' : 'triangle';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(harmony ? freq * 1.5 : freq * 2, now);
      sg.gain.value = harmony ? 0.16 : 0.22;

      osc1.connect(g);
      osc2.connect(sg);
      sg.connect(g);
      g.connect(musicGain);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(gainVal, now + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.28, durSec * 1.45));

      osc1.start(now);
      osc2.start(now);
      const stopAt = now + Math.max(0.32, durSec * 1.55);
      osc1.stop(stopAt);
      osc2.stop(stopAt);
    }

    function tickMelody() {
      if (!isPlaying || mode !== 'synth') return;
      const n = MELODY_NOTES[melodyStep];
      const durSec = (n.d * MELODY_TEMPO_MS) / 1000;
      playBell(n.f, durSec, 0.34, false);
      if (n.h > 0) playBell(n.h, durSec * 1.35, 0.13, true);
      melodyStep = (melodyStep + 1) % MELODY_NOTES.length;
      melodyTimer = window.setTimeout(tickMelody, n.d * MELODY_TEMPO_MS + (melodyStep === 0 ? 750 : 0));
    }

    function stopLoop() {
      if (melodyTimer !== null) {
        clearTimeout(melodyTimer);
        melodyTimer = null;
      }
    }

    function syncUI() {
      el.musicPlayPauseBtn.textContent = isPlaying ? 'Pause Melody' : 'Play Melody';
      el.musicPlayPauseBtn.setAttribute('aria-pressed', String(isPlaying));
      el.trackName.textContent = trackLabel;
      el.trackStatus.textContent = isPlaying
        ? (state.muted ? 'Playing (Muted)' : 'Playing now · Enjoy the melody')
        : 'Paused · Press Play to listen';
      el.audioProgressWrap.hidden = mode !== 'custom';
      el.useDefaultMelodyBtn.hidden = mode !== 'custom';
    }

    function startMusic() {
      if (!ensureContext()) return;
      el.audioErrorMsg.hidden = true;
      if (mode === 'custom') {
        if (!customSourceNode) {
          try {
            customSourceNode = ctx.createMediaElementSource(customAudio);
            customSourceNode.connect(musicGain);
          } catch (e) {}
        }
        customAudio.volume = state.muted ? 0 : volume;
        customAudio.play().then(function () {
          isPlaying = true;
          syncUI();
        }).catch(function () {
          isPlaying = false;
          el.audioErrorMsg.textContent = 'Could not play this audio file. Try an MP3, WAV, or OGG file.';
          el.audioErrorMsg.hidden = false;
          syncUI();
        });
      } else {
        stopLoop();
        isPlaying = true;
        if (musicGain) musicGain.gain.setTargetAtTime(volume * 0.52, ctx.currentTime, 0.03);
        tickMelody();
        syncUI();
      }
    }

    function pauseMusic() {
      isPlaying = false;
      stopLoop();
      if (mode === 'custom') customAudio.pause();
      syncUI();
    }

    function toggleMusic() {
      if (isPlaying) pauseMusic();
      else startMusic();
    }

    function restartMusic() {
      melodyStep = 0;
      if (mode === 'custom') customAudio.currentTime = 0;
      if (isPlaying) {
        stopLoop();
        if (mode === 'synth') tickMelody();
        else customAudio.play().catch(function () {});
      } else {
        startMusic();
      }
    }

    function setVolume(pct) {
      volume = Math.max(0, Math.min(1, pct / 100));
      if (volume > 0 && state.muted) state.muted = false;
      el.volumeValue.textContent = Math.round(volume * 100) + '%';
      if (musicGain && ctx) musicGain.gain.setTargetAtTime(volume * 0.52, ctx.currentTime, 0.03);
      applyMute();
    }

    function loadCustomFile(file) {
      if (!file) return;
      el.audioErrorMsg.hidden = true;
      const lower = (file.name || '').toLowerCase();
      const validExt = ['.mp3', '.wav', '.ogg', '.m4a', '.aac', '.flac', '.webm'].some(function (x) {
        return lower.endsWith(x);
      });
      if ((!file.type || !file.type.startsWith('audio/')) && !validExt) {
        el.audioErrorMsg.textContent = 'Unsupported format. Please select an MP3, WAV, OGG, or M4A file.';
        el.audioErrorMsg.hidden = false;
        return;
      }
      if (customObjectUrl) URL.revokeObjectURL(customObjectUrl);
      pauseMusic();
      customObjectUrl = URL.createObjectURL(file);
      customAudio.src = customObjectUrl;
      customAudio.loop = true;
      mode = 'custom';
      trackLabel = file.name.replace(/\.[^/.]+$/, '');
      syncUI();
      startMusic();
    }

    function switchDefault() {
      const wasPlaying = isPlaying;
      pauseMusic();
      mode = HOSTED_DEFAULT_AUDIO ? 'custom' : 'synth';
      trackLabel = HOSTED_DEFAULT_AUDIO ? 'Birthday Theme Song' : 'Soft Romantic Birthday Melody (Music Box)';
      if (HOSTED_DEFAULT_AUDIO) customAudio.src = HOSTED_DEFAULT_AUDIO;
      melodyStep = 0;
      syncUI();
      if (wasPlaying) startMusic();
    }

    function fmt(s) {
      if (!isFinite(s) || s < 0) return '0:00';
      return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    }

    customAudio.addEventListener('loadedmetadata', function () {
      el.audioDuration.textContent = fmt(customAudio.duration);
    });
    customAudio.addEventListener('timeupdate', function () {
      if (mode !== 'custom' || isSeeking) return;
      el.audioCurrentTime.textContent = fmt(customAudio.currentTime);
      if (customAudio.duration > 0) {
        el.audioSeekBar.value = String((customAudio.currentTime / customAudio.duration) * 100);
      }
    });
    customAudio.addEventListener('error', function () {
      if (mode !== 'custom') return;
      pauseMusic();
      el.audioErrorMsg.textContent = 'Unable to decode this audio file. Please try another MP3 or WAV.';
      el.audioErrorMsg.hidden = false;
    });
    el.audioSeekBar.addEventListener('input', function () {
      isSeeking = true;
      if (customAudio.duration > 0) {
        el.audioCurrentTime.textContent = fmt((Number(el.audioSeekBar.value) / 100) * customAudio.duration);
      }
    });
    el.audioSeekBar.addEventListener('change', function () {
      if (customAudio.duration > 0) {
        customAudio.currentTime = (Number(el.audioSeekBar.value) / 100) * customAudio.duration;
      }
      isSeeking = false;
    });

    if (HOSTED_DEFAULT_AUDIO) {
      customAudio.src = HOSTED_DEFAULT_AUDIO;
      customAudio.loop = true;
      mode = 'custom';
      trackLabel = 'Birthday Theme Song';
    }

    /* SFX */
    function tone(freq, endFreq, dur, type, level) {
      if (state.muted || !ensureContext()) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(level || 0.14, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(now);
      osc.stop(now + dur + 0.03);
    }

    function playClick() { tone(620, 760, 0.08, 'sine', 0.06); }
    function playSparkle(step) {
      const f = 523.25 * Math.pow(1.07, Math.min(step || 0, 10));
      tone(f, f * 1.25, 0.24, 'triangle', 0.15);
      window.setTimeout(function () { tone(f * 1.5, f * 1.52, 0.3, 'sine', 0.12); }, 65);
    }
    function playMiss() { tone(260, 175, 0.22, 'sine', 0.07); }
    function playHarp() {
      [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5].forEach(function (f, i) {
        window.setTimeout(function () { tone(f, f * 1.006, 0.52, 'triangle', 0.13); }, i * 80);
      });
    }
    function playEnvelopeOpen() {
      [392.0, 493.88, 587.33, 783.99].forEach(function (f, i) {
        window.setTimeout(function () { tone(f, f * 1.01, 0.45, 'sine', 0.12); }, i * 90);
      });
    }
    function playBlow() {
      if (state.muted || !ensureContext()) return;
      const now = ctx.currentTime;
      const size = Math.floor(ctx.sampleRate * 0.38);
      const buf = ctx.createBuffer(1, size, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < size; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / size);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(920, now);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.37);
      src.connect(filter);
      filter.connect(g);
      g.connect(masterGain);
      src.start(now);
    }

    function getFreq() {
      if (analyser && freqData && isPlaying) {
        analyser.getByteFrequencyData(freqData);
        return freqData;
      }
      return null;
    }

    syncUI();

    return {
      startMusic,
      pauseMusic,
      toggleMusic,
      restartMusic,
      setVolume,
      toggleMute,
      loadCustomFile,
      switchDefault,
      playClick,
      playSparkle,
      playMiss,
      playHarp,
      playEnvelopeOpen,
      playBlow,
      getFreq,
      isPlaying: function () { return isPlaying; }
    };
  })();

  /* --------------------------------------------------------------------------
     Global Ambient Sky Canvas & Custom Desktop Heart Cursor Trail
  -------------------------------------------------------------------------- */
  const AmbientLayer = (function () {
    const canvas = el.ambientCanvas;
    const ctx = canvas.getContext('2d');
    let w = window.innerWidth;
    let h = window.innerHeight;
    let items = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function init() {
      resize();
      items = [];
      const count = w < 640 ? 34 : 64;
      for (let i = 0; i < count; i++) {
        items.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1.2 + Math.random() * 2.8,
          vy: (Math.random() - 0.5) * 0.28,
          phase: Math.random() * Math.PI * 2,
          color: i % 3 === 0 ? '#fde68a' : i % 3 === 1 ? '#f9a8d4' : '#c4b5fd'
        });
      }
      if (!REDUCED_MOTION) requestAnimationFrame(loop);
      else draw(0);
    }

    function draw(ts) {
      ctx.clearRect(0, 0, w, h);
      const t = ts * 0.0012;
      const isDark = document.body.classList.contains('theme-dark-sky') || document.body.classList.contains('theme-finale');
      for (const p of items) {
        p.y += isDark ? p.vy * 0.35 : Math.abs(p.vy) + 0.2;
        if (p.y > h + 10) { p.y = -10; p.x = Math.random() * w; }
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        const tw = 0.32 + 0.68 * (0.5 + 0.5 * Math.sin(t * 2 + p.phase));
        ctx.save();
        ctx.globalAlpha = isDark ? tw * 0.9 : tw * 0.48;
        ctx.fillStyle = isDark ? p.color : '#ec4899';
        ctx.beginPath();
        ctx.arc(p.x, p.y, isDark ? p.r : p.r * 1.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    function loop(ts) {
      draw(ts);
      requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize);
    return { init };
  })();

  // Desktop custom heart cursor particles (automatically disabled on touch / reduced motion)
  (function initCursorTrail() {
    if (REDUCED_MOTION || (window.matchMedia && !window.matchMedia('(pointer: fine)').matches)) return;
    const canvas = el.cursorCanvas;
    const ctx = canvas.getContext('2d');
    let w = window.innerWidth;
    let h = window.innerHeight;
    let trail = [];
    let lastEmit = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    window.addEventListener('pointermove', function (e) {
      const now = performance.now();
      if (now - lastEmit < 55) return;
      lastEmit = now;
      trail.push({
        x: e.clientX,
        y: e.clientY,
        vy: -0.9 - Math.random() * 0.7,
        vx: (Math.random() - 0.5) * 0.8,
        size: 5 + Math.random() * 4,
        life: 1,
        color: Math.random() < 0.5 ? '#f472b6' : '#fde68a'
      });
    });

    function drawHeart(x, y, s) {
      ctx.beginPath();
      ctx.moveTo(x, y + s * 0.3);
      ctx.bezierCurveTo(x, y, x - s, y, x - s, y + s * 0.3);
      ctx.bezierCurveTo(x - s, y + s * 0.9, x, y + s * 1.2, x, y + s * 1.5);
      ctx.bezierCurveTo(x, y + s * 1.2, x + s, y + s * 0.9, x + s, y + s * 0.3);
      ctx.bezierCurveTo(x + s, y, x, y, x, y + s * 0.3);
      ctx.fill();
    }

    function step() {
      ctx.clearRect(0, 0, w, h);
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.032;
        if (p.life <= 0) { trail.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = p.life * 0.85;
        ctx.fillStyle = p.color;
        drawHeart(p.x, p.y, p.size * p.life);
        ctx.restore();
      }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  })();

  /* --------------------------------------------------------------------------
     Confetti Burst Engine (Pastel Ribbons + Heart-Shaped Confetti!)
  -------------------------------------------------------------------------- */
  const Confetti = (function () {
    const canvas = el.confettiCanvas;
    const ctx = canvas.getContext('2d');
    let w = window.innerWidth;
    let h = window.innerHeight;
    let pieces = [];
    let raf = null;
    const COLORS = ['#ec4899', '#f9a8d4', '#a78bfa', '#ddd6fe', '#fb923c', '#fde68a', '#fb7185', '#ffffff'];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    function drawMiniHeart(s) {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.3);
      ctx.bezierCurveTo(0, 0, -s, 0, -s, s * 0.3);
      ctx.bezierCurveTo(-s, s * 0.9, 0, s * 1.2, 0, s * 1.5);
      ctx.bezierCurveTo(0, s * 1.2, s, s * 0.9, s, s * 0.3);
      ctx.bezierCurveTo(s, 0, 0, 0, 0, s * 0.3);
      ctx.fill();
    }

    function burst(count, heartsOnly) {
      resize();
      const total = count || 110;
      for (let i = 0; i < total; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 2.6 + Math.random() * 8.2;
        pieces.push({
          x: w * 0.5 + (Math.random() - 0.5) * w * 0.35,
          y: h * 0.32 + (Math.random() - 0.5) * 60,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 4.2,
          s: 6 + Math.random() * 6,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.2,
          heart: Boolean(heartsOnly || i % 4 === 0),
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          life: 165 + Math.random() * 80
        });
      }
      if (!raf) raf = requestAnimationFrame(step);
    }

    function step() {
      ctx.clearRect(0, 0, w, h);
      for (let i = pieces.length - 1; i >= 0; i--) {
        const p = pieces[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.13;
        p.vx *= 0.99;
        p.rot += p.vRot;
        p.life -= 1;
        if (p.life <= 0 || p.y > h + 40) { pieces.splice(i, 1); continue; }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.min(1, p.life / 45);
        ctx.fillStyle = p.color;
        if (p.heart) drawMiniHeart(p.s * 0.65);
        else ctx.fillRect(-p.s * 0.55, -p.s * 0.32, p.s * 1.1, p.s * 0.64);
        ctx.restore();
      }
      if (pieces.length > 0) raf = requestAnimationFrame(step);
      else { raf = null; ctx.clearRect(0, 0, w, h); }
    }

    return { burst };
  })();

  /* --------------------------------------------------------------------------
     Toast Helper
  -------------------------------------------------------------------------- */
  function showToast(node, text, durationMs) {
    if (!node) return;
    node.textContent = text;
    node.hidden = false;
    window.clearTimeout(node._hideTimer);
    node._hideTimer = window.setTimeout(function () {
      node.hidden = true;
    }, durationMs || 2200);
  }

  /* --------------------------------------------------------------------------
     Screen Routing & Theme Transitions
  -------------------------------------------------------------------------- */
  function updateThemeForScreen(name) {
    document.body.classList.remove('theme-dark-sky', 'theme-pastel', 'theme-finale');
    if (name === 'intro' || name === 'level3') {
      document.body.classList.add('theme-dark-sky');
    } else if (name === 'finale') {
      document.body.classList.add('theme-finale');
    } else {
      document.body.classList.add('theme-pastel');
    }
  }

  function showScreen(name) {
    if (!el.screens[name]) return;

    // Stop inactive game loops cleanly
    if (state.currentScreen === 'level1' && name !== 'level1') Level1.stop();
    if (state.currentScreen === 'level2' && name !== 'level2') Level2.stop();
    if (state.currentScreen === 'level3' && name !== 'level3') Level3.stop();
    if (state.currentScreen === 'finale' && name !== 'finale') Finale.stop();

    Object.keys(el.screens).forEach(function (key) {
      const node = el.screens[key];
      if (key === name) {
        node.hidden = false;
        void node.offsetWidth;
        node.classList.add('screen-active');
      } else {
        node.classList.remove('screen-active');
        node.hidden = true;
      }
    });

    state.currentScreen = name;
    updateThemeForScreen(name);
    updateHubUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (name === 'level1') Level1.start();
    else if (name === 'level2') Level2.start();
    else if (name === 'level3') Level3.start();
    else if (name === 'gifts') MysteryGifts.syncUI();
    else if (name === 'finale') Finale.start();
  }

  function updateHubUI() {
    const done1 = state.completedLevels[1];
    const done2 = state.completedLevels[2];
    const done3 = state.completedLevels[3];
    const doneCount = (done1 ? 1 : 0) + (done2 ? 1 : 0) + (done3 ? 1 : 0);

    el.adventureProgressLabel.textContent = doneCount + ' of 3 chapters completed';
    el.adventureProgressBar.setAttribute('aria-valuenow', String(doneCount));
    el.adventureProgressFill.style.width = (doneCount / 3) * 100 + '%';

    // Level 1
    el.cardLevel1.classList.toggle('is-done', done1);
    el.statusLevel1.textContent = done1 ? 'Completed' : 'Ready';
    el.btnStartLevel1.textContent = done1 ? 'Replay Level 1' : 'Play Level 1';

    // Level 2
    el.cardLevel2.classList.toggle('is-locked', !done1);
    el.cardLevel2.classList.toggle('is-done', done2);
    el.btnStartLevel2.disabled = !done1;
    el.statusLevel2.textContent = done2 ? 'Completed' : done1 ? 'Ready' : 'Complete Level 1';
    el.btnStartLevel2.textContent = done2 ? 'Replay Level 2' : done1 ? 'Play Level 2' : 'Locked';
    el.btnStartLevel2.className = done1 ? 'btn-primary level-btn' : 'btn-secondary level-btn';

    // Level 3
    el.cardLevel3.classList.toggle('is-locked', !done2);
    el.cardLevel3.classList.toggle('is-done', done3);
    el.btnStartLevel3.disabled = !done2;
    el.statusLevel3.textContent = done3 ? 'Completed' : done2 ? 'Ready' : 'Complete Level 2';
    el.btnStartLevel3.textContent = done3 ? 'Replay Level 3' : done2 ? 'Play Level 3' : 'Locked';
    el.btnStartLevel3.className = done2 ? 'btn-primary level-btn' : 'btn-secondary level-btn';

    // Extras
    el.hubGiftsSub.textContent = doneCount + ' of 3 unlocked';
    el.hubCakeTile.disabled = !done3;
    el.hubCakeSub.textContent = done3 ? 'Blow out the candles!' : 'Unlocks after Level 3';
    el.hubFinaleTile.disabled = !done3;
    el.hubFinaleSub.textContent = done3 ? 'Watch your surprise' : 'Unlocks after Level 3';
    el.navCakeBtn.disabled = !done3;
    el.memoriesToCakeBtn.hidden = !done3;

    // Secret Easter egg badge
    const foundCount = state.foundHearts.length;
    el.secretCounterText.textContent = foundCount + '/7';
    el.secretCounterBtn.classList.toggle('is-complete', foundCount >= 7);
    el.secretBadgeInline.hidden = foundCount < 7;

    // Update top nav active highlight
    document.querySelectorAll('#topNav .nav-link').forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('data-nav') === state.currentScreen);
    });

    // Reflect found secret hearts in DOM
    document.querySelectorAll('.secret-heart').forEach(function (btn) {
      const id = Number(btn.getAttribute('data-heart-id'));
      btn.classList.toggle('is-found', state.foundHearts.indexOf(id) !== -1);
    });
  }

  /* --------------------------------------------------------------------------
     Screen 1: Magical Envelope Introduction
  -------------------------------------------------------------------------- */
  el.magicalEnvelope.addEventListener('click', function () {
    if (state.envelopeOpened) return;
    state.envelopeOpened = true;
    el.magicalEnvelope.classList.add('is-open');
    el.magicalEnvelope.setAttribute('aria-expanded', 'true');
    el.introHint.hidden = true;
    AudioEngine.playEnvelopeOpen();

    // Release floating pink hearts
    for (let i = 0; i < 16; i++) {
      const h = document.createElement('span');
      h.className = 'pop-heart';
      h.textContent = '♥';
      const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.35;
      const dist = 90 + Math.random() * 110;
      h.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
      h.style.setProperty('--dy', Math.sin(angle) * dist - 40 + 'px');
      h.style.animationDelay = (i * 0.03) + 's';
      el.envelopeHeartsBurst.appendChild(h);
    }

    window.setTimeout(function () {
      el.invitationCard.hidden = false;
      Confetti.burst(55, true);
    }, 520);
  });

  el.enterWorldBtn.addEventListener('click', function () {
    AudioEngine.playClick();
    showScreen('map');
  });

  /* --------------------------------------------------------------------------
     Level 1: Heart Collection (Pink Magical Garden)
  -------------------------------------------------------------------------- */
  const Level1 = (function () {
    const canvas = el.l1Canvas;
    const ctx = canvas.getContext('2d');
    const W = 840;
    const H = 500;
    let running = false;
    let raf = null;
    let elapsed = 0;
    let lastTs = 0;
    let collected = 0;
    let hearts = [];
    let butterflies = [];
    let flowers = [];
    let bursts = [];

    function initScene() {
      collected = 0;
      elapsed = 0;
      bursts = [];
      el.l1WinOverlay.hidden = true;
      hearts = [
        { x: 155, y: 175, r: 28, phase: 0.2, found: false, note: GARDEN_HEART_NOTES[0] },
        { x: 310, y: 260, r: 28, phase: 1.4, found: false, note: GARDEN_HEART_NOTES[1] },
        { x: 455, y: 150, r: 30, phase: 2.3, found: false, note: GARDEN_HEART_NOTES[2] },
        { x: 615, y: 245, r: 28, phase: 3.1, found: false, note: GARDEN_HEART_NOTES[3] },
        { x: 710, y: 155, r: 29, phase: 4.5, found: false, note: GARDEN_HEART_NOTES[4] }
      ];
      butterflies = [
        { x: 110, y: 140, vx: 42, phase: 0, color: '#fde68a' },
        { x: 520, y: 120, vx: -36, phase: 2, color: '#c4b5fd' },
        { x: 360, y: 290, vx: 32, phase: 4, color: '#ffffff' }
      ];
      flowers = [];
      for (let i = 0; i < 16; i++) {
        flowers.push({
          x: 34 + i * 52 + (i % 2) * 8,
          y: 392 + Math.sin(i * 1.4) * 28,
          color: i % 3 === 0 ? '#f472b6' : i % 3 === 1 ? '#fde68a' : '#ffffff',
          s: 7 + (i % 3) * 2.5
        });
      }
      updateHud();
    }

    function updateHud() {
      el.l1Score.textContent = collected + '/5 Hearts';
      el.l1ProgressBar.setAttribute('aria-valuenow', String(collected));
      el.l1ProgressFill.style.width = (collected / 5) * 100 + '%';
    }

    function drawGarden() {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#ffe4f2');
      sky.addColorStop(0.55, '#fce7f3');
      sky.addColorStop(1, '#f3e8ff');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Soft sun glow
      const sun = ctx.createRadialGradient(710, 88, 12, 710, 88, 150);
      sun.addColorStop(0, 'rgba(254, 240, 138, 0.85)');
      sun.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = sun;
      ctx.fillRect(540, 0, 300, 260);

      // Rolling pastel hills
      ctx.fillStyle = '#fbcfe8';
      ctx.beginPath();
      ctx.moveTo(0, 360);
      ctx.quadraticCurveTo(220, 285, 440, 345);
      ctx.quadraticCurveTo(680, 405, W, 315);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#f9a8d4';
      ctx.beginPath();
      ctx.moveTo(0, 405);
      ctx.quadraticCurveTo(260, 345, 520, 405);
      ctx.quadraticCurveTo(700, 445, W, 370);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      // Garden flowers
      for (const fl of flowers) {
        const sway = Math.sin(elapsed * 2 + fl.x * 0.03) * 3;
        ctx.strokeStyle = '#db2777';
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(fl.x, fl.y + 24);
        ctx.lineTo(fl.x + sway, fl.y);
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.fillStyle = fl.color;
        for (let k = 0; k < 5; k++) {
          const a = (Math.PI * 2 * k) / 5;
          ctx.beginPath();
          ctx.arc(fl.x + sway + Math.cos(a) * fl.s * 0.65, fl.y + Math.sin(a) * fl.s * 0.65, fl.s * 0.48, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(fl.x + sway, fl.y, fl.s * 0.36, 0, Math.PI * 2);
        ctx.fill();
      }

      // Butterflies
      for (const b of butterflies) {
        const flap = 0.45 + 0.55 * Math.abs(Math.sin(elapsed * 10 + b.phase));
        const by = b.y + Math.sin(elapsed * 2.5 + b.phase) * 14;
        ctx.save();
        ctx.translate(b.x, by);
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.ellipse(-8, 0, 10 * flap, 7, -0.35, 0, Math.PI * 2);
        ctx.ellipse(8, 0, 10 * flap, 7, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Glowing hearts
      for (const h of hearts) {
        if (h.found) continue;
        const hy = h.y + Math.sin(elapsed * 2.3 + h.phase) * 11;
        const glow = ctx.createRadialGradient(h.x, hy, 4, h.x, hy, h.r * 1.9);
        glow.addColorStop(0, 'rgba(244, 114, 182, 0.55)');
        glow.addColorStop(1, 'rgba(244, 114, 182, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(h.x, hy, h.r * 1.9, 0, Math.PI * 2);
        ctx.fill();

        const s = h.r * (0.94 + 0.08 * Math.sin(elapsed * 4 + h.phase));
        ctx.save();
        ctx.translate(h.x, hy - s * 0.45);
        ctx.fillStyle = '#ec4899';
        ctx.beginPath();
        ctx.moveTo(0, s * 0.3);
        ctx.bezierCurveTo(0, 0, -s, 0, -s, s * 0.3);
        ctx.bezierCurveTo(-s, s * 0.9, 0, s * 1.2, 0, s * 1.5);
        ctx.bezierCurveTo(0, s * 1.2, s, s * 0.9, s, s * 0.3);
        ctx.bezierCurveTo(s, 0, 0, 0, 0, s * 0.3);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.ellipse(-s * 0.38, s * 0.34, s * 0.2, s * 0.12, -0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Sparkle bursts
      for (const p of bursts) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    function loop(ts) {
      if (!running) return;
      const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
      lastTs = ts;
      elapsed += dt;

      for (const b of butterflies) {
        b.x += b.vx * dt;
        if (b.x > W + 24) b.x = -24;
        if (b.x < -24) b.x = W + 24;
      }

      for (let i = bursts.length - 1; i >= 0; i--) {
        const p = bursts[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt * 1.7;
        if (p.life <= 0) bursts.splice(i, 1);
      }

      drawGarden();
      raf = requestAnimationFrame(loop);
    }

    canvas.addEventListener('pointerdown', function (e) {
      if (!running) return;
      const rect = canvas.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * W;
      const py = ((e.clientY - rect.top) / rect.height) * H;

      for (const h of hearts) {
        if (h.found) continue;
        const hy = h.y + Math.sin(elapsed * 2.3 + h.phase) * 11;
        if (Math.hypot(px - h.x, py - hy) <= h.r * 1.7) {
          h.found = true;
          collected += 1;
          AudioEngine.playSparkle(collected);
          for (let k = 0; k < 14; k++) {
            const ang = (Math.PI * 2 * k) / 14;
            bursts.push({
              x: h.x, y: hy,
              vx: Math.cos(ang) * (70 + Math.random() * 80),
              vy: Math.sin(ang) * (70 + Math.random() * 80),
              r: 3 + Math.random() * 4,
              color: k % 2 === 0 ? '#ec4899' : '#fde68a',
              life: 1
            });
          }
          showToast(el.l1Toast, h.note + ' (' + collected + '/5)', 1800);
          updateHud();

          if (collected >= 5) {
            state.completedLevels[1] = true;
            persistState();
            updateHubUI();
            window.setTimeout(function () {
              AudioEngine.playHarp();
              Confetti.burst(90, true);
              el.l1WinOverlay.hidden = false;
            }, 420);
          }
          break;
        }
      }
    });

    function start() {
      initScene();
      running = true;
      lastTs = performance.now();
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      if (raf) { cancelAnimationFrame(raf); raf = null; }
    }

    el.l1RestartBtn.addEventListener('click', start);
    el.l1NextBtn.addEventListener('click', function () {
      AudioEngine.playClick();
      showScreen('level2');
    });

    return { start, stop };
  })();

  /* --------------------------------------------------------------------------
     Level 2: Gift Hunt (Dreamy Birthday Room)
  -------------------------------------------------------------------------- */
  const Level2 = (function () {
    const canvas = el.l2Canvas;
    const ctx = canvas.getContext('2d');
    const W = 840;
    const H = 500;
    const TARGET = 10;
    const DURATION = 60;
    const PALETTES = [
      { box: '#f9a8d4', shade: '#ec4899', rib: '#fde68a' },
      { box: '#c4b5fd', shade: '#8b5cf6', rib: '#fbcfe8' },
      { box: '#fed7aa', shade: '#fb923c', rib: '#f43f5e' },
      { box: '#fde68a', shade: '#f59e0b', rib: '#ec4899' }
    ];

    let running = false;
    let paused = false;
    let ended = false;
    let score = 0;
    let timeLeft = DURATION;
    let elapsed = 0;
    let spawnTimer = 0.3;
    let lastTs = 0;
    let raf = null;
    let gifts = [];
    let sparkles = [];
    const keys = { left: false, right: false };
    let pointerActive = false;
    let pointerX = W / 2;

    const player = { x: W / 2, y: H - 62, w: 112, h: 52, speed: 520, bounce: 0 };

    function updateHud() {
      el.l2Score.textContent = score + '/' + TARGET;
      const secs = Math.max(0, Math.ceil(timeLeft));
      el.l2Timer.textContent = secs + 's';
      el.l2Timer.classList.toggle('is-urgent', secs <= 10 && running && !ended);
      el.l2ProgressBar.setAttribute('aria-valuenow', String(score));
      el.l2ProgressFill.style.width = (score / TARGET) * 100 + '%';
      el.l2PauseBtn.textContent = paused ? 'Resume' : 'Pause';
      el.l2PauseBtn.setAttribute('aria-pressed', String(paused));
    }

    function reset() {
      score = 0;
      timeLeft = DURATION;
      elapsed = 0;
      spawnTimer = 0.3;
      paused = false;
      ended = false;
      gifts = [];
      sparkles = [];
      player.x = W / 2;
      player.bounce = 0;
      keys.left = false;
      keys.right = false;
      pointerActive = false;
      el.l2PauseOverlay.hidden = true;
      el.l2OverOverlay.hidden = true;
      el.l2WinOverlay.hidden = true;
      updateHud();
    }

    function spawnGift() {
      const pal = PALETTES[Math.floor(Math.random() * PALETTES.length)];
      const sz = 42 + Math.random() * 10;
      const diff = Math.min(1, elapsed / 45 + score / 16);
      gifts.push({
        x: 48 + Math.random() * (W - 96),
        y: -sz,
        size: sz,
        vy: 150 + diff * 130 + Math.random() * 40,
        swayPhase: Math.random() * Math.PI * 2,
        pal: pal
      });
    }

    function drawRoom() {
      // Soft blush wallpaper
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#fdf2f8');
      bg.addColorStop(0.75, '#f5d0fe');
      bg.addColorStop(1, '#fde68a');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Arched window glow
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.beginPath();
      ctx.arc(W / 2, 165, 92, Math.PI, 0);
      ctx.lineTo(W / 2 + 92, 330);
      ctx.lineTo(W / 2 - 92, 330);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#f9a8d4';
      ctx.lineWidth = 5;
      ctx.stroke();

      // Pastel bunting flags
      const buntingColors = ['#f9a8d4', '#c4b5fd', '#fde68a', '#fed7aa'];
      for (let i = 0; i < 11; i++) {
        const x1 = i * (W / 11);
        const x2 = x1 + W / 11;
        ctx.fillStyle = buntingColors[i % buntingColors.length];
        ctx.beginPath();
        ctx.moveTo(x1, 0);
        ctx.lineTo(x2, 0);
        ctx.lineTo((x1 + x2) / 2, 42 + Math.sin(i * 0.7) * 6);
        ctx.closePath();
        ctx.fill();
      }

      // Fairy string lights
      ctx.strokeStyle = 'rgba(131, 46, 98, 0.25)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 62);
      ctx.quadraticCurveTo(W / 2, 118, W, 62);
      ctx.stroke();
      for (let i = 1; i <= 11; i++) {
        const t = i / 12;
        const lx = t * W;
        const ly = (1 - t) * (1 - t) * 62 + 2 * (1 - t) * t * 118 + t * t * 62;
        const pulse = 0.65 + 0.35 * Math.sin(elapsed * 3.5 + i);
        ctx.fillStyle = `rgba(253, 224, 71, ${pulse})`;
        ctx.beginPath();
        ctx.arc(lx, ly + 4, 6.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cozy wooden floor
      ctx.fillStyle = '#f5d0b5';
      ctx.fillRect(0, H - 56, W, 56);
      ctx.fillStyle = 'rgba(190, 24, 93, 0.1)';
      ctx.fillRect(0, H - 56, W, 4);
    }

    function drawGift(g) {
      const s = g.size;
      ctx.save();
      ctx.translate(g.x, g.y);
      ctx.rotate(Math.sin(elapsed * 2.4 + g.swayPhase) * 0.08);
      ctx.fillStyle = g.pal.box;
      ctx.beginPath();
      ctx.roundRect(-s / 2, -s * 0.34, s, s * 0.76, 8);
      ctx.fill();
      ctx.fillStyle = g.pal.rib;
      ctx.fillRect(-s * 0.11, -s * 0.34, s * 0.22, s * 0.76);
      ctx.fillStyle = g.pal.shade;
      ctx.beginPath();
      ctx.roundRect(-s * 0.56, -s * 0.48, s * 1.12, s * 0.24, 6);
      ctx.fill();
      ctx.fillStyle = g.pal.rib;
      ctx.fillRect(-s * 0.11, -s * 0.48, s * 0.22, s * 0.24);
      ctx.beginPath();
      ctx.ellipse(-s * 0.18, -s * 0.55, s * 0.16, s * 0.1, -0.45, 0, Math.PI * 2);
      ctx.ellipse(s * 0.18, -s * 0.55, s * 0.16, s * 0.1, 0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawBasket() {
      const sx = 1 + Math.sin(player.bounce * Math.PI) * 0.12;
      const sy = 1 - Math.sin(player.bounce * Math.PI) * 0.1;
      ctx.save();
      ctx.translate(player.x, player.y);
      ctx.scale(sx, sy);

      ctx.strokeStyle = '#ec4899';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(0, -6, 40, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();

      ctx.fillStyle = '#fff5fb';
      ctx.beginPath();
      ctx.moveTo(-54, -14);
      ctx.lineTo(54, -14);
      ctx.quadraticCurveTo(46, 26, 30, 26);
      ctx.lineTo(-30, 26);
      ctx.quadraticCurveTo(-46, 26, -54, -14);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#ec4899';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = '#ec4899';
      ctx.beginPath();
      ctx.roundRect(-58, -22, 116, 13, 6.5);
      ctx.fill();

      // Cute eyes & smile
      ctx.fillStyle = '#3a1d32';
      ctx.beginPath();
      ctx.arc(-16, 5, 4, 0, Math.PI * 2);
      ctx.arc(16, 5, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#3a1d32';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 8, 7, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
      ctx.restore();
    }

    function update(dt) {
      elapsed += dt;
      timeLeft -= dt;
      if (timeLeft <= 0) {
        timeLeft = 0;
        ended = true;
        running = false;
        updateHud();
        el.l2OverSummary.textContent = 'You caught ' + score + ' of ' + TARGET + ' gifts. Give it one more try!';
        el.l2OverOverlay.hidden = false;
        AudioEngine.playMiss();
        return;
      }

      let dir = 0;
      if (keys.left) dir -= 1;
      if (keys.right) dir += 1;
      if (dir !== 0) player.x += dir * player.speed * dt;
      else if (pointerActive) player.x += (pointerX - player.x) * Math.min(1, dt * 14);
      player.x = Math.max(64, Math.min(W - 64, player.x));
      if (player.bounce > 0) player.bounce = Math.max(0, player.bounce - dt * 4.5);

      const diff = Math.min(1, elapsed / 45 + score / 16);
      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        spawnGift();
        spawnTimer = Math.max(0.65, 1.32 - diff * 0.58);
      }

      for (let i = gifts.length - 1; i >= 0; i--) {
        const g = gifts[i];
        g.y += g.vy * dt;
        g.x = Math.max(36, Math.min(W - 36, g.x + Math.sin(elapsed * 2 + g.swayPhase) * 14 * dt));
        if (Math.abs(g.x - player.x) < 74 && g.y + g.size * 0.4 >= player.y - 26 && g.y - g.size * 0.3 <= player.y + 20) {
          score += 1;
          player.bounce = 1;
          AudioEngine.playSparkle(score);
          const note = POSITIVE_GIFT_NOTES[(score - 1) % POSITIVE_GIFT_NOTES.length];
          showToast(el.l2Toast, note, 1900);
          for (let k = 0; k < 12; k++) {
            const ang = (Math.PI * 2 * k) / 12;
            sparkles.push({
              x: g.x, y: player.y - 20,
              vx: Math.cos(ang) * (70 + Math.random() * 90),
              vy: Math.sin(ang) * (70 + Math.random() * 90) - 40,
              r: 3 + Math.random() * 4,
              color: k % 2 === 0 ? g.pal.shade : '#fde68a',
              life: 0.75
            });
          }
          gifts.splice(i, 1);
          updateHud();

          if (score >= TARGET) {
            ended = true;
            running = false;
            state.completedLevels[2] = true;
            persistState();
            updateHubUI();
            const used = Math.max(1, Math.round(DURATION - timeLeft));
            el.l2WinSummary.textContent = 'All 10 gifts collected in ' + used + ' seconds! Mystery Gift 2 and Level 3 are now unlocked.';
            AudioEngine.playHarp();
            Confetti.burst(110);
            el.l2WinOverlay.hidden = false;
            return;
          }
          continue;
        }
        if (g.y - g.size > H + 20) {
          AudioEngine.playMiss();
          gifts.splice(i, 1);
        }
      }

      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vy += 170 * dt;
        s.life -= dt;
        if (s.life <= 0) sparkles.splice(i, 1);
      }
      updateHud();
    }

    function render() {
      drawRoom();
      for (const g of gifts) drawGift(g);
      drawBasket();
      for (const s of sparkles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    function loop(ts) {
      if (!running) return;
      const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
      lastTs = ts;
      if (!paused && !ended) update(dt);
      render();
      if (running) raf = requestAnimationFrame(loop);
    }

    function start() {
      reset();
      running = true;
      lastTs = performance.now();
      spawnGift();
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      paused = false;
      keys.left = false;
      keys.right = false;
      pointerActive = false;
      if (raf) { cancelAnimationFrame(raf); raf = null; }
    }

    function togglePause() {
      if (!running || ended) return;
      paused = !paused;
      el.l2PauseOverlay.hidden = !paused;
      updateHud();
      if (!paused) lastTs = performance.now();
    }

    window.addEventListener('keydown', function (e) {
      if (state.currentScreen !== 'level2') return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); keys.left = true; }
      else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); keys.right = true; }
      else if (e.key === ' ' || e.key === 'p' || e.key === 'P') { e.preventDefault(); togglePause(); }
    });
    window.addEventListener('keyup', function (e) {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
    });

    function movePointer(clientX) {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0) pointerX = ((clientX - rect.left) / rect.width) * W;
    }
    canvas.addEventListener('pointerdown', function (e) {
      if (!running || paused || ended) return;
      pointerActive = true;
      movePointer(e.clientX);
    });
    canvas.addEventListener('pointermove', function (e) {
      if (pointerActive && running && !paused && !ended) movePointer(e.clientX);
    });
    window.addEventListener('pointerup', function () { pointerActive = false; });

    function bindBtn(btn, dir) {
      btn.addEventListener('pointerdown', function (e) { e.preventDefault(); keys[dir] = true; btn.classList.add('is-pressed'); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) {
        btn.addEventListener(ev, function () { keys[dir] = false; btn.classList.remove('is-pressed'); });
      });
    }
    bindBtn(el.l2LeftBtn, 'left');
    bindBtn(el.l2RightBtn, 'right');

    el.l2PauseBtn.addEventListener('click', togglePause);
    el.l2ResumeBtn.addEventListener('click', togglePause);
    el.l2RestartBtn.addEventListener('click', start);
    el.l2PauseRestartBtn.addEventListener('click', start);
    el.l2TryAgainBtn.addEventListener('click', start);
    el.l2NextBtn.addEventListener('click', function () {
      AudioEngine.playClick();
      showScreen('level3');
    });

    return { start, stop };
  })();

  /* --------------------------------------------------------------------------
     Level 3: Star Wish (Purple Night Sky -> Heart Constellation)
  -------------------------------------------------------------------------- */
  const Level3 = (function () {
    const canvas = el.l3Canvas;
    const ctx = canvas.getContext('2d');
    const W = 840;
    const H = 500;
    // 7 target heart points for final constellation morph
    const HEART_TARGETS = [
      { x: 420, y: 375 },
      { x: 270, y: 245 },
      { x: 295, y: 135 },
      { x: 420, y: 190 },
      { x: 545, y: 135 },
      { x: 570, y: 245 },
      { x: 420, y: 375 }
    ];
    let running = false;
    let raf = null;
    let elapsed = 0;
    let lastTs = 0;
    let collectedOrder = [];
    let formingHeart = false;
    let morphProgress = 0;
    let stars = [];
    let bgDust = [];

    function init() {
      collectedOrder = [];
      formingHeart = false;
      morphProgress = 0;
      elapsed = 0;
      el.l3WinOverlay.hidden = true;
      stars = [
        { x: 185, y: 130, sx: 185, sy: 130, phase: 0.2, found: false, tx: 295, ty: 135 },
        { x: 350, y: 110, sx: 350, sy: 110, phase: 1.1, found: false, tx: 420, ty: 190 },
        { x: 560, y: 105, sx: 560, sy: 105, phase: 2.0, found: false, tx: 545, ty: 135 },
        { x: 700, y: 225, sx: 700, sy: 225, phase: 2.8, found: false, tx: 570, ty: 245 },
        { x: 590, y: 375, sx: 590, sy: 375, phase: 3.5, found: false, tx: 420, ty: 375 },
        { x: 255, y: 365, sx: 255, sy: 365, phase: 4.3, found: false, tx: 270, ty: 245 },
        { x: 425, y: 275, sx: 425, sy: 275, phase: 5.1, found: false, tx: 420, ty: 275 }
      ];
      bgDust = [];
      for (let i = 0; i < 65; i++) {
        bgDust.push({ x: Math.random() * W, y: Math.random() * H, r: 0.8 + Math.random() * 2, p: Math.random() * 6 });
      }
      updateHud();
    }

    function updateHud() {
      el.l3Score.textContent = collectedOrder.length + '/7 Stars';
      el.l3ProgressBar.setAttribute('aria-valuenow', String(collectedOrder.length));
      el.l3ProgressFill.style.width = (collectedOrder.length / 7) * 100 + '%';
    }

    function drawStarShape(x, y, r, color) {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        ctx.lineTo(Math.cos(a + Math.PI / 4) * r * 0.34, Math.sin(a + Math.PI / 4) * r * 0.34);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function draw() {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#140928');
      sky.addColorStop(0.55, '#2b1552');
      sky.addColorStop(1, '#4c1d95');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Crescent moon
      ctx.save();
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(735, 86, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1b0d35';
      ctx.beginPath();
      ctx.arc(748, 78, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Background dust
      for (const d of bgDust) {
        const a = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(elapsed * 2 + d.p));
        ctx.fillStyle = `rgba(255, 255, 255, ${a})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw constellation connecting lines
      if (collectedOrder.length > 1) {
        ctx.save();
        ctx.strokeStyle = formingHeart ? 'rgba(249, 168, 212, 0.92)' : 'rgba(253, 230, 138, 0.72)';
        ctx.lineWidth = formingHeart ? 3 : 2;
        ctx.shadowColor = '#f472b6';
        ctx.shadowBlur = formingHeart ? 16 : 8;
        ctx.beginPath();
        if (formingHeart && morphProgress > 0.75) {
          ctx.moveTo(HEART_TARGETS[0].x, HEART_TARGETS[0].y);
          for (let i = 1; i < HEART_TARGETS.length; i++) {
            ctx.lineTo(HEART_TARGETS[i].x, HEART_TARGETS[i].y);
          }
        } else {
          ctx.moveTo(collectedOrder[0].x, collectedOrder[0].y);
          for (let i = 1; i < collectedOrder.length; i++) {
            ctx.lineTo(collectedOrder[i].x, collectedOrder[i].y);
          }
        }
        ctx.stroke();
        ctx.restore();
      }

      // Draw 7 magical stars
      for (const s of stars) {
        const pulse = 1 + 0.16 * Math.sin(elapsed * 3.8 + s.phase);
        const halo = ctx.createRadialGradient(s.x, s.y, 4, s.x, s.y, s.found ? 40 : 32);
        halo.addColorStop(0, s.found ? 'rgba(249, 168, 212, 0.75)' : 'rgba(253, 230, 138, 0.65)');
        halo.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.found ? 40 : 32, 0, Math.PI * 2);
        ctx.fill();
        drawStarShape(s.x, s.y, (s.found ? 20 : 17) * pulse, s.found ? '#f9a8d4' : '#fef08a');
      }
    }

    function loop(ts) {
      if (!running) return;
      const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
      lastTs = ts;
      elapsed += dt;

      if (formingHeart) {
        morphProgress = Math.min(1, morphProgress + dt * 0.9);
        const ease = 1 - Math.pow(1 - morphProgress, 3);
        for (const s of stars) {
          s.x = s.sx + (s.tx - s.sx) * ease;
          s.y = s.sy + (s.ty - s.sy) * ease;
        }
      }

      draw();
      raf = requestAnimationFrame(loop);
    }

    canvas.addEventListener('pointerdown', function (e) {
      if (!running || formingHeart) return;
      const rect = canvas.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * W;
      const py = ((e.clientY - rect.top) / rect.height) * H;
      for (const s of stars) {
        if (s.found) continue;
        if (Math.hypot(px - s.x, py - s.y) <= 36) {
          s.found = true;
          collectedOrder.push(s);
          AudioEngine.playSparkle(collectedOrder.length + 2);
          updateHud();
          if (collectedOrder.length >= 7) {
            formingHeart = true;
            stars.forEach(function (st) { st.sx = st.x; st.sy = st.y; });
            state.completedLevels[3] = true;
            persistState();
            updateHubUI();
            AudioEngine.playHarp();
            Confetti.burst(110, true);
            window.setTimeout(function () {
              el.l3WinOverlay.hidden = false;
            }, 1650);
          }
          break;
        }
      }
    });

    function start() {
      init();
      running = true;
      lastTs = performance.now();
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    }
    function stop() {
      running = false;
      if (raf) { cancelAnimationFrame(raf); raf = null; }
    }

    el.l3RestartBtn.addEventListener('click', start);
    el.l3ToCakeBtn.addEventListener('click', function () {
      AudioEngine.playClick();
      showScreen('cake');
    });

    return { start, stop };
  })();

  /* --------------------------------------------------------------------------
     Memory Universe (Floating Polaroid Gallery with Parallax & Lightbox)
  -------------------------------------------------------------------------- */
  const MemoryUniverse = (function () {
    const photos = HOSTED_GALLERY_PHOTOS.map(function (p) {
      return { src: p.src, caption: p.caption || 'Beautiful Memory', uploaded: false };
    });
    let lightboxIdx = 0;

    function showFeedback(msg) {
      if (!msg) { el.memoryFeedback.hidden = true; return; }
      el.memoryFeedback.textContent = msg;
      el.memoryFeedback.hidden = false;
    }

    function render() {
      el.polaroidUniverse.innerHTML = '';
      if (photos.length === 0) {
        el.memoryToolbar.hidden = true;
        ['Frame 1', 'Frame 2', 'Frame 3'].forEach(function (lbl, idx) {
          const p = document.createElement('div');
          p.className = 'polaroid';
          p.style.setProperty('--tilt', (idx - 1) * 3 + 'deg');
          const empty = document.createElement('div');
          empty.className = 'polaroid-empty-art';
          empty.textContent = 'Upload your own photo';
          const cap = document.createElement('p');
          cap.className = 'polaroid-caption-input';
          cap.textContent = lbl;
          p.appendChild(empty);
          p.appendChild(cap);
          el.polaroidUniverse.appendChild(p);
        });
        return;
      }

      el.memoryToolbar.hidden = false;
      el.memoryCount.textContent = photos.length + (photos.length === 1 ? ' memory' : ' memories');
      el.clearMemoriesBtn.hidden = !photos.some(function (x) { return x.uploaded; });

      photos.forEach(function (item, idx) {
        const card = document.createElement('article');
        card.className = 'polaroid';
        card.style.setProperty('--tilt', ((idx % 2 === 0 ? -1 : 1) * (1.8 + (idx % 3))) + 'deg');

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'polaroid-img-btn';
        btn.setAttribute('aria-label', 'Enlarge photo: ' + item.caption);
        const img = document.createElement('img');
        img.src = item.src;
        img.alt = item.caption;
        btn.appendChild(img);
        btn.addEventListener('click', function () { openLightbox(idx); });

        const capInput = document.createElement('input');
        capInput.type = 'text';
        capInput.className = 'polaroid-caption-input';
        capInput.value = item.caption;
        capInput.setAttribute('aria-label', 'Edit caption');
        capInput.addEventListener('input', function () {
          photos[idx].caption = capInput.value;
        });

        card.appendChild(btn);
        card.appendChild(capInput);

        if (item.uploaded) {
          const rm = document.createElement('button');
          rm.type = 'button';
          rm.className = 'polaroid-remove';
          rm.textContent = '×';
          rm.setAttribute('aria-label', 'Remove photo');
          rm.addEventListener('click', function (e) {
            e.stopPropagation();
            if (item.src.startsWith('blob:')) URL.revokeObjectURL(item.src);
            photos.splice(idx, 1);
            render();
          });
          card.appendChild(rm);
        }

        el.polaroidUniverse.appendChild(card);
      });
    }

    function addFiles(list) {
      if (!list || !list.length) return;
      let added = 0;
      let skipped = 0;
      Array.from(list).forEach(function (f) {
        if (!f.type || !f.type.startsWith('image/')) { skipped += 1; return; }
        const name = (f.name || 'Memory').replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ').trim() || 'Special Memory';
        photos.push({ src: URL.createObjectURL(f), caption: name, uploaded: true });
        added += 1;
      });
      if (skipped > 0) showFeedback('Skipped ' + skipped + ' non-image file(s). Please choose JPG, PNG, GIF, or WebP.');
      else showFeedback('');
      if (added > 0) {
        AudioEngine.playSparkle(added);
        render();
      }
    }

    // Gentle parallax tilt on pointer movement inside Memory Universe
    if (!REDUCED_MOTION) {
      el.polaroidUniverse.addEventListener('pointermove', function (e) {
        const rect = el.polaroidUniverse.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        el.polaroidUniverse.querySelectorAll('.polaroid').forEach(function (card, idx) {
          const depth = (idx % 3 + 1) * 5;
          card.style.setProperty('--px', (nx * depth).toFixed(1) + 'px');
          card.style.setProperty('--py', (ny * depth).toFixed(1) + 'px');
        });
      });
      el.polaroidUniverse.addEventListener('pointerleave', function () {
        el.polaroidUniverse.querySelectorAll('.polaroid').forEach(function (card) {
          card.style.setProperty('--px', '0px');
          card.style.setProperty('--py', '0px');
        });
      });
    }

    function openLightbox(idx) {
      if (!photos.length) return;
      lightboxIdx = (idx + photos.length) % photos.length;
      syncLightbox();
      el.lightboxModal.hidden = false;
    }
    function syncLightbox() {
      const p = photos[lightboxIdx];
      if (!p) return;
      el.lightboxImage.src = p.src;
      el.lightboxImage.alt = p.caption;
      el.lightboxCaptionInput.value = p.caption;
      el.lightboxCounter.textContent = (lightboxIdx + 1) + ' / ' + photos.length;
      el.lightboxPrev.hidden = photos.length <= 1;
      el.lightboxNext.hidden = photos.length <= 1;
    }
    el.lightboxCaptionInput.addEventListener('input', function () {
      if (photos[lightboxIdx]) {
        photos[lightboxIdx].caption = el.lightboxCaptionInput.value;
        render();
      }
    });
    el.lightboxClose.addEventListener('click', function () { el.lightboxModal.hidden = true; });
    el.lightboxPrev.addEventListener('click', function () { lightboxIdx = (lightboxIdx - 1 + photos.length) % photos.length; syncLightbox(); });
    el.lightboxNext.addEventListener('click', function () { lightboxIdx = (lightboxIdx + 1) % photos.length; syncLightbox(); });
    el.lightboxModal.addEventListener('click', function (e) { if (e.target === el.lightboxModal) el.lightboxModal.hidden = true; });
    window.addEventListener('keydown', function (e) {
      if (el.lightboxModal.hidden) return;
      if (e.key === 'Escape') el.lightboxModal.hidden = true;
      else if (e.key === 'ArrowLeft') { lightboxIdx = (lightboxIdx - 1 + photos.length) % photos.length; syncLightbox(); }
      else if (e.key === 'ArrowRight') { lightboxIdx = (lightboxIdx + 1) % photos.length; syncLightbox(); }
    });

    el.memoryUploadInput.addEventListener('change', function () {
      addFiles(el.memoryUploadInput.files);
      el.memoryUploadInput.value = '';
    });
    el.memoryDropZone.addEventListener('dragover', function (e) { e.preventDefault(); el.memoryDropZone.classList.add('is-dragover'); });
    el.memoryDropZone.addEventListener('dragleave', function () { el.memoryDropZone.classList.remove('is-dragover'); });
    el.memoryDropZone.addEventListener('drop', function (e) {
      e.preventDefault();
      el.memoryDropZone.classList.remove('is-dragover');
      if (e.dataTransfer && e.dataTransfer.files) addFiles(e.dataTransfer.files);
    });
    el.clearMemoriesBtn.addEventListener('click', function () {
      for (let i = photos.length - 1; i >= 0; i--) {
        if (photos[i].uploaded) {
          if (photos[i].src.startsWith('blob:')) URL.revokeObjectURL(photos[i].src);
          photos.splice(i, 1);
        }
      }
      render();
    });

    render();
    return {
      getFirstPhoto: function () { return photos.length > 0 ? photos[0] : null; },
      addFiles: addFiles
    };
  })();

  /* --------------------------------------------------------------------------
     Mystery Gift System (3 Boxes Unlocked Across Levels)
  -------------------------------------------------------------------------- */
  const MysteryGifts = (function () {
    function syncUI() {
      [1, 2, 3].forEach(function (idx) {
        const unlocked = Boolean(state.completedLevels[idx]);
        const btn = el['mysteryBoxBtn' + idx];
        const sub = el['mysterySub' + idx];
        btn.disabled = !unlocked;
        btn.classList.toggle('is-opened', unlocked && state.openedGifts[idx]);
        sub.textContent = unlocked
          ? (state.openedGifts[idx] ? 'Opened · Tap to view again' : 'Unlocked · Tap to open!')
          : 'Unlocks after Level ' + idx;
      });
    }

    function openGift(idx) {
      if (!state.completedLevels[idx]) return;
      state.openedGifts[idx] = true;
      persistState();
      const btn = el['mysteryBoxBtn' + idx];
      btn.classList.add('is-opened');
      AudioEngine.playHarp();
      Confetti.burst(75, idx === 1);

      el.giftModalBody.innerHTML = '';
      el.giftModalKicker.textContent = 'Mystery Gift ' + idx;

      if (idx === 1) {
        el.giftModalTitle.textContent = 'A Personalized Message';
        el.giftModalBody.textContent = state.content.gift1Message;
      } else if (idx === 2) {
        el.giftModalTitle.textContent = 'A Favorite Memory';
        const firstPhoto = MemoryUniverse.getFirstPhoto();
        if (firstPhoto) {
          const img = document.createElement('img');
          img.src = firstPhoto.src;
          img.alt = firstPhoto.caption;
          const cap = document.createElement('p');
          cap.textContent = firstPhoto.caption;
          cap.style.margin = '8px 0 0';
          cap.style.fontFamily = 'var(--font-hand)';
          cap.style.fontSize = '1.4rem';
          el.giftModalBody.appendChild(img);
          el.giftModalBody.appendChild(cap);
        } else {
          const p = document.createElement('p');
          p.textContent = 'No photo has been uploaded yet! Add your favorite photos inside the Memory Universe and this gift will showcase it right here.';
          const goBtn = document.createElement('button');
          goBtn.type = 'button';
          goBtn.className = 'btn-secondary btn-small';
          goBtn.textContent = 'Go to Memory Universe';
          goBtn.style.marginTop = '12px';
          goBtn.addEventListener('click', function () {
            el.giftModal.hidden = true;
            showScreen('memories');
          });
          el.giftModalBody.appendChild(p);
          el.giftModalBody.appendChild(goBtn);
        }
      } else {
        el.giftModalTitle.textContent = 'A Special Hidden Note';
        el.giftModalBody.textContent = state.content.gift3Note;
      }

      window.setTimeout(function () {
        el.giftModal.hidden = false;
        syncUI();
      }, 260);
    }

    [1, 2, 3].forEach(function (idx) {
      el['mysteryBoxBtn' + idx].addEventListener('click', function () { openGift(idx); });
    });

    el.giftModalClose.addEventListener('click', function () { el.giftModal.hidden = true; });
    el.giftModalOkBtn.addEventListener('click', function () { el.giftModal.hidden = true; });
    el.giftModal.addEventListener('click', function (e) { if (e.target === el.giftModal) el.giftModal.hidden = true; });

    syncUI();
    return { syncUI };
  })();

  /* --------------------------------------------------------------------------
     Secret Easter Egg (7 Hidden Glowing Hearts)
  -------------------------------------------------------------------------- */
  function openSecretModal() {
    el.secretMessageBody.textContent = state.content.secretMessage;
    el.secretModal.hidden = false;
  }

  document.querySelectorAll('.secret-heart').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const id = Number(btn.getAttribute('data-heart-id'));
      if (state.foundHearts.indexOf(id) !== -1) return;
      state.foundHearts.push(id);
      persistState();
      btn.classList.add('is-found');
      updateHubUI();
      AudioEngine.playSparkle(state.foundHearts.length + 3);
      Confetti.burst(28, true);

      if (state.foundHearts.length >= 7) {
        window.setTimeout(function () {
          AudioEngine.playHarp();
          Confetti.burst(130, true);
          openSecretModal();
        }, 420);
      }
    });
  });

  el.secretCounterBtn.addEventListener('click', function () {
    if (state.foundHearts.length >= 7) {
      openSecretModal();
    } else {
      AudioEngine.playClick();
      const left = 7 - state.foundHearts.length;
      el.secretMessageBody.textContent =
        'You have found ' + state.foundHearts.length + ' of 7 secret glowing hearts! Keep exploring the screens to discover ' + left + ' more and unlock a hidden birthday envelope.';
      el.secretModal.hidden = false;
    }
  });

  el.secretModalClose.addEventListener('click', function () { el.secretModal.hidden = true; });
  el.secretModalDoneBtn.addEventListener('click', function () { el.secretModal.hidden = true; });
  el.secretModalConfettiBtn.addEventListener('click', function () { AudioEngine.playHarp(); Confetti.burst(120, true); });
  el.secretModal.addEventListener('click', function (e) { if (e.target === el.secretModal) el.secretModal.hidden = true; });

  /* --------------------------------------------------------------------------
     Interactive Birthday Cake (Click Candles + Hold Make a Wish + Optional Mic)
  -------------------------------------------------------------------------- */
  const Cake = (function () {
    const candles = Array.from(el.bigCakeSvg.querySelectorAll('.cake-candle'));
    let holding = false;
    let holdValue = 0;
    let holdRaf = null;
    let lastTs = 0;
    let micStream = null;
    let micRaf = null;

    function toggleCandle(node) {
      const out = node.classList.toggle('is-out');
      AudioEngine.playClick();
      if (candles.every(function (c) { return c.classList.contains('is-out'); })) {
        celebrateWish('All candles out! Make a wish come true!');
      } else {
        el.wishStatusText.textContent = out ? 'Candle blown out — tap again to relight.' : 'Candle relit!';
      }
    }

    candles.forEach(function (c) {
      c.addEventListener('click', function () { toggleCandle(c); });
      c.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleCandle(c); }
      });
    });

    function celebrateWish(msg) {
      candles.forEach(function (c) { c.classList.add('is-out'); });
      el.cakeFairyLights.classList.add('is-celebrating');
      el.wishHalo.style.transform = 'scale(1.25)';
      el.wishHalo.style.opacity = '0.95';
      el.wishStatusText.textContent = msg || 'Wish sent to the stars! Happy Birthday Ankita!';
      AudioEngine.playBlow();
      window.setTimeout(function () {
        AudioEngine.playHarp();
        Confetti.burst(120, true);
      }, 150);
    }

    function relightAll() {
      candles.forEach(function (c) { c.classList.remove('is-out'); });
      el.cakeFairyLights.classList.remove('is-celebrating');
      el.wishHalo.style.transform = 'scale(0.7)';
      el.wishHalo.style.opacity = '0.5';
      el.wishHoldFill.style.width = '0%';
      el.wishStatusText.textContent = 'Hold the button to gather a wish, then release!';
      AudioEngine.playClick();
    }

    function tickHold(ts) {
      if (!holding) return;
      const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
      lastTs = ts;
      holdValue = Math.min(1, holdValue + dt * 0.72);
      el.wishHoldFill.style.width = (holdValue * 100) + '%';
      el.wishHalo.style.transform = 'scale(' + (0.7 + holdValue * 0.6) + ')';
      el.wishHalo.style.opacity = String(0.5 + holdValue * 0.5);
      holdRaf = requestAnimationFrame(tickHold);
    }

    el.makeWishBtn.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      holding = true;
      holdValue = 0;
      lastTs = performance.now();
      el.wishStatusText.textContent = 'Close your eyes and make a wish…';
      if (holdRaf) cancelAnimationFrame(holdRaf);
      holdRaf = requestAnimationFrame(tickHold);
    });

    function releaseWish() {
      if (!holding) return;
      holding = false;
      if (holdRaf) cancelAnimationFrame(holdRaf);
      if (holdValue >= 0.28) {
        celebrateWish('Wish sent to the stars! HAPPY BIRTHDAY ANKITA!');
      } else {
        el.wishStatusText.textContent = 'Hold a moment longer to charge your wish!';
      }
      el.wishHoldFill.style.width = '0%';
    }
    el.makeWishBtn.addEventListener('pointerup', releaseWish);
    el.makeWishBtn.addEventListener('pointerleave', releaseWish);
    el.makeWishBtn.addEventListener('pointercancel', releaseWish);
    el.relightCandlesBtn.addEventListener('click', relightAll);

    // Optional Microphone Blow Detection (strictly graceful fallback)
    function stopMic() {
      if (micRaf) { cancelAnimationFrame(micRaf); micRaf = null; }
      if (micStream) {
        micStream.getTracks().forEach(function (t) { t.stop(); });
        micStream = null;
      }
    }

    el.micBlowBtn.addEventListener('click', function () {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        el.micStatusText.textContent = 'Microphone blow is unavailable in this browser. Use the Hold to Make a Wish button instead!';
        el.micStatusText.hidden = false;
        return;
      }
      el.micStatusText.textContent = 'Listening for a gentle blow on your microphone…';
      el.micStatusText.hidden = false;
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        stopMic();
        micStream = stream;
        const AC = window.AudioContext || window.webkitAudioContext;
        const mc = new AC();
        const src = mc.createMediaStreamSource(stream);
        const an = mc.createAnalyser();
        an.fftSize = 256;
        src.connect(an);
        const data = new Uint8Array(an.frequencyBinCount);
        function listen() {
          if (!micStream) return;
          an.getByteTimeDomainData(data);
          let sum = 0;
          for (let i = 0; i < data.length; i++) {
            const v = (data[i] - 128) / 128;
            sum += v * v;
          }
          const rms = Math.sqrt(sum / data.length);
          if (rms > 0.2) {
            stopMic();
            mc.close().catch(function () {});
            el.micStatusText.textContent = 'You blew out the candles!';
            celebrateWish('Wish sent to the stars! HAPPY BIRTHDAY ANKITA!');
            return;
          }
          micRaf = requestAnimationFrame(listen);
        }
        listen();
      }).catch(function () {
        el.micStatusText.textContent = 'Microphone permission was declined. You can always use the Hold to Make a Wish button!';
      });
    });

    el.launchFinaleBtn.addEventListener('click', function () {
      stopMic();
      AudioEngine.playClick();
      showScreen('finale');
    });

    return { stopMic };
  })();

  /* --------------------------------------------------------------------------
     Cinematic Final Surprise (7-step Choreographed Sequence)
  -------------------------------------------------------------------------- */
  const Finale = (function () {
    const canvas = el.finaleCanvas;
    const ctx = canvas.getContext('2d');
    const W = 960;
    const H = 420;
    const HEART_PTS = [
      { x: 480, y: 342 }, { x: 340, y: 215 }, { x: 365, y: 112 },
      { x: 480, y: 162 }, { x: 595, y: 112 }, { x: 620, y: 215 }, { x: 480, y: 342 }
    ];
    let bgStars = [];
    let raf = null;
    let startTs = 0;
    let typeTimer = null;
    let timers = [];
    let active = false;

    for (let i = 0; i < 95; i++) {
      bgStars.push({ x: Math.random() * W, y: Math.random() * H, r: 0.9 + Math.random() * 2.2, p: Math.random() * 6 });
    }

    function clearTimers() {
      timers.forEach(function (id) { clearTimeout(id); });
      timers = [];
      if (typeTimer) { clearTimeout(typeTimer); typeTimer = null; }
      if (raf) { cancelAnimationFrame(raf); raf = null; }
    }

    function typeLetter() {
      const text = state.content.finalLetter || DEFAULT_CONTENT.finalLetter;
      let idx = 0;
      el.finaleTypewriter.textContent = '';
      el.finaleCursor.classList.remove('is-done');
      el.finaleSenderDisplay.textContent = '— ' + (state.content.senderName || DEFAULT_CONTENT.senderName);
      el.finaleSenderDisplay.classList.remove('is-visible');

      function step() {
        if (!active) return;
        if (idx >= text.length) {
          el.finaleCursor.classList.add('is-done');
          el.finaleSenderDisplay.classList.add('is-visible');
          return;
        }
        const ch = text.charAt(idx++);
        el.finaleTypewriter.textContent += ch;
        let delay = 28;
        if (ch === '\n') delay = 180;
        else if (ch === '.' || ch === '!') delay = 210;
        typeTimer = window.setTimeout(step, delay);
      }
      if (REDUCED_MOTION) skipToEnd();
      else step();
    }

    function skipToEnd() {
      clearTimers();
      el.finaleCakeReveal.classList.add('is-visible');
      el.finaleLetterBox.classList.add('is-visible');
      el.finaleTypewriter.textContent = state.content.finalLetter || DEFAULT_CONTENT.finalLetter;
      el.finaleCursor.classList.add('is-done');
      el.finaleSenderDisplay.textContent = '— ' + (state.content.senderName || DEFAULT_CONTENT.senderName);
      el.finaleSenderDisplay.classList.add('is-visible');
      drawScene(12);
    }

    function drawScene(sec) {
      ctx.clearRect(0, 0, W, H);
      const starAlpha = Math.min(1, sec / 1.4);
      for (const s of bgStars) {
        const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(sec * 2.4 + s.p));
        ctx.fillStyle = `rgba(255, 255, 255, ${tw * starAlpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Connect stars into glowing heart
      const lineProg = Math.max(0, Math.min(1, (sec - 1.2) / 2.2));
      if (lineProg > 0) {
        const totalSegs = HEART_PTS.length - 1;
        const scaled = lineProg * totalSegs;
        ctx.save();
        ctx.strokeStyle = 'rgba(249, 168, 212, 0.95)';
        ctx.lineWidth = 3.2;
        ctx.shadowColor = '#ec4899';
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.moveTo(HEART_PTS[0].x, HEART_PTS[0].y);
        for (let i = 0; i < totalSegs; i++) {
          if (scaled >= i + 1) {
            ctx.lineTo(HEART_PTS[i + 1].x, HEART_PTS[i + 1].y);
          } else if (scaled > i) {
            const f = scaled - i;
            ctx.lineTo(
              HEART_PTS[i].x + (HEART_PTS[i + 1].x - HEART_PTS[i].x) * f,
              HEART_PTS[i].y + (HEART_PTS[i + 1].y - HEART_PTS[i].y) * f
            );
          }
        }
        ctx.stroke();
        ctx.restore();

        for (let i = 0; i < HEART_PTS.length - 1; i++) {
          if (scaled >= i) {
            const p = HEART_PTS[i];
            ctx.fillStyle = '#fde68a';
            ctx.beginPath();
            ctx.arc(p.x, p.y, 5.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    function loop(ts) {
      if (!active) return;
      const sec = (ts - startTs) / 1000;
      drawScene(sec);
      raf = requestAnimationFrame(loop);
    }

    function start() {
      clearTimers();
      active = true;
      startTs = performance.now();
      el.finaleCakeReveal.classList.remove('is-visible');
      el.finaleLetterBox.classList.remove('is-visible');
      el.finaleSenderDisplay.classList.remove('is-visible');
      el.finaleTypewriter.textContent = '';

      if (REDUCED_MOTION) { skipToEnd(); return; }

      raf = requestAnimationFrame(loop);
      // Step 4: Cake appears
      timers.push(window.setTimeout(function () {
        el.finaleCakeReveal.classList.add('is-visible');
      }, 2800));
      // Step 5 & 6: Confetti falls + music begins smoothly after user launched finale
      timers.push(window.setTimeout(function () {
        Confetti.burst(130, true);
        if (!AudioEngine.isPlaying() && !state.muted) {
          AudioEngine.startMusic();
        }
      }, 3400));
      // Step 7: Typewriter letter
      timers.push(window.setTimeout(function () {
        el.finaleLetterBox.classList.add('is-visible');
        typeLetter();
      }, 4100));
    }

    function stop() {
      active = false;
      clearTimers();
    }

    el.finaleSkipBtn.addEventListener('click', skipToEnd);
    el.finaleReplayBtn.addEventListener('click', start);
    el.finaleReplayGameBtn.addEventListener('click', function () {
      AudioEngine.playClick();
      showScreen('level1');
    });

    return { start, stop };
  })();

  /* --------------------------------------------------------------------------
     Music Visualizer & Modal Controls
  -------------------------------------------------------------------------- */
  (function initVisualizer() {
    const canvas = el.visualizerCanvas;
    const ctx = canvas.getContext('2d');
    function draw(ts) {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const count = 28;
      const gap = 5;
      const bw = (w - gap * (count + 1)) / count;
      const data = AudioEngine.getFreq();
      const playing = AudioEngine.isPlaying();
      const t = ts * 0.004;
      for (let i = 0; i < count; i++) {
        let lvl = playing
          ? (data ? Math.max(0.14, data[Math.min(data.length - 1, Math.floor((i / count) * data.length * 0.7))] / 255)
                  : 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2 + i * 0.5)))
          : 0.14 + 0.05 * (0.5 + 0.5 * Math.sin(t + i * 0.6));
        const bh = Math.max(8, lvl * (h - 18));
        const x = gap + i * (bw + gap);
        const y = h / 2 - bh / 2;
        const grad = ctx.createLinearGradient(x, y, x, y + bh);
        grad.addColorStop(0, '#ec4899');
        grad.addColorStop(0.5, '#a78bfa');
        grad.addColorStop(1, '#fb923c');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(x, y, bw, bh, bw / 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  })();

  el.openMusicDrawerBtn.addEventListener('click', function () { el.musicModal.hidden = false; });
  el.musicModalClose.addEventListener('click', function () { el.musicModal.hidden = true; });
  el.musicModal.addEventListener('click', function (e) { if (e.target === el.musicModal) el.musicModal.hidden = true; });
  el.musicPlayPauseBtn.addEventListener('click', AudioEngine.toggleMusic);
  el.musicRestartBtn.addEventListener('click', AudioEngine.restartMusic);
  el.musicMuteBtn.addEventListener('click', AudioEngine.toggleMute);
  el.globalMuteBtn.addEventListener('click', AudioEngine.toggleMute);
  el.volumeSlider.addEventListener('input', function () { AudioEngine.setVolume(Number(el.volumeSlider.value)); });
  el.audioUploadInput.addEventListener('change', function () {
    const f = el.audioUploadInput.files && el.audioUploadInput.files[0];
    AudioEngine.loadCustomFile(f);
    el.audioUploadInput.value = '';
  });
  el.useDefaultMelodyBtn.addEventListener('click', AudioEngine.switchDefault);

  /* --------------------------------------------------------------------------
     Creator Customization Modal
  -------------------------------------------------------------------------- */
  function openCustomize() {
    el.editSenderName.value = state.content.senderName;
    el.editGift1.value = state.content.gift1Message;
    el.editGift3.value = state.content.gift3Note;
    el.editSecretMsg.value = state.content.secretMessage;
    el.editFinalLetter.value = state.content.finalLetter;
    el.customizeModal.hidden = false;
  }
  el.openCustomizeBtn.addEventListener('click', openCustomize);
  el.customizeFromGiftsBtn.addEventListener('click', openCustomize);
  el.customizeClose.addEventListener('click', function () { el.customizeModal.hidden = true; });
  el.customizeModal.addEventListener('click', function (e) { if (e.target === el.customizeModal) el.customizeModal.hidden = true; });

  el.customizeForm.addEventListener('submit', function (e) {
    e.preventDefault();
    state.content.senderName = el.editSenderName.value.trim() || DEFAULT_CONTENT.senderName;
    state.content.gift1Message = el.editGift1.value.trim() || DEFAULT_CONTENT.gift1Message;
    state.content.gift3Note = el.editGift3.value.trim() || DEFAULT_CONTENT.gift3Note;
    state.content.secretMessage = el.editSecretMsg.value.trim() || DEFAULT_CONTENT.secretMessage;
    state.content.finalLetter = el.editFinalLetter.value.trim() || DEFAULT_CONTENT.finalLetter;
    persistState();
    el.customizeModal.hidden = true;
    AudioEngine.playSparkle(4);
  });

  el.resetCustomBtn.addEventListener('click', function () {
    state.content = Object.assign({}, DEFAULT_CONTENT);
    persistState();
    openCustomize();
  });

  /* --------------------------------------------------------------------------
     Generic Navigation & Level Launchers
  -------------------------------------------------------------------------- */
  document.querySelectorAll('[data-nav]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.disabled) return;
      const dest = btn.getAttribute('data-nav');
      if (dest) {
        AudioEngine.playClick();
        showScreen(dest);
      }
    });
  });

  document.querySelectorAll('[data-start-level]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.disabled) return;
      const lvl = btn.getAttribute('data-start-level');
      AudioEngine.playClick();
      showScreen('level' + lvl);
    });
  });

  el.replayAdventureBtn.addEventListener('click', function () {
    state.completedLevels = { 1: false, 2: false, 3: false };
    state.openedGifts = { 1: false, 2: false, 3: false };
    persistState();
    updateHubUI();
    AudioEngine.playClick();
    showScreen('level1');
  });

  /* --------------------------------------------------------------------------
     Boot Sequence
  -------------------------------------------------------------------------- */
  AmbientLayer.init();
  updateHubUI();
  updateThemeForScreen('intro');

  window.addEventListener('load', function () {
    window.setTimeout(function () { el.loadingScreen.classList.add('is-hidden'); }, 750);
  });
  window.setTimeout(function () { el.loadingScreen.classList.add('is-hidden'); }, 1600);
})();
