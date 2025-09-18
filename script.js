// Data for photos and feelings. You can adjust the messages as you like.
const photos = [
  { src: 'temp/birthday-1.jpg', title: 'Pure Hotness', text: 'Taru masti karwanu dar waqtein just helps a lot some time to make my struggling journey little easier 😭🫶🏻', width: 1600, height: 1600 },
  { src: 'temp/birthday-2.jpg', title: 'Sweet Moments', text: 'Tari real smile bou rare dekhaye but ee bija na face par smile lai awe automatic 😭🥹', width: 1600, height: 1600 },
  { src: 'temp/birthday-3.jpg', title: 'That Laugh💞', text: 'Taru mari maa bani ne mane badhu samjhawanu and taru gusso 😭 🤧', width: 1600, height: 1586 },
  { src: 'temp/birthday-4.jpg', title: 'Hotter than sun', text: 'Taru mane sikhadwanu chokrao ti deal keyu karwanu 😭 and pota ni self respect mate fight karwanu as a strong girl 🥹 without this I would have lost myself till now if you would not have tought me that 🤧so thankful for that to you ❤', width: 898, height: 1600 },
  { src: 'temp/birthday-5.jpg', title: 'Absolute Beauty', text: 'Taru badha time badha photo pachi bolwanu ke hu sari nathi lagti iss constant 😅 but in reality tu badha ama sari lage bhen samjhi 🤧🫶🏻', width: 896, height: 1600 },
  { src: 'temp/birthday-6.jpg', title: 'Fav Girl', text: 'Thank you so much for adding every shades of colour into my life 💕😘', width: 898, height: 1600 },
  { src: 'temp/birthday-7.jpg', title: 'Home', text: 'You feel like home 🏠 and yes you are important Mam kem ke you made me a better person by teaching so many lessons Mam and I am sorry hu reassurance nathi apti tane 😭 but you do mean 💕 I hope this all shows you your real importance in my life 😭', width: 902, height: 1600 }
];

function createPhotoRow(photo, index) {
  const row = document.createElement('div');
  row.className = 'photo-row' + (index % 2 === 1 ? ' reverse' : '');

  const photoCard = document.createElement('div');
  photoCard.className = 'photo-card';
  const frame = document.createElement('div');
  frame.className = 'frame';
  // If original dimensions are provided, preserve exact aspect ratio per photo
  if (photo.width && photo.height) {
    frame.style.aspectRatio = `${photo.width} / ${photo.height}`;
  }
  const img = document.createElement('img');
  img.src = photo.src;
  img.alt = photo.title;
  frame.appendChild(img);
  photoCard.appendChild(frame);

  const caption = document.createElement('div');
  caption.className = 'caption';
  const h3 = document.createElement('h3');
  h3.textContent = photo.title + ' ✨';
  const p = document.createElement('p');
  p.textContent = photo.text;
  caption.appendChild(h3);
  caption.appendChild(p);

  row.appendChild(photoCard);
  row.appendChild(caption);

  return row;
}

function renderGallery() {
  const container = document.getElementById('photos');
  if (!container) return;
  photos.forEach((p, i) => container.appendChild(createPhotoRow(p, i)));
}

function setupVideo() {
  const video = document.getElementById('birthdayVideo');
  if (!video) return;
  const source = document.createElement('source');
  source.src = 'temp/Video.mp4';
  source.type = 'video/mp4';
  video.appendChild(source);
}

window.addEventListener('DOMContentLoaded', () => {
  renderGallery();
  setupVideo();
});


