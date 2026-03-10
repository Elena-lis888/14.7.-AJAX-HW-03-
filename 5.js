const pageInput = document.getElementById('page');
        const limitInput = document.getElementById('limit');
        const btn = document.getElementById('btn');
        const errorDiv = document.getElementById('error');
        const gallery = document.getElementById('gallery');

      
        const saved = localStorage.getItem('gallery');
        if (saved) gallery.innerHTML = saved;

        btn.onclick = async () => {
            const page = +pageInput.value;
            const limit = +limitInput.value;
            
          
            if ((page < 1  || page > 10 || isNaN(page)) && (limit < 1 || limit > 10  || isNaN(limit))) {
                errorDiv.innerText = 'Номер страницы и лимит вне диапазона от 1 до 10';
                return;
            }
            if (page < 1 || page > 10 || isNaN(page)) {
                errorDiv.innerText = 'Номер страницы вне диапазона от 1 до 10';
                return;
            }
            if (limit < 1 || limit > 10 || isNaN(limit)) {
                errorDiv.innerText = 'Лимит вне диапазона от 1 до 10';
                return;
            }
            
            errorDiv.innerText = '';
            
           
            const res = await fetch(
                'https://jsonplaceholder.typicode.com/photos?_page=${page}&_limit=${limit}'
            );
            const data = await res.json();
            
            
            let html = '';
            data.forEach(img => {
                html += `<div>
                    <img src="${img.thumbnailUrl}" style="width:150px">
                    <p>${img.title}</p>
                </div>`;
            });
            
            gallery.innerHTML = html;
            localStorage.setItem('gallery', html);
        };
  