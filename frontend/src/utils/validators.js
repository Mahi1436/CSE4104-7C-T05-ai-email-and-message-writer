export const MAX_INPUT_LENGTH = 1000;

export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export function validateRegister(form) {
  const errors = {};
  const name = form.fullName.trim();
  if (!name) errors.fullName = 'Full name is required';
  else if (name.length < 2) errors.fullName = 'Full name must be at least 2 characters';
  else if (name.length > 60) errors.fullName = 'Full name must be 60 characters or less';

  if (!form.email.trim()) errors.email = 'Email is required';
  else if (!isEmail(form.email)) errors.email = 'Please enter a valid email address';

  if (!form.password) errors.password = 'Password is required';
  else if (form.password.length < 8) errors.password = 'Password must be at least 8 characters';
  else if (!/[A-Za-z]/.test(form.password) || !/\d/.test(form.password))
    errors.password = 'Use both letters and numbers';

  if (!form.confirmPassword) errors.confirmPassword = 'Please confirm your password';
  else if (form.confirmPassword !== form.password) errors.confirmPassword = 'Passwords do not match';

  if (!form.terms) errors.terms = 'Please accept the Terms of Use';
  return errors;
}

export function validateLogin(form) {
  const errors = {};
  if (!form.email.trim()) errors.email = 'Email is required';
  else if (!isEmail(form.email)) errors.email = 'Please enter a valid email address';
  if (!form.password) errors.password = 'Password is required';
  return errors;
}

export function validateEmailOnly(email) {
  if (!email.trim()) return 'Email is required';
  if (!isEmail(email)) return 'Please enter a valid email address';
  return '';
}

export function validateText(text, label = 'This field') {
  if (!text.trim()) return `${label} cannot be empty`;
  if (text.length > MAX_INPUT_LENGTH) return `${label} must be ${MAX_INPUT_LENGTH} characters or less`;
  return '';
}

export function validateProfile(form) {
  const errors = {};
  const name = form.fullName.trim();
  if (!name) errors.fullName = 'Full name is required';
  else if (name.length < 2) errors.fullName = 'Full name must be at least 2 characters';
  if (form.phone && !/^[+\d\s-]{6,20}$/.test(form.phone.trim()))
    errors.phone = 'Use digits, +, spaces or - only';
  if (form.designation.length > 80) errors.designation = 'Maximum 80 characters';
  if (form.institution.length > 120) errors.institution = 'Maximum 120 characters';
  if (form.idNumber.length > 30) errors.idNumber = 'Maximum 30 characters';
  return errors;
}

// Returns a score from 0 to 4 and a label for the strength bar.
export function passwordStrength(password) {
  if (!password) return { score: 0, label: '' };
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Za-z]/.test(password) && /\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  if (password.length >= 12) score += 1;
  const labels = ['Too short', 'Weak password. Add numbers and a symbol.', 'Fair password. Add a symbol.', 'Good password.', 'Strong password.'];
  return { score, label: labels[score] };
}
