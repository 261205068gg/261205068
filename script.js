// 1. 蝶々（.chou）にマウスを乗せたら逃げる処理
document.querySelectorAll('.chou').forEach(function(el) { 
  el.addEventListener('mouseover', function () {           
    el.style.left = (Math.random() * 800) + "px";
    el.style.top = (Math.random() * 300 + 250) + "px";    
  });
});

// 2. 謎のキャラクター（.foo）にマウスを乗せたら部屋の中で逃げる処理
document.querySelectorAll('.foo').forEach(function (el) {
  el.addEventListener('mouseover', function () {
    // 部屋の中（横500〜1000px、縦250〜380px）の範囲でランダムに逃がす場合
    const randomX = Math.random() * 500 + 500;
    const randomY = Math.random() * 130 + 250;
    
    el.style.left = randomX + "px";
    el.style.top = randomY + "px";
  });
});