document.addEventListener('DOMContentLoaded', () => {
    // URL에서 'name' 파라미터 값을 가져옵니다.
    const urlParams = new URLSearchParams(window.location.search);
    const name = urlParams.get('name');

    if (name) {
        // 페이지 제목과 헤더에 명칭을 동적으로 설정합니다.
        document.title = `${name} - 상세 모니터링`;
        
        // 예를 들어, 페이지 내 특정 요소에 명칭을 표시하고 싶을 경우:
        const titleElement = document.createElement('h2');
        titleElement.textContent = `${decodeURIComponent(name)} 발전기 상태`;
        titleElement.style.textAlign = 'center';
        titleElement.style.color = '#fff';
        titleElement.style.marginBottom = '20px';
        
        const centerPanel = document.querySelector('.center-panel');
        centerPanel.prepend(titleElement);
    }

    // 여기에 추가적인 동적 데이터 로딩 및 업데이트 로직을 구현할 수 있습니다.
    // 예: 5초마다 데이터 업데이트
    // setInterval(updateMonitoringData, 5000);
});

function updateMonitoringData() {
    // 이 함수에서 서버로부터 최신 데이터를 fetch하여 화면의 값들을 업데이트합니다.
    console.log('데이터를 업데이트합니다...');
    
    // 예시: 랜덤 값으로 전압 업데이트
    const voltageElements = document.querySelectorAll('.status-grid .value');
    voltageElements.forEach(el => {
        if (el.textContent.includes('V')) {
            const newValue = (Math.random() * 10).toFixed(1);
            el.textContent = `${newValue} V`;
        }
    });
}
