const input = document.querySelector('input');
const button = document.querySelector('button');
const resultDiv = document.createElement('div');
document.body.appendChild(resultDiv);

button.addEventListener('click', function() {
    const value = input.value;

    resultDiv.innerHTML = '';
    
    
    if (value === '') {
        resultDiv.textContent = 'Пожалуйста, введите число';
        return;
    }
    
    const num = Number(value);
    
   
    if (isNaN(num)) {
        resultDiv.textContent = 'Пожалуйста, введите корректное число';
        return;
    }
    
 
    if (num < 1 || num > 10) {
        resultDiv.textContent = 'число вне диапазона от 1 до 10';
        return;
    }
    
   
    const xhr = new XMLHttpRequest();
    const url = 'https://jsonplaceholder.typicode.com/photos?_limit=${num}';
    
    xhr.open('GET', url, true);
    
    xhr.onload = function() {
        if (xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            
            
            data.forEach(item => {
                const itemDiv = document.createElement('div');
                itemDiv.innerHTML = `
                    <p>ID: ${item.id}</p>
                    <p>Title: ${item.title}</p>
                    <img src="${item.thumbnailUrl}" alt="${item.title}">
                    <hr>
                `;
                resultDiv.appendChild(itemDiv);
            });
            
            resultDiv.innerHTML += <p>Получено ${data.length} записей</p>;
        } else {
            resultDiv.textContent = 'Ошибка запроса: ${xhr.status}';
        }
    };
    
    xhr.onerror = function() {
        resultDiv.textContent = 'Ошибка соединения';
    };
    
    xhr.send();
});