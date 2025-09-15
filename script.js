const contents= document.querySelector('.contents');
let amount=document.querySelector('.amount span');
let val=6000;

amount.textContent=`${val} BDT`;
const frag= document.createDocumentFragment();
// events.forEach(event => {
//   console.log(event.title + " - Amount: " + event.amount);
// });

events.forEach(event=>{
    let text=`<div class="content"><div class="img">
                        <img src="${event.png}">
                    </div>
                    <div class="texts">
                        <div class="balance">
                            <img src="assets/coin.png">
                            <p>${event.amount} BDT</p>
                        </div>
                        <div class="info">
                            <h3>${event.title}</h3>
                            <p>${event.description}</p>
                        </div>
                        <div class="Donation_info">
                            <input type="text" class="donationAmount" placeholder="Write Your Amount">
                            <button class="donate">Donate now</button>

                        </div>
                    </div>
                    </div>`;
                    contents.innerHTML+=text;
                })

const allbalance= document.querySelectorAll('.balance p')
const allamount= document.querySelectorAll('.donationAmount');
const donatebutton=document.querySelectorAll('.donate');

console.log(allamount);
for(let i=0;i<allamount.length;i++)
{
    donatebutton[i].onclick=()=>{ 
        if(!isNaN(allamount[i].value))
        {
            let donate= Number(allamount[i].value);
            if(donate<=0)
            {
                alert('Number must be greater than 0');
            }
            else if(donate<=val)
            {
                val-=donate;
                amount.textContent=`${val} BDT`;
                events[i].amount+=donate;
                allbalance[i].textContent=`${events[i].amount} BDT`;
                alert('Donation Successfull!');
            }
            else alert('You have not sufficient money!');
        }
        else alert('Please Provide a Number!');


        allamount[i].textContent='';
    };
}