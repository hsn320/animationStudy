const plants = document.querySelectorAll('.plant');
const seedBtn = document.getElementById('seedBtn');
const seedSelect = document.getElementById('seedSelect');
const closeSeedBtn = document.getElementById('closeSeedBtn');
const seedButtons = document.querySelectorAll('#seedSelect .plantActive button');

let selectedPlant = null;

plants.forEach((plant) => {
    plant.addEventListener('click', () => {
        plants.forEach((p) => p.classList.remove('is-selected'));
        selectedPlant = plant;
        selectedPlant.classList.add('is-selected');

        seedSelect.classList.add('is-open');
    });
});

seedBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (!selectedPlant && plants.length > 0) {
        plants[0].click();
    } else {
        seedSelect.classList.add('is-open');
    }
});

closeSeedBtn.addEventListener('click', () => {
    seedSelect.classList.remove('is-open');
});

seedButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        if (!selectedPlant) return;

        const seedBag = selectedPlant.querySelector('.seedBagImg');
        const sprout = selectedPlant.querySelector('.sproutImg');

        const normalSrc = btn.dataset.seed;
        const pourSrc = btn.dataset.seedPour;
        const sproutSrc = btn.dataset.sprout;

        sprout.classList.remove('is-visible');

        seedBag.src = normalSrc;
        sprout.src = sproutSrc;
        seedSelect.classList.remove('is-open');

        selectedPlant.classList.add('is-planted');

        seedBag.classList.remove('is-animating');
        void seedBag.offsetWidth;
        seedBag.classList.add('is-animating');

        setTimeout(() => {
            if (pourSrc) {
                seedBag.src = pourSrc;
            }
        }, 750);

        setTimeout(() => {
            seedBag.src = normalSrc;
        }, 1800);

        setTimeout(() => {
            sprout.classList.add('is-visible');
        }, 2900);
    });
});