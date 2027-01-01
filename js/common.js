const header=document.querySelector("header");
header.innerHTML = '<img src="/images/header.png" alt="第七分校 サバイバル部" class="header-image">';
const nav=document.querySelector("nav");
nav.innerHTML =`
    <a href="/index.html">TOP</a>
    <a href="/game.html">ゲーム</a>
    <a href="/music.html">音楽室</a>
    <a href="/illust.html">イラスト</a>
    <a href="/manga.html">マンガ</a>
    <a href="/blog.html">サイト内記事</a>
    <a href="/about.html">ABOUT</a>
  `;

const footer=document.querySelector("footer");
footer.innerHTML="<p>© 2026 第七分校 サバイバル部 NSO3</p>";