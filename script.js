// ============================================================
//  PERFECT DAY — script.js
//  Digital Journal Page Generator
//  Uses only vanilla HTML, CSS, and JavaScript.
// ============================================================

// --- STATE ---
// These two variables remember the user's choices
let selectedPhotos = 0;
let selectedMood   = '';

// --- DOM REFERENCES ---
const landingSection  = document.getElementById('landing');
const selectionSection= document.getElementById('selection');
const journalSection  = document.getElementById('journal-section');
const step1           = document.getElementById('step1');
const step2           = document.getElementById('step2');
const journalPage     = document.getElementById('journal-page');
const journalInfo     = document.getElementById('journal-info');


// ============================================================
//  LANDING — Start button
// ============================================================
document.getElementById('start-btn').addEventListener('click', function () {
  landingSection.classList.add('hidden');
  selectionSection.classList.remove('hidden');
  selectionSection.classList.add('fade-in');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ============================================================
//  STEP 1 — Pick number of photos
// ============================================================
var photoOptions = document.querySelectorAll('.photo-option');

photoOptions.forEach(function (btn) {
  btn.addEventListener('click', function () {
    // Remove selected style from all cards
    photoOptions.forEach(function (b) { b.classList.remove('selected'); });

    // Highlight this card
    btn.classList.add('selected');
    selectedPhotos = parseInt(btn.getAttribute('data-count'));

    // Show Step 2 after a short delay
    setTimeout(function () {
      step2.classList.remove('hidden');
      step2.classList.add('fade-in');
      step2.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 280);
  });
});


// ============================================================
//  STEP 2 — Pick mood
// ============================================================
var moodOptions = document.querySelectorAll('.mood-card');

moodOptions.forEach(function (btn) {
  btn.addEventListener('click', function () {
    // Remove selected style from all mood cards
    moodOptions.forEach(function (b) { b.classList.remove('selected'); });

    // Highlight this mood card
    btn.classList.add('selected');
    selectedMood = btn.getAttribute('data-mood');

    // Build and show the journal after a short delay
    setTimeout(function () {
      showJournal();
    }, 360);
  });
});


// ============================================================
//  BACK BUTTON — Return to selection screen
// ============================================================
document.getElementById('back-btn').addEventListener('click', function () {
  // Hide journal, show selection section
  journalSection.classList.add('hidden');
  selectionSection.classList.remove('hidden');
  selectionSection.classList.add('fade-in');

  // Scroll to step 2 so user can adjust mood or scroll up to photos
  step2.scrollIntoView({ behavior: 'smooth', block: 'start' });
});


// ============================================================
//  SHOW JOURNAL — Renders the selected layout
// ============================================================
function showJournal() {
  selectionSection.classList.add('hidden');
  journalSection.classList.remove('hidden');
  journalSection.classList.add('fade-in');

  // Show chosen options in the info bar
  var moodEmoji = { cozy: '🍂', joyful: '☀️', productive: '🌿' };
  journalInfo.textContent =
    selectedPhotos + ' photo' + (selectedPhotos > 1 ? 's' : '') +
    '  ·  ' + selectedMood + ' ' + moodEmoji[selectedMood];

  // Get the HTML for the correct layout
  var layoutHTML = getLayoutHTML(selectedPhotos, selectedMood);
  journalPage.innerHTML = layoutHTML;

  // Apply mood class so CSS can add mood-specific overrides
  journalPage.className = 'mood-' + selectedMood;

  // Activate interactive features
  setupPhotoUploads();
  setupEditableText();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}


// ============================================================
//  LAYOUT SELECTOR — Picks one of the 15 layout functions
// ============================================================
function getLayoutHTML(photos, mood) {
  // Map [photoCount][mood] → layout function
  var layouts = {
    1: { cozy: layout1,  joyful: layout2,  productive: layout3  },
    2: { cozy: layout4,  joyful: layout5,  productive: layout6  },
    3: { cozy: layout7,  joyful: layout8,  productive: layout9  },
    4: { cozy: layout10, joyful: layout11, productive: layout12 },
    5: { cozy: layout13, joyful: layout14, productive: layout15 },
  };
  return layouts[photos][mood]();
}


// ============================================================
//  HELPERS — Reusable HTML snippets
// ============================================================

// Returns a photo placeholder div with an upload prompt inside
function photoSlot(id, extraClass) {
  extraClass = extraClass || '';
  return (
    '<div class="photo-placeholder ' + extraClass + '" data-slot="' + id + '">' +
      '<div class="upload-prompt">' +
        '<span class="upload-icon">📷</span>' +
        '<span class="upload-text">tap to add photo</span>' +
      '</div>' +
    '</div>'
  );
}

// Returns an editable content div with placeholder text
function editText(placeholder, className) {
  className = className || 'journal-text';
  return (
    '<div class="' + className + '" contenteditable="true" ' +
    'data-placeholder="' + placeholder + '"></div>'
  );
}

// Returns an editable input (for titles/single-line fields)
function editInput(placeholder, className, defaultValue) {
  className    = className    || 'journal-input';
  defaultValue = defaultValue || '';
  return (
    '<input class="' + className + '" type="text" ' +
    'placeholder="' + placeholder + '" value="' + defaultValue + '" />'
  );
}

// Today's date formatted nicely
function todayDate() {
  var now = new Date();
  var months = ['January','February','March','April','May','June',
                'July','August','September','October','November','December'];
  return months[now.getMonth()] + ' ' + now.getDate() + ', ' + now.getFullYear();
}


// ============================================================
//  15 LAYOUT FUNCTIONS
//  Each returns an HTML string for the journal page
// ============================================================

// Helper function to get aesthetic 2D mood background illustrations
function getMoodIllustrations(mood) {
  if (mood === 'cozy') {
    return (
      '<div class="bg-illustrations cozy-illustrations">' +
        // Coffee Cup SVG
        '<svg class="bg-svg svg-coffee" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<path d="M12 24H44V40C44 48.8366 36.8366 56 28 56C19.1634 56 12 48.8366 12 40V24Z" fill="#FCD5CE" stroke="#E07A5F" stroke-width="3"/>' +
          '<path d="M44 28H50C53.3137 28 56 30.6863 56 34C56 37.3137 53.3137 40 50 40H44" stroke="#E07A5F" stroke-width="3" stroke-linecap="round"/>' +
          '<path d="M22 14C22 14 24 10 22 8" stroke="#E07A5F" stroke-width="2.5" stroke-linecap="round"/>' +
          '<path d="M34 14C34 14 36 10 34 8" stroke="#E07A5F" stroke-width="2.5" stroke-linecap="round"/>' +
        '</svg>' +
        // Cozy Leaf SVG
        '<svg class="bg-svg svg-leaf" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<path d="M16 48C16 48 20 20 48 16C48 16 44 44 16 48Z" fill="#F8C9D4" stroke="#E07A5F" stroke-width="3" stroke-linejoin="round"/>' +
          '<path d="M16 48L32 32" stroke="#E07A5F" stroke-width="3" stroke-linecap="round"/>' +
        '</svg>' +
        // Warm Candle SVG
        '<svg class="bg-svg svg-candle" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<rect x="20" y="28" width="24" height="28" rx="4" fill="#FFE893" stroke="#E07A5F" stroke-width="3"/>' +
          '<path d="M32 20V28" stroke="#E07A5F" stroke-width="3" stroke-linecap="round"/>' +
          '<path d="M32 10C32 10 36 15 36 17C36 19.2091 34.2091 21 32 21C29.7909 21 28 19.2091 28 17C28 15 32 10 32 10Z" fill="#F4A261"/>' +
        '</svg>' +
      '</div>'
    );
  } else if (mood === 'joyful') {
    return (
      '<div class="bg-illustrations joyful-illustrations">' +
        // Sun / Rainbow SVG
        '<svg class="bg-svg svg-sun" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<circle cx="32" cy="32" r="14" fill="#FFE893" stroke="#F4A261" stroke-width="3"/>' +
          '<path d="M32 6V12M32 52V58M6 32H12M52 32H58M14 14L18 18M46 46L50 50M14 50L18 46M46 18L50 14" stroke="#F4A261" stroke-width="3" stroke-linecap="round"/>' +
        '</svg>' +
        // Joy Sparkle SVG
        '<svg class="bg-svg svg-sparkle" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<path d="M32 8C32 21.2548 42.7452 32 56 32C42.7452 32 32 42.7452 32 56C32 42.7452 21.2548 32 8 32C21.2548 32 32 21.2548 32 8Z" fill="#A8F2F0" stroke="#F4A261" stroke-width="3"/>' +
        '</svg>' +
        // Happy Cloud SVG
        '<svg class="bg-svg svg-cloud" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<path d="M16 44H46C51.5228 44 56 39.5228 56 34C56 28.735 51.932 24.42 46.757 24.041C45.348 17.159 40.231 12 33.75 12C27.971 12 23.284 16.143 21.365 21.849C16.111 22.38 12 26.812 12 32C12 38.627 13.373 44 16 44Z" fill="#FFFDF5" stroke="#F4A261" stroke-width="3" stroke-linejoin="round"/>' +
        '</svg>' +
      '</div>'
    );
  } else {
    return (
      '<div class="bg-illustrations productive-illustrations">' +
        // Target / Checklist SVG
        '<svg class="bg-svg svg-target" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<circle cx="32" cy="32" r="22" stroke="#3A86C8" stroke-width="3"/>' +
          '<circle cx="32" cy="32" r="14" fill="#C4E2FF" stroke="#3A86C8" stroke-width="3"/>' +
          '<circle cx="32" cy="32" r="6" fill="#3A86C8"/>' +
        '</svg>' +
        // Plant / Growth SVG
        '<svg class="bg-svg svg-sprout" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<path d="M32 52V28" stroke="#3A86C8" stroke-width="3" stroke-linecap="round"/>' +
          '<path d="M32 36C32 36 18 34 16 20C28 20 32 30 32 36Z" fill="#BBEED8" stroke="#3A86C8" stroke-width="3"/>' +
          '<path d="M32 28C32 28 46 26 48 12C36 12 32 22 32 28Z" fill="#A8F2F0" stroke="#3A86C8" stroke-width="3"/>' +
        '</svg>' +
        // Notebook / Pen SVG
        '<svg class="bg-svg svg-pen" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<path d="M16 48L44 20L48 24L20 52H16V48Z" fill="#FFE893" stroke="#3A86C8" stroke-width="3" stroke-linejoin="round"/>' +
          '<path d="M40 16L46 10L54 18L48 24" stroke="#3A86C8" stroke-width="3" stroke-linejoin="round"/>' +
        '</svg>' +
      '</div>'
    );
  }
}

/* ----------------------------------------------------------
   LAYOUT 1: 1 Photo + Cozy
   Large centred photo in a warm rounded card with flowers
   ---------------------------------------------------------- */
function layout1() {
  return (
    '<div class="layout l1-cozy">' +
      getMoodIllustrations('cozy') +
      '<div class="l1-corners">' +
        '<span class="c-tl">✿</span>' +
        '<span class="c-tr">✿</span>' +
        '<span class="c-bl">♡</span>' +
        '<span class="c-br">♡</span>' +
      '</div>' +
      '<div class="l1-header">' +
        '<div class="l1-tag">✦ my perfect day ✦</div>' +
        editInput('give your day a title...', 'l1-title', '') +
        editText(todayDate(), 'l1-date') +
      '</div>' +
      '<div class="l1-photo-area">' +
        photoSlot(1, 'l1-photo') +
      '</div>' +
      '<div class="l1-text-area">' +
        '<div class="l1-label">today felt like...</div>' +
        editText('describe today in a few words...', 'l1-memory') +
        '<div class="l1-label">a little moment ♡</div>' +
        editText('a memory you want to keep...', 'l1-caption') +
      '</div>' +
      '<div class="l1-footer"><span>✿</span><span>made with love</span><span>✿</span></div>' +
    '</div>'
  );
}

/* ----------------------------------------------------------
   LAYOUT 2: 1 Photo + Joyful
   Tilted polaroid, scattered stars, sunny yellow feel
   ---------------------------------------------------------- */
function layout2() {
  return (
    '<div class="layout l2-joyful">' +
      getMoodIllustrations('joyful') +
      '<div class="l2-stars">' +
        '<span class="l2-s1">✦</span><span class="l2-s2">✧</span>' +
        '<span class="l2-s3">⭐</span><span class="l2-s4">✦</span>' +
        '<span class="l2-s5">✧</span><span class="l2-s6">⭐</span>' +
      '</div>' +
      '<div class="l2-header">' +
        editInput('today was amazing!', 'l2-title', '') +
      '</div>' +
      '<div class="l2-polaroid">' +
        photoSlot(1, 'l2-photo') +
        editText('caption for this moment...', 'l2-polaroid-caption') +
      '</div>' +
      '<div class="l2-text-row">' +
        '<div class="l2-chip">' + editText('today\'s highlight...', 'journal-text') + '</div>' +
        '<div class="l2-chip">' + editText(todayDate(), 'journal-text') + '</div>' +
      '</div>' +
    '</div>'
  );
}

/* ----------------------------------------------------------
   LAYOUT 3: 1 Photo + Productive
   Clean notebook split — photo left, notes right
   ---------------------------------------------------------- */
function layout3() {
  return (
    '<div class="layout l3-productive">' +
      getMoodIllustrations('productive') +
      '<div class="l3-header">' +
        '<span class="l3-date-tag">Daily Log</span>' +
        editInput('my day in words...', 'l3-title', '') +
        editText(todayDate(), 'l3-date-field') +
      '</div>' +
      '<div class="l3-photo-side">' +
        photoSlot(1, 'l3-photo') +
      '</div>' +
      '<div class="l3-text-side">' +
        '<div class="l3-section-label">What I did today</div>' +
        editText('a brief summary of your day...', 'l3-text') +
        '<div class="l3-section-label">What made it special</div>' +
        '<div class="l3-ruled">' +
          '<div class="l3-ruled-line">' + editText('write here...', 'l3-ruled-text') + '</div>' +
          '<div class="l3-ruled-line">' + editText('', 'l3-ruled-text') + '</div>' +
          '<div class="l3-ruled-line">' + editText('', 'l3-ruled-text') + '</div>' +
        '</div>' +
        '<div class="l3-section-label">One word for today</div>' +
        editText('peaceful, joyful, focused...', 'l3-text') +
      '</div>' +
    '</div>'
  );
}

/* ----------------------------------------------------------
   LAYOUT 4: 2 Photos + Cozy
   Two polaroids side by side, warm rose paper background
   ---------------------------------------------------------- */
function layout4() {
  return (
    '<div class="layout l4-cozy">' +
      getMoodIllustrations('cozy') +
      '<div class="l4-header">' +
        editInput("today's little moments", 'l4-title', '') +
        '<div class="l4-subtitle">' + todayDate() + '</div>' +
      '</div>' +
      '<div class="l4-photos-row">' +
        '<div class="l4-polaroid">' +
          photoSlot(1, 'l4-photo') +
          editText('caption for this one...', 'l4-caption') +
        '</div>' +
        '<div class="l4-polaroid">' +
          photoSlot(2, 'l4-photo') +
          editText('and this one...', 'l4-caption') +
        '</div>' +
      '</div>' +
      editText('a little memory from today...', 'l4-footer-text') +
      '<div class="l4-hearts">♡ ♡ ♡</div>' +
    '</div>'
  );
}

function layout5() {
  return (
    '<div class="layout l5-joyful">' +
      getMoodIllustrations('joyful') +
      '<div class="l5-confetti">' +
        '<span class="l5-c1">✦</span><span class="l5-c2">♡</span>' +
        '<span class="l5-c3">✧</span><span class="l5-c4">✦</span>' +
        '<span class="l5-c5">⭐</span><span class="l5-c6">✿</span>' +
      '</div>' +
      editInput('✨ two bright moments ✨', 'l5-title', '') +
      '<div class="l5-circles-row">' +
        '<div class="l5-circle-wrap">' +
          photoSlot(1, 'l5-photo l5-photo-big') +
          editText('first moment...', 'l5-circle-caption') +
        '</div>' +
        '<div class="l5-between">♡</div>' +
        '<div class="l5-circle-wrap">' +
          photoSlot(2, 'l5-photo l5-photo-small') +
          editText('second moment...', 'l5-circle-caption') +
        '</div>' +
      '</div>' +
      '<div class="l5-text-row">' +
        '<div class="l5-memory-chip">' + editText('today felt like...', 'journal-text') + '</div>' +
        '<div class="l5-memory-chip">' + editText(todayDate(), 'journal-text') + '</div>' +
      '</div>' +
    '</div>'
  );
}

function layout6() {
  return (
    '<div class="layout l6-productive">' +
      getMoodIllustrations('productive') +
      '<div class="l6-header">' +
        '<span class="l6-num">06</span>' +
        editInput('daily captures', 'l6-title', '') +
        editText(todayDate(), 'l6-date') +
      '</div>' +
      '<div class="l6-col">' +
        '<div class="l6-col-label">Morning</div>' +
        photoSlot(1, 'l6-photo') +
        editText('what happened in the morning...', 'l6-note') +
      '</div>' +
      '<div class="l6-col">' +
        '<div class="l6-col-label">Afternoon / Evening</div>' +
        photoSlot(2, 'l6-photo') +
        editText('what happened later in the day...', 'l6-note') +
      '</div>' +
      '<div class="l6-footer">' +
        '<div class="l6-dot"></div>' +
        '<div class="l6-dot"></div>' +
        '<div class="l6-dot"></div>' +
        editText('one thing I am grateful for today...', 'l6-footer-text') +
      '</div>' +
    '</div>'
  );
}

function layout7() {
  return (
    '<div class="layout l7-cozy">' +
      getMoodIllustrations('cozy') +
      '<span class="l7-deco l7-d1">✿</span>' +
      '<span class="l7-deco l7-d2">♡</span>' +
      '<span class="l7-deco l7-d3">✦</span>' +
      '<div class="l7-header">' +
        editInput('my cozy day', 'l7-title', '') +
        editText(todayDate(), 'l7-date') +
      '</div>' +
      '<div class="l7-hero-wrap">' +
        photoSlot(1, 'l7-hero-photo') +
        '<div class="l7-hero-caption">' +
          editText('the highlight of today...', 'journal-text') +
        '</div>' +
      '</div>' +
      '<div class="l7-thumbs-row">' +
        '<div class="l7-thumb-wrap">' +
          photoSlot(2, 'l7-thumb-photo') +
          editText('a little moment...', 'l7-thumb-caption') +
        '</div>' +
        '<div class="l7-thumb-wrap">' +
          photoSlot(3, 'l7-thumb-photo') +
          editText('and another...', 'l7-thumb-caption') +
        '</div>' +
      '</div>' +
      '<div class="l7-memory-box">' +
        '<div class="l7-memory-label">today felt like... ♡</div>' +
        editText('describe today in a few warm words...', 'l7-memory-text') +
      '</div>' +
    '</div>'
  );
}

function layout8() {
  return (
    '<div class="layout l8-joyful">' +
      getMoodIllustrations('joyful') +
      '<div class="l8-dots">' +
        '<div class="l8-dot-el" style="top:18%;left:6%"></div>' +
        '<div class="l8-dot-el" style="top:72%;right:10%"></div>' +
        '<div class="l8-dot-el" style="top:40%;left:3%"></div>' +
        '<div class="l8-dot-el" style="bottom:15%;left:18%"></div>' +
        '<div class="l8-dot-el" style="top:25%;right:4%"></div>' +
        '<div class="l8-dot-el" style="bottom:25%;right:8%"></div>' +
      '</div>' +
      '<div class="l8-header">' +
        editInput('what a beautiful day!', 'l8-title', '') +
      '</div>' +
      '<div class="l8-scatter">' +
        '<div class="l8-card l8-card-1">' +
          photoSlot(1, 'l8-card-photo') +
          editText('moment 1...', 'l8-card-caption') +
        '</div>' +
        '<div class="l8-card l8-card-2">' +
          photoSlot(2, 'l8-card-photo') +
          editText('moment 2...', 'l8-card-caption') +
        '</div>' +
        '<div class="l8-card l8-card-3">' +
          photoSlot(3, 'l8-card-photo') +
          editText('moment 3...', 'l8-card-caption') +
        '</div>' +
      '</div>' +
      '<div class="l8-footer">' +
        editText('today made me smile because...', 'l8-memory') +
      '</div>' +
    '</div>'
  );
}

function layout9() {
  return (
    '<div class="layout l9-productive">' +
      getMoodIllustrations('productive') +
      '<div class="l9-header">' +
        editInput('a day well lived', 'l9-title', '') +
        '<div class="l9-date-badge">' + todayDate() + '</div>' +
      '</div>' +
      '<div class="l9-photo-strip">' +
        '<div class="l9-strip-item">' +
          '<div class="l9-strip-label">Morning</div>' +
          photoSlot(1, 'l9-strip-photo') +
        '</div>' +
        '<div class="l9-strip-item">' +
          '<div class="l9-strip-label">Afternoon</div>' +
          photoSlot(2, 'l9-strip-photo') +
        '</div>' +
        '<div class="l9-strip-item">' +
          '<div class="l9-strip-label">Evening</div>' +
          photoSlot(3, 'l9-strip-photo') +
        '</div>' +
      '</div>' +
      '<div class="l9-notes">' +
        '<div class="l9-notes-row">' +
          '<div class="l9-note-block">' +
            '<div class="l9-note-label">What I accomplished</div>' +
            editText('list what you got done...', 'l9-note-text') +
          '</div>' +
          '<div class="l9-note-block">' +
            '<div class="l9-note-label">Best moment of the day</div>' +
            editText('describe your favourite moment...', 'l9-note-text') +
          '</div>' +
        '</div>' +
        '<div class="l9-note-block">' +
          '<div class="l9-note-label">Reflection</div>' +
          editText('how are you feeling right now?', 'l9-highlight') +
        '</div>' +
      '</div>' +
    '</div>'
  );
}

function layout10() {
  return (
    '<div class="layout l10-cozy">' +
      getMoodIllustrations('cozy') +
      '<div class="l10-header">' +
        editInput('four lovely moments', 'l10-title', '') +
        '<div class="l10-hearts-deco">♡ ♡ ♡ ♡</div>' +
      '</div>' +
      '<div class="l10-grid">' +
        '<div class="l10-polaroid">' +
          photoSlot(1, 'l10-photo') +
          editText('moment one...', 'l10-caption') +
        '</div>' +
        '<div class="l10-polaroid">' +
          photoSlot(2, 'l10-photo') +
          editText('moment two...', 'l10-caption') +
        '</div>' +
        '<div class="l10-polaroid">' +
          photoSlot(3, 'l10-photo') +
          editText('moment three...', 'l10-caption') +
        '</div>' +
        '<div class="l10-polaroid">' +
          photoSlot(4, 'l10-photo') +
          editText('moment four...', 'l10-caption') +
        '</div>' +
      '</div>' +
      '<div class="l10-footer">' +
        '<div class="l10-footer-label">today felt like... ♡</div>' +
        editText('a cozy little summary of today...', 'l10-footer-text') +
      '</div>' +
    '</div>'
  );
}

/* ----------------------------------------------------------
   LAYOUT 11: 4 Photos + Joyful
   Diagonal sweep of 4 polaroids at alternating angles
   ---------------------------------------------------------- */
function layout11() {
  return (
    '<div class="layout l11-joyful">' +
      getMoodIllustrations('joyful') +
      '<div class="l11-bg-deco">' +
        '<span class="b1">✦</span><span class="b2">⭐</span>' +
        '<span class="b3">✧</span><span class="b4">♡</span>' +
      '</div>' +
      '<div class="l11-header">' +
        editInput('a joyful kind of day', 'l11-title', '') +
      '</div>' +
      '<div class="l11-diagonal">' +
        '<div class="l11-card l11-card-1">' +
          photoSlot(1, 'l11-card-photo') +
          editText('moment one...', 'l11-card-caption') +
        '</div>' +
        '<div class="l11-card l11-card-2">' +
          photoSlot(2, 'l11-card-photo') +
          editText('moment two...', 'l11-card-caption') +
        '</div>' +
        '<div class="l11-card l11-card-3">' +
          photoSlot(3, 'l11-card-photo') +
          editText('moment three...', 'l11-card-caption') +
        '</div>' +
        '<div class="l11-card l11-card-4">' +
          photoSlot(4, 'l11-card-photo') +
          editText('moment four...', 'l11-card-caption') +
        '</div>' +
      '</div>' +
      '<div class="l11-memory">' +
        editText('today made me smile because...', 'l11-memory-text') +
      '</div>' +
    '</div>'
  );
}

function layout12() {
  return (
    '<div class="layout l12-productive">' +
      getMoodIllustrations('productive') +
      '<div class="l12-header">' +
        editInput('daily recap', 'l12-title', '') +
        editText(todayDate(), 'l12-date') +
      '</div>' +
      '<div class="l12-strip">' +
        photoSlot(1, 'l12-strip-photo') +
        photoSlot(2, 'l12-strip-photo') +
        photoSlot(3, 'l12-strip-photo') +
        photoSlot(4, 'l12-strip-photo') +
      '</div>' +
      '<div class="l12-notes">' +
        '<div class="l12-note-block">' +
          '<div class="l12-note-label">What went well</div>' +
          editText('things that made today great...', 'l12-note-text') +
        '</div>' +
        '<div class="l12-note-block">' +
          '<div class="l12-note-label">A memory to keep</div>' +
          editText('one moment you want to remember...', 'l12-note-text') +
        '</div>' +
        '<div class="l12-note-block">' +
          '<div class="l12-note-label">How I felt</div>' +
          editText('describe your mood and energy...', 'l12-note-text') +
        '</div>' +
        '<div class="l12-note-block">' +
          '<div class="l12-note-label">Tomorrow I want to...</div>' +
          editText('a small intention for tomorrow...', 'l12-note-text') +
        '</div>' +
      '</div>' +
      '<div class="l12-footer">' +
        '<div class="l12-check"></div>' +
        editText('one thing I am grateful for...', 'l12-footer-note') +
      '</div>' +
    '</div>'
  );
}

function layout13() {
  return (
    '<div class="layout l13-cozy">' +
      getMoodIllustrations('cozy') +
      '<div class="l13-header">' +
        editInput('my perfect cozy day', 'l13-title', '') +
        editText(todayDate(), 'l13-date') +
      '</div>' +
      '<div class="l13-featured">' +
        photoSlot(1, 'l13-feat-photo') +
        '<div class="l13-feat-caption">' +
          editText('the best moment today...', 'journal-text') +
        '</div>' +
      '</div>' +
      '<div class="l13-grid">' +
        '<div class="l13-thumb">' +
          photoSlot(2, 'l13-thumb-photo') +
          editText('moment 2...', 'l13-thumb-caption') +
        '</div>' +
        '<div class="l13-thumb">' +
          photoSlot(3, 'l13-thumb-photo') +
          editText('moment 3...', 'l13-thumb-caption') +
        '</div>' +
        '<div class="l13-thumb">' +
          photoSlot(4, 'l13-thumb-photo') +
          editText('moment 4...', 'l13-thumb-caption') +
        '</div>' +
        '<div class="l13-thumb">' +
          photoSlot(5, 'l13-thumb-photo') +
          editText('moment 5...', 'l13-thumb-caption') +
        '</div>' +
      '</div>' +
      '<div class="l13-memory-strip">' +
        '<div class="l13-mem-part">' +
          '<div class="l13-mem-label">today felt like... ♡</div>' +
          editText('a cozy description of your day...', 'l13-mem-text') +
        '</div>' +
        '<div class="l13-mem-part">' +
          '<div class="l13-mem-label">a moment I want to keep</div>' +
          editText('one little thing you loved today...', 'l13-mem-text') +
        '</div>' +
      '</div>' +
    '</div>'
  );
}

function layout14() {
  var perfs = '';
  for (var i = 0; i < 14; i++) {
    perfs += '<div class="l14-perf"></div>';
  }

  return (
    '<div class="layout l14-joyful">' +
      getMoodIllustrations('joyful') +
      '<div class="l14-bg-gradient"></div>' +
      '<div class="l14-title-area">' +
        '<div class="l14-label">✦ A FILM OF YOUR DAY ✦</div>' +
        editInput('today was a good one', 'l14-title', '') +
      '</div>' +
      '<div class="l14-film-strip">' +
        '<div class="l14-perfs">' + perfs + '</div>' +
        '<div class="l14-photos-row">' +
          photoSlot(1, 'l14-film-photo') +
          photoSlot(2, 'l14-film-photo') +
          photoSlot(3, 'l14-film-photo') +
          photoSlot(4, 'l14-film-photo') +
          photoSlot(5, 'l14-film-photo') +
        '</div>' +
        '<div class="l14-captions-row">' +
          editText('01', 'l14-film-caption') +
          editText('02', 'l14-film-caption') +
          editText('03', 'l14-film-caption') +
          editText('04', 'l14-film-caption') +
          editText('05', 'l14-film-caption') +
        '</div>' +
        '<div class="l14-perfs">' + perfs + '</div>' +
      '</div>' +
      '<div class="l14-bottom">' +
        editText('today made me feel...', 'l14-mood-line') +
        '<div class="l14-stars-row">★ ★ ★ ★ ★</div>' +
        editText(todayDate(), 'l14-date-line') +
      '</div>' +
    '</div>'
  );
}

function layout15() {
  return (
    '<div class="layout l15-productive">' +
      getMoodIllustrations('productive') +
      '<div class="l15-header">' +
        editInput('day in review', 'l15-title', '') +
        '<div class="l15-meta">' +
          '<div class="l15-meta-badge">Productive</div>' +
          editText(todayDate(), 'l15-date') +
        '</div>' +
      '</div>' +
      '<div class="l15-main-photo-col">' +
        photoSlot(1, 'l15-main-photo') +
        editText('main caption...', 'l15-main-caption') +
      '</div>' +
      '<div class="l15-grid-col">' +
        photoSlot(2, 'l15-grid-photo') +
        photoSlot(3, 'l15-grid-photo') +
        photoSlot(4, 'l15-grid-photo') +
        photoSlot(5, 'l15-grid-photo') +
      '</div>' +
      '<div class="l15-footer">' +
        '<div class="l15-footer-block">' +
          '<div class="l15-footer-label">Today I accomplished</div>' +
          editText('what did you get done?', 'l15-footer-text') +
        '</div>' +
        '<div class="l15-footer-block">' +
          '<div class="l15-footer-label">Best moment</div>' +
          editText('a highlight from today...', 'l15-footer-text') +
        '</div>' +
        '<div class="l15-footer-block">' +
          '<div class="l15-footer-label">One word for today</div>' +
          editText('focused, calm, grateful...', 'l15-footer-text') +
        '</div>' +
      '</div>' +
    '</div>'
  );
}


// ============================================================
//  PHOTO UPLOAD SETUP
//  Clicking a photo placeholder opens a file picker.
//  The chosen image is shown using FileReader (no upload needed).
// ============================================================
function setupPhotoUploads() {
  var placeholders = document.querySelectorAll('.photo-placeholder');

  placeholders.forEach(function (slot) {
    slot.addEventListener('click', function () {
      // Create a hidden file input
      var input = document.createElement('input');
      input.type   = 'file';
      input.accept = 'image/*';

      input.onchange = function (event) {
        var file = event.target.files[0];
        if (!file) return;

        // Use FileReader to read the image as a data URL
        var reader = new FileReader();
        reader.onload = function (e) {
          // Insert an actual <img> element inside slot for 100% reliable canvas rendering
          slot.innerHTML = '<img src="' + e.target.result + '" alt="Uploaded photo" class="uploaded-photo-img" style="width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit;" />';
          slot.classList.add('has-image');
        };
        reader.readAsDataURL(file);
      };

      // Trigger the file picker
      input.click();
    });
  });
}


// ============================================================
//  EDITABLE TEXT SETUP
//  The journal text areas are already contenteditable="true".
//  This function adds a small focus effect for better UX.
// ============================================================
function setupEditableText() {
  var editables = document.querySelectorAll('[contenteditable="true"]');

  editables.forEach(function (el) {
    // Clear default placeholder text when the user starts typing
    el.addEventListener('focus', function () {
      if (el.textContent.trim() === '') {
        el.textContent = '';
      }
    });
  });
}


// ============================================================
//  DOWNLOAD JOURNAL
//  Uses html2canvas to capture the #journal-page div
//  and saves it as a PNG image.
// ============================================================
document.getElementById('download-btn').addEventListener('click', function () {
  var btn = document.getElementById('download-btn');

  // Check that html2canvas is available
  if (typeof html2canvas === 'undefined') {
    alert('Download library is still loading. Please try again in a moment.');
    return;
  }

  // Show loading state
  btn.textContent  = '⏳ Creating your journal...';
  btn.disabled     = true;

  var journalElement = document.getElementById('journal-page');

  // Capture the journal page exactly as it appears on screen.
  html2canvas(journalElement, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    backgroundColor: '#FFFDF7',
    logging: false,
    onclone: function (clonedDoc) {
      var clonedJournal = clonedDoc.getElementById('journal-page');

      /*
       * IMPORTANT:
       * The journal and its decorations use CSS animations.
       * html2canvas creates a cloned page before taking the screenshot,
       * so those animations can restart in the clone and capture the
       * journal while it is still transparent/moving. That is what can
       * make the downloaded journal look faded or blurred.
       *
       * Freeze all animations/transitions only in the download clone.
       * The real website is NOT changed.
       */
      var freezeStyle = clonedDoc.createElement('style');
      freezeStyle.textContent =
        '* { animation: none !important; transition: none !important; }' +
        '#journal-page, #journal-page * { opacity: 1 !important; }' +
        '#journal-page { transform: none !important; }' +
        '.photo-placeholder { opacity: 1 !important; }';
      clonedDoc.head.appendChild(freezeStyle);

      if (clonedJournal) {
        clonedJournal.style.opacity = '1';
        clonedJournal.style.transform = 'none';
      }

      // Convert input elements into static text for reliable capture.
      var inputs = clonedDoc.querySelectorAll('input');
      inputs.forEach(function (inp) {
        var text = inp.value.trim() || inp.getAttribute('placeholder') || '';
        var div = clonedDoc.createElement('div');
        div.className = inp.className;
        div.textContent = text;
        div.style.fontFamily = 'var(--font-hand), cursive';
        div.style.fontSize = window.getComputedStyle(inp).fontSize;
        div.style.fontWeight = '700';
        div.style.color = '#4A3E3D';
        div.style.textAlign = 'center';
        div.style.width = '100%';
        div.style.opacity = '1';
        if (inp.parentNode) {
          inp.parentNode.replaceChild(div, inp);
        }
      });

      // Make editable text static and fully visible in the downloaded image.
      var editables = clonedDoc.querySelectorAll('[contenteditable]');
      editables.forEach(function (ed) {
        ed.removeAttribute('contenteditable');
        if (ed.textContent.trim() === '') {
          var placeholder = ed.getAttribute('data-placeholder') || '';
          ed.textContent = placeholder;
          ed.style.color = '#7A6A65';
          ed.style.opacity = '0.9';
        } else {
          ed.style.color = '#4A3E3D';
          ed.style.opacity = '1';
        }
      });
    }
  }).then(function (canvas) {
    // Create a download link and save the captured journal as PNG.
    var link = document.createElement('a');
    link.download = 'perfect-day-' + new Date().toISOString().slice(0,10) + '.png';
    link.href = canvas.toDataURL('image/png');
    link.click();

    // Restore button
    btn.textContent = '↓ Download My Journal';
    btn.disabled = false;

  }).catch(function (err) {
    console.error('Download error:', err);
    alert('Oops! Something went wrong. Please try again.');
    btn.textContent = '↓ Download My Journal';
    btn.disabled = false;
  });
});
