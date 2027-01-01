const list=document.querySelector(".note-list");
async function showNotes(){
    const response=await fetch("data/note.json");
    const notes=await response.json();
    for(const note of notes.slice(0, list.dataset.limit)){
        const item=document.createElement("article");
        const time=document.createElement("time");
        time.textContent=note.date.replaceAll("-",".");
        item.append(time);
        const title=document.createElement("h3");
        title.textContent=note.title;
        item.append(title);
        const link=document.createElement("a");
        link.textContent="続きを読む";
        link.href=note.url;
        link.target="_blank";
        item.append(link);
        list.append(item);
    }
}
showNotes();