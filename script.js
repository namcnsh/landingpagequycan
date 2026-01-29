// ============================================================================
// CẤU HÌNH CÁC DỰ ÁN - THAY ĐỔI THÔNG TIN TẠI ĐÂY
// ============================================================================

const PROJECTS_CONFIG = {
    // Dự án 1
    'lumiere-essence-peak': {
        name: 'Lumiere Essence Peak',
        sheetId: '1Rfnb0HpGxQUFWl12xeG7AbddCxzFbZ1cDop7XFjl36o', // ID của Google Sheet (lấy từ URL)
        sheetName: 'Trang tính1', // Tên sheet trong file - không có khoảng trắng
        contacts: [
            {
                title: 'GĐDA Minh Ngọc',
                phone: '0934466689',
                email: 'minhngoc@joyhomes.com.vn'
            },
            {
                title: 'Admin Quế Lâm',
                phone: '0845.29.2001',
                email: 'quelam@joyhomes.com.vn'
            }
        ]
    },
    
    // Dự án 2
    'alumi-alluvia-city': {
        name: 'Alumi Alluvia City',
        sheetId: 'YOUR_GOOGLE_SHEET_ID_HERE',
        sheetName: 'Sheet1',
        contacts: [
            {
                title: 'GĐDA Văn Thành',
                phone: '0975053297',
                email: 'vanthanh@joyhomes.com.vn'
            },
            {
                title: 'Admin Mỹ Linh',
                phone: '0378806751',
                email: 'mylinh@joyhomes.com.vn'
            }
        ]
    },
    
    // Dự án 3
    'the-park-land': {
        name: 'The Park Land',
        sheetId: 'YOUR_GOOGLE_SHEET_ID_HERE',
        sheetName: 'Sheet1',
        contacts: [
            {
                title: 'PGĐDA Lâm Văn Huy',
                phone: '0979.819.262',
                email: 'lamvanhuy@joyhomes.com.vn'
            },
            {
                title: 'Admin Mỹ Linh',
                phone: '0378.806.751',
                email: 'mylinh@joyhomes.com.vn'
            }
        ]
    },
    
    // Dự án 4
    'masteri-era-landmark': {
        name: 'Masteri Era Landmark',
        sheetId: 'YOUR_GOOGLE_SHEET_ID_HERE',
        sheetName: 'Sheet1',
        contacts: [
            {
                title: 'GĐDA Duy Kiên',
                phone: '0983.773.316',
                email: 'duykien@joyhomes.com.vn'
            },
            {
                title: 'Admin Quế Lâm',
                phone: '0845.29.2001',
                email: 'quelam@joyhomes.com.vn'
            }
        ]
    }
};

// Google Sheets API Key - LẤY TỪ GOOGLE CLOUD CONSOLE
const GOOGLE_API_KEY = 'AIzaSyDyALtAxUPxaFbmqI_TyLN87i6PO9ymMTQ';

// ============================================================================
// GLOBAL VARIABLES
// ============================================================================

let currentProject = null;
let allData = [];
let filteredData = [];

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    initializeTabs();
    setupSearchFilter();
});

// ============================================================================
// TAB MANAGEMENT
// ============================================================================

function initializeTabs() {
    const tabsContainer = document.getElementById('projectTabs');
    
    Object.keys(PROJECTS_CONFIG).forEach((projectKey, index) => {
        const project = PROJECTS_CONFIG[projectKey];
        const tab = document.createElement('button');
        tab.className = 'tab';
        tab.textContent = project.name;
        tab.dataset.project = projectKey;
        
        if (index === 0) {
            tab.classList.add('active');
            currentProject = projectKey;
        }
        
        tab.addEventListener('click', () => switchProject(projectKey));
        tabsContainer.appendChild(tab);
    });
    
    // Load first project
    if (currentProject) {
        loadProjectData(currentProject);
    }
}

function switchProject(projectKey) {
    // Update active tab
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.project === projectKey) {
            tab.classList.add('active');
        }
    });
    
    currentProject = projectKey;
    loadProjectData(projectKey);
    updateContactInfo(projectKey);
}

// ============================================================================
// DATA LOADING FROM GOOGLE SHEETS
// ============================================================================

async function loadProjectData(projectKey) {
    const project = PROJECTS_CONFIG[projectKey];
    const loading = document.getElementById('loading');
    const tableWrapper = document.getElementById('tableWrapper');
    const projectTitle = document.getElementById('projectTitle');
    
    // Show loading
    loading.style.display = 'block';
    tableWrapper.style.display = 'none';
    projectTitle.textContent = project.name;
    
    try {
        // Kiểm tra xem có API key không
        if (GOOGLE_API_KEY === 'YOUR_GOOGLE_API_KEY_HERE' || project.sheetId === 'YOUR_GOOGLE_SHEET_ID_HERE') {
            // Hiển thị dữ liệu mẫu nếu chưa cấu hình
            loadSampleData(project.name);
            return;
        }
        
        // Build Google Sheets API URL - Encode tên sheet để xử lý khoảng trắng và ký tự đặc biệt
        const encodedSheetName = encodeURIComponent(project.sheetName);
        const url = `https://sheets.googleapis.com/v4/spreadsheets/${project.sheetId}/values/${encodedSheetName}?key=${GOOGLE_API_KEY}`;
        
        console.log('Đang tải dữ liệu từ:', url);
        console.log('Sheet name:', project.sheetName);
        console.log('Encoded sheet name:', encodedSheetName);
        
        const response = await fetch(url);
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error('Lỗi API:', errorData);
            
            // Hiển thị lỗi chi tiết hơn
            if (response.status === 403) {
                throw new Error('Không có quyền truy cập. Vui lòng:\n1. Kiểm tra API Key có hợp lệ\n2. Đảm bảo Google Sheet được chia sẻ công khai (Anyone with link can view)\n3. Bật Google Sheets API trong Google Cloud Console');
            } else if (response.status === 404) {
                throw new Error('Không tìm thấy Google Sheet. Vui lòng kiểm tra Sheet ID và tên Sheet');
            } else {
                throw new Error(`Không thể tải dữ liệu từ Google Sheets (Mã lỗi: ${response.status})`);
            }
        }
        
        const data = await response.json();
        
        if (data.values && data.values.length > 0) {
            allData = data.values;
            filteredData = [...allData];
            renderTable();
        } else {
            showError('Không có dữ liệu trong bảng');
        }
        
    } catch (error) {
        console.error('Error loading data:', error);
        showError('Lỗi khi tải dữ liệu: ' + error.message);
    } finally {
        loading.style.display = 'none';
        tableWrapper.style.display = 'block';
    }
}

// ============================================================================
// TABLE RENDERING
// ============================================================================

function renderTable() {
    if (filteredData.length === 0) {
        showError('Không tìm thấy dữ liệu');
        return;
    }
    
    const table = document.getElementById('dataTable');
    const thead = table.querySelector('thead');
    const tbody = table.querySelector('tbody');
    
    // Clear existing content
    thead.innerHTML = '';
    tbody.innerHTML = '';
    
    // Create header row
    const headerRow = document.createElement('tr');
    filteredData[0].forEach(header => {
        const th = document.createElement('th');
        th.textContent = header;
        headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    
    // Create data rows
    for (let i = 1; i < filteredData.length; i++) {
        const tr = document.createElement('tr');
        filteredData[i].forEach((cell, index) => {
            const td = document.createElement('td');
            
            // Check if this is an action column (contains button text)
            if (cell.toUpperCase() === 'XEM' || cell.toUpperCase() === 'VIEW') {
                const button = document.createElement('button');
                button.className = 'action-btn';
                button.textContent = 'XEM';
                button.addEventListener('click', () => viewDetails(filteredData[i]));
                td.appendChild(button);
            } else {
                td.textContent = cell;
            }
            
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    }
}

// ============================================================================
// SEARCH FILTER
// ============================================================================

function setupSearchFilter() {
    const searchInput = document.getElementById('searchInput');
    
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            filteredData = [...allData];
        } else {
            // Keep header row and filter data rows
            filteredData = [allData[0]];
            for (let i = 1; i < allData.length; i++) {
                const row = allData[i];
                const rowText = row.join(' ').toLowerCase();
                if (rowText.includes(searchTerm)) {
                    filteredData.push(row);
                }
            }
        }
        
        renderTable();
    });
}

// ============================================================================
// CONTACT INFORMATION
// ============================================================================

function updateContactInfo(projectKey) {
    const project = PROJECTS_CONFIG[projectKey];
    const contactsContainer = document.getElementById('projectContacts');
    
    contactsContainer.innerHTML = '';
    
    const projectContactDiv = document.createElement('div');
    projectContactDiv.className = 'contact-item';
    
    const projectTitle = document.createElement('h5');
    projectTitle.textContent = `📌 Dự án ${project.name}`;
    projectContactDiv.appendChild(projectTitle);
    
    project.contacts.forEach(contact => {
        const contactP = document.createElement('p');
        contactP.innerHTML = `
            <strong>${contact.title}:</strong> 
            <a href="tel:${contact.phone}">${contact.phone}</a>
            ${contact.email ? `| <a href="mailto:${contact.email}">${contact.email}</a>` : ''}
        `;
        projectContactDiv.appendChild(contactP);
    });
    
    contactsContainer.appendChild(projectContactDiv);
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

function viewDetails(rowData) {
    // Tạo thông tin chi tiết căn hộ
    const details = rowData.join('\n');
    alert('Chi tiết căn hộ:\n\n' + details);
    
    // Có thể thay thế bằng modal hoặc trang chi tiết
}

function showError(message) {
    const tableWrapper = document.getElementById('tableWrapper');
    tableWrapper.style.display = 'block';
    
    const table = document.getElementById('dataTable');
    table.innerHTML = `
        <thead><tr><th>Thông báo</th></tr></thead>
        <tbody>
            <tr>
                <td style="text-align: center; padding: 40px; color: #dc3545;">
                    ⚠️ ${message}
                </td>
            </tr>
        </tbody>
    `;
}

function loadSampleData(projectName) {
    // Dữ liệu mẫu để demo
    allData = [
        ['Mã Căn', 'Giá Gốc (Tỷ)', 'Giá CK (Tỷ)', 'Giá TT1 (Tỷ)', 'Giá TT2 (Tỷ)', 'Hành Động', 'Diện Tích (m²)', 'Loại', 'Vị Trí', 'Hướng', 'Tầng', 'Trạng Thái', 'Bàn Giao'],
        ['A-01-01', '8.5', '7.2', '7.8', '8.4', 'XEM', '65.5', '2PN', 'Nội Khu', 'ĐN', '10', 'Còn Trống', 'Q2/2026'],
        ['A-01-02', '9.2', '7.8', '8.5', '9.1', 'XEM', '72.3', '2PN', 'Ngoại Khu', 'TB', '10', 'Còn Trống', 'Q2/2026'],
        ['A-02-01', '12.5', '10.6', '11.5', '12.4', 'XEM', '95.8', '3PN', 'Nội Khu', 'ĐN-TB', '15', 'Còn Trống', 'Q3/2026'],
        ['A-02-03', '6.8', '5.8', '6.3', '6.7', 'XEM', '45.2', '1PN', 'Ngoại Khu', 'TN', '8', 'Còn Trống', 'Q1/2026'],
        ['B-03-05', '15.2', '12.9', '14.0', '15.1', 'XEM', '108.5', '3PN', 'Nội Khu', 'ĐB', '20', 'Đã Giữ Chỗ', 'Q4/2026']
    ];
    
    filteredData = [...allData];
    renderTable();
    
    document.getElementById('loading').style.display = 'none';
    document.getElementById('tableWrapper').style.display = 'block';
    
    // Show warning message
    const tableWrapper = document.getElementById('tableWrapper');
    const warningDiv = document.createElement('div');
    warningDiv.style.cssText = 'background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin-bottom: 20px; border-radius: 5px;';
    warningDiv.innerHTML = `
        <p style="color: #856404; margin: 0;">
            <strong>⚠️ Đang hiển thị dữ liệu mẫu</strong><br>
            Vui lòng cấu hình Google Sheets API key và Sheet ID trong file script.js để hiển thị dữ liệu thực.
        </p>
    `;
    tableWrapper.insertBefore(warningDiv, tableWrapper.firstChild);
}

// ============================================================================
// EXPORT FUNCTIONS (Optional - for future use)
// ============================================================================

function exportToCSV() {
    if (filteredData.length === 0) return;
    
    let csv = '';
    filteredData.forEach(row => {
        csv += row.join(',') + '\n';
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${PROJECTS_CONFIG[currentProject].name}_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
}

function printTable() {
    window.print();
}
