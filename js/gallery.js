const viewer=document.querySelector(".viewer");
const big=document.querySelector(".viewer img");
for(const img of document.querySelectorAll(".gallery img")){
    img.addEventListener("click",()=>{
        big.src=img.src;
        big.alt=img.alt;
        viewer.showModal();
    });
}

viewer.addEventListener("click", () => {
  viewer.close();
});