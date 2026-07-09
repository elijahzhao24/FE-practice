let tabButtons = document.querySelectorAll(".tab-button");
let tabPages = document.querySelectorAll(".tab-page");

tabButtons.forEach(button => {
    button.addEventListener("click", () => {
        const targetTab = button.dataset.tab;

        tabPages.forEach(tab => tab.classList.toggle("hidden", targetTab !== tab.id));
    });
});


// FILTER SEARCH EXAMPLE

const employeeSearch = document.querySelector("#employee-search-input");
const employeeFilter = document.querySelector("#department-filter");
const employeeList = document.querySelector("#employeeList");

let employees = [
  { id: 1, name: "Alice", department: "engineering" },
  { id: 2, name: "Bob", department: "payroll" },
  { id: 3, name: "Cara", department: "engineering" }
];

const employeeState = {
  search: "",
  department: "all"
};

function getVisibleEmployees() {
  let result = [...employees];

  if (employeeState.search !== "") {
    result = result.filter(employee =>
      employee.name.toLowerCase().includes(employeeState.search.toLowerCase())
    );
  }

  if (employeeState.department !== "all") {
    result = result.filter(employee =>
      employee.department === employeeState.department
    );
  }

  return result;
}

function render() {
    const visibleEmployee = getVisibleEmployees();

    employeeList.innerHTML = visibleEmployee.map(e => {
        return `<div class="card">
            <h3>${e.name}</h3>
            <p>${e.department}</p>
        </div>`;
    }).join("");
};

employeeSearch.addEventListener("input", e => {
    employeeState.search = employeeSearch.value;
    render();
});

employeeFilter.addEventListener("change", e => {
    employeeState.department = e.target.value;
    render();
});


render();

const pokeText = document.querySelector("#poke");
const fetchedPoke = "pichu";

async function loadPokemon() {
    pokeText.textContent = "Loading...";

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${fetchedPoke}`);

        if (!response.ok) {
            throw new Error("to load employees.");
        }

        const data = await response.json();

        pokeText.textContent = data.name;
    } catch (error) {
        pokeText.textContent = "Error";
    }
}

loadPokemon();
