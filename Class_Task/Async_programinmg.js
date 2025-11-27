// async programinmg in js 
// we can give time to uur programs by usng async 

// console.log("start");
// setTimeout( function timeoout(){
//     console.log("Ashish");
// },5000)


// let firstPromise= new Promise((resolve,reject)=>
// {
//     setTimeout(function timeoout(){
//         resolve("promise completed");   
//     },3000)
// });

// firstPromise.then((msg)=>{
//     console.log(msg);
// })


// Hospital Emergency System

// Function to simulate a step with delay and random failure
function performStep(stepName) {
    return new Promise((resolve, reject) => {
        // Random delay between 1–2 seconds
        let time = Math.floor(Math.random() * 1000) + 1000;

        setTimeout(() => {
            let success = Math.random() > 0.3;

            if (success) {
                console.log(`${stepName} completed successfully ✅`);
                resolve();
            } else {
                console.log(`${stepName} failed ❌`);
                reject();
            }
        }, time);
    });
}

async function handleEmergency() {
    try {
        await performStep("Register Patient");
        await performStep("Assign Doctor");
        await performStep("Start Diagnosis");
        await performStep("Start Treatment");

        console.log("💊 Patient is treated successfully!");
    } catch (error) {
        console.log("🚨 Emergency handling failed!");
    }
}

// Run the simulation
handleEmergency();
