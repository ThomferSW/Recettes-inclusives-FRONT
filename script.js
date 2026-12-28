document.addEventListener('DOMContentLoaded', () => {
    const btn = document.querySelector('.toggle-mdp');
    const input = document.getElementById('mdp');
    const eye = btn.querySelector('.eye');
    const eyeOff = btn.querySelector('.eye-off');

    btn.addEventListener('click', () => {
        if (input.type === 'password') {
            input.type = 'text';
            eyeOff.style.display = 'none';
            eye.style.display = 'block';
        } else {
            input.type = 'password';
            eye.style.display = 'none';
            eyeOff.style.display = 'block';
        }
    });
});