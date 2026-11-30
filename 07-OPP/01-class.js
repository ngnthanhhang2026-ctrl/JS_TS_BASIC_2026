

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

    class Hoc