const revals = document.querySelectorAll("section");
const observer = new IntersectionObserver((entries)=>
{
    entries.forEach(entry=>
    {
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});

revals.forEach(section=>{
    section.classList.add("hidden");
    observer.observe(section);
});