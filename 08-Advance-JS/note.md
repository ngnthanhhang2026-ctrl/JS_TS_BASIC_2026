1. Bản chất đơn luồng single thread của JS

nhân viên duy nhất vừa làm thu ngân vừa làm pha chế Main Thread (luồng chính) của JS
Multi-Threading -> tung ra nhiều nhân viên để làm việc 
Nhưng JS chỉ có thể làm từng việc 1, dòng này xong mới đến dòng khác

Lập trình đồng bộ (Synchronus)

-> Thảm họa: nếu nhe khách hàng đầu tiên mà order món phức tạp 
-> nhân viên phải cắm mặt vào pha chế -> Toàn bộ khách hnafng phải chờ -> block luồng phía sau
Không ai dc phục vụ, không ai đc trả lời

Trong AT, thao tác nặng khiến máy tisng phải tốn hàng  s đồng hồ xử lý không phải tính toán mà là các tác vụ I/o (input/Output - giao tiếp với thế giới bên ngoài)

Tại sao gọi là I/O bởi vì khi làm việc với các tác vụ này CPU k tự làm mà nó chi gửi yêu cầu output  ra bên ngoài rồi ngồi đợi kêt quả(input) -> thời gian chờ nằm ngoài hoàn toàn kiểm soát của CPU
Nó phụ thuộc vào internet,server, 

những tác vụ như nào vs AT: 
- I/O với file hệ thống
- Đọc/ghi file dung lượng lướn để lấy data
I/O với trình duyệt
- Lwu ảnh chụp màn hình vào file report sau khi chạy test
- Click vào 1 nút page.click() -> CPU sẽ gửi lệnh click cho trình duyệt rồi chờ trình duyệt xử lý sự kiện, render lại DOM và phản hồi xong ...


I/O vs serverr
goi API để tạo dữ liệu -> phụ thuộc vào server

kết nối DB => chờ server trả về kết quả query


ĐỂ KHẮC PHỤC NHƯỢC ĐIỂM CỦA Synchronus, aSynchronus RA ĐỜI

Thay vì mainthread phải đứng chờ, JS làm như sau:
1. Đứng yên nhận order load 1 trang web
2. Ném tác vụ đó ra phía sau cho hệ thống mạng xử lý, đồng thời phát cho user 1 tòe biên lai (promiuse)
3. Luồng chính lập tức rảnh tay, quay sang phục vụ khách B(chạy tiếp các dòng code bên dưới như đếm thời gian ....)
4. Khi web load xong, hệ thống ngầm sẽ réo tên các biên lai (promiuse) để chờ xử lý tiếp


Trong JS, promiuse chính là tờ biên lai thứ tự 
tờ biên lai sẽ đại diện cho 1 cái kết quả sẽ có trong tương lai
có 3 trạng thái 
pending(): mình vừa cầm biên lai mang đi chạy ngầm
fullfilled/resolved thành công -> trang web tải xong 100%
rejected. rớt mạng : trả ra thất bại



Để có thể lấy thông tin từ promiuse chúng ta dùng 2 phương thức ghép nối
.then(callback) : sẽ tự động kích hoạt nếu promiuse thành công  (resolved )(dùng để láy dữ liệu làm báo cáo tiếp)
.catch(callback) sẽ tự động kích hoạt nếu promiuse thất bại


CÚ PHÁP


const tenPromise = new Promise (resolve, reject)=>{
    // làm việc bất đồng bộ ở đây
    nếu thành công 
    resolved(giaTriThanhCong)

    nếu thất bại 
    reject(lyDoLoi)
}