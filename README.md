# crab-mascot

<img width="600" alt="A pixel crab typing on its laptop while a developer cracks a whip, on top of the prompt box" src="assets/demo.svg" />

Một chú cua pixel và một anh Dev cầm roi, đứng trên khung chat của Claude Code. Claude làm việc thì cua gõ máy, Dev quất roi.

*A pixel crab and a developer with a whip that stand on the Claude Code Desktop prompt box.*

**Mục lục:** [Cài đặt](#cài-đặt-làm-một-lần) · [Cách chơi](#cách-chơi) · [Cập nhật và gỡ](#cập-nhật-và-gỡ) · [Gặp lỗi](#gặp-lỗi)

---

## Trước khi bắt đầu

- Máy tính **Windows**.
- Đã cài **app Claude** và đăng nhập, có tab **Code**.
- Khoảng 5 phút. Không cần biết lập trình, không cần quyền admin để cài con cua.

Có hai nơi để gõ, đừng nhầm:

| Nơi gõ | Nhận ra | Dùng để |
| --- | --- | --- |
| **Terminal** (PowerShell) | Cửa sổ nền tối, dòng bắt đầu bằng `PS C:\...>` | Cài đặt (bước 1 đến 5) |
| **Khung chat** của app Claude | Ô trắng có chữ "Nhập / để xem lệnh" | Sử dụng |

> Các hình bên dưới là **hình minh họa**. Chữ trên máy bạn có thể khác một chút.

**Mở Terminal:** bấm phím **Windows**, gõ `PowerShell`, rồi nhấn **Enter**.

**Dán lệnh:** bấm nút sao chép ở góc phải ô lệnh, sang cửa sổ PowerShell, **chuột phải** để dán, rồi nhấn **Enter**.

---

## Cài đặt (làm một lần)

### Bước 1. Kiểm tra Claude Code

Dán vào **Terminal**:

```powershell
claude --version
```

Thấy một dãy số là được, sang bước 2.

<img width="640" alt="Terminal hiện số phiên bản của Claude Code" src="assets/guide/1-claude.svg" />

**Nếu hiện chữ đỏ "not recognized"** thì máy chưa có. Dán lệnh dưới đây, đợi cài xong (nếu được hỏi đồng ý điều khoản, gõ `Y` rồi Enter), **đóng PowerShell, mở lại**, rồi làm lại bước 1.

```powershell
winget install Anthropic.ClaudeCode
```

<img width="640" alt="Terminal cài Claude Code bằng winget" src="assets/guide/1-claude-install.svg" />

### Bước 2. Kiểm tra Git

Git là công cụ để tải con cua về. Dán vào **Terminal**:

```powershell
git --version
```

<img width="640" alt="Terminal hiện số phiên bản của Git" src="assets/guide/2-git.svg" />

**Nếu hiện chữ đỏ "not recognized"** thì dán lệnh dưới đây, đợi cài xong, **đóng PowerShell, mở lại**, rồi làm lại bước 2.

```powershell
winget install Git.Git
```

<img width="640" alt="Terminal cài Git bằng winget" src="assets/guide/2-git-install.svg" />

### Bước 3. Thêm kho chứa con cua

Dán vào **Terminal**:

```powershell
claude plugin marketplace add NhutTran-Nik/crab-mascot
```

Đợi đến khi có dấu ✔.

<img width="640" alt="Terminal báo đã thêm kho nik-mods" src="assets/guide/3-add.svg" />

### Bước 4. Cài con cua

Dán vào **Terminal**:

```powershell
claude plugin install crab-mascot@nik-mods --scope user
```

<img width="640" alt="Terminal báo đã cài crab-mascot" src="assets/guide/4-install.svg" />

### Bước 5. Thoát hẳn app Claude rồi mở lại

Bấm dấu ✕ **chưa** phải là thoát. Làm như hình:

<img width="640" alt="Chuột phải biểu tượng Claude ở khay hệ thống rồi chọn Quit" src="assets/guide/5-quit.svg" />

Không thấy biểu tượng thì bấm mũi tên **⌃** ở góc dưới bên phải để hiện thêm.

### Bước 6. Kiểm tra

Mở lại app, vào tab **Code**, mở một phiên mới. Nhìn lên **khung chat**:

<img width="640" alt="Cua và Dev đứng trên khung chat" src="assets/guide/6-see.svg" />

---

## Cách chơi

Từ đây mọi thao tác đều ở trong app Claude, không cần Terminal nữa.

**Giao việc cho Claude:** gõ vào **khung chat** rồi nhấn Enter.

<img width="640" alt="Claude làm việc thì cua gõ máy và Dev quất roi" src="assets/guide/7-work.svg" />

Claude làm xong, cua cất laptop và nhảy mừng.

**Nhấp vào con cua:**

<img width="640" alt="Nhấp vào cua thì cua lấy laptop ra gõ" src="assets/guide/8-click-crab.svg" />

**Nhấp vào Dev:**

<img width="640" alt="Nhấp vào Dev thì Dev quất roi một lần" src="assets/guide/8-click-dev.svg" />

**Đổi chỗ đứng:**

<img width="640" alt="Nhấn giữ chuột và kéo sang trái hoặc phải" src="assets/guide/9-drag.svg" />

Vị trí được nhớ cho lần sau.

---

## Cập nhật và gỡ

**Lên bản mới:** dán lần lượt từng dòng vào **Terminal**, rồi thoát hẳn app và mở lại (bước 5).

```powershell
claude plugin marketplace update nik-mods
```

```powershell
claude plugin update crab-mascot@nik-mods
```

<img width="640" alt="Terminal cập nhật crab-mascot" src="assets/guide/update.svg" />

**Không muốn dùng nữa:**

```powershell
claude plugin uninstall crab-mascot@nik-mods
```

<img width="640" alt="Terminal gỡ crab-mascot" src="assets/guide/remove.svg" />

---

## Gặp lỗi

| Hiện tượng | Cách xử lý |
| --- | --- |
| `claude` hoặc `git` báo "not recognized" dù đã cài | Đóng PowerShell, mở cửa sổ mới |
| Lỗi khi thêm kho (bước 3) | Kiểm tra mạng và xem máy có vào được github.com không |
| Cài xong không thấy cua | Làm lại bước 5, và chắc chắn đang ở tab **Code** (không phải Chat hay Cowork) |
| Vẫn hiện bản cũ | Trong app, gỡ mọi `crab-mascot` khác (ví dụ trong **My Uploads**). Hai bản trùng tên thì bản này có thể bị che |
| Máy công ty không cho cài | Quản trị viên có thể đã chặn plugin; hãy hỏi bộ phận IT |
| Hình bị méo | Báo cho tác giả kèm ảnh chụp màn hình (người biết code có thể chỉnh `CELL_W`, `CELL_H` trong `hooks/size.ts`) |
