# Cân từng trùm trên main 5620019
1. Dùng duel gốc, chuẩn hóa CRLF khi đọc, kiểm tra cấp, trang bị, mã trận và seed. Đo trước N=100 cho 5 lớp, 2 lối, tháp +0/+3, bốn đồng hành đánh khôn, Trân phẩm và hầm qua room(). Trận đầu N=200.
2. Phân tích theo lớp và nhánh, đối chiếu diễn biến rồi chỉnh riêng từng trận. Giữ tháp 1–2 nếu ẩu ≤5%. Kiểm tra lại trên cùng seed.
3. Đo sau, chạy mọi test cũ, kiểm diff và báo từng thay đổi, mọi ô lệch trong PR nhánh can-bang-trum-cuoi.
## XONG KHI
`node tests/can-bang-trum.cjs` trả 0 ở N mặc định 100, mọi test cũ qua và diff đúng phạm vi.

## Bước 2 — PR #22, nền 5451f65, chờ duyệt

1. Đo TRƯỚC trên engine 5451f65. Giữ duel, seed, đồ và nhánh. Trong phép đo từng trận, tuyển bằng recruit sau khi nâng cấp ở trấn. Kiểm tra ID, cấp, máu và sự có mặt của từng bạn. Đo riêng 5 lớp × 9 tháp × +0/+3 × khôn/ẩu × solo/4 bạn, N=100 mỗi ô. Dùng cùng bộ đo cho SAU. Ghi rõ sai khác với bảng cũ tuyển bạn ở cấp 1.
2. Chia XP trận tại victory trước khi xử lý trở về từ q50. Bạn có mặt và còn sống nhận 30% làm tròn gần nhất, người chơi nhận phần còn lại. Kiểm tra tổng lẻ, lên cấp, solo, bạn chết, đi việc riêng, trở về đúng trận, thông báo và bản lưu cũ. Bỏ thưởng theo cấp trận, giữ XP đi việc riêng và đường cong hiện tại.
3. Ghi cấp trước từng trùm và q41 từ Game Mới, tuyển bạn ở cấp 1, không ép cấp. Dùng hành trình opening --campaign và đối chiếu tuyến đủ toán canh của vang-thap. Ghi rõ tuyến, điểm dừng, trận thực đánh và mô phỏng chỉ tính XP. Báo riêng mọi mốc tụt hơn 5 cấp và đề xuất thông số bằng dữ liệu.
4. Đo tác động từng hỗ trợ cũ, bỏ hoặc giảm theo kết quả. Phân tích đòn, máu, kỹ năng và hồi máu từng bạn. Điều chỉnh cơ chế Pháp Sư khi solo, kiểm tra chéo các trận khác. Giữ nguyên tháp 1–2 khi solo nếu ẩu ≤5%, TW.perCore, towerPower, Huyết Tế, bình, lưu và lời truyện.
5. Chấm solo tháp 3–9 +0 khôn 60–70% Pháp Sư, 75–90% lớp khác. Với bạn cùng cấp ở cả hai mốc, solo dưới 80% cần tăng 10–20 điểm, từ 80% cần ≥95% và luôn dưới 100%. Ẩu có bạn ≤5%. Solo ẩu ≤5%, trận mạnh ≤2%. Trân phẩm theo mục 2, trần 97%, so với Linh cùng trùm. Hai hầm chấm cấp 1/4 với 10 ô, cấp 6 chỉ tham khảo. Lô Hoa Lâm N=200 đối chiếu nền bước 1, báo riêng Pháp Sư.
6. Chạy toàn bộ test, kiểm diff, cập nhật nhánh và PR #22 với SHA, bảng trước/sau, chênh từng bạn, cấp, file/dòng và nguyên nhân. Không merge.

### XONG KHI — bước 2

Một lệnh PowerShell từ gốc repo chạy mọi test, gồm kiểm tra chia XP và cân bằng mặc định N=100. Yêu cầu tất cả trả 0, không còn ô LỆCH, đủ bảng hành trình và diff đúng phạm vi.

```powershell
Get-ChildItem tests/*.cjs | ForEach-Object { node $_.FullName; if ($LASTEXITCODE -ne 0) { throw $_.Name } }
```
