/* --- كود أجنص سيارات عبده --- */
let title = document.getElementById('title');
let model = document.getElementById('model');
let price = document.getElementById('price');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let category = document.getElementById('category');
let count = document.getElementById('count');
let submit = document.getElementById('submit');

// هنا استخدمنا carInventory عشان ميتدخلش مع المحل
let dataPro = localStorage.carInventory ? JSON.parse(localStorage.carInventory) : [];
let carCart = []; 
let mood = 'create';
let tmp;

function getTotal() {
    if (price.value != '') {
        let result = (+price.value - +discount.value);
        total.innerHTML = result;
        total.style.background = '#2e7d32';
    } else {
        total.innerHTML = '0';
        total.style.background = '#a00d02';
    }
}

submit.onclick = function() {
    let newPro = {
        title: title.value.toLowerCase(),
        model: model.value,
        price: price.value,
        discount: discount.value || 0,
        total: total.innerHTML,
        category: category.value.toLowerCase(),
        count: count.value,
    };

    if (title.value != '' && price.value != '' && count.value != '') {
        if (mood === 'create') {
            dataPro.push(newPro);
        } else {
            dataPro[tmp] = newPro;
            mood = 'create';
            submit.innerHTML = 'Create New Car';
        }
        localStorage.setItem('carInventory', JSON.stringify(dataPro)); // حفظ في مخزن السيارات
        clearInputs();
        showData();
    }
}

function clearInputs() {
    title.value = ''; model.value = ''; price.value = ''; discount.value = '';
    total.innerHTML = '0'; total.style.background = '#a00d02';
    category.value = ''; count.value = '';
}

function showData() {
    let table = '';
    for (let i = 0; i < dataPro.length; i++) {
        table += `
        <tr>
            <td>${i+1}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].model}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td>${dataPro[i].count}</td>
            <td><button onclick="updateData(${i})" id="update">تعديل</button></td>
            <td><button onclick="deleteData(${i})" id="delete">حذف</button></td>
            <td><button onclick="addToCart(${i})" id="sellBtn">بيع (-)</button></td>
        </tr>`;
    }
    document.getElementById('tbody').innerHTML = table;
    
    let btnDelete = document.getElementById('deleteAllBox');
    if (dataPro.length > 0) {
        btnDelete.innerHTML = `<button onclick="deleteAll()" style="background:#d32f2f; color:white; width:100%; padding:12px; margin:10px 0; cursor:pointer; border-radius:4px; font-weight:bold;">مسح جميع العربيات المسجلة (${dataPro.length})</button>`;
    } else {
        btnDelete.innerHTML = '';
    }
}

// باقي الدوال (addToCart, finalPrint, etc.) تفضل زي ما هي مع التأكد من استخدام carInventory في الـ localStorage
// ... (سيتم تطبيق نفس المنطق في الحفظ والمسح)

function deleteData(i) {
    if(confirm("هل أنت متأكد من حذف هذه السيارة؟")){
        dataPro.splice(i, 1);
        localStorage.carInventory = JSON.stringify(dataPro);
        showData();
    }
}

function deleteAll() {
    if(confirm("هل أنت متأكد من مسح جميع بيانات السيارات نهائياً؟")){
        localStorage.removeItem('carInventory');
        dataPro = [];
        showData();
    }
}
showData();