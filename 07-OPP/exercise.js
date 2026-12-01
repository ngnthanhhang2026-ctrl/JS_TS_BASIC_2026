//BT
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

class ProductPage{
    
    txtTenSp = '#productName';
    txtGia = '#price';
    btnGioHang = '#btncart';
    modalThongBao = '.notification';
  
    themSanPham(ten, gia) {
        console.log(`Gõ tên sản phẩm ${this.txtTenSp}: ${ten}`);   
        console.log(`Gõ giá sản phẩm ${this.txtGia}: ${gia}`); 
        console.log(`Click button thêm sản phẩm vào giỏ hàng ${this.btnGioHang}`);
        // Logic để thêm sản phẩm
    }

    kiemTraThongBao() {
        console.log(`Kiem tra thong bao: ${this.modalThongBao}`);
        // Logic để kiểm tra thông báo
    }

    thucHienVaKiemTra(ten, gia) {
        this.themSanPham(ten, gia);
        this.kiemTraThongBao();
    }
}
let product1 = new ProductPage();
product1.themSanPham("Iphone 15", 3000);
product1.kiemTraThongBao();
product1.thucHienVaKiemTra("Iphone 15", 3000);


//Gom báo cáo test bằng kế thừa
//tạo class baseSuite nhận tenSuite làm tham số 
//BaseSuite có method inTieuDe() in ra tên suite đang chạy
//BaseSuite có method inKetQua(danhSachCase) in ra kết quả test case dùng for of và destructuring
//tạo loginSuite kế thừa BaseSuite
//loginSuite extend inTieuDe() rồi in thêm "Trang kiểm thử login"
//Data test

let loginCases = [
    {ten: "Dang nhap dung tai khoan", trangThai: "passed", thoiGian: 12000},
    {ten: "Sai mat khau", trangThai: "passed", thoiGian: 5000},
    {ten: "Email rong  ", trangThai: "passed", thoiGian: 8000},
];

class BaseSuite {
    tenSuite = "";
    constructor(tenSuite) {
        this.tenSuite = tenSuite;
    }

    inTieuDe() {
        console.log(`Suite đang chạy: ${this.tenSuite}`);
    }

    inKetQua(danhSachCase) {
        for (const { ten, trangThai, thoiGian } of danhSachCase) {
            console.log(`- ${ten}: ${trangThai} (${thoiGian} ms)`);
        }
    }
}

class LoginSuite extends BaseSuite {
    inTieuDe() {
        super.inTieuDe();
        console.log("Trang kiểm thử login");
    }}

    let loginSuite = new LoginSuite("Login Suite");
loginSuite.inTieuDe();
loginSuite.inKetQua(loginCases);
