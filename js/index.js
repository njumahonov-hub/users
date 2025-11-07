 const elbox = document.querySelector(".box")

 async function users() {
    


    const request = await fetch('https://jsonplaceholder.typicode.com/users')
    const data = await request.json()

    data.forEach(el => {
        const html =`
            <article>
        <h4>Name: ${el.name}</h4>
        <p>Username: ${el.username}</p>
        <p>Email: ${el.email}</p>
        <p>Phone: ${el.phone}</p>
        <p>Website: <a href="http://${el.website}" target="_blank">${el.website}</a></p>
        <p>Address: ${el.address.street}, ${el.address.city}</p>
        <p>Company: ${el.company.name}</p>
      </a
        `

     elbox.insertAdjacentHTML("beforeend", html)
    });
 }

 users()