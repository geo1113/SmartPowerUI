document.addEventListener('DOMContentLoaded', function() {
    // Dummy data (replace with actual data from Modbus/TCP)
    const statsData = [
        { date: '20230606', count: 0, processed_total: 0, processed_preheat: 0, processed_other: 0, total_time: '00:00:00', preheat_hold_time: '00:00:00', avg_preheat_hold_time: '00:00:00', phone_in: 0, phone_out: 0, completed: 0, avg_completed_time: '00:00:00' },
        { date: '20230607', count: 1, processed_total: 0, processed_preheat: 0, processed_other: 0, total_time: '00:00:00', preheat_hold_time: '00:00:00', avg_preheat_hold_time: '00:00:00', phone_in: 0, phone_out: 0, completed: 0, avg_completed_time: '00:00:00' },
        { date: '20230608', count: 7, processed_total: 7, processed_preheat: 3, processed_other: 1, total_time: '21:24:41', preheat_hold_time: '06:10:37', avg_preheat_hold_time: '01:01:46', phone_in: 0, phone_out: 0, completed: 0, avg_completed_time: '00:00:00' },
        { date: '20230609', count: 2, processed_total: 0, processed_preheat: 0, processed_other: 0, total_time: '00:00:00', preheat_hold_time: '00:00:00', avg_preheat_hold_time: '00:00:00', phone_in: 0, phone_out: 0, completed: 0, avg_completed_time: '00:00:00' },
        { date: '20230610', count: 0, processed_total: 0, processed_preheat: 0, processed_other: 0, total_time: '00:00:00', preheat_hold_time: '00:00:00', avg_preheat_hold_time: '00:00:00', phone_in: 0, phone_out: 0, completed: 0, avg_completed_time: '00:00:00' },
        { date: '20230611', count: 0, processed_total: 0, processed_preheat: 0, processed_other: 0, total_time: '00:00:00', preheat_hold_time: '00:00:00', avg_preheat_hold_time: '00:00:00', phone_in: 0, phone_out: 0, completed: 0, avg_completed_time: '00:00:00' },
        { date: '20230612', count: 4, processed_total: 9, processed_preheat: 0, processed_other: 0, total_time: '537:46:05', preheat_hold_time: '537:46:05', avg_preheat_hold_time: '59:45:07', phone_in: 0, phone_out: 0, completed: 0, avg_completed_time: '00:00:00' },
    ];

    const tableBody = document.querySelector('#stats-table tbody');
    const tableFoot = document.querySelector('#stats-table tfoot');

    let totalCount = 0, totalProcessed = 0, totalPreheat = 0, totalOther = 0;
    // Note: Time calculations would require a proper time library for accuracy

    statsData.forEach(data => {
        const row = tableBody.insertRow();
        Object.values(data).forEach(text => {
            const cell = row.insertCell();
            cell.textContent = text;
        });
        totalCount += data.count;
        totalProcessed += data.processed_total;
        totalPreheat += data.processed_preheat;
        totalOther += data.processed_other;
    });

    const footerRow = tableFoot.insertRow();
    footerRow.innerHTML = `
        <td colspan="1">전체</td>
        <td>${totalCount}</td>
        <td>${totalProcessed}</td>
        <td>${totalPreheat}</td>
        <td>${totalOther}</td>
        <td colspan="6"></td> 
    `;

    document.getElementById('download-excel').addEventListener('click', function() {
        const wb = XLSX.utils.table_to_book(document.getElementById('stats-table'), {sheet: "Statistics"});
        XLSX.writeFile(wb, 'statistics.xlsx');
    });
});
