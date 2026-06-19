
// LOADER

window.addEventListener("load", function () {

    setTimeout(function () {

        const loader =
            document.getElementById("loader");

        if(loader){

            loader.style.opacity = "0";

            setTimeout(function(){

                loader.style.display = "none";

            },500);

        }

    },1800);

});

// LIVE CLOCK

function updateTime(){

    const now = new Date();

    const timeElement =
        document.getElementById("currentTime");

    if(timeElement){

        timeElement.innerHTML =
            now.toLocaleTimeString();

    }

}

setInterval(updateTime,1000);

updateTime();

// LIVE DASHBOARD

function updateDashboard(){

    const voltage =
        (4.8 + Math.random()*0.8).toFixed(2);

    const current =
        (0.2 + Math.random()*0.4).toFixed(2);

    const power =
        (voltage * current).toFixed(2);

    const efficiency =
        Math.floor(80 + Math.random()*15);

    const angle =
        Math.floor(20 + Math.random()*70);

    const lux =
        Math.floor(700 + Math.random()*400);

    const v =
        document.getElementById("voltage");

    const c =
        document.getElementById("current");

    const p =
        document.getElementById("power");

    const e =
        document.getElementById("efficiency");

    const a =
        document.getElementById("angle");

    const l =
        document.getElementById("lux");

    if(v) v.innerHTML = voltage + " V";
    if(c) c.innerHTML = current + " A";
    if(p) p.innerHTML = power + " W";
    if(e) e.innerHTML = efficiency + "%";
    if(a) a.innerHTML = angle + "°";
    if(l) l.innerHTML = lux + " Lux";

}

updateDashboard();

setInterval(updateDashboard,2000);

// ENERGY COUNTER

let energy = 12.84;

setInterval(function(){

    energy += 0.03;

    const counter =
        document.getElementById("energyCounter");

    if(counter){

        counter.innerHTML =
            energy.toFixed(2) + " Wh";

    }

},1000);

// CHART

const chartCanvas =
    document.getElementById("powerChart");

if(chartCanvas && typeof Chart !== "undefined"){

    const ctx =
        chartCanvas.getContext("2d");

    new Chart(ctx,{

        type:"line",

        data:{

            labels:[
                "8 AM",
                "10 AM",
                "12 PM",
                "2 PM",
                "4 PM",
                "6 PM"
            ],

            datasets:[{

                label:"Efficiency (%)",

                data:[
                    45,
                    67,
                    92,
                    88,
                    72,
                    55
                ],

                borderColor:"#facc15",

                backgroundColor:
                "rgba(250,204,21,.15)",

                borderWidth:4,

                fill:true,

                tension:0.4

            }]

        },

        options:{

            responsive:true,

            plugins:{

                legend:{

                    labels:{
                        color:"white"
                    }

                }

            },

            scales:{

                x:{
                    ticks:{
                        color:"white"
                    }
                },

                y:{
                    ticks:{
                        color:"white"
                    }
                }

            }

        }

    });

}

// CARD REVEAL ANIMATION

const cards =
    document.querySelectorAll(".card");

if(cards.length > 0){

    const observer =
        new IntersectionObserver(

        function(entries){

            entries.forEach(function(entry){

                if(entry.isIntersecting){

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                    "translateY(0px)";

                }

            });

        },

        {
            threshold:0.2
        }

    );

    cards.forEach(function(card){

        card.style.opacity = "0";

        card.style.transform =
        "translateY(40px)";

        card.style.transition =
        "all .8s ease";

        observer.observe(card);

    });

}

// SCROLL FADE EFFECT

window.addEventListener("scroll",function(){

    const navbar =
        document.querySelector("nav");

    if(!navbar) return;

    if(window.scrollY > 50){

        navbar.style.background =
        "rgba(0,0,0,.95)";

    }

    else{

        navbar.style.background =
        "rgba(2,6,23,.8)";

    }

});

