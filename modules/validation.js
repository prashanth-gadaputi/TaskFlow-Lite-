export function validateTaskInput(text) {
if (text.trim() === '') {
return 'Task cannot be empty';
}
if (text.length > 60) {
return 'Maximum 60 characters allowed';
}
return '';
}