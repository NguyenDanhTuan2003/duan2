let fullname = "Nguyen Danh Tuan"
let birthYear = 2003 
let isStudent = true
const today = new Date()
const currentyear = today.getFullYear()
let calculatedAge = Number(currentyear) - birthYear
console.log(fullname)
console.log(calculatedAge)
console.log(isStudent)
// lab 2 ham
function tinhTrungbinh(toan,van,anh){
    return (toan+van+anh)/3
}
function xeploai(diemTB)
{
    if(diemTB>=9)
    {
        console.log("xuat xac")
    }
    else if (diemTB >= 8 && diemTB < 9) 
    { 
    console.log("gioi")
    }
    else if (diemTB >= 6.5 && diemTB <= 8) 
    { 
    console.log("kha")
    }
    else{console.log("trung binh")}

}
const diemToan = 8
const diemVan = 7
const diemAnh = 9
const trungbinh = tinhTrungbinh(diemToan,diemAnh,diemVan)
console.log(trungbinh)
xeploai(trungbinh)
// mảng
let products = [
    {name: "Cocacola", price: 18000, isStock: true},
    {name: "pepsi", price: 19000, isStock: false},
    {name: "Chanh leo", price : 15000, isStock:true},
    {name: "C2", price : 10000, isStock:true},
    {name: "Nuoc Khoang", price : 25000, isStock:false}


]
console.log(products[0].name)
let price = products[1]
price.price = 18000
console.log(products[1])
const productNew = {name: "Bo huc",price: 10000,isStock: true}
products.push(productNew)
console.log("Sau khi thêm 'Bo huc':", JSON.stringify(products, null, 2))
products.splice(5,4)// nếu splice(5,4,abc) thì là chèn bắt đầu từ phần tử thứ 5 xóa 4 phần tử còn lại
console.log(products)
let nameSanPham = products.forEach(function(name,index){
    console.log(index + ":" + name.name)

})
let Newarray = products.map(function(element,index,array){
    return element.price

})
console.log(Newarray)
let Newarray1 = products.filter(function(element,index,array){
    return element.isStock = true

})
console.log(Newarray1)

let firstproduct = products[0]
 for(let key in firstproduct)
 {
    console.log(key)
 }