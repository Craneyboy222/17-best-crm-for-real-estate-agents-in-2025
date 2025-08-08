export function showLoader() {
  document.getElementById('loader')?.classList.remove('hidden');
}

export function hideLoader() {
  document.getElementById('loader')?.classList.add('hidden');
}

export function showToast(message: string, type: 'success' | 'error') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerText = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}