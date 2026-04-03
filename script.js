const navLinks = document.querySelectorAll('#navlist a');
const sections = document.querySelectorAll('section');
navLinks.forEach(link=>{
    link.addEventListener('click', ()=>{
        let targetId;
        if (link.getAttribute('href') === 'index.html'){
            targetId = 'home';}
        else{
            targetId = link.getAttribute('href').replace('#','');
        }
        console.log(targetId);
        sections.forEach(section=>{
            section.style.display = 'none';
            })
        const targetSection = document.getElementById(targetId);
        console.log(targetSection);
        if (targetSection){
            targetSection.style.display = 'block';
            const video = targetSection.querySelector('video');
            if (video){
                video.play();
            }
        }
        })
    });


const video = document.getElementById('itcvid');
const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if (entry.isIntersecting){
            entry.target.currentTime = 0;
            entry.target.play();
        }
        else{
            entry.target.pause();
        }
    });
}, {threshold: 1});
observer.observe(video);