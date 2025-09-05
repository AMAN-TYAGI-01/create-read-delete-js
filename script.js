document.getElementById('btn1').addEventListener("click",insertfrm)

function insertfrm(){
    let name=document.getElementById('name').value
    let age=document.getElementById('age').value
    let city=document.getElementById('city').value
    let contact=document.getElementById('contact').value

    let api='http://localhost:3000/Practice'

    fetch(api,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            "name":name,
            "age":age,
            "city":city,
            "contact":contact
        })

        
    })
    .then(res=>{
        alert("data insert succcccc")
    })

}
// async function del(id){
//   let api=`http://localhost:3000/Practice/${id}`;
//   fetch(api,{method:"DELETE"})
//   .then((res)=>{
//     alert("recoreds delete succesfully!!")
//   })
// }
async function del(id)
{
     let api=`http://localhost:3000/Practice/${id}`;
     fetch(api, {method:'DELETE'}).then((res)=>{
        alert("Record Deleted!!!")

    })
}

async function show(){
    let myobj=await fetch('http://localhost:3000/Practice')
    let mydata=await myobj.json()

    let Table=`<table border=2px solid>
    <tr>
    <th>NAME</th>
    <th>AGE</th>
    <th>CITY</th>
    <th>CONTACT</th>
    <th>DELETE</th>
    </tr>
    `
    mydata.map(e=>{
        Table+=`<tr>
        <td>${e.name}</td>
        <td>${e.age}</td>
        <td>${e.city}</td>
        <td>${e.contact}</td>
        <td><button onclick="del('${e.id}')">DELETE</button></td>
        </tr>`
    })
    Table+='</table>'
    document.getElementById('demo').innerHTML=Table;
}
