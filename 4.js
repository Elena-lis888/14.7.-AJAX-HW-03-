const widthInput = document.getElementById('width');
const heightInput = document.getElementById('height');
const submitButton = document.getElementById('submit');
const messageDiv = document.getElementById('message');
const resultDiv = document.getElementById('result');

function isValidNumber(value) {
    const num = Number(value);
    return !isNaN(num) && Number.isInteger(num) && num >= 100 && num <= 300;
}

function showError(text) {
    messageDiv.textContent = text;
    resultDiv.innerHTML = ''; 
}

function clearMessage() {
    messageDiv.textContent = '';
}

function showImage(url) {
    resultDiv.innerHTML = '<img src="${url}" alt="Сгенерированное изображение">';
}


submitButton.addEventListener('click', async () => {
   
    const widthValue = widthInput.value.trim();
    const heightValue = heightInput.value.trim();

  
    if (!widthValue || !heightValue) {
        showError('Пожалуйста, заполните оба поля');
        return;
    }

 
    if (!isValidNumber(widthValue) || !isValidNumber(heightValue)) {
        showError('одно из чисел вне диапазона от 100 до 300');
        return;
    }

    clearMessage();

    try {
        const url = 'https://dummyimage.com/${widthValue}x${heightValue}/';
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error('Ошибка при загрузке изображения');
        }
        
        const imageBlob = await response.blob();
        
        const imageUrl = URL.createObjectURL(imageBlob);
        
        showImage(imageUrl);
        
    } catch (error) {
        showError('Произошла ошибка при загрузке изображения');
        console.error('Error:', error);
    }
});