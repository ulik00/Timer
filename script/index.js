// console.log('Hello');

// const timer = () => {
// console.log('Timer done');
// }

// setTimeout(timer, 2000)

// const getName = (name , text) => {
//     console.log(`${name} : ${text}`);   
// }

// getName ('nikita' , 'Hello')

// const name = prompt('Your name')
// const timer = setTimeout(() => { 
//     getName(name , 'Hello')
// } ,2000)

// if(name == 'Nikita'){
//     clearTimeout(timer)
// }

// let i = 0

// const timer = setInterval(() => {
//     console.log(i);
//     i++
//     i > 10 && clearInterval(timer)
// }, 1000)

// const btn = document.querySelector('#btn')
// let i = 0
// let timer
// const loger = () => {
//     console.log(i);
//     i++
//     i > 10 && clearInterval(timer)
// }

// btn.addEventListener('click',() => {
//    timer= setInterval(loger,1000)
// })

//======================

// const btnStart = document.querySelector('#start')
// const btnStop = document.querySelector('#stop')
// const cube = document.querySelector('.cube')

// let ctop = 0
// let cleft = 0
// let canStart = true
// let = timer
// const animCuber = () => {
//     timer = setInterval(() => {

//         if (ctop <= 650 && cleft == 0 && ctop > 0) {
//             cube.style.top = ctop + 'px'
//             ctop -= 10
//         }
//         else if (cleft <= 650 && ctop == 650 && cleft >= 0) {
//             cube.style.left = cleft + 'px'
//             cleft -= 10
//         }
//         else if (ctop >= 0 && cleft == 650 && ctop <= 650) {
//             cube.style.top = ctop + 'px'
//             ctop += 10
//         }
//         else if (cleft >= 0 && ctop == 0 && cleft <= 650) {
//             cube.style.left = cleft + 'px'
//             cleft += 10
//         }
//     }, 10)
// }

// btnStart.addEventListener('click', () => {
//     canStart && animCuber()
//     canStart = false
// })

// btnStop.addEventListener('click', () => {
//     clearInterval(timer)
//     canStart =true
// })

//================
// let now = new Date()

//====== methods Get =====
//  console.log(now.getFullYear());
// console.log(now.getMonth());
// console.log(now.getDay());
// console.log(now.getDate());
// console.log(now.getHours());
// console.log(now.getMinutes());
// console.log(now.getUTCHours());
// console.log(now.getTimezoneOffset());
// console.log(now.getTime());

//=======set methods =======
// now.setHours(0)
// console.log(now);

//================
const deadLine = '2025-08-16 13:35:00'
let timer

const getTImeRemaining = (endTime) => {
    // console.log(Date.parse(endTime));
    // console.log(Date.parse(new Date));
    const total = Date.parse(endTime) - Date.parse(new Date())
    const days = Math.floor(total / (1000 * 60 * 60 * 24))
    const hours = Math.floor(total / (1000 * 60 * 60) % 24)
    const minutes = Math.floor(total / (1000 * 60) % 60)
    const seconds = Math.floor(total / 1000 % 60)
    // console.log(total)
    return {
        total,
        days,
        hours,
        minutes,
        seconds,
    }
}


const result = () => {
     let data = getTImeRemaining(deadLine)


      if(data.total === 0) {
        clearInterval(timer)
        alert('Congratulations')
    }

     document.querySelector('.timer__total').innerHTML = deadLine
     document.querySelector('.timer__days').innerHTML = data.days
     document.querySelector('.timer__hours').innerHTML = data.hours
     document.querySelector('.timer__minutes').innerHTML = data.minutes
     document.querySelector('.timer__seconds').innerHTML = data.seconds
}

timer = setInterval(result,1000)



