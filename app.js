// Gooddot Green Fighter Card App Logic

// Document elements
const inputName = document.getElementById('input-name');
const inputId = document.getElementById('input-id');
const btnRegenId = document.getElementById('btn-regen-id');
const inputRank = document.getElementById('input-rank');
const inputBestProduct = document.getElementById('input-best-product');
const inputFavProduct = document.getElementById('input-fav-product');
const btnSourceAvatar = document.getElementById('btn-source-avatar');
const btnSourceUpload = document.getElementById('btn-source-upload');
const predefinedAvatarsContainer = document.getElementById('predefined-avatars-container');
const uploadAvatarContainer = document.getElementById('upload-avatar-container');
const inputAvatarFile = document.getElementById('input-avatar-file');
const uploadPreview = document.getElementById('upload-preview');
const imgUploaded = document.getElementById('img-uploaded');
const btnRemoveUploaded = document.getElementById('btn-remove-uploaded');
const sliderHolo = document.getElementById('slider-holo');
const labelHolo = document.getElementById('label-holo');
const toggleGlow = document.getElementById('toggle-glow');
const btnToggleView = document.getElementById('btn-toggle-view');
const btnDownload = document.getElementById('btn-download');
const btnShare = document.getElementById('btn-share');
const toastContainer = document.getElementById('toast-container');

// Preview elements on card
const cardPreviewName = document.getElementById('card-preview-name');
const cardPreviewId = document.getElementById('card-preview-id');
const cardPreviewRankName = document.getElementById('card-preview-rank-name');
const cardPreviewRankIcon = document.getElementById('card-preview-rank-icon');
const cardPreviewBest = document.getElementById('card-preview-best');
const cardPreviewFav = document.getElementById('card-preview-fav');
const cardPreviewLives = document.getElementById('card-preview-lives');
const cardAvatarContainer = document.getElementById('card-avatar-container');
const cardAvatarImg = document.getElementById('card-avatar-img');
const cardHoloOverlay = document.getElementById('card-holo-overlay');
const cardHoloOverlayBack = document.getElementById('card-holo-overlay-back');
const cardPerspective = document.getElementById('card-perspective');
const fighterCard = document.getElementById('fighter-card');
const cardFrontFace = document.getElementById('card-front-face');
const cardBackFace = document.getElementById('card-back-face');
const cardStage = document.getElementById('card-stage');

// Predefined Animal Avatar SVGs mapping
const animalAvatars = {
  'avatar-panda': `
    <circle cx="28" cy="28" r="14" fill="#2d3748" />
    <circle cx="72" cy="28" r="14" fill="#2d3748" />
    <circle cx="50" cy="55" r="32" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
    <ellipse cx="38" cy="50" rx="10" ry="12" fill="#2d3748" transform="rotate(-15 38 50)" />
    <ellipse cx="62" cy="50" rx="10" ry="12" fill="#2d3748" transform="rotate(15 62 50)" />
    <circle cx="38" cy="48" r="3" fill="#ffffff" />
    <circle cx="62" cy="48" r="3" fill="#ffffff" />
    <path d="M50,56 C46,56 44,59 44,61 C44,63 46,65 50,65 C54,65 56,63 56,61 C56,59 54,56 50,56 Z" fill="#2d3748"/>
    <path d="M30,35 Q50,42 70,35" fill="none" stroke="#48bb78" stroke-width="3" />
    <path d="M50,38 Q45,28 50,22 Q55,28 50,38 Z" fill="#48bb78" />
  `,
  'avatar-tiger': `
    <circle cx="28" cy="28" r="12" fill="#ed8936" />
    <circle cx="28" cy="28" r="8" fill="#fbd38d" />
    <circle cx="72" cy="28" r="12" fill="#ed8936" />
    <circle cx="72" cy="28" r="8" fill="#fbd38d" />
    <circle cx="50" cy="55" r="32" fill="#ed8936" />
    <path d="M26,55 Q50,42 74,55 Q74,75 50,85 Q26,75 26,55 Z" fill="#fbd38d" opacity="0.9"/>
    <circle cx="38" cy="52" r="3.5" fill="#2d3748" />
    <circle cx="62" cy="52" r="3.5" fill="#2d3748" />
    <path d="M18,52 L26,53 M18,58 L24,58 M82,52 L74,53 M82,58 L76,58 M50,23 L50,32" fill="none" stroke="#2d3748" stroke-width="3" stroke-linecap="round"/>
    <polygon points="50,60 45,56 55,56" fill="#2d3748"/>
    <path d="M50,23 Q40,15 50,8 Q60,15 50,23 Z" fill="#48bb78" />
  `,
  'avatar-koala': `
    <circle cx="25" cy="35" r="18" fill="#a0aec0" />
    <circle cx="25" cy="35" r="12" fill="#edf2f7" />
    <circle cx="75" cy="35" r="18" fill="#a0aec0" />
    <circle cx="75" cy="35" r="12" fill="#edf2f7" />
    <circle cx="50" cy="58" r="30" fill="#a0aec0" />
    <circle cx="50" cy="58" r="26" fill="#cbd5e0" />
    <circle cx="38" cy="52" r="3" fill="#2d3748" />
    <circle cx="62" cy="52" r="3" fill="#2d3748" />
    <ellipse cx="50" cy="62" rx="7" ry="11" fill="#2d3748" />
    <path d="M25,58 Q10,65 15,75 Q25,75 28,68 Z" fill="#48bb78" />
  `,
  'avatar-deer': `
    <path d="M35,30 Q20,15 15,22 M30,22 Q18,10 24,6 M65,30 Q80,15 85,22 M70,22 Q82,10 76,6" fill="none" stroke="#718096" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="50" cy="55" rx="26" ry="30" fill="#dd6b20" />
    <ellipse cx="50" cy="58" rx="20" ry="24" fill="#fbd38d" />
    <circle cx="38" cy="50" r="3" fill="#2d3748" />
    <circle cx="62" cy="50" r="3" fill="#2d3748" />
    <ellipse cx="38" cy="50" rx="1.5" ry="1.5" fill="#ffffff" />
    <circle cx="50" cy="62" r="3.5" fill="#2d3748" />
    <path d="M24,40 Q10,32 18,25 Z" fill="#dd6b20" />
    <path d="M76,40 Q90,32 82,25 Z" fill="#dd6b20" />
  `
};

// Custom Rank Badges SVG Mapping
const rankBadges = {
  'rank1': `
    <svg viewBox="0 0 100 100">
      <!-- Shield backdrop -->
      <polygon points="50,10 85,25 85,60 50,90 15,60 15,25" fill="#1b4d3e" stroke="#22c55e" stroke-width="4"/>
      <!-- Sprout sprout leaf -->
      <path d="M50,75 C50,75 25,60 30,40 C35,20 50,15 50,15 C50,15 65,20 70,40 C75,60 50,75 50,75 Z" fill="#4ade80" opacity="0.3"/>
      <path d="M50,75 Q38,55 42,42 Q46,30 50,22 Q54,30 58,42 Q62,55 50,75 Z" fill="#4ade80"/>
      <!-- Small gold leaf star -->
      <path d="M50,18 C47,23 42,25 50,27 C58,25 53,23 50,18 Z" fill="#eab308" />
    </svg>
  `,
  'rank2': `
    <svg viewBox="0 0 100 100">
      <!-- Circle badge -->
      <circle cx="50" cy="50" r="40" fill="#062f21" stroke="#20c997" stroke-width="4" />
      <circle cx="50" cy="50" r="34" fill="none" stroke="#20c997" stroke-dasharray="4 4" stroke-width="1.5" />
      <!-- Double shield leaf -->
      <path d="M42,65 Q30,50 38,36 Q46,22 50,16 Q54,22 58,36 Q66,50 54,65 Z" fill="#20c997" opacity="0.6"/>
      <path d="M50,72 Q38,55 42,42 Q46,30 50,22 Q54,30 58,42 Q62,55 50,72 Z" fill="#a7f3d0"/>
      <!-- Shield stars -->
      <circle cx="50" cy="50" r="4" fill="#ffffff" />
    </svg>
  `,
  'rank3': `
    <svg viewBox="0 0 100 100">
      <!-- Heart shield outline -->
      <path d="M50,85 C50,85 10,60 10,35 C10,18 25,10 40,20 C45,23 48,27 50,30 C52,27 55,23 60,20 C75,10 90,18 90,35 C90,60 50,85 50,85 Z" fill="#0f3d2b" stroke="#eab308" stroke-width="4"/>
      <!-- Kindness heart -->
      <path d="M50,72 C50,72 25,52 25,36 C25,26 33,22 41,27 C45,30 48,32 50,35 C52,32 55,30 59,27 C67,22 75,26 75,36 C75,52 50,72 50,72 Z" fill="#22c55e" opacity="0.8"/>
      <!-- Golden leaf inside -->
      <path d="M50,62 Q44,48 46,38 Q48,28 50,22 Q52,28 54,38 Q56,48 50,62 Z" fill="#eab308" />
    </svg>
  `,
  'rank4': `
    <svg viewBox="0 0 100 100">
      <!-- Hexagon crest -->
      <polygon points="50,8 86,28 86,72 50,92 14,72 14,28" fill="#1b4d3e" stroke="#eab308" stroke-width="4"/>
      <!-- Star crown -->
      <path d="M30,30 L40,40 L50,22 L60,40 L70,30 L65,65 L35,65 Z" fill="#eab308" opacity="0.4"/>
      <!-- Organic branch leaf -->
      <path d="M50,75 Q40,60 45,45 Q50,30 50,18 Q50,30 55,45 Q60,60 50,75 Z" fill="#eab308" />
      <circle cx="50" cy="50" r="5" fill="#ffffff" />
      <!-- Star elements -->
      <polygon points="25,50 28,42 36,42 29,38 32,30 25,36 18,30 21,38 14,42 22,42" fill="#eab308" />
      <polygon points="75,50 78,42 86,42 79,38 82,30 75,36 68,30 71,38 64,42 72,42" fill="#eab308" />
    </svg>
  `,
  'rank5': `
    <svg viewBox="0 0 100 100">
      <!-- Earth globe border circular -->
      <circle cx="50" cy="50" r="42" fill="#0f2b20" stroke="#22c55e" stroke-width="4" />
      <!-- Outer leaf wreath border -->
      <path d="M15,50 A35,35 0 0,1 85,50" fill="none" stroke="#eab308" stroke-width="3" stroke-dasharray="6 6"/>
      <!-- Globe continents green shapes -->
      <circle cx="50" cy="50" r="32" fill="#064e3b" />
      <path d="M30,45 Q38,35 48,40 Q55,45 60,35 Q68,45 72,40 Q68,60 62,55 Q55,50 48,60 Q38,58 30,45 Z" fill="#22c55e" />
      <path d="M42,68 Q45,62 52,65 Q58,68 62,62 Q55,75 42,68 Z" fill="#22c55e" />
      <!-- Golden leaf growing around -->
      <path d="M50,85 Q20,70 20,40 Q20,20 50,12" fill="none" stroke="#eab308" stroke-width="3" stroke-linecap="round" />
      <path d="M50,85 Q80,70 80,40 Q80,20 50,12" fill="none" stroke="#eab308" stroke-width="3" stroke-linecap="round" />
      <path d="M50,22 L50,8" fill="none" stroke="#eab308" stroke-width="3" />
      <!-- Star on top -->
      <polygon points="50,12 53,19 61,19 55,23 57,30 50,26 43,30 45,23 39,19 47,19" fill="#eab308" />
    </svg>
  `,
  'rank6': `
    <svg viewBox="0 0 100 100">
      <!-- Outer radiant sunburst rings -->
      <circle cx="50" cy="50" r="46" fill="none" stroke="#eab308" stroke-width="1.5" stroke-dasharray="3 3"/>
      <circle cx="50" cy="50" r="42" fill="none" stroke="#eab308" stroke-width="3" />
      <!-- Crest shield backdrop -->
      <polygon points="50,15 80,28 80,60 50,88 20,60 20,28" fill="linear-gradient(to bottom, #0f5132, #07120e)" stroke="#ffffff" stroke-width="3"/>
      <!-- Majestic Angel wings -->
      <path d="M15,35 Q-5,25 5,50 Q15,75 35,62 Q15,50 15,35 Z" fill="#eab308" opacity="0.8"/>
      <path d="M85,35 Q105,25 95,50 Q85,75 65,62 Q85,50 85,35 Z" fill="#eab308" opacity="0.8"/>
      <!-- Gold crown -->
      <path d="M35,42 L42,32 L50,45 L58,32 L65,42 L60,56 L40,56 Z" fill="#eab308" />
      <circle cx="50" cy="32" r="3" fill="#ffffff" />
      <!-- Center Leaf Shield -->
      <path d="M50,75 Q38,55 42,42 Q46,30 50,20 Q54,30 58,42 Q62,55 50,75 Z" fill="#22c55e" stroke="#ffffff" stroke-width="2" />
      <!-- Gem points -->
      <circle cx="50" cy="48" r="4" fill="#ffffff" />
    </svg>
  `
};

// Generate random card ID
function generateRandomCardId() {
  const randNum = Math.floor(1000 + Math.random() * 9000);
  return `GD-GF-2026-${randNum}`;
}

// Show dynamic toast notifications
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
    <span>${message}</span>
  `;
  toastContainer.appendChild(toast);
  
  // Auto remove after 3s
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// Synchronize inputs to the preview card
function syncCard() {
  // Sync name
  const nameValue = inputName.value.trim();
  cardPreviewName.textContent = nameValue !== "" ? nameValue : "Green Fighter";
  
  // Sync ID code
  cardPreviewId.textContent = inputId.value;

  // Sync products
  cardPreviewBest.textContent = inputBestProduct.value;
  cardPreviewFav.textContent = inputFavProduct.value;

  // Sync Rank
  const selectedRankOption = inputRank.options[inputRank.selectedIndex];
  const rankKey = inputRank.value;
  const livesSaved = selectedRankOption.getAttribute('data-saved');

  // Update card text
  cardPreviewRankName.textContent = selectedRankOption.text.split(" (")[0]; // remove "(Saved X lives)" from tag
  cardPreviewLives.textContent = livesSaved;

  // Update card badge vector
  cardPreviewRankIcon.innerHTML = rankBadges[rankKey] || '';

  // Sync active status in ranks info grid at the bottom
  document.querySelectorAll('.rank-info-card').forEach(card => {
    card.classList.remove('active');
    // Remove "Current" tag if exists
    const statusTag = card.querySelector('.badge-status-tag');
    if (statusTag) statusTag.remove();
  });

  const activeGlossaryCard = document.querySelector(`.rank-info-card[data-rank-id="${rankKey}"]`);
  if (activeGlossaryCard) {
    activeGlossaryCard.classList.add('active');
    
    // Add current badge status label
    const statusTag = document.createElement('div');
    statusTag.className = 'badge-status-tag';
    statusTag.textContent = 'Current / Selected';
    activeGlossaryCard.appendChild(statusTag);
  }
}

// Setup static rank info icons in bottom glossary section
function initGlossaryIcons() {
  Object.keys(rankBadges).forEach(rankKey => {
    const iconContainer = document.getElementById(`info-icon-${rankKey}`);
    if (iconContainer) {
      iconContainer.innerHTML = rankBadges[rankKey];
    }
  });
}

// Set active predefined animal avatar in card
function selectAnimalAvatar(avatarId) {
  cardAvatarImg.classList.add('hide');
  cardAvatarContainer.innerHTML = '';
  
  // Insert new SVG
  const svgWrapper = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svgWrapper.setAttribute('viewBox', '0 0 100 100');
  svgWrapper.setAttribute('id', 'card-avatar-svg');
  svgWrapper.innerHTML = animalAvatars[avatarId];
  
  cardAvatarContainer.appendChild(svgWrapper);
}

// Change Predefined avatar active borders on click
document.querySelectorAll('.avatar-option').forEach(option => {
  option.addEventListener('click', function() {
    document.querySelectorAll('.avatar-option').forEach(o => o.classList.remove('active'));
    this.classList.add('active');
    
    const avatarId = this.getAttribute('data-avatar-id');
    selectAnimalAvatar(avatarId);
    showToast(`Switched avatar to ${this.getAttribute('title')}!`);
  });
});

// Avatar Source Toggle (Predefined vs Upload)
btnSourceAvatar.addEventListener('click', () => {
  btnSourceAvatar.classList.add('active');
  btnSourceUpload.classList.remove('active');
  predefinedAvatarsContainer.classList.remove('hide');
  uploadAvatarContainer.classList.add('hide');

  // Trigger click on active predefined avatar option to restore SVG
  const activeOption = document.querySelector('.avatar-option.active');
  if (activeOption) {
    selectAnimalAvatar(activeOption.getAttribute('data-avatar-id'));
  }
});

btnSourceUpload.addEventListener('click', () => {
  btnSourceUpload.classList.add('active');
  btnSourceAvatar.classList.remove('active');
  uploadAvatarContainer.classList.remove('hide');
  predefinedAvatarsContainer.classList.add('hide');

  // If a file is uploaded, restore upload image; otherwise display empty uploader
  if (imgUploaded.src && imgUploaded.src !== window.location.href) {
    cardAvatarContainer.innerHTML = '';
    // Recreate card image tag inside container
    const img = document.createElement('img');
    img.src = imgUploaded.src;
    img.id = 'card-avatar-img';
    cardAvatarContainer.appendChild(img);
  } else {
    // Show empty profile icon or panda as placeholder
    selectAnimalAvatar('avatar-panda');
  }
});

// Custom photo upload processing
inputAvatarFile.addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (!file) return;

  if (file.size > 2 * 1024 * 1024) {
    alert("File size exceeds 2MB limit!");
    this.value = '';
    return;
  }

  const reader = new FileReader();
  reader.onload = function(evt) {
    const dataUrl = evt.target.result;
    
    // Set uploaded preview image
    imgUploaded.src = dataUrl;
    uploadPreview.classList.remove('hide');
    document.querySelector('.upload-placeholder').classList.add('hide');

    // Update avatar on Card Preview
    cardAvatarContainer.innerHTML = '';
    const img = document.createElement('img');
    img.src = dataUrl;
    img.id = 'card-avatar-img';
    cardAvatarContainer.appendChild(img);

    showToast("Profile photo uploaded successfully!");
  };
  reader.readAsDataURL(file);
});

// Remove Custom Uploaded Photo
btnRemoveUploaded.addEventListener('click', (e) => {
  e.stopPropagation(); // stop click bubbling
  inputAvatarFile.value = '';
  imgUploaded.src = '';
  uploadPreview.classList.add('hide');
  document.querySelector('.upload-placeholder').classList.remove('hide');
  
  // Revert back to default avatar
  const activeOption = document.querySelector('.avatar-option.active');
  if (activeOption) {
    selectAnimalAvatar(activeOption.getAttribute('data-avatar-id'));
  } else {
    selectAnimalAvatar('avatar-panda');
  }
  showToast("Uploaded photo removed.");
});

// Regenerate Card ID Code
btnRegenId.addEventListener('click', () => {
  const newId = generateRandomCardId();
  inputId.value = newId;
  cardPreviewId.textContent = newId;
  showToast("Regenerated fighter serial code!");
});

// Theme Selector
document.querySelectorAll('.theme-swatch').forEach(swatch => {
  swatch.addEventListener('click', function() {
    document.querySelectorAll('.theme-swatch').forEach(s => s.classList.remove('active'));
    this.classList.add('active');
    
    const themeKey = this.getAttribute('data-theme');
    
    // Clear theme classes and set new theme class
    cardFrontFace.className = 'card-face card-front';
    cardBackFace.className = 'card-face card-back';
    
    const targetThemeClass = `theme-${themeKey}`;
    cardFrontFace.classList.add(targetThemeClass);
    cardBackFace.classList.add(targetThemeClass);

    showToast(`Switched card theme to ${this.getAttribute('title')}!`);
  });
});

// Holographic Intensity slider logic
sliderHolo.addEventListener('input', function() {
  const opacityVal = this.value / 100;
  labelHolo.textContent = `${this.value}%`;
  cardHoloOverlay.style.opacity = opacityVal;
  cardHoloOverlayBack.style.opacity = opacityVal;
});

// Aura Glow Toggle logic
toggleGlow.addEventListener('change', function() {
  if (this.checked) {
    cardPerspective.classList.add('glow-active');
  } else {
    cardPerspective.classList.remove('glow-active');
  }
});

// Card Fliping
btnToggleView.addEventListener('click', () => {
  fighterCard.classList.toggle('flipped');
  const isFlipped = fighterCard.classList.contains('flipped');
  btnToggleView.innerHTML = isFlipped ? `
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 6px;">
      <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
    </svg> View Card Front
  ` : `
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 6px;">
      <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
    </svg> Flip Card
  `;
});

// Card 3D Interactive Parallax Tilt Effect
cardStage.addEventListener('mousemove', (e) => {
  const isFlipped = fighterCard.classList.contains('flipped');
  
  // Retrieve dimensions
  const bounds = cardPerspective.getBoundingClientRect();
  
  // Calculate cursor offset relative to center of the card
  const mouseX = e.clientX - bounds.left;
  const mouseY = e.clientY - bounds.top;
  
  const xOffset = mouseX / bounds.width - 0.5; // range: [-0.5, 0.5]
  const yOffset = mouseY / bounds.height - 0.5; // range: [-0.5, 0.5]
  
  // Rotation limits
  const maxRotX = 22; // Degrees
  const maxRotY = 22; // Degrees
  
  // Dynamic rotate values
  // Rotate around Y axis when moving cursor horizontally
  // Rotate around X axis when moving cursor vertically (inverted)
  const rotX = -yOffset * maxRotX;
  const rotY = xOffset * maxRotY;
  
  // Account for 180deg flip on Y axis when flipped
  const finalRotY = isFlipped ? (rotY + 180) : rotY;
  
  // Apply rotation matrix transforms
  fighterCard.style.transform = `rotateX(${rotX}deg) rotateY(${finalRotY}deg)`;
  
  // Slide Holographic sheeting reflection based on cursor coordinate values
  const holoPercentageX = 50 + (xOffset * 80);
  const holoPercentageY = 50 + (yOffset * 80);
  
  cardHoloOverlay.style.backgroundPosition = `${holoPercentageX}% ${holoPercentageY}%`;
  cardHoloOverlayBack.style.backgroundPosition = `${holoPercentageX}% ${holoPercentageY}%`;
});

// Smoothly reset tilt state on mouse leave
cardStage.addEventListener('mouseleave', () => {
  const isFlipped = fighterCard.classList.contains('flipped');
  const finalRotY = isFlipped ? 180 : 0;
  
  // Reset rotations with easing transition
  fighterCard.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
  fighterCard.style.transform = `rotateX(0deg) rotateY(${finalRotY}deg)`;
  
  // Restore holo background positions
  cardHoloOverlay.style.backgroundPosition = '0% 0%';
  cardHoloOverlayBack.style.backgroundPosition = '0% 0%';
  
  // Remove transition tag shortly so mouse movement remains snappy
  setTimeout(() => {
    fighterCard.style.transition = '';
  }, 500);
});

// Trigger sync on element inputs
inputName.addEventListener('input', syncCard);
inputRank.addEventListener('change', syncCard);
inputBestProduct.addEventListener('change', syncCard);
inputFavProduct.addEventListener('change', syncCard);

// Download card as high-res PNG image
btnDownload.addEventListener('click', () => {
  showToast("Preparing your Green Fighter Card download...");
  
  const isFlipped = fighterCard.classList.contains('flipped');
  const targetElement = isFlipped ? cardBackFace : cardFrontFace;
  
  // Temporarily disable 3D transformations during snapshot render to prevent distortion
  const previousTransition = fighterCard.style.transition;
  const previousTransform = fighterCard.style.transform;
  
  // Force clean orthogonal rotation for the rendering output
  fighterCard.style.transition = 'none';
  fighterCard.style.transform = isFlipped ? 'rotateX(0deg) rotateY(180deg)' : 'rotateX(0deg) rotateY(0deg)';
  
  // Let browser apply layout adjustments
  setTimeout(() => {
    html2canvas(targetElement, {
      scale: 3, // Premium high-density image
      useCORS: true,
      backgroundColor: null,
      logging: false
    }).then(canvas => {
      // Revert transformation matrix immediately
      fighterCard.style.transition = previousTransition;
      fighterCard.style.transform = previousTransform;

      // Generate download attachment link
      const link = document.createElement('a');
      const filename = `Gooddot-Green-Fighter-${cardPreviewId.textContent}-${isFlipped ? 'Back' : 'Front'}.png`;
      link.download = filename;
      link.href = canvas.toDataURL('image/png');
      link.click();
      
      showToast("Download started!");
    }).catch(err => {
      console.error("html2canvas export failed: ", err);
      // Revert transformation matrix immediately
      fighterCard.style.transition = previousTransition;
      fighterCard.style.transform = previousTransform;
      alert("Error generating image. Try downloading in Chrome or Firefox!");
    });
  }, 250);
});

// Share Actions
btnShare.addEventListener('click', () => {
  const shareText = `Check out my Gooddot Green Fighter Card! Rank: ${cardPreviewRankName.textContent}. ID: ${cardPreviewId.textContent}. Save lives while enjoying the taste! 🌱`;
  
  // Attempt clipboard copy
  navigator.clipboard.writeText(shareText).then(() => {
    showToast("Copied card details to clipboard!");
  }).catch(() => {
    // Fallback if permission blocked
    showToast("Ready to share! (Clipboard blocked, text logged in console)");
    console.log("Share Text: ", shareText);
  });
});

// App Initialization
function init() {
  // Randomize initial ID
  inputId.value = generateRandomCardId();
  
  // Draw glossary rank icons
  initGlossaryIcons();
  
  // Set default panda avatar
  selectAnimalAvatar('avatar-panda');
  
  // Initial sync
  syncCard();
}

window.addEventListener('DOMContentLoaded', init);
