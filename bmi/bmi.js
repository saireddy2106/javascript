const form = document.querySelector('form');


form.addEventListener('submit',function(e){
    e.preventDefault();
    const height = parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value);
    const results = document.querySelector('#results');

    if(height<=0 || isNaN(height)){
        results.innerHTML = 'Please enter a valid height';
    }else if(weight<=0 || isNaN(weight)){
        results.innerHTML='Please enter a valid weight in kgs';
    }else{
        const bmi = (weight / ((height * height) / 10000)).toFixed(2);
        let ans = "";
        if(bmi<18.6){
            ans = "You are under weight dude,Eat more to Stay healthy.";
            results.style.color='orange';
        }else if(bmi>=18.6 && bmi<=24.9){
            ans = "Yeah you are fit,Keep it up!!!!";
            results.style.color='green';
        }else{
            ans = "Nah!! dude you should focus on your diet to stay healthy."
            results.style.color='red';
        }

        results.innerHTML = `<span >${bmi} ~${ans} </span>`

    }
})
