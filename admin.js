document.addEventListener('DOMContentLoaded', () => {
    const addUserForm = document.getElementById('addUserForm');
    const userList = document.getElementById('userList');
    const userCount = document.getElementById('userCount');
    const maxUsers = 50;

    let users = [];

    // 사용자 추가 이벤트 리스너
    addUserForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (users.length >= maxUsers) {
            alert('최대 사용자 수(50명)에 도달했습니다. 더 이상 추가할 수 없습니다.');
            return;
        }

        const newUser = {
            name: document.getElementById('name').value,
            id: document.getElementById('newId').value,
            pw: document.getElementById('newPw').value, // 실제 앱에서는 비밀번호를 이렇게 처리하면 안 됩니다.
            ip: document.getElementById('ip').value,
            notes: document.getElementById('notes').value
        };

        users.push(newUser);
        renderUserList();
        addUserForm.reset();
    });

    // 사용자 목록 렌더링 함수
    function renderUserList() {
        userList.innerHTML = ''; // 목록 초기화
        users.forEach((user, index) => {
            const tr = document.createElement('tr');
            // 명칭을 클릭하면 detail.html로 이동하도록 링크 추가
            tr.innerHTML = `
                <td><a href="detail.html?name=${encodeURIComponent(user.name)}">${user.name}</a></td>
                <td>${user.id}</td>
                <td>${user.ip}</td>
                <td>${user.notes}</td>
                <td class="action-buttons">
                    <button class="btn-action btn-edit" data-index="${index}">수정</button>
                    <button class="btn-action btn-delete" data-index="${index}">삭제</button>
                </td>
            `;
            userList.appendChild(tr);
        });
        updateUserCount();
    }

    // 사용자 수 업데이트 함수
    function updateUserCount() {
        userCount.textContent = users.length;
    }

    // 수정 및 삭제 버튼 이벤트 리스너 (이벤트 위임 사용)
    userList.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            // 링크 클릭은 기본 동작(페이지 이동)을 따르도록 여기서 처리하지 않음
            return;
        }

        const targetButton = e.target.closest('.btn-action');
        if (!targetButton) return;

        const index = targetButton.dataset.index;

        if (targetButton.classList.contains('btn-delete')) {
            e.preventDefault();
            if (confirm(`'${users[index].name}' 사용자를 정말 삭제하시겠습니까?`)) {
                users.splice(index, 1);
                renderUserList();
            }
        }

        if (targetButton.classList.contains('btn-edit')) {
            e.preventDefault();
            editUser(index);
        }
    });

    // 사용자 수정 함수
    function editUser(index) {
        const user = users[index];
        // 간단한 prompt 대신 모달 창이나 인라인 편집 사용을 권장합니다.
        const newName = prompt('새 명칭을 입력하세요:', user.name);
        const newIp = prompt('새 IP 주소를 입력하세요:', user.ip);
        const newNotes = prompt('새 기타사항을 입력하세요:', user.notes);

        if (newName !== null) users[index].name = newName;
        if (newIp !== null) users[index].ip = newIp;
        if (newNotes !== null) users[index].notes = newNotes;

        renderUserList();
    }

    // 초기 사용자 목록 렌더링 (예시 데이터 추가)
    users.push({name: '본사 서버', id: 'server1', ip: '192.168.0.1', notes: '주 서버'});
    users.push({name: '지사 발전기', id: 'gen2', ip: '10.0.0.5', notes: '비상용'});
    renderUserList();
});
