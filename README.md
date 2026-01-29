# 🏠 Joy Homes - Landing Page Quỹ Căn

Website landing page hiển thị quỹ căn các dự án bất động sản của Joy Homes, tích hợp dữ liệu trực tiếp từ Google Sheets.

## ✨ Tính Năng

- ✅ Logo Joy Homes ở giữa trang
- ✅ Tabs chuyển đổi giữa các dự án
- ✅ Hiển thị bảng quỹ căn từ Google Sheets
- ✅ Tìm kiếm và lọc căn hộ
- ✅ Thông tin văn phòng và liên hệ
- ✅ Responsive design (hoạt động tốt trên mobile)
- ✅ Giao diện đẹp mắt, chuyên nghiệp

## 📋 Yêu Cầu

- Trình duyệt web hiện đại (Chrome, Firefox, Safari, Edge)
- Tài khoản Google để sử dụng Google Sheets API
- Google Sheets với dữ liệu quỹ căn

## 🚀 Cài Đặt và Sử Dụng

### Bước 1: Chuẩn bị Google Sheets

1. Tạo một Google Sheet mới cho mỗi dự án
2. Cấu trúc bảng nên có dòng đầu tiên là tiêu đề cột, ví dụ:

```
| Mã Căn | Giá Gốc | Giá CK | Giá TT1 | Giá TT2 | Hành Động | Diện Tích | Loại | Vị Trí | Hướng | Tầng | Trạng Thái | Bàn Giao |
```

3. Nhập dữ liệu quỹ căn vào các dòng tiếp theo
4. Lưu ID của Google Sheet (lấy từ URL)
   - URL dạng: `https://docs.google.com/spreadsheets/d/[SHEET_ID]/edit`
   - Copy phần `[SHEET_ID]`

### Bước 2: Tạo Google API Key

1. Truy cập [Google Cloud Console](https://console.cloud.google.com/)
2. Tạo project mới hoặc chọn project có sẵn
3. Bật Google Sheets API:
   - Vào **APIs & Services** > **Library**
   - Tìm "Google Sheets API"
   - Click **Enable**
4. Tạo API Key:
   - Vào **APIs & Services** > **Credentials**
   - Click **Create Credentials** > **API Key**
   - Copy API Key vừa tạo
5. Cấu hình restrictions (khuyến nghị):
   - Click vào API Key vừa tạo
   - Chọn **HTTP referrers** và thêm domain của bạn
   - Chọn **Restrict key** và chỉ chọn **Google Sheets API**

### Bước 3: Chia sẻ Google Sheets

1. Mở Google Sheet cần chia sẻ
2. Click **Share** ở góc trên bên phải
3. Chọn **Anyone with the link** > **Viewer**
4. Click **Done**

### Bước 4: Cấu hình Website

Mở file `script.js` và cập nhật thông tin:

```javascript
// 1. Cập nhật API Key
const GOOGLE_API_KEY = 'YOUR_GOOGLE_API_KEY_HERE'; // Thay bằng API key của bạn

// 2. Cập nhật thông tin dự án
const PROJECTS_CONFIG = {
    'ten-du-an-viet-lien': {
        name: 'Tên Dự Án Hiển Thị',
        sheetId: 'ID_GOOGLE_SHEET_CUA_DU_AN', // Thay bằng Sheet ID
        sheetName: 'Sheet1', // Tên sheet (mặc định là Sheet1)
        contacts: [
            {
                title: 'GĐDA Họ Tên',
                phone: '0123456789',
                email: 'email@joyhomes.com.vn'
            }
        ]
    },
    
    // Thêm các dự án khác tương tự...
};
```

### Bước 5: Chạy Website

1. Mở file `index.html` bằng trình duyệt
2. Hoặc sử dụng Live Server trong VS Code
3. Hoặc deploy lên hosting (Netlify, Vercel, GitHub Pages, v.v.)

## 📂 Cấu Trúc File

```
landingpagequycan/
├── index.html          # File HTML chính
├── styles.css          # File CSS styling
├── script.js           # File JavaScript logic
└── README.md           # File hướng dẫn này
```

## 🎨 Tùy Chỉnh

### Thay đổi màu sắc

Mở `styles.css` và chỉnh sửa các biến màu:

```css
/* Gradient chính */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Màu header */
background: linear-gradient(to right, #1a1a2e, #16213e);
```

### Thêm/Xóa Dự Án

Trong `script.js`, thêm hoặc xóa object trong `PROJECTS_CONFIG`:

```javascript
'du-an-moi': {
    name: 'Tên Dự Án Mới',
    sheetId: 'SHEET_ID_MOI',
    sheetName: 'Sheet1',
    contacts: [...]
}
```

### Thay đổi thông tin văn phòng

Mở `index.html` và tìm section `.offices-section`, cập nhật thông tin:

```html
<li><strong>Văn phòng chính:</strong> Địa chỉ mới</li>
```

## 🔧 Xử Lý Lỗi

### Lỗi: "API key not valid"

- Kiểm tra API key đã nhập đúng chưa
- Kiểm tra đã bật Google Sheets API chưa
- Kiểm tra restrictions của API key

### Lỗi: "The caller does not have permission"

- Kiểm tra Google Sheet đã được chia sẻ công khai chưa
- Đảm bảo chọn "Anyone with the link can view"

### Lỗi: "Unable to parse range"

- Kiểm tra tên sheet (sheetName) có đúng không
- Mặc định là "Sheet1", nếu đổi tên sheet thì cần cập nhật

### Không hiển thị dữ liệu

- Mở Developer Tools (F12) > Console để xem lỗi
- Kiểm tra Sheet ID có đúng không
- Kiểm tra định dạng dữ liệu trong Google Sheet

## 📱 Responsive Design

Website tự động điều chỉnh cho các kích thước màn hình:

- Desktop: Hiển thị đầy đủ
- Tablet: Tối ưu layout
- Mobile: Navigation dạng scroll, table responsive

## 🌐 Deploy

### Deploy lên Netlify

1. Tạo tài khoản trên [Netlify](https://www.netlify.com/)
2. Kéo thả thư mục vào Netlify
3. Website sẽ được deploy tự động

### Deploy lên GitHub Pages

1. Push code lên GitHub repository
2. Vào Settings > Pages
3. Chọn branch và folder
4. Save và đợi deploy

### Deploy lên Vercel

1. Tạo tài khoản trên [Vercel](https://vercel.com/)
2. Import repository hoặc kéo thả thư mục
3. Deploy tự động

## 💡 Mẹo Sử Dụng

1. **Cập nhật dữ liệu**: Chỉ cần cập nhật Google Sheet, website tự động lấy dữ liệu mới khi reload
2. **Nhiều dự án**: Có thể thêm không giới hạn số lượng dự án
3. **Tìm kiếm**: Người dùng có thể tìm kiếm theo bất kỳ thông tin nào trong bảng
4. **SEO**: Có thể thêm meta tags trong `<head>` để tối ưu SEO

## 🔒 Bảo Mật

- API Key nên được restrict theo domain
- Chỉ cho phép access từ domain của bạn
- Không public API key lên GitHub public repository
- Sử dụng environment variables nếu có backend

## 📞 Hỗ Trợ

Nếu gặp vấn đề, vui lòng:

1. Kiểm tra Console log (F12) để xem lỗi
2. Đọc lại hướng dẫn từng bước
3. Kiểm tra Google Sheets API documentation

## 📄 License

Copyright © 2026 Joy Homes. All rights reserved.

---

**Lưu ý quan trọng:** 

- Website này sử dụng Google Sheets API miễn phí
- Giới hạn: 100 requests/100 seconds/user
- Nếu traffic cao, nên cache dữ liệu hoặc chuyển sang backend solution
