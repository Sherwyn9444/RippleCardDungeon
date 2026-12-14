/**
 * Validation rules helper functions
 */

const Rules = {
    required: value => !!value || 'Required.',
    minLength: min => value =>
        (value && value.length >= min) || `Minimum length is ${min} characters.`,
    maxLength: max => value =>
        (value && value.length <= max) || `Maximum length is ${max} characters.`,
    email: value =>
        (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) || 'Invalid email address.',
    numeric: value =>
        (!isNaN(parseFloat(value)) && isFinite(value)) || 'Must be a number.',
    sameAs: (otherValue, fieldName = 'fields') => value =>
        value === otherValue || `Values do not match ${fieldName}.`,
};

export default Rules;