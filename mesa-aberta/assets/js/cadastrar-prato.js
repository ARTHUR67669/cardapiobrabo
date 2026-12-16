document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('dish-form');
  const feedback = document.getElementById('save-feedback');
  const photoInput = document.getElementById('dish-photo');
  const photoPreview = document.getElementById('photo-preview');
  const photoPlaceholder = document.getElementById('photo-placeholder');

  if (photoInput && photoPreview && photoPlaceholder) {
    photoInput.addEventListener('change', (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        photoPreview.src = loadEvent.target.result;
        photoPreview.hidden = false;
        photoPlaceholder.hidden = true;
      };
      reader.readAsDataURL(file);
    });
  }

  if (form && feedback) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      feedback.hidden = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
