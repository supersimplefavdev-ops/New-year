const box = document.querySelector('box');

const obsever = new IntersectionObserver((entries)=>{
entries.forEach(entry => {
    if (entry.isIntersecting) {
        console.log(box);
        
    }
});
})