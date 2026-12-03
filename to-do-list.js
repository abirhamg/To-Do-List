const myArray = JSON.parse(localStorage.getItem('sarray')) || [];


// loop1();
function loop1() {
  let total = '';
  myArray.forEach((objec, index) => {
    const { name, dueDate } = objec;
    const hello = `
    <div>   ${name} </div>
    <div> ${dueDate}</div>
    <button class="red delete-hello"
    >Delete </button>
    `;

    total += hello;
  });

  document.querySelector('.js-hello').innerHTML = total;


  document.querySelectorAll('.delete-hello').forEach((deleteValue, index) => {
    deleteValue.addEventListener('click', () => {
      myArray.splice(index, 1);
      loop1();
      localStorage.setItem('sarray', JSON.stringify(myArray));
    });
  });

}

document.querySelector('.add-hello').addEventListener('click', () => {
  todo();
});


function todo() {
  const obj = document.querySelector('.add-value');
  const name = obj.value;
  const ob = document.querySelector('.add-valu');
  const dueDate = ob.value;
  myArray.push({
    name,
    dueDate
  }

  );
  localStorage.setItem('sarray', JSON.stringify(myArray));

  obj.value = '';
  ob.value = '';
  loop1();
}
