export function serializeForm(formElement: HTMLFormElement): any {
  const formData = new FormData(formElement);
  const data: any = {};
  formData.forEach((value, key) => {
    data[key] = value;
  });
  return data;
}

export function validateForm(formElement: HTMLFormElement): boolean {
  const inputs = formElement.querySelectorAll('input, textarea, select');
  let valid = true;
  inputs.forEach(input => {
    if (!input.checkValidity()) {
      valid = false;
      input.classList.add('invalid');
    } else {
      input.classList.remove('invalid');
    }
  });
  return valid;
}