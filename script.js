let body=document.querySelector("body");
let name = prompt("Enter city name:");
let h1=document.querySelector("h1");
h1.innerText=`Weather in ${name}`;
let h2=document.querySelector("h2");


async function getWeather(city) {
    try{
        let APIKEY=`f09819a0ccee2b5dc7908890c1811c43`;
        let raw = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKEY}&units=metric`);
        
        if(!raw.ok){
            throw new Error("City not found");
        }   
        let real = await raw.json();
        // console.log(real);
        if(real.main.temp<0){
            h2.innerText=`${real.main.temp}°C - Freezing weather`;

        }
        else if(real.main.temp>40){
            h2.innerText=`${real.main.temp}°C - Hot weather`;
        }
        else{
            h2.innerText=`${real.main.temp}°C - Normal weather`;
        }
    }
    catch(error){
        console.log(error.message);
    }
}
getWeather(name);