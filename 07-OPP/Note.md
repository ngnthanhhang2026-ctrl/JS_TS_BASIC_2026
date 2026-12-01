OOP và class

object 
hocsinh A {
    ten: ...
    tuoi: ...
}

hocsinh B {
    ten: ...
    tuoi: ...
}

Class nhà máy đúc khuôn
class -> bản vẽ thiết kế: là tờ giấy vẽ sơ đồ nhà trên đó có ghi: nhà có mấy cửa sổ, màu sơn là gì...
Object: ngôi nhà thực tế: từ 1 bản thiết kế  -> thuê thowj xây lên 100 ngôi  nhà thật

Mỗi ngôi nhà dc gọi là 1 object hay instance/thực thể

Nhà số 1 sơn màu xanh, nhà số 2 sơn màu đỏ... nhưng cấu trúc giống hệt nhau

Cú pháp cốt lõi
 1 class có 2 thành phần chính
 + thuộc tính
 + phương thức

 tên class bắt buộc viết hoa chữ cái đầu tiên để phân biệt vs các biến thông thường

 Ví dụ: HocVien, LoginPage, ShoppingCart

 Khai báo thuộc tính trong class
  có 2 cách
  Cách 1: gán trong constructor(); -> cú pháp là this.ten = giá trị 
  vị trí nằm trong hàm constructor() -> khi nào dùng: khi giá trị phụ thuộc vào tham số truyền vào

  Cách 2: Class field
  Khai báo thuộc tính bên ngoài constructor() -> tên = giaTri (không cần this)
  Ngay đầu class trước constructor -> khi giá trị cố điịnh không thay đổi theo object

  NGUYÊN TẮC VÀNG
  Mọi thuộc tính đều nên khai báo ở class field trước
   Constructor chỉ dùng để gán lại giá trị cho những  thuộc tính cần nhận tham số từ bên ngoài
   nếu class không cần nhận tham số, không cần gán lại giá trị, không cần chạy logic khởi tạo -> thì có thể bỏ constructor()

   Luồng tạo 1 object từ class
   ví dụ: Khi mình gọi 
   //B1 lệnh new sẽ tạo ra 1 object rỗng {} và gán this cho nó
   let hv = new HocVien("a",10)
   //B2: class fields chạy trước   - gán  giá trị cố định vào object

   //Bước 3: constructor chạy xong gán lại giá trị động từ thamn số truyền vào

   CONSTRUCTOR() - trái tim của class
   là 1 hàm đặc biệt trong class
   Có đặc điểm:
   1.Tự động chạy: dc js gọi ngay lập tức mỗi khi bạn dừng từ khóa new để tạo object mới -> không bao h phải gọi tay
    2. Mỗi class chi có duy nhất 1 CONSTRUCTOR
3. Đặc điểm chính: gán lại giá trị ban đầu cho các thuộc tính (this..xxx) của object đang đc tạo ra. Nói cách khác là bước lắp ráp linh kiện cho ngôi nhà


PHƯƠNG THỨC (METHOD) : HÀNH ĐỘNG CỦA OBJECT 
Những object có hàm, để miêu tả hành động mà object thực hiện khi được tạo ra từ class

this sử dụng trong method chính là object hiện tại  (ngôi nhà đang gọi hàm  -> tham chiếu bài cũ)

có 2 cách viết method 

class ViDu {
    //method thường khuyến nghị nên dùng
    chaoHoi(){

    }


//arrow function  gán vào class field
tamBiet = () =>{}

}

method thường (short-hand) khuyên dùng
phụ thuộc vào ai gọi
bộ nhớ dùng chung 1 bản cho mọi object  (tiết kiệm resource)
kế thừa: class con có thể overwrite

arrow function 
this: luôn khóa cứng vào object (không bao h lạc)
bộ nhớ; mỗi object tạo ra 1 bản riêng (tốn hơn)
kế thừa: class con không thẻ override

QUY TẮC: Mặc định luôn dùng method thường, chỉ dùng arrow khi mình biết chắc chắn method đó sẽ bị tách ra khỏi object để truyền vào hàm khác (callback  function)

//`This` trong class
This trong object là người gọi hàm
Trong class, nguyên tắc hoạt động của this cũng tương tự

Arrow function giải quyết được hết vấn đề của chúng ta?
- Có nên dùng arrow function cho tất cả method của class hay không?
- Câu trả lời là không nên

Điểm mấu chốt là 
-Arroww trong class field: khóa this theo object dc tạo ra bởi new
-Method thường : nằm trên propotype tức là nằm trong kho method chung của class


//tạo 1 class tên là ProductPage cho trang sản phẩm
//với thuộc tính
//txtTenSp = '#productName'
//txtGia = '#price'
//btnGioHang  = '#btncart'
//modalThongBao ='.notification'
//method themSanPham(ten,gia)
//-> in ra gõ tên gõ giá, click thêm
//method kiemTraThongBao(); in ra model thông báo

//flowMethod thucHienVaKiemTra(ten,Gia) gọi 2 hàm bên trên

** 4 trụ cột của OOP (hướng đối tượng)

class -> thợ xây
để lên trình độ kiến trúc sư => thiết kế ra dc framework mượt mà 
dễ bảo trì , phải hiểu được 4 thuộc tính của OOP

4.1 kế thừa
JS cho phép 1 class mới (Class con) nhận lại toàn bộ thuộc tính và phuowngh thức của class đã tồn tại (Class cha)
-> bằng từ khóa extend() và super()
Tính thừa kế giúp loại bỏ hoàn toàn code trùng lặp (DRY)

Ứng dụng: tạo ra 1 trang nền (base page)
mọi trang đều có chùm thao tác moTrang(), click(), cuonChuot()
- ta gom hết vào class cha
- khi con thừa kế không cần khai báo lại 

super() - truyền tham số cho cha
Nếu constructor của cha nhận tham số
con sẽ rơi vào vài tình huống hay gặp

override và extend : ghi đè và mở rộng

con có thể viết lại hoặc mở rộng hàm của cha. 2 cách này khác nhau hoàn toàn

override toàn quyền kiểm soát logic của con., k bị ràng buộc bởi cha
nên dùng khi nào: khi hành vi của cha không còn phù hợp vs con
ví dụ: mobile page cần cách chụp khác basepage
Cẩn thận dễ làm mất logic chung như log, validate, chờ trang load..
nếu logic đó đang nằm ở cha


Extends: tái sử dụng logic chuẩn của cha, vẫn thêm logic của con dc, tránh lặp code DRY
Dùng khi nào: dùng khi mà hành vi của cha vaxnn đúng, con  chỉ thêm bước sau đó
Ví dụ: vẫn chụp màn hình như basepage nhưng sau khi chụp xong -> upload lên cloud
Cẩn thận:  NHỚ GỌI supper().tenHam
Cần xác định gọi super trước hay sau logic riêng


QUY TẮC NHANH CHO NG MỚI
nếu muốn thay cách làm : override
Muốn giữ quy trình chuẩn + thêm bước riêng : extends

style function hoặc procedural style

4.2 Tính chất đóng gói ()

Địng nghĩa: đóng gói là việc giấu kín dữ liệu nhạy cảm sâu bên trong class
Bên ngoài chỉ được thap tác qua các hàm dc cung cấp sẵn

private field - thuộc tính bảo mật
dùng dấu # trước tên thuộc tính -> biến nó thành private, bên ngoài k thể động vào

Có nhiều cách để sửa prive field

Nếu cần đọc hoặc sửa private field có kiểm soáy, sẽ có các cách
Cách1: getter/setter (từ khóa)
Cacsh2: viết hàm thường


4.3 Tính đa hình: cùng 1 lệnh nhưng có nhiều cách làm
Địng nghĩa, cho phép class con ghi đè hoặc thay đổi phương thức của class cha

Kế thừa: 
Trọng tâm: Con nhận lại tài sản của cha
Đa hình
Trọng tâm: cùng 1 lệnh có nhiều cách chạy
Câu hỏi: Gọi cùng hàm, ai chạy kiểu nào?
=> Đa hình bạn không cần viết đang cầm loại object nào -> cứ gọi hàm là nó tự chạy đúng



4.4 Tính trừu tượng abstraction

Địng nghĩa: trừu tượng hóa là việc che giấu đi sự phức tạp cảu hệ thống, chỉ phơi ra những giao diện (hàm, tính nanwg) đơn giản nhất, dễ hiểu nhất cho user
JS thuần không có từ khóa abstract, tính trừu tượng của JS chủ yếu là 1 tư duy thiết kế để kết hợp vs tính đóng gói

## Phân biệt trừ tượng và đóng gói
Đóng gói = giấu dữ liệu, giấu biến
Trừu tượng = giấu logic phức tạp , k cần biết bên trong làm gì -> cứ bấm bút là chạy -- giấu cách hoạt động


