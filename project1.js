const buttons = document.querySelectorAll('.button');
const body = document.querySelector('body');


buttons.forEach((button)=>{
    console.log(button);
    button.addEventListener('click',function(e){
        console.log(e);
        console.log(e.target);
        if(e.target.id==='grey') {
            body.style.backgroundColor='grey';
        // }else if(e.target.id==='blue'){
        //     body.style.backgroundColor='blue';
        }else if(e.target.id==='white'){
            body.style.backgroundColor='white';
        }else if(e.target.id==='yellow'){
            body.style.backgroundColor='yellow';
        }else if(e.target.id==='blue' ){
            if(body.style.backgroundColor==='blue') {
                alert("Already the Background Color is Blue")
            }else{
                body.style.backgroundColor='blue'
            }
        }
    })
});