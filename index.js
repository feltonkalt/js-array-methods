const workshops = [
    { id: 1, title: 'скетчинг', category: 'Творчество', places: 3, description: 'нарисуем городской пейзжах маркерами!' },
    { id: 2, title: 'керамика', category: 'Творчество', places: 0, description: 'сделаем небольшую чашку из глины' },
    { id: 3, title: 'робототехника', category: 'Техника', places: 4, description: 'соборем робота который обьезжает препятствия' },
    { id: 4, title: '3Д-печать', category: 'Техника', places: 0, description: 'подготовим модель и посмотрим как ее распечпатает принтер' },
    { id: 5, title: 'леттеринг', category: 'Творчество', places: 2, description: 'сделаем открытку с надписью от руки!' },

];

const categorySelect = document.getElementById('CategorySelect');

const checkPlaces = document.getElementById('CheckPlaces');

const workshopsList = document.getElementById('WorkshopsList');

const inputName = document.getElementById('InputName');

const inputNameBtn = document.getElementById('InputNameBtn');

const onlyName = document.getElementById('OnlyName');



renderWorkshops();

onlyName.addEventListener('change', () => {
    renderWorkshops();
})

inputNameBtn.addEventListener('click', () => {
    renderWorkshops();
});

checkPlaces.addEventListener('change', () => {
    renderWorkshops();
});

categorySelect.addEventListener('change', () => {

    renderWorkshops();
})

function renderWorkshops() {
    const categorySelectV = categorySelect.value;
    const inputNameV = inputName.value.trim();

    workshopsList.innerHTML = '';

    let filteredWorkshops = workshops.filter((workshop, index) => {
        if (checkPlaces.checked) {
            return workshop.places > 0;
        }
        else {
            return workshop;
        }
    })

    filteredWorkshops = filteredWorkshops.filter((workshop, index) => {
        if (!categorySelectV) {
            return true
        } else {
            return categorySelectV === workshop.category
        }
    })

    filteredWorkshops = filteredWorkshops.filter((workshop) => {
        if (inputNameV !== '') {
            if (workshop.title !== inputNameV) {
                return workshop.title == inputNameV;
            }
        }
        else {
            return workshop;
        }
    });

    if (filteredWorkshops.length < 1) {
        const p = document.createElement('p');
        p.textContent = "Не найдено.";
        workshopsList.append(p)
    }
    else {
        filteredWorkshops.forEach((workshop, index) => {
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

            if (onlyName.checked) {
                filteredWorkshops = filteredWorkshops.map((workshop) => {
                    item.append(titleW);
                })
            }
            else{
                item.append(titleW, categoryW, placesW, showInfoBtn);
            }

            workshopsList.append(item);

        });
    }


}