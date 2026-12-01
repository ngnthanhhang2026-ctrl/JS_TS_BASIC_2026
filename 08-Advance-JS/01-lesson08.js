console.log("Khách A: Cho 1 ly matcha siêu phức tạp");

console.log("Nhân viên: OK vui lòng đợi tại quầy");

//tác vụ nặng chạy đồng bộ đóng băng hệ thống

let thoiGianBatDau = Date.now();

while(Date.now() - thoiGianBatDau < 3000){
    //blocking CPU bị nhốt trong vòng lặp
    //Trong suốt 3 s
    //1. JS sẽ bị mù và điếc vs thế giới ên ngoài 
    //2. Không dòng code nào dc chạy

    console.log ("Nhân viên: matcha xong rồi");

        console.log ("Khách B: ... order 1 capuchino");

        
}


function taoBienLai(thanhCong){
    return new Promise((resolve, reject) => {   
        if(thanhCong){
            resolve("Đã pha matcha xong");
        } else{
            reject(new Error("Hết matcha"));
        }
    });
}

taoBienLai(true).then((ketQua)=>{
    console.log(".Then nhận ", ketQua);
}).catch((loi)=>{
    console.error(".Catch nhận ", loi.message);
});