

class HocVien {
//B1 Khai báo tất cả thuộc tính ở CLASS FIELD
// 2 thằng trên sẽ được gán lại giá trị trong constructor
hoten = "";
tuoi = 0;
truongHoc = "FPT Polytechnic";
trangThai = "Đang học";

//Bước 2: Khởi tạo giá trị cho các thuộc tính trong constructor
// Constructor chỉ gán lại cho thuộc tính cần giá trị động
//Mọi thuộc tính đều nằm trong constructor
constructor(ten, tuoi){
    this.hoTen = ten;
       this.tuoi = tuoi;
}
//phuongthuc (method)
gioiThieu(){
    console.log(`${this.hoTen}, ${this.tuoi} tuoi`, `${this.truongHoc}`, `${this.trangThai}`  );
}

gioiThieuArroow = () => {
    console.log(`${this.hoTen}, ${this.tuoi} tuoi`, `${this.truongHoc}`, `${this.trangThai}`  );
}
}
//Cách 1 constructor có tham số
let hv1 = new HocVien("Nguyen Van A", 20);
 hv1.gioiThieu();
console.log(hv1.gioiThieu);//Nguyen Van A, 20 tuoi FPT Polytechnic Đang học

let hv2 = new HocVien("Nguyen Van B", 21);
hv2.gioiThieu();
console.log(hv2.gioiThieu);//Nguyen Van B, 21 tuoi FPT Polytechnic Đang học


let hamTach = hv1.gioiThieu;

//Cách 2 constructor có giá trị mặc định
class TestConfig{
    //B1 Khai báo tất cả thuộc tính ở CLASS FIELD
    browser = "Chrome";
    timeout = 3000;
    constructor(browser = "Chrome", timeout = 3000) {
        this.browser = browser;
        this.timeout = timeout;

    }}
  
    let config1 = new TestConfig();
    console.log(config1.browser, config1.timeout);//Chrome 3000
    let config2 = new TestConfig("Firefox", 5000);
    console.log(config2.browser, config2.timeout);//Firefox 5000
    let config3 = new TestConfig("Edge");
    console.log(config3.browser, config3.timeout);//Edge 3000

    //Cách 3 constructor không tham số
    //khi mọi object đều có chung thuộc tính cố định, không cần constructor, class fields là đủ

    class LoginPage{
        url = "https://example.com/login";
        txtEmail = "#email";
        btnLogin = "button[type='submit']";
    }

    let trangLogin = new LoginPage();
    console.log(trangLogin.url, trangLogin.txtEmail, trangLogin.btnLogin);//https://example.com/login #email button[type='submit']
//This trong class
//TH1 this ở trong constructor => chính là 1 object đang được tạo

class HocVien3{
    hoten = ""
    
    constructor(ten){
        //this = object mớid dang được lệnh new tạo ra
        this.hoten = ten;
        console.log(this);
        
    }
}

let hv3 = new HocVien3("neko");
console.log(hv3);

//TH2: this ở trong method => Obketc đang gọi method đó

class LoginPage2{
    url = "/login";

    moTrang(){
        //this = Object đang  đứng trước dấu chấm
        console.log(`Mo trang ${this.url}`);
        
    }
}


let trang2 = new LoginPage2();
trang2.moTrang();
console.log(trang2.moTrang);//Mo trang /login


//TH3 This bị mất khi nó nằm trong callback (hàm thường)

class DashboardPage{
tieuDe = "trangChu";

taiDuLieu(){
    setTimeout(function(){
        //thiskhoong cofn laf object DashboardPage
        console.log(`Tai du lieu cho ${this.tieuDe}`);
    }, 1000);
}}

let dashboard = new DashboardPage();
dashboard.taiDuLieu();//Tai du lieu cho undefined  (TH nafy ophari dung arrow function de khong bi mat this function)

class GioHangDemo{
    tenCuaHang = "Neko Shop";
    sanPham = ["Ao", "Quan", "Giay"];

    inHoaDon(){
        this.sanPham.forEach((sp) => {
            //this = undefined
            console.log(`Cua hang ${this.tenCuaHang} ban ${sp}`);
        });
}}

let gioHang1 = new GioHangDemo();
gioHang1.inHoaDon();

// Cua hang Neko Shop ban Ao
// Cua hang Neko Shop ban Quan
// Cua hang Neko Shop ban Giay

//this trong arrow function -> nó mượn this của scope bên ngoài nó, không bị mất this như function thường

//Tách method

class CheckoutPage{
    url = "/checkout";
    //hàm thường
    moTrangHamThuong(){
        console.log(`Mo trang ${this.url}`);
    }

    //arrow function
    moTrangArrow = () => {
        console.log(`Mo trang ${this.url}`);
    }}

    let checkout = new CheckoutPage();
    checkout.moTrangHamThuong();//Mo trang /checkout
    checkout.moTrangArrow();//Mo trang /checkout

    //Tách method ra khỏi instance object
    let hamThuongBiTach = checkout.moTrangHamThuong;
    let hamArrowBiTach = checkout.moTrangArrow; 

    function truyenVaoCallback(callback){
        callback();
    
    }
    truyenVaoCallback(hamThuongBiTach);//Mo trang undefined
    truyenVaoCallback(hamArrowBiTach);//Mo trang /checkout
    hamArrowBiTach();//Mo trang /checkout
    hamThuongBiTach();//Mo trang undefined


   