let emoji=document.getElementById('emoji');
let result;
async function fetchemoji(){
    let res=await fetch('https://emoji-api.com/emojis?access_key=24f632170b5892f63c330b932910dfd824e80ec4')
     result=await res.json();
    console.log(result);
}
fetchemoji()


emoji.addEventListener('click',()=>{
    let randnum=Math.floor(Math.random()*result.length);
    emoji.innerHTML=result[randnum].character;
})