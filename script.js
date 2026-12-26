const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.project, .section-heading, .about-left, .about-right, .recognition-inner > *, .closing-inner > *').forEach((el) => {
  el.classList.add('reveal');
  observer.observe(el);
});


// Let visitors inspect every project visual at full size.
const projectLightbox = document.createElement('dialog');
projectLightbox.className = 'project-lightbox';
projectLightbox.setAttribute('aria-label', 'Enlarged project image');
const lightboxClose = document.createElement('button');
lightboxClose.className = 'lightbox-close';
lightboxClose.type = 'button';
lightboxClose.setAttribute('aria-label', 'Close enlarged image');
lightboxClose.textContent = 'X';
const lightboxImage = document.createElement('img');
const lightboxCaption = document.createElement('p');
lightboxCaption.className = 'lightbox-caption';
lightboxCaption.setAttribute('aria-live', 'polite');
projectLightbox.append(lightboxClose, lightboxImage, lightboxCaption);
document.body.append(projectLightbox);

function openProjectImage(frame) {
  const sourceImage = frame.querySelector('picture img, img');
  if (!sourceImage) return;
  lightboxImage.src = sourceImage.currentSrc || sourceImage.src;
  lightboxImage.alt = sourceImage.alt;
  const label = frame.querySelector('.image-tag');
  lightboxCaption.textContent = label ? label.textContent.trim() : sourceImage.alt;
  projectLightbox.showModal();
}

document.querySelectorAll('.project .project-image').forEach((frame) => {
  const image = frame.querySelector('picture img, img');
  if (!image) return;
  frame.tabIndex = 0;
  frame.setAttribute('role', 'button');
  frame.setAttribute('aria-label', `Enlarge image: ${image.alt}`);
  frame.addEventListener('click', () => openProjectImage(frame));
  frame.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openProjectImage(frame);
    }
  });
});

lightboxClose.addEventListener('click', () => projectLightbox.close());
projectLightbox.addEventListener('click', (event) => {
  if (event.target === projectLightbox) projectLightbox.close();
});
projectLightbox.addEventListener('close', () => lightboxImage.removeAttribute('src'));
