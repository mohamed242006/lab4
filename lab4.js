    const list = document.querySelector('.todolist');
    const addbutton = document.querySelector('.addbutton')
    const inputarea = document.querySelector('.inputarea')

    addbutton.addEventListener('click', addtodoitems)


    let todoarray = [];

    function render() {
        for (let i = 0; i < todoarray.length; i++) {
            let divelement = document.createElement('div');
            let listelement = document.createElement('li');
            listelement.textContent = inputelement.value;

            let deletebutton = document.createElement('button');
            deletebutton.textContent = "Delete";

            divelement.appendChild(listelement);
            divelement.appendChild(deletebutton);

            list.appendChild(divelement);
        }
    }

    function addtodoitems() {

        let input = inputarea.value;

        list.innerHTML = ' ';

        todoarray.push(input);

        render();

        inputelement.value = ' ';
    }

    //array.slice()             ; 
    //array.filter()            