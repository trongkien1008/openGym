<div align="center">

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/hero-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="assets/readme/hero-light.png">
  <img src="assets/readme/hero-dark.png" alt="openGym: ứng dụng theo dõi tập gym do chính bạn tự host" width="100%">
</picture>
</p>

<a href="https://discord.gg/e62jY6fwVb"><img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fdiscord.com%2Fapi%2Finvites%2Fe62jY6fwVb%3Fwith_counts%3Dtrue&query=%24.approximate_member_count&suffix=%20members&label=Discord&logo=discord&logoColor=white&style=flat-square&labelColor=0c0e12&color=a3e635" alt="Discord"></a>
<a href="https://github.com/DuarteSantos8/openGym/stargazers"><img src="https://img.shields.io/github/stars/DuarteSantos8/openGym?logo=github&logoColor=white&label=stars&style=flat-square&labelColor=0c0e12&color=a3e635" alt="Stars"></a>
<a href="https://github.com/DuarteSantos8/openGym/releases"><img src="https://img.shields.io/github/v/release/DuarteSantos8/openGym?label=release&style=flat-square&labelColor=0c0e12&color=a3e635" alt="Release"></a>
<a href="https://github.com/DuarteSantos8/openGym/releases"><img src="https://img.shields.io/github/downloads/DuarteSantos8/openGym/total?label=downloads&style=flat-square&labelColor=0c0e12&color=a3e635" alt="Downloads"></a>
<a href="https://github.com/DuarteSantos8/openGym/actions/workflows/test.yml"><img src="https://img.shields.io/github/actions/workflow/status/DuarteSantos8/openGym/test.yml?branch=main&label=tests&style=flat-square&labelColor=0c0e12&color=a3e635" alt="Tests"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0-a3e635?style=flat-square&labelColor=0c0e12&color=a3e635" alt="AGPL-3.0"></a>

<a href="https://apps.apple.com/app/id6822275400"><img src="website/app-store-badge.svg" alt="Tải trên App Store" height="40"></a>
<a href="https://github.com/DuarteSantos8/openGym/releases/latest"><img src="assets/readme/badge-android.svg" alt="Tải APK cho Android" height="40"></a>
<a href="docs/SELF_HOSTING.md"><img src="assets/readme/badge-selfhost.svg" alt="Tự host bằng Docker" height="40"></a>

[Website](https://opengym.ch) · [Demo trực tiếp](https://opengym.ch/demo/) · [Lộ trình](ROADMAP.md) · [Nhật ký thay đổi](CHANGELOG.md)

</div>

> Đây là bản dịch tiếng Việt của [README.en.md](README.en.md). Nếu hai bản khác nhau, hãy lấy bản tiếng Anh làm chuẩn.

## Vì sao có openGym

Hầu hết ứng dụng tập luyện giữ dữ liệu của bạn trên máy chủ của họ, đẩy bạn sang gói đăng ký trả phí, hoặc biến mất khi công ty đóng cửa. openGym chạy trên máy của chính bạn, giữ dữ liệu trong một thư mục do bạn kiểm soát, và bạn có thể fork thoải mái. Nó vẫn hoạt động như một ứng dụng hiện đại: cài được lên màn hình chính, đăng nhập bằng passkey, dùng được khi offline, và đồng bộ giữa điện thoại với laptop.

Không cần tài khoản trên máy chủ của người khác, không đăng ký trả phí, không quảng cáo, không telemetry. Một lệnh `docker compose up` là chạy.

[Bản demo trong trình duyệt](https://opengym.ch/demo/) là ứng dụng thật với dữ liệu mẫu, nếu bạn muốn thử trước khi cài.

## Tính năng

**Lên kế hoạch**

- Mỗi ngày trong tuần một giáo án, dựa trên thư viện **hơn 5.600 bài tập** có minh họa chuyển động, tìm kiếm được và duyệt theo nhóm cơ trên sơ đồ cơ thể. Lọc theo thiết bị bạn có.
- Bốn giáo án mẫu (Push/Pull/Legs, Upper/Lower, Full Body, 5×5) được nạp thành các buổi tập bình thường, sửa được.
- Mỗi buổi trên trang Kế hoạch, và buổi hôm nay ở Trang chủ, có một sơ đồ cơ thể nhỏ tô sáng các nhóm cơ được tập, để bạn biết Leg Day là tập chân trước khi mở nó ra.
- Chuyển một buổi sang ngày khác mà không đụng đến kế hoạch tuần. Tuần bắt đầu từ Thứ Hai hoặc Chủ Nhật, tùy bạn chọn.
- Hoặc bỏ hẳn các ngày trong tuần: dùng **vòng xoay** (A, B, C, A, ...) và buổi kế tiếp đơn giản là buổi tiếp theo bạn chưa tập, dù tuần đó diễn ra thế nào.
- Superset, hiệp khởi động, drop set và rest-pause, bài tập tính giờ (plank, treo xà, mang vác), cardio theo thời gian và tốc độ, thời gian nghỉ cho từng bài, tuần giảm tải (deload) có kế hoạch.
- Bài tập của riêng bạn, kèm ảnh, GIF hoặc video ngắn của bạn. Dữ liệu vị trí được xóa ngay trên thiết bị trước khi tải lên.

**Tập luyện**

- Buổi tập có hướng dẫn: buổi hôm nay tự bắt đầu, mức tạ được điền sẵn từ lần trước, đồng hồ nghỉ chạy giữa các hiệp, và PR được phát hiện ngay khi bạn tập. Vào ngày nghỉ, ứng dụng cho biết khi nào là buổi tiếp theo.
- Màn hình tập luyện gọn gàng: một menu cho mỗi bài, số hiệp là menu của chính hiệp đó, xem dạng thẻ hoặc danh sách. Các công tắc trong Cài đặt đưa lại hàng nút cũ nếu bạn thích kiểu đó.
- Cột nỗ lực tùy chọn theo RIR hoặc RPE, tô màu, kèm một dòng giải thích dễ hiểu cho từng mức.
- Tính đĩa tạ cho đòn thẳng, đòn EZ, đòn trap bar và máy Smith, dựa trên các đĩa bạn đang có. Tập ở nhiều phòng? Mỗi phòng gym giữ riêng đĩa, tạ đơn, đòn và bộ tạ máy của nó, và điện thoại có thể chuyển sang phòng bạn vừa bước vào.
- Bài tập dùng trọng lượng cơ thể biết rằng nó không mang tải: ghi số lần, và thêm đai tạ nếu bạn dùng.
- Số lần theo từng bên cho lunge và các bài một tay, màn hình luôn sáng khi bạn tập, và cảnh báo đồng hồ nghỉ có thể nháy màn hình cho phòng gym ồn.
- Vuốt hiệp sang trái để xóa (có Hoàn tác) hoặc sang phải để sao chép. Hiệp kim tự tháp với số lần và thời gian nghỉ riêng cho từng hiệp, và một bánh xe cuộn cho mọi thời gian nghỉ tới 15 phút, hoặc không dùng đồng hồ.
- Máy đang có người dùng? Một bài dự phòng đã lên kế hoạch được thay vào chỉ với một lần chạm và giữ nguyên số hiệp, số lần của vị trí đó.
  Máy có thể mang đúng bộ tạ thật của nó, kể cả các nấc lẻ, và việc tăng tạ bám theo đó.
- Tổng khối lượng (volume) của buổi tập chạy trực tiếp ở cuối thanh tiến độ.

**Tiến bộ**

- Quy tắc tăng tạ theo từng buổi hoặc từng bài: tuyến tính, Greyskull LP, tăng kép qua một khoảng số lần hiển thị rõ, tăng bộ ba (số lần, rồi số hiệp, rồi tạ), hoặc tăng thời gian. Mỗi mục tiêu đều giải thích vì sao nó là con số đó; bỏ lỡ số lần thì không bao giờ tăng tạ, và chững lại sẽ kích hoạt giảm tải.
- 1RM ước tính cho từng bài với đường cong riêng, tỷ lệ Structural Balance (Poliquin, Thibaudeau, ATG), và bản đồ nhiệt hoạt động dài một năm.
- Bản đồ cơ có ba chế độ: khối lượng của bạn đã đi đâu, nhóm cơ nào vẫn đang hồi phục, và nhóm cơ nào đã bị bỏ quên.
- Biểu đồ cân nặng so với đường mục tiêu, kèm tốc độ thay đổi theo tuần và khoảng giảm, tăng hoặc giữ cân tùy chọn, cùng ảnh tiến trình trên dòng thời gian có thanh trượt so sánh trước/sau.
- Mức tạ theo phần trăm cân nặng cơ thể, và tổng cộng mọi thứ bạn từng nâng.
- Sửa bất kỳ buổi tập nào đã lưu sau đó, ghi lại buổi bạn đã tập trên giấy, hoặc chuyển nó sang đúng ngày. Các kỷ lục được tính lại từ lịch sử đã sửa.

**Tài khoản và dữ liệu**

- Passkey (Face ID, Touch ID, vân tay) với dữ liệu từng hồ sơ được đồng bộ giữa các thiết bị. Đăng nhập bằng mật khẩu có thể bật theo từng máy chủ; thiết bị mới được ghép bằng mã dùng một lần hoặc mã QR.
- Hai thiết bị sửa cùng lúc sẽ được gộp theo từng trường thay vì ghi đè lên nhau (xem [đồng bộ](#đồng-bộ-hoạt-động-thế-nào)).
- Nhập dữ liệu từ FitNotes, Strong, Hevy (CSV hoặc khóa API), Anneal và tệp xuất cân nặng của Apple Health. Xuất toàn bộ thành một tệp JSON, hoặc xuất buổi tập và dữ liệu cơ thể thành bảng tính (CSV).
- Chia sẻ một kế hoạch dưới dạng tệp nhỏ hoặc in ra PDF.
- Bảng quản trị tùy chọn, với đăng ký chỉ bằng lời mời và nhật ký hoạt động.
- 26 ngôn ngữ, gồm tiếng Ả Rập và Ba Tư (viết từ phải sang trái) và tiếng Trung phồn thể. Tên bài tập và hướng dẫn được dịch cho hầu hết các ngôn ngữ đó.

**Trên điện thoại và trên cổ tay**

- Ứng dụng cho iPhone, iPad và Android, dùng độc lập (không cần máy chủ, không cần tài khoản) hoặc kết nối với máy chủ của bạn. Đồng hồ nghỉ ngay trong thanh thông báo, nhắc nhở, và Health Connect hoặc Apple Health theo cả hai chiều: buổi tập đi ra, cân nặng và nhịp tim theo từng hiệp đi vào.
- Nhắc đi tập, mặc định tắt: khi bạn bước vào một phòng gym của mình, điện thoại nhắc bạn bấm Bắt đầu. Tối đa một lần mỗi ngày, không bao giờ nhắc sau khi bạn đã tập, và các phòng gym của bạn chỉ nằm trên điện thoại.
- Ứng dụng Apple Watch: đánh dấu hiệp bằng núm Digital Crown, RPE hoặc RIR ngay trên cổ tay, đếm ngược thời gian nghỉ toàn màn hình, nhịp tim theo từng hiệp, nút Khóa chống chạm nhầm núm, và các complication. Không có đồng hồ? AirPods Pro 3 đo nhịp tim trên iOS 26.
- Widget và Live Activity trên iPhone: ghi một hiệp, bỏ qua phần nghỉ hoặc nhảy sang bài kế tiếp ngay từ màn hình khóa mà không cần mở ứng dụng.

**Chỉ giữ thứ bạn dùng**

- [Mô-đun](docs/MODULES.md): bật tắt từng phần của ứng dụng trong Cài đặt → Mô-đun, từ "Chỉ tập luyện" đến "Tất cả". Cơ thể, Sức khỏe, Động lực, Coach, giao diện theo mùa và nhiều thứ khác biến mất hoàn toàn khi tắt, và không có gì bị xóa.

**Tính năng bổ sung tùy chọn, mặc định tắt**

- [Huấn luyện viên AI](docs/AI_COACH.md) soạn thảo kế hoạch cho một tuần, sau đó gợi ý thay đổi dựa trên những gì bạn đã ghi, và trả lời các câu hỏi về việc tập luyện của bạn. Bạn duyệt từng thay đổi. Nó chạy trên máy chủ của bạn, hoặc chỉ trên điện thoại, với khóa của chính bạn từ nhà cung cấp (Anthropic, OpenAI, Gemini hoặc bất kỳ endpoint nào tương thích OpenAI, kể cả Ollama).
- [Máy chủ MCP](mcp/README.md) để một trợ lý như Claude Desktop có thể trả lời câu hỏi về lịch sử tập luyện của bạn và ghi lại một buổi tập mà bạn mô tả. Chạy cục bộ; không nằm trong bản build Docker.
- [Tích hợp](docs/INTEGRATIONS.md) gom về một chỗ: Apple Health, Health Connect (Garmin, Fitbit, Withings và các hãng khác đi vào qua đó), nhập dữ liệu, và webhook có chữ ký gửi tới Home Assistant, n8n hoặc ntfy khi bạn tập xong, lập kỷ lục hoặc cân.

Danh sách đầy đủ những gì thay đổi qua từng bản phát hành nằm trong [nhật ký thay đổi](CHANGELOG.md).

## Bắt đầu nhanh

Bạn cần [Docker](https://docs.docker.com/get-docker/) có Compose.

```bash
git clone https://github.com/DuarteSantos8/openGym
cd openGym
cp .env.example .env
docker compose pull      # image dựng sẵn, amd64 + arm64 (bỏ qua nếu muốn build từ mã nguồn)
docker compose up -d
```

Mở <http://localhost:8080>, bấm **Create profile** (tạo hồ sơ) là vào được. Các minh họa chuyển động của bài tập nằm sẵn trong image, nên không cần tải thêm gì.

Để truy cập từ điện thoại bằng passkey, bạn cần HTTPS trên một tên miền; đó là thay đổi hai dòng trong `.env`. [Hướng dẫn tự host](docs/SELF_HOSTING.md) trình bày từng bước với Cloudflare Tunnel, Caddy, Traefik và nginx, và có các hướng dẫn riêng cho [HTTPS trong mạng LAN](docs/SELF_HOSTING_HTTPS.md), [Mac với Tailscale](docs/SELF_HOSTING_MAC.md) và [Kubernetes](docs/SELF_HOSTING_KUBERNETES.md).

> [!NOTE]
> Các image được phát hành từ cùng một tag lên `ghcr.io/duartesantos8/opengym-{api,web}` (thứ mà `docker-compose.yml` kéo về) và `registry.gitlab.com/duartesantos8/opengym/{api,web}`. Hãy đổi các dòng `image:` nếu bạn thích registry của GitLab, hoặc chạy `docker compose up -d --build` để build tại máy. Dù cách nào, bạn cũng không cần Node trên máy chủ.

<details>
<summary><b>Tham chiếu cấu hình</b> (tất cả qua <code>.env</code>)</summary>

| Biến | Tác dụng | Mặc định |
|---|---|---|
| `RP_ID` | Tên máy chủ mà passkey gắn vào | `localhost` |
| `ORIGIN` | URL đầy đủ nơi ứng dụng được phục vụ | `http://localhost:8080` |
| `WEB_PORT` | Cổng trên máy chủ cho giao diện web | `8080` |
| `NGINX_PORT` | Cổng mà container web lắng nghe bên trong container | `80` |
| `BACKEND` | Tên dịch vụ API mà `/api` được chuyển tiếp tới | `api` |
| `PORT` | Cổng API lắng nghe; container web chuyển tiếp tới cùng giá trị | `3000` |
| `RP_NAME` | Tên hiện trong hộp thoại passkey | `openGym` |
| `SESSION_DAYS` | Một lần đăng nhập kéo dài bao nhiêu ngày | `90` |
| `ADMIN_UIDS` | ID người dùng được vào bảng quản trị, cách nhau bằng dấu phẩy | *(không có)* |
| `FIRST_USER_ADMIN` | `1`: hồ sơ đầu tiên được tạo trên một máy chủ trống sẽ thành quản trị viên | *(tắt)* |
| `INVITE_ONLY` | Yêu cầu mã mời để tạo hồ sơ | *(tắt)* |
| `ALLOW_GUEST` | Hiện "Continue without account" (tiếp tục không cần tài khoản); `0` bắt buộc có hồ sơ | *(bật)* |
| `PASSWORD_LOGIN` | Cho phép đăng nhập bằng tên và mật khẩu bên cạnh passkey | *(tắt)* |
| `TRUST_PROXY` | Cho phép bộ giới hạn đăng nhập đọc địa chỉ máy khách từ header của proxy | `1` trong `docker-compose.yml` |
| `AUDIT_LOG` | Ghi lại các lần đăng nhập và hành động quản trị; `0` là không ghi gì | *(bật)* |
| `AUDIT_MAX` | Số sự kiện giữ trong nhật ký hoạt động; `0` là không giới hạn | `5000` |
| `AUDIT_DAYS` | Số ngày giữ trong nhật ký hoạt động; `0` là giữ tới `AUDIT_MAX` | `90` |
| `AUDIT_IP` | Ghi địa chỉ của người gọi: `off`, `net` (chỉ phần mạng) hoặc `full` | `off` |
| `ALLOWED_PRIVATE_IPS` | Các địa chỉ riêng mà endpoint push được phép phân giải tới (FakeDNS, split-horizon DNS): IP, khoảng `a-b` hoặc khối CIDR, cách nhau bằng dấu phẩy | *(không có)* |
| `INTEGRATIONS` | Các tích hợp phía máy chủ được cung cấp, cách nhau bằng dấu phẩy: `webhook` ([tích hợp](docs/INTEGRATIONS.md)) | *(không có)* |
| `INTEGRATIONS_ALLOW_LAN` | `1`: webhook được phép vào mạng nhà bạn (Home Assistant), kể cả http; không bao giờ là loopback | *(tắt)* |
| `VAPID_SUBJECT` | URL liên hệ gửi kèm thông báo đẩy | `ORIGIN` của bạn |
| `API_TARGET` | Image API cần build: `default`, hoặc `coach` kèm Claude Agent SDK và Codex CLI | `default` |
| `COACH_DISABLED` | `1` tắt huấn luyện viên AI trên toàn máy chủ | *(chưa đặt)* |
| `COACH_EFFORT` | Mức nỗ lực cho nhà cung cấp Coach Claude (Anthropic): `low`, `medium`, `high`, `xhigh` hoặc `max` | mặc định của mô hình |

Khóa thông báo đẩy được tạo ở lần chạy đầu tiên vào `./data/vapid.json`. `DATA_DIR` được cố định là `/data` bên trong container và ánh xạ tới `./data` trên máy chủ; hãy đổi volume, đừng đổi biến. [Hướng dẫn tự host](docs/SELF_HOSTING.md) trình bày chi tiết mọi tùy chọn.

</details>

## Ứng dụng điện thoại

Cùng một mã nguồn build ra các ứng dụng điện thoại bằng Capacitor. Dùng độc lập (mọi thứ nằm trên điện thoại, không cần tài khoản) hoặc kết nối với máy chủ của bạn để đồng bộ.

| | Cách tải |
|---|---|
| **iPhone và iPad**, kèm ứng dụng **Apple Watch** | [App Store](https://apps.apple.com/app/id6822275400), ở mọi quốc gia có App Store |
| **Android** | APK đã ký từ [bản phát hành mới nhất](https://github.com/DuarteSantos8/openGym/releases/latest) hoặc [opengym.ch](https://opengym.ch), có ba cỡ: **Standard** (`openGym-X.Y.Z.apk`, minh họa 180 px, khoảng 315 MB), **Plus** (`openGym-Plus-X.Y.Z.apk`, 240 px, khoảng 424 MB) và **HD** (`openGym-HD-X.Y.Z.apk`, 360 px, khoảng 760 MB). Ứng dụng tự cập nhật và giữ nguyên loại bạn đã chọn |
| **Google Play** | Đang thử nghiệm kín: Google yêu cầu 12 người thử trong 14 ngày trước khi mở cho mọi người. Tham gia [nhóm người thử](https://groups.google.com/g/opengym-testers/about), rồi [chọn tham gia](https://play.google.com/apps/testing/ch.duartesantos.opengym). Nó cài đè lên APK và giữ nguyên dữ liệu của bạn |
| **Đồng hồ Wear OS** (beta) | Đi kèm với đợt thử nghiệm trên Google Play: khi Google duyệt xong phần đồng hồ, "openGym Beta" sẽ xuất hiện trong Play Store trên Galaxy Watch, Pixel Watch và các đồng hồ khác. Chi tiết: [docs/WEAR_OS.md](docs/WEAR_OS.md) |

Mỗi APK đều có tệp `.sha256` đi kèm. APK và ứng dụng Play dùng chung một khóa ký, nên bạn có thể chuyển qua lại giữa chúng (hoặc giữa Standard, Plus và HD) mà không mất dữ liệu. Chi tiết, cách tự build và cách kết nối với máy chủ của bạn: [docs/MOBILE.md](docs/MOBILE.md).

## Cách hoạt động

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/diagrams/architecture-dark.png">
  <img src="docs/diagrams/architecture.png" alt="Kiến trúc: điện thoại nói chuyện HTTPS với nginx (web), nginx phục vụ ứng dụng và chuyển tiếp /api tới api Node; api lưu JSON trong ./data. Media bài tập nằm trong image web; huấn luyện viên AI và máy chủ MCP là tùy chọn." width="520">
</picture>
</p>

- **`frontend/`** dùng React 19 và Vite (React Router, Zustand), được build thành tệp tĩnh bên trong Docker.
- **`api/`** là `node:http` thuần với ba phụ thuộc: `@simplewebauthn/server` cho passkey, `web-push` cho thông báo và `undici` cho các lời gọi tới nhà cung cấp của huấn luyện viên AI. Mọi thứ được lưu dưới dạng JSON trong `./data`.
- **`web/`** build frontend và phục vụ bằng nginx, chuyển tiếp `/api` để toàn bộ ứng dụng nằm trên một origin, điều mà passkey yêu cầu.

[Tổng quan kiến trúc](docs/ARCHITECTURE.md) có bản đầy đủ hơn, kèm sơ đồ về frontend, đồng bộ, media bài tập và đồng hồ.

Logic tập luyện (quy tắc tăng tạ, 1RM, cách đọc lại một buổi đã ghi) nằm trong các hàm thuần dưới `frontend/src/lib/`, có test đặt cạnh. API HTTP được mô tả bằng tệp OpenAPI trong [`api/openapi.yaml`](api/openapi.yaml), xem được tại [opengym.ch/api.html](https://opengym.ch/api.html).

### Đồng bộ hoạt động thế nào

Dữ liệu của mỗi hồ sơ là một tài liệu có số phiên bản (revision) trên máy chủ. Một thiết bị gửi phiên bản nó thấy lần cuối cùng với các thay đổi của nó; nếu thiết bị khác đã ghi xen giữa, máy chủ từ chối và trả về tài liệu hiện tại để thiết bị gộp rồi thử lại. Mỗi thay đổi mang một dấu thời gian riêng, nhỏ tới từng cài đặt hoặc từng trường của buổi tập, nên phép gộp giữ lại chỉnh sửa mới nhất của từng mục và một thao tác xóa vẫn là đã xóa.

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/diagrams/sync-dark.png">
  <img src="docs/diagrams/sync.png" alt="Đồng bộ: một thiết bị lưu kèm phiên bản nó thấy lần cuối; nếu thiết bị khác đã ghi xen giữa, máy chủ trả 409 cùng tài liệu hiện tại, thiết bị gộp rồi lưu lại." width="560">
</picture>
</p>

Không có gì chưa tới được máy chủ bị bỏ đi khi ngắt kết nối hoặc đăng xuất, và ứng dụng hiện một biểu ngữ mỗi khi nó đang làm việc offline.

### Dữ liệu của bạn

Mọi thứ nằm trong `./data` trên máy chủ của bạn:

| Tệp | Nội dung |
|---|---|
| `db.json` | Hồ sơ và dữ liệu công khai của passkey |
| `db.json.bak` | Bản sao của `db.json` tốt gần nhất, dùng nếu không đọc được tệp chính |
| `state-<user>.json` | Kế hoạch, buổi tập, cân nặng và cài đặt của từng người dùng |
| `audit.log` | Nhật ký hoạt động quản trị (không có địa chỉ IP trừ khi bạn bật) |
| `secret` | Khóa ký cookie phiên |

Sao lưu `./data` là bạn đã sao lưu mọi thứ. Khóa riêng của passkey không bao giờ tới máy chủ; chúng nằm trong phần cứng bảo mật của điện thoại hoặc trình quản lý mật khẩu của bạn.

## Tài liệu

[Mục lục tài liệu](docs/README.md) sắp xếp mọi hướng dẫn theo đối tượng sử dụng. Những tài liệu hay dùng nhất:

| Tôi muốn | Đọc |
|---|---|
| Có câu trả lời nhanh | [FAQ](docs/FAQ.md) |
| Dựng máy chủ của riêng mình | [Tự host](docs/SELF_HOSTING.md) |
| Dùng ứng dụng Android hoặc iPhone | [Ứng dụng điện thoại](docs/MOBILE.md) |
| Chuyển lịch sử từ ứng dụng khác sang | [Nhập dữ liệu](docs/DATA_IMPORTS.md) |
| Bật huấn luyện viên AI | [Huấn luyện viên AI](docs/AI_COACH.md) |
| Đóng góp mã nguồn | [Đóng góp](CONTRIBUTING.md) |
| Báo lỗi bảo mật | [Bảo mật](SECURITY.md) |

## Lộ trình

Khoảng một đến hai tuần có một bản phát hành, mỗi bản gồm những gì đã qua kiểm thử vào lúc đó. Kế hoạch đầy đủ nằm trong [ROADMAP.md](ROADMAP.md), và các issue nằm trong [GitHub milestones](https://github.com/DuarteSantos8/openGym/milestones).

| Bản | Khi nào | Chủ đề |
|---|---|---|
| v1.4.0 | đã phát hành tháng 10/2026 | Cơ sở dữ liệu bài tập mới với 5.632 bài, cùng hai đợt đóng góp từ cộng đồng |
| v1.4.1 | đã phát hành tháng 10/2026 | Sửa lỗi cho v1.4.0 |
| v1.4.2 | đã phát hành tháng 10/2026 | App Store, Apple Watch, widget, ba cỡ APK |
| v1.4.3 | đã phát hành tháng 10/2026 | Bản Halloween và cộng đồng: nhắc đi tập, đọc lại dữ liệu sức khỏe, nâng cấp đồng hồ, xuất CSV |
| v1.4.4 | đã phát hành tháng 11/2026 | Chương trình tập, diện mạo mới, Mô-đun, tour hướng dẫn, nhịp tim từ AirPods, kg hoặc lb theo từng bài, thử nghiệm kín trên Google Play và bản beta Wear OS |
| v1.4.5 | đã phát hành tháng 11/2026 | Thiết kế lại cho cả ba loại đồng hồ với một đồng hồ nghỉ dùng chung, Garmin trên kho ứng dụng của nó, circuit, widget trực tiếp, Coach biết hành động, huấn luyện viên và phòng gym, OIDC, thư viện cộng đồng |
| v1.4.6 | tháng 12/2026 | Google Play cho mọi người, F-Droid, Wear OS hết beta, đánh dấu hiệp và calo từ đồng hồ, thư mục cho buổi tập, các bản sửa lỗi đang chờ duyệt |
| sau đó | ngày tháng chỉ là dự đoán | Phần còn lại của bộ máy tăng tạ, tài khoản, giao diện, thêm tích hợp, lưu trữ bằng cơ sở dữ liệu |

## Cộng đồng

- **[Discord](https://discord.gg/e62jY6fwVb)** cho thông báo phát hành, hỗ trợ tự host và trao đổi nhanh. Thường là cách nhanh nhất để có câu trả lời.
- **[Discussions](https://github.com/DuarteSantos8/openGym/discussions)** cho các câu hỏi và ý tưởng mà bạn muốn người sau tìm thấy được khi tìm kiếm.
- **[Issues](https://github.com/DuarteSantos8/openGym/issues)** cho các lỗi có thể tái hiện và công việc đã thống nhất. Lỗi đăng nhập hầu như luôn là do `RP_ID`/`ORIGIN` không khớp; [hướng dẫn tự host](docs/SELF_HOSTING.md) có nói về chuyện này.
- **[Pull request](https://github.com/DuarteSantos8/openGym/pulls)** luôn được chào đón; hãy bắt đầu với [CONTRIBUTING.md](CONTRIBUTING.md).

<a href="https://github.com/DuarteSantos8/openGym/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=DuarteSantos8/openGym&max=60" alt="Những người đóng góp">
</a>

### Mã nguồn nằm ở đâu

GitHub là nhà của dự án. [gitlab.com/DuarteSantos8/opengym](https://gitlab.com/DuarteSantos8/opengym) là bản mirror, được cập nhật bằng một workflow GitHub Actions mỗi lần đẩy lên `main` và mỗi tag phát hành. Nó tồn tại vì CI của nó build các image đa kiến trúc và SBOM cho registry của nó (các APK được build và ký trên máy phát hành rồi đính kèm vào bản phát hành trên GitHub). Không có gì được merge ở đó bằng tay. Trong nhật ký thay đổi, `!NN` chỉ một merge request của GitLab từ những tuần tháng 8 và tháng 9/2026 khi dự án còn nằm ở đó.

## openGym được xây dựng như thế nào

Có người đã hỏi về chuyện này, nên xin nói thẳng: **openGym được phát triển với [Claude Code](https://claude.com/claude-code)**, tác tử lập trình của Anthropic. Một phần lớn mã nguồn, test và tài liệu được soạn thảo trong các phiên làm việc với Claude Code, và kho mã có một tệp [`CLAUDE.md`](CLAUDE.md) chứa bối cảnh dự án để các phiên đó bắt đầu từ đó.

Điều đó có nghĩa và không có nghĩa là gì:

- **Con người quyết định và phát hành.** Cái gì được đưa vào, cái gì được xem xét và merge, và mọi bản phát hành đều do người bảo trì quyết định. Các thay đổi được thử trên một máy chủ staging và trên điện thoại thật trước khi được gắn tag.
- **Test giữ cho logic đứng vững.** Logic tập luyện được bao phủ bởi unit test, và các pull request chạy bộ test của frontend, API và MCP trong CI. Đó là hàng rào chống lại thứ mã trông có vẻ hợp lý nhưng sai, bất kể ai hay cái gì đã viết ra nó.
- **Bản thân ứng dụng không cần LLM.** Không có gì trong một bản cài mặc định gọi tới dịch vụ AI. Huấn luyện viên AI và máy chủ MCP là tùy chọn bật thêm, và huấn luyện viên chỉ nói chuyện với nhà cung cấp mà bạn cấu hình, bằng khóa của chính bạn.

Các pull request của cộng đồng do chính tác giả viết, với bất kỳ công cụ nào họ thích, và được xem xét theo cùng một cách.

## Nhà tài trợ

**[ElfHosted](https://store.elfhosted.com/product/opengym/?utm_source=opengym&utm_medium=github&utm_campaign=opengym-sponsor)** tài trợ cho openGym. Nếu bạn không muốn tự chạy máy chủ, ElfHosted chạy một bản openGym riêng tư cho bạn, và dữ liệu vẫn là của bạn. Không cần dựng Docker hay HTTPS, huấn luyện viên AI đã có sẵn và không cần khóa API, còn cập nhật và sao lưu hằng ngày được lo giúp bạn. Dùng thử 7 ngày với 1 đô la.

Việc tài trợ giúp dự án tiếp tục hoạt động. Nó không mua được tiếng nói trong việc openGym làm gì: không có tính năng nào bị giữ lại cho nhà tài trợ, và sẽ không bao giờ có.

## Ủng hộ dự án

openGym miễn phí và sẽ luôn miễn phí: AGPL, không có gói trả phí, không có gì bị giữ lại cho nhà tài trợ. Nếu nó đã thay thế một ứng dụng theo dõi trả phí của bạn và bạn muốn góp chút gì đó, có Buy Me a Coffee, Ko-fi và GitHub Sponsors (ứng dụng có đủ ba nơi này trong Cài đặt → Giới thiệu & cập nhật, và trên iPhone có thêm lối tắt để để lại đánh giá trên App Store). Một ngôi sao, một báo cáo lỗi hay một pull request cũng giúp ích không kém.

<a href="https://buymeacoffee.com/duartesantos" target="_blank">
  <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="60" width="217">
</a>
<a href="https://ko-fi.com/opengym" target="_blank"><img src="https://ko-fi.com/img/githubbutton_sm.svg" alt="Ủng hộ openGym trên Ko-fi" height="60"></a>

[GitHub Sponsors](https://github.com/sponsors/DuarteSantos8)

[![Star History Chart](https://api.star-history.com/svg?repos=duartesantos8/opengym&type=Date)](https://star-history.com/#DuarteSantos8/openGym&Date)

## Giấy phép

**Mã nguồn của chính openGym** được cấp phép theo [GNU AGPL v3.0](LICENSE). Bạn có thể tự host, sử dụng, sửa đổi và chia sẻ; nếu bạn chạy một phiên bản đã sửa đổi như một dịch vụ mạng, bạn phải cung cấp mã nguồn của phiên bản đó theo cùng giấy phép.

> [!IMPORTANT]
> **Media bài tập không nằm trong giấy phép đó.** Các ảnh tĩnh và minh họa chuyển động thuộc bản quyền © Aliaksandr Makatserchyk, [Gym visual](https://gymvisual.com/), được cấp phép chỉ để dùng trong openGym: 180 px trong kho mã này và trên các máy chủ tự host, kích thước lớn hơn chỉ nằm bên trong gói ứng dụng. Một bản fork phi thương mại có thể giữ chúng nguyên vẹn kèm thông báo; mọi trường hợp khác cần giấy phép riêng của bạn từ gymvisual.com. Phần văn bản bài tập trong `catalogue/` là của openGym và mở cho mọi đóng góp.

**Đóng góp:** pull request được ký xác nhận một lần bằng [Thỏa thuận cấp phép người đóng góp (CLA)](CLA.md): bạn giữ bản quyền đối với công sức của mình, openGym có thể sử dụng và cấp phép lại nó (để ứng dụng có thể ở lại lâu dài trên App Store và Google Play), và mọi phiên bản đã phát hành theo AGPL vẫn là AGPL.

Thông báo đầy đủ về bên thứ ba, bao gồm hình học sơ đồ cơ thể, nằm trong [NOTICE.md](NOTICE.md).
