document.addEventListener('DOMContentLoaded', () => {
    const seedBtn = document.getElementById('seedBtn');
    const foodSelect = document.getElementById('foodSelect');
    const closeFoodBtn = document.getElementById('closeFoodBtn');
    const charaWrap = document.getElementById('charaWrap');
    const characterOverlayImg = document.getElementById('characterOverlayImg');
    const foodItemBtns = document.querySelectorAll('.foodItemBtn');

    let showTimer = null;
    let hideTimer = null;
    let restoreNormalTimer = null;

    if (seedBtn && foodSelect) {
        seedBtn.addEventListener('click', (e) => {
            e.preventDefault();
            foodSelect.classList.toggle('is-open');
        });
    }

    if (closeFoodBtn && foodSelect) {
        closeFoodBtn.addEventListener('click', () => {
            foodSelect.classList.remove('is-open');
        });
    }

    foodItemBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            if (!characterOverlayImg) return;

            // メニューを閉じる
            if (foodSelect) {
                foodSelect.classList.remove('is-open');
            }

            clearTimeout(showTimer);
            clearTimeout(hideTimer);
            clearTimeout(restoreNormalTimer);

            const happySrc = btn.dataset.happy || characterOverlayImg.src;
            characterOverlayImg.src = happySrc;

            // ふんわり喜び画像を表示し、通常キャラを薄くする
            showTimer = setTimeout(() => {
                if (charaWrap) charaWrap.classList.add('is-happy-active');
                characterOverlayImg.classList.add('is-visible');
            }, 320);

            // 3.4秒後に喜び画像をふんわり消す
            hideTimer = setTimeout(() => {
                characterOverlayImg.classList.remove('is-visible');
            }, 4500);

            // 喜び画像が消えきる頃に通常キャラを戻す（二重重なり防止）
            restoreNormalTimer = setTimeout(() => {
                if (charaWrap) charaWrap.classList.remove('is-happy-active');
            }, 5300);
        });
    });
});