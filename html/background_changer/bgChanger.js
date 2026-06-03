// declaring varriables

const boxs = document.querySelectorAll(".box");
const body= document.querySelector("body");
// const nav = document.querySelector("nav");
// const color = document.querySelector(".color");

// used forEach & eventlistner(click) for the event

boxs.forEach(function(box){

    // console.log(box);

    box.addEventListener(('click'), function(event){

        // console.log(box);
        // console.log(event.target);

        // use if condition statment for changing color
        
        if(event.target.id==='red'){
            body.style.background=event.target.id;
            const colorText= event.target.querySelector('.color');
            colorText.innerHTML = 'Changed';
            // nav.style.background=event.target.id;
        }
        if(event.target.id==='yellow'){
            body.style.background=event.target.id;
            const colorText= event.target.querySelector('.color');
            colorText.innerHTML = 'Changed';
        }
        if(event.target.id==='skyBlue'){
            body.style.background=event.target.id;
            const colorText= event.target.querySelector('.color');
            colorText.innerHTML = 'Changed';
        }
        if(event.target.id==='blue'){
            body.style.background=event.target.id;
            const colorText= event.target.querySelector('.color');
            colorText.innerHTML = 'Changed';
        }
        if(event.target.id==='pink'){
            body.style.background=event.target.id;
            const colorText= event.target.querySelector('.color');
            colorText.innerHTML = 'Changed';
        }
        if(event.target.id==='green'){
            body.style.background=event.target.id;
            const colorText= event.target.querySelector('.color');
            colorText.innerHTML = 'Changed';
        }
    });
});