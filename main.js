document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const rememberCheckbox = document.getElementById('remember');
    const togglePassword = document.querySelector('.toggle-password');
    const adminLoginButton = document.querySelector('.btn-admin');

    // 비밀번호 보이기/숨기기 토글
    togglePassword.addEventListener('click', function () {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.querySelector('i').classList.toggle('fa-eye');
        this.querySelector('i').classList.toggle('fa-eye-slash');
    });

    // 저장된 ID 불러오기
    if (localStorage.getItem('rememberedUsername')) {
        usernameInput.value = localStorage.getItem('rememberedUsername');
        rememberCheckbox.checked = true;
    }

    // ID 저장 체크박스 이벤트
    rememberCheckbox.addEventListener('change', function() {
        if (this.checked) {
            localStorage.setItem('rememberedUsername', usernameInput.value);
        } else {
            localStorage.removeItem('rememberedUsername');
        }
    });

    // ID 입력 시 로컬 스토리지 업데이트
    usernameInput.addEventListener('input', function() {
        if (rememberCheckbox.checked) {
            localStorage.setItem('rememberedUsername', this.value);
        }
    });

    // 관리자 로그인 버튼 클릭 이벤트
    adminLoginButton.addEventListener('click', function(e) {
        e.preventDefault(); // 폼 자동 제출 방지

        const username = usernameInput.value;
        const password = passwordInput.value;

        if (username === 'admin' && password === '1234') {
            alert('관리자님, 환영합니다!');
            window.location.href = './admin.html';
        } else {
            alert('아이디 또는 비밀번호가 일치하지 않습니다.');
        }
    });

    // (선택) 일반 사용자 로그인 폼 제출 시 이벤트
    loginForm.addEventListener('submit', function(e) {
        // 일반 사용자 로그인 로직 추가 (예: detail.html로 이동)
        e.preventDefault();
        // 이 부분은 실제 사용자 인증 로직으로 대체되어야 합니다.
        alert('사용자님, 환영합니다!');
        window.location.href = './detail.html';
    });

});
