const workshops = [
    { id: 1, title: 'скетчинг', category: 'творчество', places: 3, description: 'нарисуем городской пейзжах маркерами!' },
    { id: 2, title: 'керамика', category: 'творчество', places: 0, description: 'сделаем небольшую чашку из глины' },
    { id: 3, title: 'робототехника', category: 'техника', places: 4, description: 'соборем робота который обьезжает препятствия' },
    { id: 4, title: '3Д-печать', category: 'техника', places: 0, description: 'подготовим модель и посмотрим как ее распечпатает принтер' },
    { id: 5, title: 'леттеринг', category: 'творчество', places: 2, description: 'сделаем открытку с надписью от руки!' },

];

const categorySelect = document.getElementById('CategorySelect');

const checkPlaces = document.getElementById('CheckPlaces');

const workshopsList = document.getElementById('WorkshopsList');



renderWorkshops();

checkPlaces.addEventListener('change', () => {
    renderWorkshops();
});

categorySelect.addEventListener('change', () => {

    renderWorkshops();
})

function renderWorkshops() {
    const categorySelectV = categorySelect.value;
    workshopsList.innerHTML = '';

    workshops.filter((workshop, index) => {

        if (checkPlaces.checked) {
            return workshop.places > 0;
        }
        else {
            return workshop;
        }


    }).filter((workshop, index) => {
        if (categorySelectV === 'Творчество') {
            return workshop.category === 'творчество';
        }
        if (categorySelectV === 'Техника') {
            return workshop.category === 'техника';
        }

        else {
            return workshop;
        }
    }).forEach((workshop, index) => {

        const item = document.createElement('div');
        item.className = 'item';

        const titleW = document.createElement('h2');
        titleW.className = 'titleW';
        titleW.textContent = workshop.title;

        const categoryW = document.createElement('p');
        categoryW.className = 'categoryW';
        categoryW.textContent = workshop.category;

        const placesW = document.createElement('p');
        placesW.className = 'placesW';
        placesW.textContent = workshop.places;

        const descriptionW = document.createElement('p');
        descriptionW.className = 'descriptionW';
        descriptionW.textContent = workshop.description;

        const showInfoBtn = document.createElement('button');
        showInfoBtn.className = 'showInfoBtn';
        showInfoBtn.textContent = 'Подробнее'

        showInfoBtn.addEventListener('click', (index) => {
            return workshops.find(() => {
                item.append(descriptionW);
            });
        });


        item.append(titleW, categoryW, placesW, showInfoBtn);
        workshopsList.append(item);

    });
}