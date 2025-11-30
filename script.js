// gsap.registerPlugin(ScrollTrigger);

// // Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

// const locoScroll = new LocomotiveScroll({
//   el: document.querySelector("#main"),
//   smooth: true
// });
// // each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
// locoScroll.on("scroll", ScrollTrigger.update);

// // tell ScrollTrigger to use these proxy methods for the "#main" element since Locomotive Scroll is hijacking things
// ScrollTrigger.scrollerProxy("#main", {
//   scrollTop(value) {
//     return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
//   }, // we don't have to define a scrollLeft because we're only scrolling vertically.
//   getBoundingClientRect() {
//     return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
//   },
//   // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
//   pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
// });



// // each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
// ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

// // after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
// ScrollTrigger.refresh();


let tl = gsap.timeline();

 function load(){
    let h1 = document.querySelector("#loader h1");
    let time = 0;
   let setFunc = setInterval(()=>{
        time += Math.floor(Math.random()*15);
        if(time<100){
            h1.innerHTML = time+"%";
        }else{
            h1.innerHTML = 100+"%";
            clearInterval(setFunc);
        }
    //    console.log("Rajat",time)
    },100)
 }
//  load();

tl.to("#loader h1",{
    delay: 0.7,  
    duration: 1,
    onStart: load()
});

tl.to("#loader",{
    top: "-100vh",   
    delay: 0.3,  
    duration: 1.5, 
});

gsap.to("#page1 h1",{
    transform: "translateX(-100%)",
    fontWeight: "20",  
    delay: 0.2,
    scrollTrigger:{
        trigger: "#page1",
        scroller: "body",        
        start: "top 0",
        end: "top -200%",
        scrub: 3,
        pin: true
    }    
});

// mene page3 ka bgcolor black kiya h or color white is vjh se tl.to s ye ho ra h  baki 3 div back insigts or footer ko mila k vo kal krenge abhi chlta hu sone 3:43 ho gye +_+

// gsap.from("#page3 #right-text",{    
//     y: 250,
//     duration: .9, 
//     opacity: 0,   
//     ease: Expo,
//     scrollTrigger:{
//         trigger: "#right-text",
//         scroller: "body",
//         // markers: true,
//         start: "top 105%",
//         end: "top -20%",
               
//     } 
// });
 


let linecontainer = document.querySelector("#line-container");
let line1 = document.querySelector("#line1");
let line2 = document.querySelector("#line2");
let span = document.querySelector("#span");
// let nav = document.querySelector("#nav");
let navbar = document.querySelector("#navbar");
let imgdiv = document.querySelectorAll(".images");
let brandingimgs = document.querySelectorAll(".branding-imgs");
let hovercircle = document.querySelector(".hover-class");

linecontainer.addEventListener("click",()=>{   
    line1.classList.toggle("line1");
    line2.classList.toggle("line2"); 
      
    // #fcfcfc is white color

    if(span.innerText=="MENU"){
        let colorarr = ["#A28BF9","#D0F467","#FA4A34","#50CFD3","#FEA8BD","#FCFCFC","FC7AD9","#77D7FF","26FAC2"]; 
        let colorvar = Math.floor(Math.random()*8); 
        // console.log(colorarr[colorvar] , colorvar); 

        span.innerText="CLOSE";
        navbar.style.top="80px";
        navbar.style.backgroundColor = `${colorarr[colorvar]}`;
        // nav.style.backgroundColor = `${colorarr[colorvar]}`;
    }
    else if( span.innerText=="CLOSE"){
        span.innerText="MENU";       
        navbar.style.top="-100vh";
        // nav.style.backgroundColor = `black`;
    }    
});


// for mouse enter color
for(let i=0; i<imgdiv.length; i++){
    imgdiv[i].addEventListener("mouseenter",()=>{
        let colorarr = ["#A28BF9","#D0F467","#FA4A34","#50CFD3","#FEA8BD","FC7AD9","#77D7FF","26FAC2"]; 
        let colorvar = Math.floor(Math.random()*7);
        hovercircle.style.backgroundColor =`${colorarr[colorvar]}`    
    })
}

// for mouseenter
for(let i=0; i<imgdiv.length; i++){
    imgdiv[i].addEventListener("mousemove",(event)=>{          
        // alert("mouse enter");          
        imgdiv[i].style.cursor="none";         
        hovercircle.style.opacity ="1";    
        hovercircle.style.top=event.clientY+"px";
        hovercircle.style.left=event.clientX+"px";
        
        // console.log(event);          
        //console.log(event.clientX+"px  x");
        //console.log(event.clientY+"px  y");
    })
} 

// for mouse leave
for(let i=0; i<imgdiv.length; i++){
    imgdiv[i].addEventListener("mouseleave",()=>{
        // alert("mouse leave");
       // hovercircle.style.display ="none";
        hovercircle.style.opacity ="0";    
    })
}

