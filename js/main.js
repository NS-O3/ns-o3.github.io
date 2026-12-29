console.log("読み込みOK");

const articles =[{date: "2026-12-24", title: "Windows版のが一つ売れたらしい", text: "らしい", category: "開発秘話", url: "articles/20261224-2.html"},
    {date: "2026-12-24", title: "ホームページを作成", text: "ホームページを作成しました。裏話など、少し深層の話はこちらで", category: "報告", url: "articles/20261224.html"},
    
];




const list = document.querySelector(".article-list");
for(const article of articles.slice(0, list.dataset.limit)){
    const item=document.createElement("article");
    const time=document.createElement("time");
    time.textContent=article.date.replaceAll("-",".");
    const title = document.createElement("h3");
    title.textContent=article.title;
    item.append(time);
    item.append(title);
    const text=document.createElement("p");
    text.textContent=article.text;
    item.append(text);
    const tag=document.createElement("span");
    tag.textContent=article.category;
    item.append(tag);
    const link=document.createElement("a");
    link.textContent="続きを読む";
    link.href=article.url;
    link.target ="_blank";
    item.append(link);
    list.append(item);
    
}